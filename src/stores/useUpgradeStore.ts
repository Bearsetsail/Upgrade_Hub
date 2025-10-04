import {defineStore} from "pinia";
import {UPGRADE_STORE} from "@/constant/StoreConstant.ts";
import {LEVEL_CONFIGS} from "@/config/upgradeConfig.ts";
import type { LevelConfig } from "@/config/upgradeConfig.ts";


export const useUpgradeStore = defineStore(UPGRADE_STORE, {
    state: () => ({
        currentLevel: 1 as number,
        currentMana: 0 as number,
        maxWP: 100 as number,
        highYieldRestore: 50 as number, // 用数值保存（便于显示/计算）
        // 内部状态：历史已领取里程碑，用于避免重复发放
        _claimedMilestones: [] as number[],
    }),

    getters: {
        // 当前法力百分比（0~100）
        manaPercent: (state) => {
            if (!state.maxWP || state.maxWP <= 0) return 0;
            return Math.round((state.currentMana / state.maxWP) * 100);
        },

        isManaFull: (state) => state.currentMana >= state.maxWP,

        // 获取当前 level 的配置（如果没有则返回最后一项）
        currentLevelConfig: (state) => {
            return LEVEL_CONFIGS.find((c) => c.level === state.currentLevel) ?? LEVEL_CONFIGS[LEVEL_CONFIGS.length - 1];
        },

        // 下一级配置（用于显示下一级信息）
        nextLevelConfig: (state) => {
            const next = LEVEL_CONFIGS.find((c) => c.level === state.currentLevel + 1);
            return next ?? null;
        },

        // 下一级升级花费（如果无下一级返回 null）
        nextUpgradeCost: (state): number | null => {
            const next = LEVEL_CONFIGS.find((c) => c.level === state.currentLevel + 1);
            return next ? (next.upgradeCost ?? null) : null;
        },

        // 下一级是否为突破（示例中 10->11）
        isNextBreakthrough: (state) => {
            const next = LEVEL_CONFIGS.find((c) => c.level === state.currentLevel + 1);
            return !!next && next.tier === "BREAKTHROUGH";
        },

        // 是否当前 level 是 milestone（用于 UI：显示“已达成里程碑”）
        isCurrentMilestone: (state) => {
            const cfg = LEVEL_CONFIGS.find((c) => c.level === state.currentLevel);
            return !!cfg && !!cfg.milestoneReward;
        }
    },

    actions: {
        // ---------- 基础 setter / 操作 ----------
        setLevel(lv: number) {
            this.currentLevel = lv;
            const cfg = LEVEL_CONFIGS.find((c) => c.level === lv);
            if (cfg) {
                // 同步更新上限与恢复值，以 config 为准（保持一致）
                if (typeof cfg.maxWP === "number") this.maxWP = cfg.maxWP;
                if (typeof cfg.highYieldRestore === "number") this.highYieldRestore = cfg.highYieldRestore;
            }
        },

        addMana(amount: number) {
            this.currentMana = Math.min(this.currentMana + Math.max(0, amount), this.maxWP);
        },

        consumeMana(amount: number) {
            this.currentMana = Math.max(0, this.currentMana - Math.max(0, amount));
        },

        setMaxWP(value: number) {
            this.maxWP = value;
            if (this.currentMana > this.maxWP) this.currentMana = this.maxWP;
        },

        toggleHighYield(state?: boolean | number) {
            if (typeof state === "boolean" || typeof state === "number") {
                // number 表示具体恢复值
                this.highYieldRestore = state as any;
            } else {
                // 布尔切换：若当前为数字则用 0/50 简单切换
                if (typeof this.highYieldRestore === "number") {
                    this.highYieldRestore = this.highYieldRestore > 0 ? 0 : 50;
                } else {
                    this.highYieldRestore = 50;
                }
            }
        },

        reset() {
            this.currentLevel = 1;
            this.currentMana = 0;
            this.maxWP = 100;
            this.highYieldRestore = 50;
            this._claimedMilestones = [];
        },

        // ---------- 升级主流程 ----------
        /**
         * 升级当前等级（attempt）
         * 返回对象说明升级是否成功、是否触发里程碑、是否突破、以及可供 UI 显示的 reward / message
         */
        upgradeLevel() {
            const nextCfg = LEVEL_CONFIGS.find((c) => c.level === this.currentLevel + 1);
            if (!nextCfg) {
                return { success: false, reason: "NO_NEXT_LEVEL", message: "已达最大等级或尚未配置下一等级。" };
            }

            const cost = nextCfg.upgradeCost ?? 0;
            if (this.currentMana < cost) {
                return { success: false, reason: "NOT_ENOUGH_MANA", required: cost, current: this.currentMana, message: "法力不足，无法升级。" };
            }

            // 扣除 Mana
            this.consumeMana(cost);

            // 等级 +1
            const prevLevel = this.currentLevel;
            this.currentLevel = nextCfg.level;

            // 更新 maxWP 和 highYieldRestore（以配置为准）
            if (typeof nextCfg.maxWP === "number") this.setMaxWP(nextCfg.maxWP);
            if (typeof nextCfg.highYieldRestore === "number") this.highYieldRestore = nextCfg.highYieldRestore;

            // 处理突破（根据 tier 字段）
            const isBreakthrough = nextCfg.tier === "BREAKTHROUGH";
            const rewardsApplied: string[] = [];

            if (isBreakthrough) {
                // BREAKTHROUGH 特殊加成（样例：+30 Max WP, +15 Restore）
                // 这里我们以配置中 milestoneReward 为准（11 的配置有 addMaxWP & setHighYieldRestore）
                const br = nextCfg.milestoneReward;
                if (br?.addMaxWP) {
                    this.setMaxWP(this.maxWP + br.addMaxWP);
                    rewardsApplied.push(`+${br.addMaxWP} Max WP`);
                }
                if (typeof br?.setHighYieldRestore === "number") {
                    // 这里是“增加恢复值”
                    this.highYieldRestore = (this.highYieldRestore as number) + (br.setHighYieldRestore as number);
                    rewardsApplied.push(`+${br.setHighYieldRestore} Restore`);
                }

                // 触发突破动画事件（UI 层可监听）
                try {
                    window.dispatchEvent(new CustomEvent("rive-trigger", { detail: { name: "breakthrough", from: prevLevel, to: this.currentLevel } }));
                } catch (e) {
                    // 环境可能没有 window（SSR），安全忽略
                }
            }

            // 处理里程碑奖励（如果该等级定义了 milestoneReward 且未领取）
            let milestonePayload: null | LevelConfig["milestoneReward"] = null;
            if (nextCfg.milestoneReward && !this._claimedMilestones.includes(nextCfg.level)) {
                const mr = nextCfg.milestoneReward;
                milestonePayload = mr;
                // 立即应用简单奖励类型
                if (mr.addMana) this.addMana(mr.addMana);
                if (mr.addMaxWP) this.setMaxWP(this.maxWP + mr.addMaxWP);
                if (typeof mr.setHighYieldRestore === "number") this.highYieldRestore = mr.setHighYieldRestore as number;
                // 标记为已领取
                this._claimedMilestones.push(nextCfg.level);
                rewardsApplied.push(mr.label);
            }



            // 返回结果对象，UI 根据返回值展示模态 / 提示
            return {
                success: true,
                reason: "UPGRADED",
                from: prevLevel,
                to: this.currentLevel,
                cost,
                isBreakthrough,
                milestone: milestonePayload,
                rewardsApplied,
                message: `升级成功：${prevLevel} → ${this.currentLevel}`
            };
        },

        // 强制将某个里程碑标记为已领取（用于恢复/避免重复）
        markMilestoneClaimed(levelNum: number) {
            if (!this._claimedMilestones.includes(levelNum)) this._claimedMilestones.push(levelNum);
        },

        // 获取 level 的 config（外部可以使用）
        getLevelConfig(levelNum: number): LevelConfig | null {
            return LEVEL_CONFIGS.find((c) => c.level === levelNum) ?? null;
        }
    }
});