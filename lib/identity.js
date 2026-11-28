/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（Bardet-Biedl 综合征 · 小纤毛宝 BbsPal · R3 #08）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（bbs-main）。
 * `API_PREFIX` 必须为包名 slug（bbs-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'bbs-main'
export const PACKAGE_NAME = '@xyb-community/bbs-workbench'
export const API_PREFIX = 'bbs'
export const HOME_DIR = 'bbs'
export const DB_FILE = 'bbs_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7868
