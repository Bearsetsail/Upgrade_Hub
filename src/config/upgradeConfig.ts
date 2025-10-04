/**
 * Level 配置（按 GDD 表）
 * - 这里只列到 11（包含 10→11 突破），后续等级可以按规则扩展或动态计算
 */
export type LevelConfig = {
    level: number;
    tier?: string;
    upgradeCost?: number; // 升级所需 Mana（当前升级到该 level 的成本）
    maxWP?: number;
    highYieldRestore?: number; // 数值表示恢复值（GDD 中示例为百分比/数值），在 store 中保留为 number
    cumulativeMana?: number;
    milestoneReward?: {
        label: string;
        // 可执行的即时奖励（简单类型）：增加 mana / 增加 maxWP / 切换 flag 等
        addMana?: number;
        addMaxWP?: number;
        setHighYieldRestore?: number | boolean;
        unlock?: string; // 简要描述解锁的功能
    } | null;
};

export const LEVEL_CONFIGS: LevelConfig[] = [
    { level: 1, tier: "D", upgradeCost: 0,   maxWP: 100, highYieldRestore: 50, cumulativeMana: 0, milestoneReward: null },
    { level: 2, tier: "D", upgradeCost: 10,  maxWP: 110, highYieldRestore: 55, cumulativeMana: 10, milestoneReward: { label: "解锁：代谢评分", unlock: "MetabolismScore" } },
    { level: 3, tier: "D", upgradeCost: 15,  maxWP: 120, highYieldRestore: 60, cumulativeMana: 25, milestoneReward: null },
    { level: 4, tier: "D", upgradeCost: 20,  maxWP: 130, highYieldRestore: 65, cumulativeMana: 45, milestoneReward: null },
    { level: 5, tier: "D", upgradeCost: 30,  maxWP: 140, highYieldRestore: 70, cumulativeMana: 75, milestoneReward: { label: "+50 Mana", addMana: 50 } },
    { level: 6, tier: "D", upgradeCost: 40,  maxWP: 150, highYieldRestore: 75, cumulativeMana: 115, milestoneReward: null },
    { level: 7, tier: "D", upgradeCost: 50,  maxWP: 160, highYieldRestore: 80, cumulativeMana: 165, milestoneReward: { label: "解锁：T盘分析", unlock: "TPlateAnalysis" } },
    { level: 8, tier: "D", upgradeCost: 65,  maxWP: 170, highYieldRestore: 85, cumulativeMana: 230, milestoneReward: null },
    { level: 9, tier: "D", upgradeCost: 80,  maxWP: 180, highYieldRestore: 90, cumulativeMana: 310, milestoneReward: null },
    { level: 10,tier: "D", upgradeCost: 100, maxWP: 190, highYieldRestore: 95, cumulativeMana: 410, milestoneReward: null },
    // 突破 10 -> 11 （BREAKTHROUGH）: cost 125, new maxWP 220, restore 110, cumulative 535, reward +30 Max WP, +15 Restore
    { level: 11,tier: "BREAKTHROUGH", upgradeCost: 125, maxWP: 220, highYieldRestore: 110, cumulativeMana: 535, milestoneReward: { label: "BREAKTHROUGH Reward", addMaxWP: 30, setHighYieldRestore: 15 } },
];