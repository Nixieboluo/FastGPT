export const UsageTableName = 'usages';

export type UsageOceanBaseRow = {
  _id: string;
  usage_category: string | null;
  usage_scene: string | null;
  source_channel: string | null;
  related_object_type: string | null;
  related_object_id: string | null;
  related_object_name: string | null;
  total_tokens: number | null;
  team_id: string | null;
  tmb_id: string | null;
  source: string | null;
  app_name: string | null;
  total_points: string | number | null;
  time: Date;
  created_at: Date | null;
  app_id: string | null;
  skill_id: string | null;
  dataset_id: string | null;
  training_collection_id: string | null;
  list_json: unknown;
  version: number;
  explicit_null_mask: string | number;
};

export type UsageDatabase = {
  usages: UsageOceanBaseRow;
};

/**
 * Usage 表的 OceanBase（MySQL 兼容模式）原生建表 DDL。
 *
 * 保留 `list_json` 只读兼容历史内嵌明细与 `version` 乐观锁计数器，
 * 显式声明 `utf8mb4_bin` 排序并配置团队明细/看板/全局账单复合索引（前缀 `fg_`）。
 */
export const USAGE_OCEANBASE_DDL = `CREATE TABLE IF NOT EXISTS \`usages\` (
  \`_id\` VARCHAR(24) NOT NULL,
  \`team_id\` VARCHAR(24) NULL,
  \`tmb_id\` VARCHAR(24) NULL,
  \`source\` VARCHAR(64) NULL,
  \`app_name\` MEDIUMTEXT NULL,
  \`total_points\` DOUBLE NULL,
  \`time\` DATETIME(3) NOT NULL,
  \`created_at\` DATETIME(3) NULL,
  \`app_id\` VARCHAR(24) NULL,
  \`skill_id\` VARCHAR(24) NULL,
  \`dataset_id\` VARCHAR(24) NULL,
  \`training_collection_id\` VARCHAR(24) NULL,
  \`list_json\` JSON NULL,
  \`version\` INT NOT NULL DEFAULT 0,
  \`explicit_null_mask\` BIGINT NOT NULL DEFAULT 0,
  \`usage_category\` VARCHAR(32) NULL,
  \`usage_scene\` VARCHAR(32) NULL,
  \`source_channel\` VARCHAR(64) NULL,
  \`related_object_type\` VARCHAR(24) NULL,
  \`related_object_id\` MEDIUMTEXT NULL,
  \`related_object_name\` MEDIUMTEXT NULL,
  \`total_tokens\` DOUBLE NULL,
  PRIMARY KEY (\`_id\`),
  KEY \`fg_usages_team_tmb_src_time\` (\`team_id\`, \`tmb_id\`, \`source\`, \`time\`, \`_id\`),
  KEY \`fg_usages_team_time_id\` (\`team_id\`, \`time\`, \`_id\`),
  KEY \`fg_usages_time_id\` (\`time\`, \`_id\`)
) DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;`;
