import "server-only";
type PageComponent = (props: any) => any;
/**
 * 模組頁面的 server-side 閘門（P0-8）。
 *
 * 由 `scripts/build-module-registry.mjs` 產生的 page／layout 轉接檔包住：
 * 1. 先做完整 session 驗證（不是只靠 client-side AdminSectionShell）
 * 2. 依路徑前綴檢查角色（/admin、/student、/parent、/staff）
 * 3. 非管理端頁面檢查功能模組是否已啟用
 *
 * 通過後才呼叫原本的 page／layout，因此 server component 的資料讀取
 * 不會在 client gate 之前發生。
 */
export type WithModulePageOptions = {
    /**
     * 原始頁面是 `"use client"` 元件時設為 true。
     *
     * client component 不能像一般函式直接呼叫（Next.js 會拋
     * 「Attempted to call ... from the server」），必須以 JSX 渲染，
     * 讓 Next.js 建立 client boundary；session／角色／模組閘門仍留在
     * 這個 server wrapper 先執行。
     */
    clientPage?: boolean;
};
export declare function withModulePage<T extends PageComponent>(moduleValue: string, pathname: string, Page: T, options?: WithModulePageOptions): T;
export {};
