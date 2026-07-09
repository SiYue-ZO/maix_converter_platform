// 任务状态与数据类型定义，对应后端 job.json 结构

export type JobStatus = "queued" | "running" | "success" | "failed" | "cancelled" | "unknown" | "idle";

/** 转换阶段，对应后端 job.json 的 stage 字段 */
export type JobStage =
  | "prepare_done"
  | "exporting"
  | "export_done"
  | "prebuilding"
  | "prebuild_done"
  | "pulsar2"
  | "pulsar2_done"
  | "packaging"
  | "done"
  | "cancelled";

export interface YoloProfile {
  yolo_version: string;
  task: string;
  model_type: string;
  output_names: string[];
}

export interface Job {
  job_id: string;
  status: JobStatus | string;
  model_name: string;
  target?: string;
  yolo_version: string;
  task: string;
  created_at: string;
  completed_at: string;
  error: string;
  labels_num: number | string;
  images_num: number | string;
  imgsz: [number, number] | number[];
  fast: boolean;
  input_model: string;
  input_suffix?: string;
  dataset: string;
  // 转换阶段标记（存在即代表该阶段已完成）
  prepared_dataset?: string;
  exported_onnx?: string;
  zip?: string;
  /** 当前转换阶段 */
  stage?: string;
}

export interface JobSummary {
  job_id: string;
  status: JobStatus | string;
  model_name: string;
  target?: string;
  yolo_version: string;
  labels_num: number | string;
  created_at: string;
  completed_at: string;
}

// WebSocket 推送的消息类型
export type StreamMessage =
  | { type: "job"; job: Job }
  | { type: "log"; name: string; text: string }
  | { type: "error"; message: string }
  | { type: "done"; status: string };
