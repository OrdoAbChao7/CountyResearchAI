import { useState } from "react";
import type { FormEvent } from "react";
import type { ResearchContract } from "../api";
import { ILLUSTRATIONS } from "../assets/illustrations";

interface Props {
  busy: boolean;
  error: string;
  onCreate: (contract: ResearchContract) => void;
}

const MODE_OPTIONS = [
  {
    value: "snapshot",
    title: "产业现状快照",
    caption: "核验当前产值、龙头企业与政策",
    art: ILLUSTRATIONS.modeSnapshot,
  },
  {
    value: "rise-fall",
    title: "产业兴衰规律",
    caption: "追踪周期拐点与竞争结构变迁",
    art: ILLUSTRATIONS.modeRiseFall,
  },
  {
    value: "long-history",
    title: "长周期兴衰史",
    caption: "跨多年档案梳理县域产业脉络",
    art: ILLUSTRATIONS.modeLongHistory,
  },
] as const;

export function TaskForm({ busy, error, onCreate }: Props) {
  const [objective, setObjective] = useState(
    "评估安吉县 2024 年竹产业发展现状与财政贡献",
  );
  const [regions, setRegions] = useState("安吉县");
  const [focus, setFocus] = useState("竹产业");
  const [mode, setMode] = useState("snapshot");
  const [questions, setQuestions] = useState(
    "2024 年安吉县竹产业总产值是多少？\n安吉县竹产业有哪些龙头企业和产业集群？\n安吉县针对竹产业出台了哪些政策？",
  );
  const [start, setStart] = useState("2024-01-01");
  const [end, setEnd] = useState("2024-12-31");
  const [maxSteps, setMaxSteps] = useState(8);
  const [maxSearch, setMaxSearch] = useState(12);
  const [deadline, setDeadline] = useState(300);
  const [maxDocuments, setMaxDocuments] = useState(10);
  const [minSources, setMinSources] = useState(1);
  const [minSupported, setMinSupported] = useState(1);
  const [deepResearch, setDeepResearch] = useState(true);
  const [localError, setLocalError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const regionList = regions
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    if (!objective.trim() || regionList.length === 0) {
      setLocalError("研究目标与地区不能为空。");
      return;
    }
    setLocalError("");
    const contract: ResearchContract = {
      objective: objective.trim(),
      regions: regionList,
      date_window: { start: start || null, end: end || null },
      required_questions: questions
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      evidence_thresholds: {
        min_independent_sources: Number(minSources),
        min_supported_claims: Number(minSupported),
        min_supported_ratio: 0,
        evidence_requirement: "",
      },
      budget: {
        max_steps: Number(maxSteps),
        max_search_calls: Number(maxSearch),
        max_tokens: 0,
        max_cost: 0,
        deadline_seconds: Number(deadline),
        max_documents: Number(maxDocuments),
      },
      requested_output: {
        format: "decision_brief",
        language: "zh",
        include_evidence_appendix: true,
        max_words: 0,
      },
      domain_adapter: "county_industry",
      mode,
      research_focus: focus.trim(),
      options: { deep_research: deepResearch },
    };
    onCreate(contract);
  }

  const message = localError || error;

  return (
    <form className="task-form" onSubmit={submit}>
      <div className="form-header">
        <h3>新建研究任务</h3>
        <span className="muted small">结构化契约</span>
      </div>

      <label>
        研究目标
        <textarea
          value={objective}
          onChange={(event) => setObjective(event.target.value)}
          rows={2}
        />
      </label>

      <div className="grid-2">
        <label>
          地区（逗号分隔）
          <input
            value={regions}
            onChange={(event) => setRegions(event.target.value)}
          />
        </label>
        <label>
          研究方向（可选）
          <input
            value={focus}
            placeholder="留空则自动识别"
            onChange={(event) => setFocus(event.target.value)}
          />
        </label>
      </div>

      <div className="mode-picker-field">
        <span id="research-mode-label" className="field-label-text">
          研究模式
        </span>
        <div
          className="mode-card-grid"
          role="radiogroup"
          aria-labelledby="research-mode-label"
        >
          {MODE_OPTIONS.map((option) => {
            const active = mode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                className={`mode-card ${active ? "active" : ""}`}
                onClick={() => setMode(option.value)}
              >
                <span className="mode-card-thumb" aria-hidden="true">
                  <img
                    src={option.art.src}
                    width={option.art.width}
                    height={option.art.height}
                    alt=""
                    decoding="sync"
                  />
                </span>
                <span className="mode-card-body">
                  <strong>{option.title}</strong>
                  <small>{option.caption}</small>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid-2">
        <label>
          起始日期
          <input
            type="date"
            value={start}
            onChange={(event) => setStart(event.target.value)}
          />
        </label>
        <label>
          结束日期
          <input
            type="date"
            value={end}
            onChange={(event) => setEnd(event.target.value)}
          />
        </label>
      </div>

      <label className="checkbox-field form-toggle">
        <input
          type="checkbox"
          checked={deepResearch}
          onChange={(event) => setDeepResearch(event.target.checked)}
        />
        启用深度研究（问题树、证据图谱、反思与缺口）
      </label>

      <label>
        必答问题（每行一个）
        <textarea
          value={questions}
          onChange={(event) => setQuestions(event.target.value)}
          rows={3}
        />
      </label>

      <fieldset>
        <legend>预算与证据门槛</legend>
        <div className="grid-3">
          <label>
            最大步骤
            <input
              type="number"
              min={1}
              max={50}
              value={maxSteps}
              onChange={(event) => setMaxSteps(Number(event.target.value))}
            />
          </label>
          <label>
            最大搜索调用
            <input
              type="number"
              min={0}
              max={100}
              value={maxSearch}
              onChange={(event) => setMaxSearch(Number(event.target.value))}
            />
          </label>
          <label>
            截止秒数
            <input
              type="number"
              min={0}
              value={deadline}
              onChange={(event) => setDeadline(Number(event.target.value))}
            />
          </label>
          <label>
            最大文档数
            <input
              type="number"
              min={0}
              max={500}
              value={maxDocuments}
              onChange={(event) => setMaxDocuments(Number(event.target.value))}
            />
          </label>
          <label>
            最少独立来源
            <input
              type="number"
              min={0}
              value={minSources}
              onChange={(event) => setMinSources(Number(event.target.value))}
            />
          </label>
          <label>
            最少支持结论
            <input
              type="number"
              min={0}
              value={minSupported}
              onChange={(event) => setMinSupported(Number(event.target.value))}
            />
          </label>
        </div>
      </fieldset>

      <p className="hint">
        未配置 Provider 密钥时任务以 MOCK 模式运行，只验证管线与证据链，不代表真实检索质量。
      </p>
      {message ? <p className="error-text">{message}</p> : null}
      <div className="form-submit-row">
        <button type="submit" disabled={busy}>
          {busy ? "提交中…" : "开始研究"}
        </button>
      </div>
    </form>
  );
}
