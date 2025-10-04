/**
 * 防抖函数：在事件触发 n 毫秒后才执行，如果在这段时间内又触发了，重新计时。
 * @param fn 要执行的函数
 * @param delay 延迟毫秒数（默认 300ms）
 * @param immediate 是否在第一次触发时立即执行一次（默认 false）
 */
export function debounce<T extends (...args: any[]) => void>(
    fn: T,
    delay = 300,
    immediate = false
): (...args: Parameters<T>) => void {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let called = false;

    return function (this: ThisParameterType<T>, ...args: Parameters<T>) {
        const context = this;

        if (timer) clearTimeout(timer);

        if (immediate && !called) {
            fn.apply(context, args);
            called = true;
        }

        timer = setTimeout(() => {
            if (!immediate) fn.apply(context, args);
            called = false;
            timer = null;
        }, delay);
    };
}
