# AFR.md

<!-- afr:generated:begin -->

> 等级：L1（基本可用）｜评分：通过 9／适用 68（13.2%）

本轮定级：L1。L2 必过项 2/7 未全部通过（未通过：L2-BASE-CONTEXT-002、L2-REQ-MANAGED-001、L2-DESIGN-ARCH-001、L2-DESIGN-DECISION-001、L2-DESIGN-API-001），L2 通过率 8/24=33.3%，未晋级。L3/L4 因连续晋级前置不满足而未评估。

| 规则／维度 | 检查方式 | 判定证据 | 是否通过 | 人工补充／纠正 |
| --- | --- | --- | --- | --- |
| L2-BASE-CONTEXT-001 · AGENTS.md 精简、准确、完备 · 通用基础/上下文文档 | S；实际 not_run,rule_static | C1 通过（AGENTS.md 存在（4558 字节））；C2 通过（AGENTS.md 4558 字节 < 16KB（16384 字节））；C3 跳过(TODO)（草案 revision627 明确标记该细则为todo）；C4 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 通过 |  |
| L2-BASE-CONTEXT-002 · 具备 README，内容和结构合理 · 通用基础/上下文文档 | S；实际 ai_static,not_run,rule_static | C1 通过（README.md 存在）；C2 通过（README 含「目录」章节并给出 src/tests 目录树；仓库无 submodule，无需 submodule 说明）；C3 不通过（README 覆盖环境准备（Node 18+、npm 命令）与运行（npm start/Docker），但缺少 git clone 步骤，未形成从 clone 到运行的完整开发路径）；C4 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 不通过 |  |
| L2-REQ-MANAGED-001 · 在 workitems 中纳管 PRD · 需求/需求纳管 | S；实际 not_run,rule_static | C1 不通过（仓库无 workitems/ 目录，无 PRD 文件；受管需求与 PRD 关联缺失）；C2 跳过(TODO)（草案 revision627 明确标记该细则为todo）；C3 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 不通过 |  |
| L2-DESIGN-ARCH-001 · 架构和职责说明 · 设计/架构与职责 | S；实际 not_run,rule_static | C1 不通过（无 architecture 目录或架构说明文档）；C2 不通过（architecture 中无目录树（README 的目录树不属于 architecture 产物））；C3 不通过（无模块职责说明文档）；C4 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 不通过 |  |
| L2-DESIGN-DECISION-001 · 决策记录 · 设计/架构与职责 | S；实际 rule_static | C1 不通过（无需求技术方案评审记录（无 docs/决策记录/ADR））；C2 不通过（无技术方案评审记录，故无决策结论）；C3 不通过（无决策逻辑记录） | 不通过 |  |
| L2-DESIGN-OWNER-001 · OWNER 清晰 · 设计/架构与职责 | S；实际 external,not_run,rule_static | C1 不通过（无 CODEOWNERS / OWNER 文件（GitHub API 查询 CODEOWNERS 返回 404））；C2 不通过（无 Owner 规则，未覆盖受管文件）；C3 不通过（无知识库文档，无文档 maintainer）；C4 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 不通过 |  |
| L2-DESIGN-RULES-001 · rules 明确 · 设计/架构与职责 | S；实际 rule_static | C1 不通过（无 rules/ 目录，约束规范未集中管理）；C2 不通过（无 rules 之外的规范及引用核验对象（仅 AGENTS.md/README 的约定，未形成集中约束规范））；C3 不通过（未引用 common-library-ai，也未记录适用范围与差异） | 不通过 |  |
| L2-DESIGN-API-001 · 具备完善的 OpenAPI 设计规范及对应的接口定义校验、CI 检查和评审机制 · 设计/接口与数据结构 | S；实际 not_run,rule_static | C1 不通过（无 rules/OpenAPI 设计规范（前端仓库未定义接口规范））；C2 不通过（.github/workflows/ci.yml 仅 lint/test/end-to-end，无 OpenAPI 接口定义检查）；C3 不通过（未绑定接口定义校验工具）；C4 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 不通过 |  |
| L2-CODE-ENV-001 · 标准开发命令可发现、可执行 · 编码/环境、构建与依赖 | S/D；实际 ai_static,not_run,rule_static | C1 通过（npm ci 在 AGENTS.md「常用命令」中可发现）；C2 通过（README「Docker」章节记录 docker build -t crm-web .（源码无构建步骤，镜像构建为构建入口））；C3 通过（npm run lint 在 AGENTS.md/README 可发现）；C4 通过（npm test 在 AGENTS.md/README 可发现）；C5 通过（npm run e2e / dagger call end-to-end 为验证入口，可发现）；C6 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 通过 |  |
| L2-CODE-ENV-002 · 开发环境可一键初始化 · 编码/环境、构建与依赖 | S/D；实际 ai_static,not_run,rule_static | C1 通过（文档给出 npm ci / npm install 作为依赖安装初始化命令）；C2 通过（npm ci 完成 devDependencies（eslint、Playwright）安装；E2E 浏览器二进制需额外 npx playwright install chromi）；C3 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 通过 |  |
| L2-CODE-ENV-003 · 依赖锁文件完整，依赖版本可复现 · 编码/环境、构建与依赖 | S/D；实际 rule_static | C1 通过（package.json 直接依赖使用精确版本，package-lock.json 存在）；C2 通过（package-lock.json（lockfileVersion 3）固定间接依赖及 integrity 哈希）；C3 通过（本地与 CI 均通过 npm ci（.dagger main.py 与 ci.yml 的 lint job 使用 npm ci）安装一致依赖） | 通过 |  |
| L2-CODE-ENV-004 · 工具链版本有明确基线 · 编码/环境、构建与依赖 | S/D；实际 not_run | C1 跳过(TODO)（草案 revision627 将该检查项标为todo）；C2 跳过(TODO)（草案 revision627 将该检查项标为todo） | 跳过(TODO) |  |
| L2-CODE-STATIC-001 · 代码规范有有效检查 · 编码/静态检查 | S/D；实际 rule_static | C1 不通过（无代码格式化工具（无 prettier 等），仅 eslint）；C2 通过（eslint 配置覆盖 src/**/*.js、tests、e2e 及配置文件）；C3 不通过（无命名检查规则/工具）；C4 不通过（纯 JavaScript 无类型系统，无类型检查工具） | 不通过 |  |
| L2-CODE-STATIC-002 · 忽略规则覆盖敏感文件、环境和构建产物 · 编码/静态检查 | S；实际 ai_static,rule_static | C1 通过（.gitignore 忽略 .env（敏感环境文件））；C2 通过（.gitignore 忽略 node_modules/、dist/、test-results/、playwright-report/ 等构建/运行产物）；C3 通过（忽略规则与 Node/Playwright 技术栈及实际目录匹配） | 通过 |  |
| L2-CODE-SECURITY-001 · 密钥泄露检测 · 编码/静态检查 | S；实际 rule_static | C1 通过（全仓库文件未发现明文密钥/令牌特征；src/config.js 仅默认后端地址，无凭据） | 通过 |  |
| L2-CODE-MERGE-001 · 具备完善的保护分支与合入准入规范及对应的平台检查 · 编码/合入与评审 | D；实际 ai_static,external | C1 通过（AGENTS.md 约定「在分支上开发并提 PR，不要直接推 main」为保护分支规范）；C2 通过（AGENTS.md「提交前必须通过」记录 lint/test/E2E 合入准入条件）；C3 不通过（GitHub main 分支未启用保护（gh api branches/main/protection 返回 404 Branch not protected）） | 不通过 |  |
| L2-TEST-EFFECT-001 · 测试用例 · 测试/测试有效性 | unspecified；实际 not_run,rule_static | C1 通过（tests/lib.test.js 含 4 个单元测试）；C2 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 通过 |  |
| L2-TEST-EFFECT-002 · CI 门禁 · 测试/测试有效性 | S/D；实际 not_run,rule_static | C1 通过（CI 门禁规则明确：ci.yml 三个 job（lint/test/end-to-end），AGENTS.md 记录提交前门禁）；C2 不通过（无代码质量治理规则文档（无覆盖率/质量门槛等成文规则））；C3 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 不通过 |  |
| L2-TEST-EFFECT-003 · UT 测试覆盖率 · 测试/测试有效性 | D；实际 external,rule_static | C1 不适用（检查项为 Go 单元测试编写规范；本仓库为 JavaScript 前端，无 Go 代码）；C2 通过（CI test job 运行 dagger call test -> npm test（单元测试检查））；C3 通过（npm test 使用 node:test，输出可判定的通过/失败结果；CI 历史运行有 success/failure 结论） | 通过 |  |
| L2-TEST-EFFECT-004 · e2e 测试覆盖率 · 测试/测试有效性 | D；实际 not_run | C1 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 跳过(TODO) |  |
| L2-TEST-EXEC-001 · 测试环境 · 测试/测试可执行性 | S；实际 not_run | C1 跳过(TODO)（草案 revision627 将测试环境整项标为todo）；C2 跳过(TODO)（草案 revision627 将测试环境整项标为todo） | 跳过(TODO) |  |
| L2-TEST-EXEC-002 · 研发测试环境完整度 · 测试/测试可执行性 | D；实际 not_run | C1 跳过(TODO)（草案 revision627 将研发测试环境完整度整项标为todo）；C2 跳过(TODO)（草案 revision627 将研发测试环境完整度整项标为todo）；C3 跳过(TODO)（草案 revision627 将研发测试环境完整度整项标为todo） | 跳过(TODO) |  |
| L2-RELEASE-AUTO-001 · 发布自动化 · 发布/发布自动化 | S/D；实际 rule_static | C1 不通过（无自动化构建发布流水线；CI 仅 lint/test/e2e（构建用于测试），无发布/部署自动化）；C2 不通过（无 tag/GitOps/发布触发机制；ci.yml 仅 pull_request 与 push main 触发 CI，无发布触发） | 不通过 |  |
| L2-RELEASE-AUTO-002 · 发布说明自动化 · 发布/发布自动化 | S/D；实际 rule_static | C1 不通过（无自动生成变更日志/发布说明机制） | 不通过 |  |
| L2-RELEASE-AUTO-003 · 版本约束 · 发布/发布自动化 | S/D；实际 ai_static,external | C1 不通过（无版本管理规范（无版本化/tag 方案，仓库无 tag））；C2 通过（AGENTS.md 记录分支管理约定（分支开发+PR，不直推 main））；C3 不通过（无分支和 Tag 检查（无 tag，main 分支无保护）） | 不通过 |  |
| L2-RELEASE-GRAY-001 · 特性开关 · 发布/灰度与准出 | S/D；实际 rule_static | C1 不通过（无特性开关机制）；C2 不通过（无逐步开放机制） | 不通过 |  |
| L2-RELEASE-GRAY-002 · 渐进式发布 · 发布/灰度与准出 | S/D；实际 not_run | C1 跳过(TODO)（草案 revision627 明确标记该细则为todo）；C2 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 跳过(TODO) |  |
| L2-RELEASE-GRAY-003 · 准出评审报告 · 发布/灰度与准出 | S；实际 rule_static | C1 不通过（无准出评审报告）；C2 不通过（无测试报告（准出评审报告缺失））；C3 不通过（无交付件列表）；C4 不通过（无特性开关与操作指导）；C5 不通过（无回滚策略与指导） | 不通过 |  |
| L2-OPS-OBS-001 · 日志规范 · 运维/可观测性 | S/D；实际 not_run,rule_static | C1 跳过(TODO)（草案 revision627 明确标记该细则为todo）；C2 不通过（无研发日志规范（无脱敏/结构化日志规范，未引用 common-library-ai））；C3 跳过(TODO)（草案 revision627 明确标记该细则为todo） | 不通过 |  |
| L3-BASE-CONTEXT-001 · 文档自动保鲜 · 通用基础/上下文文档 | S；实际 rule_static | C1 不通过（AGENTS.md 无归档并更新到 architecture 的说明或专属 Skill）；C2 不通过（流水线无自动归档更新流程） | 不通过 |  |
| L3-BASE-CONTEXT-002 · 文档结构 AI 易读，信息全面准确 · 通用基础/上下文文档 | S；实际 rule_static | C1 不通过（无 docs/**/*.md Front Matter 文档树（仅根目录 AGENTS.md/README））；C2 不通过（无 architecture/archive 文档，无法抽样核验业务知识一致性） | 不通过 |  |
| L3-BASE-SKILL-001 · 设计、编码、测试等环节的 Skills · 通用基础/规则与 Skill | S；实际 rule_static | C1 不通过（仓库无 skills/**/SKILL.md（设计/编码/测试环节 Skill 缺失）） | 不通过 |  |
| L3-BASE-BOUNDARY-001 · Agent 边界清晰，有标准升级流程 · 通用基础/Agent 边界 | S；实际 ai_static,rule_static | C1 不通过（AGENTS.md 有部分约定但无成文的 Agent 操作红线/禁止（MUST NOT）与例外条件）；C2 不通过（无越界审核/升级流程） | 不通过 |  |
| L3-REQ-MANAGED-001 · 具备 PRD 准出规范 · 需求/需求纳管 | S；实际 rule_static | C1 不通过（无 PRD 评审准出规范（无 docs/rules 或 Skill）） | 不通过 |  |
| L3-REQ-MANAGED-002 · 用仓库内 Issue 纳管 oncall 和工单问题 · 需求/需求纳管 | S；实际 external,rule_static | C1 不通过（无 ISSUE_TEMPLATE/issue 纳管流程声明（无 owner/ddl 字段模板））；C2 不通过（GitHub 仓库 issues 为空（0 条），无 oncall/工单/测试遗留问题纳管记录） | 不通过 |  |
| L3-REQ-ACCEPTANCE-001 · 具备 Spec 模板 · 需求/验收标准 | S；实际 rule_static | C1 不通过（无 Spec 模板及撰写说明） | 不通过 |  |
| L3-DESIGN-API-001 · API 接口以机器格式定义 · 设计/接口与数据结构 | S/D；实际 rule_static | C1 不通过（无 .proto/.thrift/openapi 定义（前端仓库未以机器格式定义接口））；C2 不通过（无接口代码/文档/SDK 自动生成链路） | 不通过 |  |
| L3-DESIGN-API-002 · 数据库 Schema as Code · 设计/接口与数据结构 | S；实际 rule_static | C1 不适用（前端仓库无数据库；Schema as Code 不适用（数据库在 devops-test-server 后端仓库））；C2 不适用（无数据库，数据库 setup/版本升级不适用） | 不适用 |  |
| L3-DESIGN-API-003 · 威胁模型 · 设计/接口与数据结构 | S；实际 rule_static | C1 不通过（无威胁模型文档（无 docs/**/threat/security 文档））；C2 不通过（无威胁模型内容） | 不通过 |  |
| L3-CODE-ENV-001 · 无用依赖可识别、可清理 · 编码/环境、构建与依赖 | S/D；实际 rule_static | C1 不通过（无未使用依赖检测（无 depcheck/deptry/go mod tidy）） | 不通过 |  |
| L3-CODE-ENV-002 · 依赖引入规范及可靠性准入 · 编码/环境、构建与依赖 | S/D；实际 rule_static | C1 不通过（无依赖引入规范及可靠性测试/准入检查）；C2 不通过（前端通过 fetch 调用外部后端服务，但无熔断（gobreaker/resilience4j/circuit breaker）） | 不通过 |  |
| L4-CODE-ENV-001 · 构建性能可跟踪 · 编码/环境、构建与依赖 | S/D；实际 not_run,rule_static | C1 不通过（无构建缓存/耗时指标/性能监控配置（Dagger 隐式层缓存非构建耗时指标））；C2 未知（无近 90 天构建性能运行数据） | 不通过 |  |
| L4-CODE-ENV-002 · 依赖体积与引入成本受控 · 编码/环境、构建与依赖 | S/D；实际 rule_static | C1 不适用（非打包应用（无构建/打包步骤，静态站点），依赖体积检查不适用）；C2 不适用（非打包应用，无依赖体积运行数据要求） | 不适用 |  |
| L4-CODE-ENV-003 · 依赖自动更新 · 编码/环境、构建与依赖 | S/D；实际 not_run,rule_static | C1 不通过（无 dependabot/renovate 漏洞依赖自动检测更新）；C2 未知（无近 90 天漏洞检出更新记录） | 不通过 |  |
| L3-CODE-STATIC-001 · 类型与接口契约可检查 · 编码/静态检查 | S/D；实际 ai_static,rule_static | C1 不通过（纯 JS 无类型检查（无 tsc/mypy/typecheck））；C2 不通过（无契约测试/高风险数据边界运行时校验补充（仅有 validateCustomer 基础校验，无契约测试）） | 不通过 |  |
| L3-CODE-STATIC-002 · 圈复杂度检查 · 编码/静态检查 | S/D；实际 rule_static | C1 不通过（无圈复杂度分析（无 gocyclo/eslint complexity/sonar）） | 不通过 |  |
| L3-CODE-STATIC-003 · 大文件拦截 · 编码/静态检查 | S；实际 rule_static | C1 不通过（无大文件拦截/Git LFS（无 pre-commit-check/gitattributes）） | 不通过 |  |
| L3-CODE-STATIC-004 · N+1 查询检测 · 编码/静态检查 | S/D；实际 rule_static | C1 不适用（不涉及数据库，N+1 检测不适用（细则明确不涉及数据库时可不适用）） | 不适用 |  |
| L3-CODE-STATIC-005 · 按改动路径和单文件提供定向检查与验证入口 · 编码/静态检查 | S；实际 rule_static | C1 不通过（无 engineering/manifest.yaml 或 .agentnative/manifest.yaml 的 change_scopes 定向检查入口）；C2 不通过（无范围不明时回退完整检查的声明） | 不通过 |  |
| L4-CODE-STATIC-001 · 无用代码检测 · 编码/静态检查 | S/D；实际 not_run,rule_static | C1 不通过（无未使用代码检测（vulture/knip/staticcheck/unused））；C2 未知（无近 90 天检测运行数据） | 不通过 |  |
| L4-CODE-STATIC-002 · 重复代码检测 · 编码/静态检查 | S/D；实际 not_run,rule_static | C1 不通过（无重复代码检测（jscpd/cpd/sonar））；C2 未知（无近 90 天检测运行数据） | 不通过 |  |
| L4-CODE-STATIC-003 · 客户个人信息处理 · 编码/静态检查 | S；实际 ai_static,not_run | C1 不通过（无客户个人信息（PII）防泄漏措施（前端处理姓名/邮箱/电话，仅 escapeHtml 防 XSS，无 PII 专项措施））；C2 未知（无近 90 天防泄漏检查数据） | 不通过 |  |
| L4-CODE-STATIC-004 · 导出检查 · 编码/静态检查 | S；实际 not_run,rule_static | C1 不通过（无导出边界检查（非 Go 无 internal 包，eslint recommended 无导出边界检查））；C2 未知（无近 90 天导出检查运行数据） | 不通过 |  |
| L3-CODE-MERGE-001 · 评审标准明确、意见可验证 · 编码/合入与评审 | S；实际 rule_static | C1 不通过（无 REVIEW.md（无评审适用范围/阻塞标准/报告规则）） | 不通过 |  |
| L3-CODE-MERGE-002 · 自动化 PR 评审 · 编码/合入与评审 | S/D；实际 external,rule_static | C1 不通过（无 AIME/机器人 Review 入口声明）；C2 不通过（最近 PR #12 reviews 为空，无机器人 Review；全部 PR 作者为人类账号 zoulingang） | 不通过 |  |
| L3-CODE-MERGE-003 · 存在 MR 变更契约模板 · 编码/合入与评审 | S；实际 external,rule_static | C1 不通过（无 PR/MR 变更契约模板（.github 仅有 workflows））；C2 不通过（无模板，故未覆盖行为变化/范围/非目标/缺口/验证） | 不通过 |  |
| L3-TEST-EFFECT-001 · CI 检测耗时 · 测试/测试有效性 | S/D；实际 not_run,rule_static | C1 不通过（无 CI 检查耗时阈值记录）；C2 未知（无仓库定义耗时阈值，实际 CI 耗时未对标（6-8 分钟为建议值）） | 不通过 |  |
| L3-TEST-EFFECT-002 · 不稳定测试检测 · 测试/测试有效性 | S/D；实际 rule_static | C1 不通过（无不稳定测试检测/重试/跟踪配置） | 不通过 |  |
| L3-TEST-EFFECT-003 · 测试隔离 · 测试/测试有效性 | S/D；实际 rule_static | C1 不通过（无并行/随机顺序隔离配置（无 xdist/shuffle/parallel）） | 不通过 |  |
| L3-TEST-EFFECT-004 · 安全审查和扫描 · 测试/测试有效性 | S/D；实际 rule_static | C1 不通过（无 SAST/CodeQL 自动化安全扫描） | 不通过 |  |
| L3-TEST-EFFECT-005 · 技术债跟踪 · 测试/测试有效性 | S/D；实际 rule_static | C1 不通过（无 TODO/FIXME 扫描与整改跟踪） | 不通过 |  |
| L4-TEST-EFFECT-001 · 动态安全扫描 · 测试/测试有效性 | S/D；实际 not_run,rule_static | C1 不通过（无 DAST/动态安全测试配置）；C2 未知（无近 90 天 DAST 运行数据） | 不通过 |  |
| L3-TEST-EXEC-001 · UT 测试指导落地性 · 测试/测试可执行性 | D；实际 not_run,rule_static | C1 通过（README/AGENTS.md 提供 npm test 本地单元测试命令）；C2 未知（未实际运行 npm test（默认只读检测不执行测试），无执行证据） | 未知 |  |
| L3-TEST-EXEC-002 · 环境可运行性 · 测试/测试可执行性 | D；实际 ai_static | C1 通过（README/Dagger 文档提供依赖服务启动方案：dagger call end-to-end 自动拉取并启动后端+前端，或手动启动后端+前端） | 通过 |  |
| L3-RELEASE-AUTO-001 · 发布准出约束 · 发布/发布自动化 | S；实际 rule_static | C1 不通过（无发布质量和缺陷准出规则）；C2 不通过（无发布准入机制（流水线无 release/deploy 准出）） | 不通过 |  |
| L3-RELEASE-AUTO-002 · 开源版本项目检查 · 发布/发布自动化 | S/D；实际 rule_static | C1 不通过（无 LICENSE/开源发包规范（仓库公开但无 LICENSE 与开源规范））；C2 不通过（无审批/脱敏/发布检查绑定流水线） | 不通过 |  |
| L3-RELEASE-ROLLBACK-001 · 回滚自动化 · 发布/回滚 | D；实际 not_run | C1 跳过(TODO)（草案 revision627 明确标注回滚自动化暂不检测） | 跳过(TODO) |  |
| L3-OPS-OBS-001 · 分布式追踪 · 运维/可观测性 | S；实际 rule_static | C1 不通过（无分布式追踪（无 OpenTelemetry/trace_id）） | 不通过 |  |
| L3-OPS-OBS-002 · 错误跟踪 · 运维/可观测性 | S/D；实际 rule_static | C1 不通过（无错误跟踪配置/实现（无 Sentry/error context）） | 不通过 |  |
| L3-OPS-OBS-003 · 性能分析 · 运维/可观测性 | S/D；实际 rule_static | C1 不通过（无性能分析配置/入口（无 pprof/profiling）） | 不通过 |  |
| L3-OPS-OBS-004 · 告警配置 · 运维/可观测性 | D；实际 not_run,rule_static | C1 不通过（无告警规则/平台配置声明）；C2 未知（无运行平台告警证据（缺平台证据不排除）） | 不通过 |  |
| L3-OPS-OBS-005 · 可观测性 · 运维/可观测性 | D；实际 not_run,rule_static | C1 不通过（无监控看板/埋点配置（无 Grafana/dashboard/metrics））；C2 未知（无运行平台监控看板证据（缺平台证据不排除）） | 不通过 |  |
| L3-OPS-OBS-006 · 指标采集 · 运维/可观测性 | S/D；实际 rule_static | C1 不通过（无指标/遥测埋点接入（无 OpenTelemetry/prometheus/metrics）） | 不通过 |  |
| L3-OPS-INCIDENT-001 · 运维手册 · 运维/故障处置 | S；实际 rule_static | C1 不通过（无运维指导手册/runbook）；C2 不通过（无事故响应流程/SOP） | 不通过 |  |
| L3-OPS-FEEDBACK-001 · 代码质量治理 · 运维/问题回流 | D；实际 not_run,rule_static | C1 不通过（无代码质量治理机制/月度指标口径）；C2 未知（无月度指标核验及整改跟踪记录（缺记录不排除）） | 不通过 |  |
| L4-OPS-FEEDBACK-001 · 失效开关检测 · 运维/问题回流 | S；实际 not_run,rule_static | C1 不通过（无失效开关检测/生命周期规则（无特性开关））；C2 未知（无近 90 天失效开关检测数据） | 不通过 |  |
| L4-OPS-FEEDBACK-002 · 产品分析埋点 · 运维/问题回流 | D；实际 not_run,rule_static | C1 不通过（无产品分析度量/大盘/交付价值机制）；C2 未知（无近 90 天产品分析数据） | 不通过 |  |

<!-- afr:generated:end -->
