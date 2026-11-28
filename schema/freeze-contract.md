# Schema 冻结契约（小纤毛宝 BbsPal · Bardet-Biedl 综合征 · 罕见病 R3 #08）

- 冻结迁移文件：`schema/0001_initial.sql`
- 全量镜像文件：`schema/schema.sql`
- SHA-256：`13c0285efe3fc16a7e820a984d6f9b63f1373596c8c56056212c42e9baca1e69`
- 冻结日期：`2026-11-28`

## 不可变契约

1. `0001_initial.sql` 冻结后禁止原地修改，后续变更只能新增 `0002_*.sql` 增量迁移。
2. `schema/schema.sql` 必须与 `schema/0001_initial.sql` 保持逐字节一致。
3. 全库 25 张表严禁出现任何判读类、推算类或入选资格类列名；BBS1–BBS22 基因分型、Beales/ERN 2024 临床特征、视网膜与肾脏超声结论仅原话照录，10 项共病筛查矩阵严格采用四档纯流程词表（未安排 / 已预约 / 已做·结果待核 / 已核对）。
4. 所有私密敏感表均带 `is_private` 字段（`feelings_logs` 缺省为 `1`），看板摘要 / 复诊导出 / AI 对话上下文三出口共享 `lib/privacy.mjs` 强制隔离。
