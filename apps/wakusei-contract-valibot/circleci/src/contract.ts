import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BundleDiffSchema,
  ClaimResponseSchema,
  ComponentSchema,
  ContextCreatedSchema,
  ContextListSchema,
  ContextProjectRestrictionsListSchema,
  ContextSchema,
  CreateExporterRequestSchema,
  CreateWebhookRequestSchema,
  DecisionLogSchema,
  DecisionSchema,
  DecisionSettingsSchema,
  DeleteContextResponseSchema,
  DeleteEnvVarSchema,
  EnvVarListSchema,
  EnvironmentSchema,
  ExporterListSchema,
  ExporterSchema,
  GetJobResponseSchema,
  GetUsageExportJobStatusSchema,
  GroupSchema,
  GroupsSchema,
  JSONDurationSchema,
  PaginatedComponentListSchema,
  PaginatedComponentVersionListSchema,
  PaginatedEnvironmentListSchema,
  PipelineDefinitionDeletedSchema,
  PipelineDefinitionListSchema,
  PipelineDefinitionSchema,
  PipelineNotTriggeredResponseSchema,
  PipelineValuesSchema,
  PolicyBundleSchema,
  PolicySchema,
  ProjectSettingsSchema,
  RestrictionCreatedSchema,
  RestrictionDeletedSchema,
  RollbackProjectResponseSchema,
  TriggerDeletedSchema,
  TriggerEventPresetSchema,
  TriggerListSchema,
  TriggerSchema,
  UpdateEnvVarSchema,
  UsageExportJobSchema,
  WebhookDeletedSchema,
  WebhookListSchema,
  WebhookSchema,
  WorkflowSchema,
} from './components'

export const contract = {
  getInsightsPagesProjectSlugSummary: oc
    .route({
      method: 'GET',
      path: '/insights/pages/{project-slug}/summary',
      tags: ['Insights'],
      summary: "Get summary metrics and trends for a project across it's workflows and branches",
      description:
        'Get summary metrics and trends for a project at workflow and branch level.\n             Workflow runs going back at most 90 days are included in the aggregation window.\n             Trends are only supported upto last 30 days.\n             Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      successDescription: 'Aggregated summary metrics and trends by workflow and branches',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'reporting-window': v.optional(
          v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
        ),
        branches: v.optional(v.object({})),
        'workflow-names': v.optional(v.object({})),
      }),
    )
    .output(
      v.partial(
        v.object({
          org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
          project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
          project_data: v.pipe(
            v.object({
              metrics: v.pipe(
                v.object({
                  total_runs: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description(
                      'The total number of runs, including runs that are still on-hold or running.',
                    ),
                  ),
                  total_duration_secs: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description('Total duration, in seconds.'),
                  ),
                  total_credits_used: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description(
                      'The total credits consumed over the current timeseries interval.',
                    ),
                  ),
                  success_rate: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  throughput: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The average number of runs per day.'),
                  ),
                }),
                v.description(
                  'Metrics aggregated across all workflows and branches for a project.',
                ),
              ),
              trends: v.pipe(
                v.object({
                  total_runs: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for total number of runs.'),
                  ),
                  total_duration_secs: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Trend value for total duration.'),
                  ),
                  total_credits_used: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for total credits consumed.'),
                  ),
                  success_rate: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for the success rate.'),
                  ),
                  throughput: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Trend value for the average number of runs per day.'),
                  ),
                }),
                v.description(
                  'Metric trends aggregated across all workflows and branches for a project.',
                ),
              ),
            }),
            v.description('Metrics and trends data aggregated for a given project.'),
          ),
          project_workflow_data: v.pipe(
            v.array(
              v.object({
                workflow_name: v.pipe(
                  v.string(),
                  v.description('The name of the workflow.'),
                  v.metadata({ examples: ['build-and-test'] }),
                ),
                metrics: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total credits consumed over the current timeseries interval.',
                      ),
                    ),
                    p95_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The 95th percentile duration among a group of workflow runs.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    ),
                    success_rate: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                  v.description('Metrics aggregated across a workflow or branchfor a project.'),
                ),
                trends: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total credits consumed.'),
                    ),
                    p95_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The 95th percentile duration among a group of workflow runs.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total number of runs.'),
                    ),
                    success_rate: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for the success rate.'),
                    ),
                  }),
                  v.description('Trends aggregated across a workflow or branch for a project.'),
                ),
              }),
            ),
            v.description('A list of metrics and trends data for workflows for a given project.'),
          ),
          project_workflow_branch_data: v.pipe(
            v.array(
              v.object({
                workflow_name: v.pipe(
                  v.string(),
                  v.description('The name of the workflow.'),
                  v.metadata({ examples: ['build-and-test'] }),
                ),
                branch: v.pipe(
                  v.string(),
                  v.description("The VCS branch of a workflow's trigger."),
                  v.metadata({ examples: ['main'] }),
                ),
                metrics: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total credits consumed over the current timeseries interval.',
                      ),
                    ),
                    p95_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The 95th percentile duration among a group of workflow runs.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    ),
                    success_rate: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                  v.description('Metrics aggregated across a workflow or branchfor a project.'),
                ),
                trends: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total credits consumed.'),
                    ),
                    p95_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The 95th percentile duration among a group of workflow runs.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total number of runs.'),
                    ),
                    success_rate: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for the success rate.'),
                    ),
                  }),
                  v.description('Trends aggregated across a workflow or branch for a project.'),
                ),
              }),
            ),
            v.description('A list of metrics and trends data for branches for a given project.'),
          ),
          all_branches: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description("The VCS branch of a workflow's trigger."),
                v.metadata({ examples: ['main'] }),
              ),
            ),
            v.description('A list of all the branches for a given project.'),
          ),
          all_workflows: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('The name of the workflow.'),
                v.metadata({ examples: ['build-and-test'] }),
              ),
            ),
            v.description('A list of all the workflows for a given project.'),
          ),
        }),
      ),
    ),
  postInsightsPagesProjectSlugSummary: oc
    .route({
      method: 'POST',
      path: '/insights/pages/{project-slug}/summary',
      tags: ['Insights'],
      summary:
        'Get summary metrics and trends for a project across its workflows and branches, with the filters in the request body',
      description:
        'Same as getProjectWorkflowsPageData, but takes reporting-window, branches and workflow-names in a JSON request body instead of the query string.\n             Workflow runs going back at most 90 days are included in the aggregation window.\n             Trends are only supported upto last 30 days.\n             Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      successDescription: 'Aggregated summary metrics and trends by workflow and branches',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'reporting-window': v.optional(
          v.pipe(
            v.picklist([
              'last-7-days',
              'last-90-days',
              'last-24-hours',
              'last-30-days',
              'last-60-days',
            ]),
            v.description(
              'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
            ),
            v.metadata({ examples: ['last-90-days'] }),
          ),
        ),
        branches: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
            ),
            v.metadata({ examples: [['main', 'feature']] }),
          ),
        ),
        'workflow-names': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
            ),
            v.metadata({ examples: [['build', 'test-and-deploy']] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
          project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
          project_data: v.pipe(
            v.object({
              metrics: v.pipe(
                v.object({
                  total_runs: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description(
                      'The total number of runs, including runs that are still on-hold or running.',
                    ),
                  ),
                  total_duration_secs: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description('Total duration, in seconds.'),
                  ),
                  total_credits_used: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description(
                      'The total credits consumed over the current timeseries interval.',
                    ),
                  ),
                  success_rate: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  throughput: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The average number of runs per day.'),
                  ),
                }),
                v.description(
                  'Metrics aggregated across all workflows and branches for a project.',
                ),
              ),
              trends: v.pipe(
                v.object({
                  total_runs: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for total number of runs.'),
                  ),
                  total_duration_secs: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Trend value for total duration.'),
                  ),
                  total_credits_used: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for total credits consumed.'),
                  ),
                  success_rate: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for the success rate.'),
                  ),
                  throughput: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Trend value for the average number of runs per day.'),
                  ),
                }),
                v.description(
                  'Metric trends aggregated across all workflows and branches for a project.',
                ),
              ),
            }),
            v.description('Metrics and trends data aggregated for a given project.'),
          ),
          project_workflow_data: v.pipe(
            v.array(
              v.object({
                workflow_name: v.pipe(
                  v.string(),
                  v.description('The name of the workflow.'),
                  v.metadata({ examples: ['build-and-test'] }),
                ),
                metrics: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total credits consumed over the current timeseries interval.',
                      ),
                    ),
                    p95_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The 95th percentile duration among a group of workflow runs.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    ),
                    success_rate: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                  v.description('Metrics aggregated across a workflow or branchfor a project.'),
                ),
                trends: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total credits consumed.'),
                    ),
                    p95_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The 95th percentile duration among a group of workflow runs.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total number of runs.'),
                    ),
                    success_rate: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for the success rate.'),
                    ),
                  }),
                  v.description('Trends aggregated across a workflow or branch for a project.'),
                ),
              }),
            ),
            v.description('A list of metrics and trends data for workflows for a given project.'),
          ),
          project_workflow_branch_data: v.pipe(
            v.array(
              v.object({
                workflow_name: v.pipe(
                  v.string(),
                  v.description('The name of the workflow.'),
                  v.metadata({ examples: ['build-and-test'] }),
                ),
                branch: v.pipe(
                  v.string(),
                  v.description("The VCS branch of a workflow's trigger."),
                  v.metadata({ examples: ['main'] }),
                ),
                metrics: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total credits consumed over the current timeseries interval.',
                      ),
                    ),
                    p95_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The 95th percentile duration among a group of workflow runs.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    ),
                    success_rate: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                  v.description('Metrics aggregated across a workflow or branchfor a project.'),
                ),
                trends: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total credits consumed.'),
                    ),
                    p95_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The 95th percentile duration among a group of workflow runs.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total number of runs.'),
                    ),
                    success_rate: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for the success rate.'),
                    ),
                  }),
                  v.description('Trends aggregated across a workflow or branch for a project.'),
                ),
              }),
            ),
            v.description('A list of metrics and trends data for branches for a given project.'),
          ),
          all_branches: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description("The VCS branch of a workflow's trigger."),
                v.metadata({ examples: ['main'] }),
              ),
            ),
            v.description('A list of all the branches for a given project.'),
          ),
          all_workflows: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('The name of the workflow.'),
                v.metadata({ examples: ['build-and-test'] }),
              ),
            ),
            v.description('A list of all the workflows for a given project.'),
          ),
        }),
      ),
    ),
  getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobs: oc
    .route({
      method: 'GET',
      path: '/insights/time-series/{project-slug}/workflows/{workflow-name}/jobs',
      tags: ['Insights'],
      summary: 'Job timeseries data',
      description:
        'Get timeseries data for all jobs within a workflow. Hourly granularity data is only retained for 48 hours while daily granularity data is retained for 90 days.',
      successDescription: 'An array of timeseries data, one entry per job.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'workflow-name': v.string(),
        branch: v.optional(v.string()),
        granularity: v.optional(v.picklist(['daily', 'hourly'])),
        'start-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'end-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
          items: v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the workflow.'),
                  v.metadata({ examples: ['build-and-test'] }),
                ),
                min_started_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The start time for the earliest execution included in the metrics.',
                  ),
                ),
                max_ended_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The end time of the last execution included in the metrics.'),
                ),
                timestamp: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The start of the interval for timeseries metrics.'),
                ),
                metrics: v.pipe(
                  v.object({
                    total_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    ),
                    failed_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of failed runs.'),
                    ),
                    successful_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of successful runs.'),
                    ),
                    throughput: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The average number of runs per day.'),
                    ),
                    median_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The median credits consumed over the current timeseries interval.',
                      ),
                    ),
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total credits consumed over the current timeseries interval.',
                      ),
                    ),
                    duration_metrics: v.pipe(
                      v.object({
                        min: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The minimum duration, in seconds, among a group of runs.'),
                        ),
                        median: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The median duration, in seconds, among a group of runs.'),
                        ),
                        max: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The max duration, in seconds, among a group of runs.'),
                        ),
                        p95: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description(
                            'The 95th percentile duration, in seconds, among a group of runs.',
                          ),
                        ),
                        total: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description(
                            'The total duration, in seconds, added across a group of runs.',
                          ),
                        ),
                      }),
                      v.description('Metrics relating to the duration of runs for a workflow.'),
                    ),
                  }),
                  v.description("Metrics relating to a workflow's runs."),
                ),
              }),
            ),
            v.description('Aggregate metrics for a workflow at a time granularity'),
          ),
        }),
        v.description('Project level timeseries metrics response'),
      ),
    ),
  getInsightsOrgSlugSummary: oc
    .route({
      method: 'GET',
      path: '/insights/{org-slug}/summary',
      tags: ['Insights'],
      summary: 'Get summary metrics with trends for the entire org, and for each project.',
      description:
        'Gets aggregated summary metrics with trends for the entire org.\n              Also gets aggregated metrics and trends for each project belonging to the org.',
      successDescription: "summary metrics with trends for an entire org and it's projects.",
    })
    .input(
      v.object({
        'org-slug': v.string(),
        'reporting-window': v.optional(
          v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
        ),
        'project-names': v.optional(v.object({})),
      }),
    )
    .output(
      v.pipe(
        v.object({
          org_data: v.pipe(
            v.object({
              metrics: v.pipe(
                v.object({
                  total_runs: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description(
                      'The total number of runs, including runs that are still on-hold or running.',
                    ),
                  ),
                  total_duration_secs: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description('Total duration, in seconds.'),
                  ),
                  total_credits_used: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description(
                      'The total credits consumed over the current timeseries interval.',
                    ),
                  ),
                  success_rate: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  throughput: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The average number of runs per day.'),
                  ),
                }),
                v.description('Metrics for a single org metrics.'),
              ),
              trends: v.pipe(
                v.object({
                  total_runs: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for total number of runs.'),
                  ),
                  total_duration_secs: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Trend value for total duration.'),
                  ),
                  total_credits_used: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for total credits consumed.'),
                  ),
                  success_rate: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The trend value for the success rate.'),
                  ),
                  throughput: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Trend value for the average number of runs per day.'),
                  ),
                }),
                v.description('Trends for a single org.'),
              ),
            }),
            v.description('Aggregated metrics for an org, with trends.'),
          ),
          org_project_data: v.pipe(
            v.array(
              v.object({
                project_name: v.pipe(
                  v.string(),
                  v.description('The name of the project.'),
                  v.metadata({ examples: ['api-preview-docs'] }),
                ),
                metrics: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total credits consumed over the current timeseries interval.',
                      ),
                    ),
                    total_duration_secs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('Total duration, in seconds.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    ),
                    success_rate: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                  v.description('Metrics for a single project, across all branches.'),
                ),
                trends: v.pipe(
                  v.object({
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total credits consumed.'),
                    ),
                    total_duration_secs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Trend value for total duration.'),
                    ),
                    total_runs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for total number of runs.'),
                    ),
                    success_rate: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The trend value for the success rate.'),
                    ),
                  }),
                  v.description('Trends for a single project, across all branches.'),
                ),
              }),
            ),
            v.description('Metrics for a single project, across all branches'),
          ),
          all_projects: v.pipe(
            v.array(v.string()),
            v.description('A list of all the project names in the organization.'),
          ),
        }),
        v.description('Summary metrics with trends for the entire org, and for each project.'),
      ),
    ),
  getInsightsProjectSlugBranches: oc
    .route({
      method: 'GET',
      path: '/insights/{project-slug}/branches',
      tags: ['Insights'],
      summary: 'Get all branches for a project',
      description:
        'Get a list of all branches for a specified project. The list will only contain branches currently available within Insights. The maximum number of branches returned by this endpoint is 5,000.',
      successDescription: 'A list of branches for a project',
    })
    .input(v.object({ 'project-slug': v.string(), 'workflow-name': v.optional(v.string()) }))
    .output(
      v.pipe(
        v.object({
          org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
          project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
          branches: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description("The VCS branch of a workflow's trigger."),
                v.metadata({ examples: ['main'] }),
              ),
            ),
            v.description('A list of all the branches for a given project.'),
          ),
        }),
        v.description('Project branches response.'),
      ),
    ),
  getInsightsProjectSlugFlakyTests: oc
    .route({
      method: 'GET',
      path: '/insights/{project-slug}/flaky-tests',
      tags: ['Insights'],
      summary: 'Get flaky tests for a project',
      description:
        'Get a list of flaky tests for a given project. Flaky tests are branch agnostic.\n             A flaky test is a test that passed and failed in the same commit.',
      successDescription: 'A list of flaky tests for a project',
    })
    .input(v.object({ 'project-slug': v.string() }))
    .output(
      v.pipe(
        v.object({
          'flaky-tests': v.pipe(
            v.array(
              v.object({
                'time-wasted': v.optional(
                  v.intersect([
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                  ]),
                ),
                'workflow-created-at': v.pipe(
                  v.string(),
                  v.description('The date and time when workflow was created.'),
                ),
                'workflow-id': v.pipe(
                  v.any(),
                  v.description('The ID of the workflow associated with the provided test counts'),
                ),
                classname: v.pipe(v.string(), v.description('The class the test belongs to.')),
                'pipeline-number': v.pipe(
                  v.intersect([
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                  ]),
                  v.description('The number of the pipeline.'),
                ),
                'workflow-name': v.pipe(v.string(), v.description('The name of the workflow.')),
                'test-name': v.pipe(v.string(), v.description('The name of the test.')),
                'job-name': v.pipe(v.string(), v.description('The name of the job.')),
                'job-number': v.pipe(
                  v.intersect([
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                  ]),
                  v.description('The number of the job.'),
                ),
                'times-flaked': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of times the test flaked.'),
                ),
                source: v.pipe(v.string(), v.description('The source of the test.')),
                file: v.pipe(v.string(), v.description('The file the test belongs to.')),
              }),
            ),
            v.description(
              'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
            ),
          ),
          'total-flaky-tests': v.pipe(
            v.number(),
            v.description(
              'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
            ),
            v.metadata({ examples: [5] }),
          ),
        }),
        v.description('Flaky tests response'),
      ),
    ),
  getInsightsProjectSlugWorkflows: oc
    .route({
      method: 'GET',
      path: '/insights/{project-slug}/workflows',
      tags: ['Insights'],
      summary: "Get summary metrics for a project's workflows",
      description:
        "Get summary metrics for a project's workflows.  Workflow runs going back at most 90 days are included in the aggregation window. Metrics are refreshed daily, and thus may not include executions from the last 24 hours.  Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.",
      successDescription: 'A paginated list of summary metrics by workflow',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'page-token': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        'all-branches': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        branch: v.optional(v.string()),
        'reporting-window': v.optional(
          v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the workflow.'),
                  v.metadata({ examples: ['build-and-test'] }),
                ),
                metrics: v.pipe(
                  v.object({
                    total_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    ),
                    successful_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of successful runs.'),
                    ),
                    mttr: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The mean time to recovery (mean time between failures and their next success) in seconds.',
                      ),
                    ),
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                      ),
                    ),
                    failed_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of failed runs.'),
                    ),
                    success_rate: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    duration_metrics: v.pipe(
                      v.object({
                        min: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The minimum duration, in seconds, among a group of runs.'),
                        ),
                        mean: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The mean duration, in seconds, among a group of runs.'),
                        ),
                        median: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The median duration, in seconds, among a group of runs.'),
                        ),
                        p95: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description(
                            'The 95th percentile duration, in seconds, among a group of runs.',
                          ),
                        ),
                        max: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The max duration, in seconds, among a group of runs.'),
                        ),
                        standard_deviation: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description(
                            'The standard deviation, in seconds, among a group of runs.',
                          ),
                        ),
                      }),
                      v.description('Metrics relating to the duration of runs for a workflow.'),
                    ),
                    total_recoveries: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of recovered workflow executions per day.'),
                    ),
                    throughput: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The average number of runs per day.'),
                    ),
                  }),
                  v.description("Metrics relating to a workflow's runs."),
                ),
                window_start: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp of the first build within the requested reporting window.',
                  ),
                ),
                window_end: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp of the last build within the requested reporting window.',
                  ),
                ),
                project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
              }),
            ),
            v.description('Workflow summary metrics.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
        }),
        v.description('Paginated workflow summary metrics.'),
      ),
    ),
  getInsightsProjectSlugWorkflowsWorkflowName: oc
    .route({
      method: 'GET',
      path: '/insights/{project-slug}/workflows/{workflow-name}',
      tags: ['Insights'],
      summary: 'Get recent runs of a workflow',
      description:
        'Get recent runs of a workflow. Runs going back at most 90 days are returned. Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      successDescription: 'A paginated list of recent workflow runs',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'workflow-name': v.string(),
        'all-branches': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        branch: v.optional(v.string()),
        'page-token': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        'start-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'end-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the workflow.'),
                ),
                branch: v.pipe(
                  v.string(),
                  v.description("The VCS branch of a Workflow's trigger."),
                  v.metadata({ examples: ['main'] }),
                ),
                duration: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The duration in seconds of a run.'),
                ),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the workflow was created.'),
                ),
                stopped_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the workflow stopped.'),
                ),
                credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                  ),
                ),
                status: v.pipe(
                  v.picklist(['success', 'failed', 'error', 'canceled', 'unauthorized']),
                  v.description('Workflow status.'),
                ),
                is_approval: v.pipe(
                  v.boolean(),
                  v.description(
                    'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              }),
            ),
            v.description('Recent workflow runs.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
        }),
        v.description('Paginated recent workflow runs.'),
      ),
    ),
  getInsightsProjectSlugWorkflowsWorkflowNameJobs: oc
    .route({
      method: 'GET',
      path: '/insights/{project-slug}/workflows/{workflow-name}/jobs',
      tags: ['Insights'],
      summary: "Get summary metrics for a project workflow's jobs.",
      description:
        "Get summary metrics for a project workflow's jobs. Job runs going back at most 90 days are included in the aggregation window. Metrics are refreshed daily, and thus may not include executions from the last 24 hours. Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.",
      successDescription: 'A paginated list of summary metrics by workflow job.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'workflow-name': v.string(),
        'page-token': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        'all-branches': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        branch: v.optional(v.string()),
        'reporting-window': v.optional(
          v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
        ),
        'job-name': v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the job.')),
                metrics: v.pipe(
                  v.object({
                    total_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    ),
                    failed_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of failed runs.'),
                    ),
                    successful_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of successful runs.'),
                    ),
                    duration_metrics: v.pipe(
                      v.object({
                        min: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The minimum duration, in seconds, among a group of runs.'),
                        ),
                        mean: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The mean duration, in seconds, among a group of runs.'),
                        ),
                        median: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The median duration, in seconds, among a group of runs.'),
                        ),
                        p95: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description(
                            'The 95th percentile duration, in seconds, among a group of runs.',
                          ),
                        ),
                        max: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The max duration, in seconds, among a group of runs.'),
                        ),
                        standard_deviation: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description(
                            'The standard deviation, in seconds, among a group of runs.',
                          ),
                        ),
                      }),
                      v.description('Metrics relating to the duration of runs for a workflow job.'),
                    ),
                    success_rate: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    total_credits_used: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                      ),
                    ),
                    throughput: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The average number of runs per day.'),
                    ),
                  }),
                  v.description("Metrics relating to a workflow job's runs."),
                ),
                window_start: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp of the first build within the requested reporting window.',
                  ),
                ),
                window_end: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp of the last build within the requested reporting window.',
                  ),
                ),
              }),
            ),
            v.description('Job summary metrics.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
        }),
        v.description('Paginated workflow job summary metrics.'),
      ),
    ),
  getInsightsProjectSlugWorkflowsWorkflowNameSummary: oc
    .route({
      method: 'GET',
      path: '/insights/{project-slug}/workflows/{workflow-name}/summary',
      tags: ['Insights'],
      summary: 'Get metrics and trends for workflows',
      description:
        'Get the metrics and trends for a particular workflow on a single branch or all branches',
      successDescription: 'Metrics and trends for a workflow',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'workflow-name': v.string(),
        'all-branches': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        branch: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({
          metrics: v.pipe(
            v.object({
              total_runs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              ),
              successful_runs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The number of successful runs.'),
              ),
              mttr: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description(
                  'The mean time to recovery (mean time between failures and their next success) in seconds.',
                ),
              ),
              total_credits_used: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description(
                  'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                ),
              ),
              failed_runs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The number of failed runs.'),
              ),
              success_rate: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              completed_runs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description(
                  'The number of runs that ran to completion within the aggregation window',
                ),
              ),
              window_start: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The timestamp of the first build within the requested reporting window.',
                ),
              ),
              duration_metrics: v.pipe(
                v.object({
                  min: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description('The minimum duration, in seconds, among a group of runs.'),
                  ),
                  mean: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description('The mean duration, in seconds, among a group of runs.'),
                  ),
                  median: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description('The median duration, in seconds, among a group of runs.'),
                  ),
                  p95: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description(
                      'The 95th percentile duration, in seconds, among a group of runs.',
                    ),
                  ),
                  max: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                      v.minValue(0n),
                    ),
                    v.description('The max duration, in seconds, among a group of runs.'),
                  ),
                  standard_deviation: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('The standard deviation, in seconds, among a group of runs.'),
                  ),
                }),
                v.description('Metrics relating to the duration of runs for a workflow.'),
              ),
              window_end: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The timestamp of the last build within the requested reporting window.',
                ),
              ),
              throughput: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The average number of runs per day.'),
              ),
            }),
            v.description('Metrics aggregated across a workflow for a given time window.'),
          ),
          trends: v.pipe(
            v.object({
              total_runs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for total number of runs.'),
              ),
              failed_runs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for number of failed runs.'),
              ),
              success_rate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for the success rate.'),
              ),
              p95_duration_secs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Trend value for the 95th percentile duration for a workflow for a given time window.',
                ),
              ),
              median_duration_secs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Trend value for the 50th percentile duration for a workflow for a given time window.',
                ),
              ),
              total_credits_used: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for total credits consumed.'),
              ),
              mttr: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'trend for mean time to recovery (mean time between failures and their next success).',
                ),
              ),
              throughput: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Trend value for the average number of runs per day.'),
              ),
            }),
            v.description(
              'Trends for aggregated metrics across a workflow for a given time window.',
            ),
          ),
          workflow_names: v.pipe(
            v.array(v.string()),
            v.description('A list of all the workflow names for a given project.'),
          ),
        }),
        v.description('Workflow level aggregated metrics and trends response'),
      ),
    ),
  getInsightsProjectSlugWorkflowsWorkflowNameTestMetrics: oc
    .route({
      method: 'GET',
      path: '/insights/{project-slug}/workflows/{workflow-name}/test-metrics',
      tags: ['Insights'],
      summary: "Get test metrics for a project's workflows",
      description:
        "Get test metrics for a project's workflows. Currently tests metrics are calculated based on 10 most recent workflow runs.",
      successDescription: 'A list of test metrics by workflow',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'workflow-name': v.string(),
        branch: v.optional(v.string()),
        'all-branches': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          average_test_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description('The average number of tests executed per run'),
          ),
          most_failed_tests: v.pipe(
            v.array(
              v.object({
                p95_duration: v.pipe(
                  v.number(),
                  v.description(
                    'The 95th percentile duration, in seconds, among a group of test runs.',
                  ),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total number of times the test was run.'),
                ),
                classname: v.pipe(v.string(), v.description('The class the test belongs to.')),
                failed_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of times the test failed'),
                ),
                flaky: v.pipe(v.boolean(), v.description('Whether the test is flaky.')),
                source: v.pipe(v.string(), v.description('The source of the test.')),
                file: v.pipe(v.string(), v.description('The file the test belongs to.')),
                job_name: v.pipe(v.string(), v.description('The name of the job.')),
                test_name: v.pipe(v.string(), v.description('The name of the test.')),
              }),
            ),
            v.description('Metrics for the most frequently failing tests'),
          ),
          most_failed_tests_extra: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'The number of tests with the same success rate being omitted from most_failed_tests',
            ),
          ),
          slowest_tests: v.pipe(
            v.array(
              v.object({
                p95_duration: v.pipe(
                  v.number(),
                  v.description(
                    'The 95th percentile duration, in seconds, among a group of test runs.',
                  ),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total number of times the test was run.'),
                ),
                classname: v.pipe(v.string(), v.description('The class the test belongs to.')),
                failed_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of times the test failed'),
                ),
                flaky: v.pipe(v.boolean(), v.description('Whether the test is flaky.')),
                source: v.pipe(v.string(), v.description('The source of the test.')),
                file: v.pipe(v.string(), v.description('The file the test belongs to.')),
                job_name: v.pipe(v.string(), v.description('The name of the job.')),
                test_name: v.pipe(v.string(), v.description('The name of the test.')),
              }),
            ),
            v.description('Metrics for the slowest running tests'),
          ),
          slowest_tests_extra: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'The number of tests with the same duration rate being omitted from slowest_tests',
            ),
          ),
          total_test_runs: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description('The total number of test runs'),
          ),
          test_runs: v.pipe(
            v.array(
              v.object({
                pipeline_number: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The number of the pipeline associated with the provided test counts',
                  ),
                ),
                workflow_id: v.pipe(
                  v.any(),
                  v.description('The ID of the workflow associated with the provided test counts'),
                ),
                success_rate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The success rate calculated from test counts'),
                ),
                test_counts: v.pipe(
                  v.object({
                    error: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of tests with the error status'),
                    ),
                    failure: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of tests with the failure status'),
                    ),
                    skipped: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of tests with the skipped status'),
                    ),
                    success: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The number of tests with the success status'),
                    ),
                    total: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The total number of tests'),
                    ),
                  }),
                  v.description('Test counts for a given pipeline number'),
                ),
              }),
            ),
            v.description('Test counts grouped by pipeline number and workflow id'),
          ),
        }),
        v.description('Project level test metrics response'),
      ),
    ),
  postJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/jobs/{job-id}/cancel',
      tags: ['Job'],
      summary: 'Cancel job by job ID',
      description: 'Cancel job with a given job ID.',
      successDescription: 'Job cancelled successfully.',
    })
    .input(
      v.object({
        'job-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['User'],
      summary: 'User Information',
      description: 'Provides information about the user that is currently signed in.',
      successDescription: 'User login information.',
    })
    .output(
      v.object({
        avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique ID of the user.'),
        ),
        login: v.pipe(v.string(), v.description('The login information for the user on the VCS.')),
        name: v.pipe(v.string(), v.description('The name of the user.')),
      }),
    ),
  getMeCollaborations: oc
    .route({
      method: 'GET',
      path: '/me/collaborations',
      tags: ['User'],
      summary: 'Collaborations',
      description:
        "Provides the set of organizations of which a user is a member or a collaborator.\n\nThe set of organizations that a user can collaborate on is composed of:\n\n* Organizations that the current user belongs to across VCS types (e.g. BitBucket, GitHub)\n* The parent organization of repository that the user can collaborate on, but is not necessarily a member of\n* The organization of the current user's account",
      successDescription: 'Collaborations',
    })
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The UUID of the organization'),
          ),
          'vcs-type': v.pipe(v.string(), v.description('The VCS provider')),
          name: v.pipe(v.string(), v.description('The name of the organization')),
          avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
          slug: v.pipe(v.string(), v.description('The slug of the organization')),
        }),
      ),
    ),
  postOrganization: oc
    .route({
      method: 'POST',
      path: '/organization',
      tags: ['Organization'],
      summary: 'Create a new organization',
      description:
        'Create a new organization. For VCS providers (GitHub/Bitbucket), this validates access and syncs org data. For standalone orgs, this creates a new CircleCI organization.',
      successStatus: 201,
      successDescription: 'The newly created organization',
    })
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the organization.')),
        vcs_type: v.pipe(
          v.picklist(['github', 'bitbucket', 'circleci']),
          v.description('The version control system type for the organization.'),
          v.metadata({ examples: ['github'] }),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('The unique ID of the organization.')),
        name: v.pipe(v.string(), v.description('The name of the organization.')),
        slug: v.pipe(
          v.string(),
          v.description(
            'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
          ),
        ),
        vcs_type: v.pipe(
          v.picklist(['github', 'bitbucket', 'circleci']),
          v.description('The version control system type for the organization.'),
          v.metadata({ examples: ['github'] }),
        ),
        avatar_url: v.optional(
          v.pipe(v.string(), v.description('The URL for the avatar for the organization.')),
        ),
      }),
    ),
  getOrganizationOrgSlugOrId: oc
    .route({
      method: 'GET',
      path: '/organization/{org-slug-or-id}',
      tags: ['Organization'],
      summary: 'Get an organization',
      description: 'Retrieve an organization by slug or ID',
      successDescription: 'An organization object',
    })
    .input(v.object({ 'org-slug-or-id': v.string() }))
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('The unique ID of the organization.')),
        name: v.pipe(v.string(), v.description('The name of the organization.')),
        slug: v.pipe(
          v.string(),
          v.description(
            'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
          ),
        ),
        vcs_type: v.pipe(
          v.picklist(['github', 'bitbucket', 'circleci']),
          v.description('The version control system type for the organization.'),
          v.metadata({ examples: ['github'] }),
        ),
        avatar_url: v.optional(
          v.pipe(v.string(), v.description('The URL for the avatar for the organization.')),
        ),
      }),
    ),
  deleteOrganizationOrgSlugOrId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{org-slug-or-id}',
      tags: ['Organization'],
      summary: 'Delete an organization',
      description:
        'Delete an organization. This action will delete all projects including all build data for the organization.',
      successStatus: 202,
      successDescription: 'A confirmation message.',
    })
    .input(v.object({ 'org-slug-or-id': v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  postOrganizationOrgSlugOrIdProject: oc
    .route({
      method: 'POST',
      path: '/organization/{org-slug-or-id}/project',
      tags: ['Project'],
      summary: 'Create a new project',
      description: 'Create a new project. Works for all organization types.',
      successDescription: 'The new project',
    })
    .input(
      v.object({
        'org-slug-or-id': v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the project'),
          v.metadata({ examples: ['api-preview-docs'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          slug: v.pipe(
            v.string(),
            v.description(
              'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
            ),
            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the project'),
            v.metadata({ examples: ['api-preview-docs'] }),
          ),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          organization_name: v.pipe(
            v.string(),
            v.description('The name of the organization the project belongs to'),
            v.metadata({ examples: ['CircleCI-Public'] }),
          ),
          organization_slug: v.pipe(
            v.string(),
            v.description('The slug of the organization the project belongs to'),
            v.metadata({ examples: ['gh/CircleCI-Public'] }),
          ),
          organization_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The id of the organization the project belongs to'),
            v.metadata({ examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'] }),
          ),
          vcs_info: v.pipe(
            v.object({
              vcs_url: v.pipe(
                v.string(),
                v.description("URL to the repository hosting the project's code"),
                v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
              ),
              provider: v.pipe(
                v.picklist(['Bitbucket', 'CircleCI', 'GitHub']),
                v.description('The VCS provider'),
              ),
              default_branch: v.pipe(v.string(), v.metadata({ examples: ['main'] })),
            }),
            v.description('Information about the VCS that hosts the project source code.'),
          ),
        }),
        v.description('NOTE: The definition of Project is subject to change.'),
      ),
    ),
  getOrganizationOrgSlugOrIdUrlOrbAllowList: oc
    .route({
      method: 'GET',
      path: '/organization/{org-slug-or-id}/url-orb-allow-list',
      tags: ['Organization'],
      summary: "List the entries in the org's URL Orb allow-list",
      description: "List the entries in the org's URL Orb allow-list",
      successDescription: 'URL Orb allow-list entries',
    })
    .input(v.object({ 'org-slug-or-id': v.string() }))
    .output(
      v.object({
        items: v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('URL orb allow-list entry UUID.'),
              v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the URL orb allow-list entry.'),
              v.metadata({
                examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
              }),
            ),
            prefix: v.pipe(
              v.any(),
              v.description(
                'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
              ),
              v.metadata({
                examples: [
                  'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
                ],
              }),
            ),
            auth: v.pipe(
              v.picklist(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']),
              v.description(
                'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
              ),
              v.metadata({ examples: ['github-app'] }),
            ),
          }),
        ),
      }),
    ),
  postOrganizationOrgSlugOrIdUrlOrbAllowList: oc
    .route({
      method: 'POST',
      path: '/organization/{org-slug-or-id}/url-orb-allow-list',
      tags: ['Organization'],
      summary: 'Create a new URL Orb allow-list entry',
      description: 'Create a new URL Orb allow-list entry',
      successDescription: 'The ID of the new URL Orb allow-list entry',
    })
    .input(
      v.object({
        'org-slug-or-id': v.string(),
        name: v.pipe(
          v.string(),
          v.description('Name of the URL orb allow-list entry.'),
          v.metadata({
            examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
        ),
        prefix: v.pipe(
          v.any(),
          v.description(
            'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
          ),
          v.metadata({
            examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
          }),
        ),
        auth: v.pipe(
          v.picklist(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']),
          v.description(
            'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
          ),
          v.metadata({ examples: ['github-app'] }),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('URL orb allow-list entry UUID.'),
          v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Message describing the outcome of an operation'),
          v.metadata({ examples: ['Created.'] }),
        ),
      }),
    ),
  deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId: oc
    .route({
      method: 'DELETE',
      path: '/organization/{org-slug-or-id}/url-orb-allow-list/{allow-list-entry-id}',
      tags: ['Organization'],
      summary: "Remove an entry from the org's URL orb allow-list",
      description: "Remove an entry from the org's URL orb allow-list",
      successDescription: 'The ID of the removed URL Orb allow-list entry',
    })
    .input(v.object({ 'org-slug-or-id': v.string(), 'allow-list-entry-id': v.string() }))
    .output(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('URL orb allow-list entry UUID.'),
          v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Message describing the outcome of an operation'),
          v.metadata({ examples: ['Created.'] }),
        ),
      }),
    ),
  getPipeline: oc
    .route({
      method: 'GET',
      path: '/pipeline',
      tags: ['Pipeline'],
      summary: 'Get a list of pipelines',
      description:
        'Returns all pipelines for the most recently built projects (max 250) you follow in an organization.',
      successDescription: 'A sequence of pipelines.',
    })
    .input(
      v.object({
        'org-slug': v.optional(v.string()),
        'page-token': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.array(
            v.pipe(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the pipeline.'),
                  v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                ),
                errors: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        type: v.pipe(
                          v.picklist([
                            'config',
                            'invalid-trigger-setup',
                            'config-fetch',
                            'timeout',
                            'permission',
                            'other',
                            'trigger-rule',
                            'plan',
                          ]),
                          v.description('The type of error.'),
                        ),
                        message: v.pipe(
                          v.string(),
                          v.description('A human-readable error message.'),
                        ),
                      }),
                      v.description('An error with a type and message.'),
                    ),
                  ),
                  v.description('A sequence of errors that have occurred within the pipeline.'),
                ),
                project_slug: v.pipe(
                  v.string(),
                  v.description('The project-slug for the pipeline.'),
                  v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                ),
                updated_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time the pipeline was last updated.'),
                  ),
                ),
                number: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of the pipeline.'),
                  v.metadata({ examples: [25] }),
                ),
                trigger_parameters: v.optional(
                  v.record(
                    v.string(),
                    v.union([
                      v.string(),
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.boolean(),
                      v.object({}),
                    ]),
                  ),
                ),
                state: v.pipe(
                  v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                  v.description('The current state of the pipeline.'),
                ),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the pipeline was created.'),
                ),
                warnings: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        type: v.pipe(v.string(), v.description('The type of warning.')),
                        message: v.pipe(
                          v.string(),
                          v.description('A human-readable warning message.'),
                        ),
                        description: v.pipe(
                          v.string(),
                          v.description('A short description of the warning type.'),
                        ),
                        url: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('A URL with more information about the warning.'),
                          ),
                        ),
                      }),
                      v.description('A warning with a type and message.'),
                    ),
                  ),
                  v.description('A sequence of warnings that have occurred within the pipeline.'),
                ),
                trigger: v.pipe(
                  v.object({
                    type: v.pipe(
                      v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                      v.description('The type of trigger.'),
                    ),
                    received_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the trigger was received.'),
                    ),
                    actor: v.pipe(
                      v.object({
                        login: v.pipe(
                          v.string(),
                          v.description('The login information for the user on the VCS.'),
                        ),
                        avatar_url: v.pipe(
                          v.string(),
                          v.description("URL to the user's avatar on the VCS"),
                        ),
                      }),
                      v.description('The user who triggered the Pipeline.'),
                    ),
                  }),
                  v.description('A summary of the trigger.'),
                ),
                vcs: v.optional(
                  v.pipe(
                    v.object({
                      provider_name: v.pipe(
                        v.string(),
                        v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                        v.metadata({ examples: ['GitHub'] }),
                      ),
                      target_repository_url: v.pipe(
                        v.string(),
                        v.description(
                          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                        ),
                        v.metadata({
                          examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                        }),
                      ),
                      branch: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                          ),
                          v.metadata({ examples: ['feature/design-new-api'] }),
                        ),
                      ),
                      review_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The code review id.'),
                          v.metadata({ examples: ['123'] }),
                        ),
                      ),
                      review_url: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The code review URL.'),
                          v.metadata({
                            examples: [
                              'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                            ],
                          }),
                        ),
                      ),
                      revision: v.pipe(
                        v.string(),
                        v.description('The code revision the pipeline ran.'),
                        v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                      ),
                      tag: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                          ),
                          v.metadata({ examples: ['v3.1.4159'] }),
                        ),
                      ),
                      commit: v.optional(
                        v.pipe(
                          v.object({
                            subject: v.pipe(
                              v.string(),
                              v.description('The subject of the commit message.'),
                            ),
                            body: v.pipe(
                              v.string(),
                              v.description('The body of the commit message.'),
                            ),
                          }),
                          v.description('The latest commit in the pipeline.'),
                        ),
                      ),
                      origin_repository_url: v.pipe(
                        v.string(),
                        v.description(
                          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                        ),
                        v.metadata({
                          examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                        }),
                      ),
                    }),
                    v.description('VCS information for the pipeline.'),
                  ),
                ),
              }),
              v.description('A pipeline response.'),
            ),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
        }),
        v.description('List of pipelines'),
      ),
    ),
  postPipelineContinue: oc
    .route({
      method: 'POST',
      path: '/pipeline/continue',
      tags: ['Pipeline'],
      summary: 'Continue a pipeline',
      description:
        'Continue a pipeline from the setup phase. For information on using pipeline parameters with dynamic configuration, see the [Pipeline values and parameters](https://circleci.com/docs/pipeline-variables/#pipeline-parameters-and-dynamic-configuration) docs.',
      successDescription: 'A confirmation message.',
    })
    .input(
      v.object({
        'continuation-key': v.pipe(v.string(), v.description('A pipeline continuation key.')),
        configuration: v.pipe(
          v.string(),
          v.description('A configuration string for the pipeline.'),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
            ),
            v.metadata({ examples: [{ deploy_prod: true }] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  getPipelinePipelineId: oc
    .route({
      method: 'GET',
      path: '/pipeline/{pipeline-id}',
      tags: ['Pipeline'],
      summary: 'Get a pipeline by ID',
      description: 'Returns a pipeline by the pipeline ID.',
      successDescription: 'A pipeline object.',
    })
    .input(
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the pipeline.'),
            v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
          ),
          errors: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  type: v.pipe(
                    v.picklist([
                      'config',
                      'invalid-trigger-setup',
                      'config-fetch',
                      'timeout',
                      'permission',
                      'other',
                      'trigger-rule',
                      'plan',
                    ]),
                    v.description('The type of error.'),
                  ),
                  message: v.pipe(v.string(), v.description('A human-readable error message.')),
                }),
                v.description('An error with a type and message.'),
              ),
            ),
            v.description('A sequence of errors that have occurred within the pipeline.'),
          ),
          project_slug: v.pipe(
            v.string(),
            v.description('The project-slug for the pipeline.'),
            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the pipeline was last updated.'),
            ),
          ),
          number: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of the pipeline.'),
            v.metadata({ examples: [25] }),
          ),
          trigger_parameters: v.optional(
            v.record(
              v.string(),
              v.union([
                v.string(),
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.boolean(),
                v.object({}),
              ]),
            ),
          ),
          state: v.pipe(
            v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
            v.description('The current state of the pipeline.'),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was created.'),
          ),
          warnings: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  type: v.pipe(v.string(), v.description('The type of warning.')),
                  message: v.pipe(v.string(), v.description('A human-readable warning message.')),
                  description: v.pipe(
                    v.string(),
                    v.description('A short description of the warning type.'),
                  ),
                  url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('A URL with more information about the warning.'),
                    ),
                  ),
                }),
                v.description('A warning with a type and message.'),
              ),
            ),
            v.description('A sequence of warnings that have occurred within the pipeline.'),
          ),
          trigger: v.pipe(
            v.object({
              type: v.pipe(
                v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                v.description('The type of trigger.'),
              ),
              received_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the trigger was received.'),
              ),
              actor: v.pipe(
                v.object({
                  login: v.pipe(
                    v.string(),
                    v.description('The login information for the user on the VCS.'),
                  ),
                  avatar_url: v.pipe(
                    v.string(),
                    v.description("URL to the user's avatar on the VCS"),
                  ),
                }),
                v.description('The user who triggered the Pipeline.'),
              ),
            }),
            v.description('A summary of the trigger.'),
          ),
          vcs: v.optional(
            v.pipe(
              v.object({
                provider_name: v.pipe(
                  v.string(),
                  v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                  v.metadata({ examples: ['GitHub'] }),
                ),
                target_repository_url: v.pipe(
                  v.string(),
                  v.description(
                    'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                  ),
                  v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
                ),
                branch: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                    ),
                    v.metadata({ examples: ['feature/design-new-api'] }),
                  ),
                ),
                review_id: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The code review id.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                ),
                review_url: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The code review URL.'),
                    v.metadata({
                      examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                    }),
                  ),
                ),
                revision: v.pipe(
                  v.string(),
                  v.description('The code revision the pipeline ran.'),
                  v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                ),
                tag: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                    ),
                    v.metadata({ examples: ['v3.1.4159'] }),
                  ),
                ),
                commit: v.optional(
                  v.pipe(
                    v.object({
                      subject: v.pipe(
                        v.string(),
                        v.description('The subject of the commit message.'),
                      ),
                      body: v.pipe(v.string(), v.description('The body of the commit message.')),
                    }),
                    v.description('The latest commit in the pipeline.'),
                  ),
                ),
                origin_repository_url: v.pipe(
                  v.string(),
                  v.description(
                    'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                  ),
                  v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
                ),
              }),
              v.description('VCS information for the pipeline.'),
            ),
          ),
        }),
        v.description('A pipeline response.'),
      ),
    ),
  getPipelinePipelineIdConfig: oc
    .route({
      method: 'GET',
      path: '/pipeline/{pipeline-id}/config',
      tags: ['Pipeline'],
      summary: "Get a pipeline's configuration",
      description: "Returns a pipeline's configuration by ID.",
      successDescription: 'The configuration strings for the pipeline.',
    })
    .input(
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          source: v.pipe(
            v.string(),
            v.description(
              'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
            ),
          ),
          compiled: v.pipe(
            v.string(),
            v.description(
              "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
            ),
          ),
          'setup-config': v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
              ),
            ),
          ),
          'compiled-setup-config': v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
              ),
            ),
          ),
        }),
        v.description('The configuration strings for the pipeline.'),
      ),
    ),
  getPipelinePipelineIdWorkflow: oc
    .route({
      method: 'GET',
      path: '/pipeline/{pipeline-id}/workflow',
      tags: ['Pipeline'],
      summary: "Get a pipeline's workflows",
      description: 'Returns a paginated list of workflows by pipeline ID.',
      successDescription: 'A paginated list of workflow objects.',
    })
    .input(
      v.object({
        'pipeline-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'page-token': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  pipeline_id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('The ID of the pipeline this workflow belongs to.'),
                    v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                  ),
                  canceled_by: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('The unique ID of the workflow.'),
                  ),
                  auto_rerun_number: v.optional(
                    v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(1n),
                      ),
                      v.description(
                        'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the workflow.'),
                    v.metadata({ examples: ['build-and-test'] }),
                  ),
                  project_slug: v.pipe(
                    v.string(),
                    v.description('The project-slug for the pipeline this workflow belongs to.'),
                    v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                  ),
                  errored_by: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  ),
                  tag: v.optional(
                    v.pipe(
                      v.literal('setup'),
                      v.description('Tag used for the workflow'),
                      v.metadata({ examples: ['setup'] }),
                    ),
                  ),
                  status: v.pipe(
                    v.picklist([
                      'success',
                      'running',
                      'not_run',
                      'failed',
                      'error',
                      'failing',
                      'on_hold',
                      'canceled',
                      'unauthorized',
                    ]),
                    v.description('The current status of the workflow.'),
                  ),
                  started_by: v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  max_auto_reruns: v.optional(
                    v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(1n),
                      ),
                      v.description(
                        'The maximum number of auto reruns specified for the workflow.',
                      ),
                      v.metadata({ examples: [5] }),
                    ),
                  ),
                  pipeline_number: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('The number of the pipeline this workflow belongs to.'),
                    v.metadata({ examples: [25] }),
                  ),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time the workflow was created.'),
                  ),
                  stopped_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time the workflow stopped.'),
                  ),
                }),
                v.description('A workflow'),
              ),
            ),
            v.description('A list of workflows.'),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
        }),
        v.description('A list of workflows and associated pagination token.'),
      ),
    ),
  getProjectProjectSlug: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}',
      tags: ['Project'],
      summary: 'Get a project',
      description: 'Retrieves a project by project slug.',
      successDescription: 'A project object',
    })
    .input(v.object({ 'project-slug': v.string() }))
    .output(
      v.pipe(
        v.object({
          slug: v.pipe(
            v.string(),
            v.description(
              'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
            ),
            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the project'),
            v.metadata({ examples: ['api-preview-docs'] }),
          ),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          organization_name: v.pipe(
            v.string(),
            v.description('The name of the organization the project belongs to'),
            v.metadata({ examples: ['CircleCI-Public'] }),
          ),
          organization_slug: v.pipe(
            v.string(),
            v.description('The slug of the organization the project belongs to'),
            v.metadata({ examples: ['gh/CircleCI-Public'] }),
          ),
          organization_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The id of the organization the project belongs to'),
            v.metadata({ examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'] }),
          ),
          vcs_info: v.pipe(
            v.object({
              vcs_url: v.pipe(
                v.string(),
                v.description("URL to the repository hosting the project's code"),
                v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
              ),
              provider: v.pipe(
                v.picklist(['Bitbucket', 'CircleCI', 'GitHub']),
                v.description('The VCS provider'),
              ),
              default_branch: v.pipe(v.string(), v.metadata({ examples: ['main'] })),
            }),
            v.description('Information about the VCS that hosts the project source code.'),
          ),
        }),
        v.description('NOTE: The definition of Project is subject to change.'),
      ),
    ),
  deleteProjectProjectSlug: oc
    .route({
      method: 'DELETE',
      path: '/project/{project-slug}',
      tags: ['Project'],
      summary: 'Delete a project',
      description: 'Deletes a project by project slug',
      successDescription: 'A confirmation message.',
    })
    .input(v.object({ 'project-slug': v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  getProjectProjectSlugCheckoutKey: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}/checkout-key',
      tags: ['Project'],
      summary: 'Get all checkout keys',
      description: 'Returns a sequence of checkout keys for `:project`.',
      successDescription: 'A sequence of checkout keys.',
    })
    .input(
      v.object({ 'project-slug': v.string(), digest: v.optional(v.picklist(['sha256', 'md5'])) }),
    )
    .output(
      v.object({
        items: v.array(
          v.pipe(
            v.object({
              'public-key': v.pipe(
                v.string(),
                v.description('A public SSH key.'),
                v.metadata({ examples: ['ssh-rsa ...'] }),
              ),
              type: v.pipe(
                v.picklist(['deploy-key', 'github-user-key']),
                v.description(
                  'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                ),
                v.metadata({ examples: ['deploy-key'] }),
              ),
              fingerprint: v.pipe(
                v.string(),
                v.description('An SSH key fingerprint.'),
                v.metadata({ examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'] }),
              ),
              preferred: v.pipe(
                v.boolean(),
                v.description('A boolean value that indicates if this key is preferred.'),
                v.metadata({ examples: [true] }),
              ),
              'created-at': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the checkout key was created.'),
                v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
              ),
            }),
            v.description('A checkout key'),
          ),
        ),
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'A token to pass as a `page-token` query parameter to return the next page of results.',
          ),
        ),
      }),
    ),
  postProjectProjectSlugCheckoutKey: oc
    .route({
      method: 'POST',
      path: '/project/{project-slug}/checkout-key',
      tags: ['Project'],
      summary: 'Create a new checkout key',
      description:
        'Not available to projects that use GitLab or GitHub App. Creates a new checkout key. This API request is only usable with a user API token.\n                           Please ensure that you have authorized your account with GitHub before creating user keys.\n                           This is necessary to give CircleCI the permission to create a user key associated with\n                           your GitHub user account. You can find this page by visiting Project Settings > Checkout SSH Keys',
      successStatus: 201,
      successDescription: 'The checkout key.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        type: v.pipe(
          v.picklist(['user-key', 'deploy-key']),
          v.description(
            'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
          ),
          v.metadata({ examples: ['deploy-key'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          'public-key': v.pipe(
            v.string(),
            v.description('A public SSH key.'),
            v.metadata({ examples: ['ssh-rsa ...'] }),
          ),
          type: v.pipe(
            v.picklist(['deploy-key', 'github-user-key']),
            v.description(
              'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
            ),
            v.metadata({ examples: ['deploy-key'] }),
          ),
          fingerprint: v.pipe(
            v.string(),
            v.description('An SSH key fingerprint.'),
            v.metadata({ examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'] }),
          ),
          preferred: v.pipe(
            v.boolean(),
            v.description('A boolean value that indicates if this key is preferred.'),
            v.metadata({ examples: [true] }),
          ),
          'created-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the checkout key was created.'),
            v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
          ),
        }),
        v.description('A checkout key'),
      ),
    ),
  getProjectProjectSlugCheckoutKeyFingerprint: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}/checkout-key/{fingerprint}',
      tags: ['Project'],
      summary: 'Get a checkout key',
      description:
        'Returns an individual checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.',
      successDescription: 'The checkout key.',
    })
    .input(v.object({ 'project-slug': v.string(), fingerprint: v.string() }))
    .output(
      v.pipe(
        v.object({
          'public-key': v.pipe(
            v.string(),
            v.description('A public SSH key.'),
            v.metadata({ examples: ['ssh-rsa ...'] }),
          ),
          type: v.pipe(
            v.picklist(['deploy-key', 'github-user-key']),
            v.description(
              'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
            ),
            v.metadata({ examples: ['deploy-key'] }),
          ),
          fingerprint: v.pipe(
            v.string(),
            v.description('An SSH key fingerprint.'),
            v.metadata({ examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'] }),
          ),
          preferred: v.pipe(
            v.boolean(),
            v.description('A boolean value that indicates if this key is preferred.'),
            v.metadata({ examples: [true] }),
          ),
          'created-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the checkout key was created.'),
            v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
          ),
        }),
        v.description('A checkout key'),
      ),
    ),
  deleteProjectProjectSlugCheckoutKeyFingerprint: oc
    .route({
      method: 'DELETE',
      path: '/project/{project-slug}/checkout-key/{fingerprint}',
      tags: ['Project'],
      summary: 'Delete a checkout key',
      description:
        'Deletes the checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.',
      successDescription: 'A confirmation message.',
    })
    .input(v.object({ 'project-slug': v.string(), fingerprint: v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  getProjectProjectSlugEnvvar: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}/envvar',
      tags: ['Project'],
      summary: 'List all environment variables',
      description:
        "Returns four 'x' characters, in addition to the last four ASCII characters of the value, consistent with the display of environment variable values on the CircleCI website.",
      successDescription: 'A sequence of environment variables.',
    })
    .input(v.object({ 'project-slug': v.string() }))
    .output(
      v.object({
        items: v.array(
          v.pipe(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the environment variable.'),
                v.metadata({ examples: ['foo'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the environment variable.'),
                v.metadata({ examples: ['xxxx1234'] }),
              ),
              'created-at': v.optional(
                v.pipe(
                  v.any(),
                  v.description('The creation timestamp of the environment variable.'),
                  v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
                ),
              ),
            }),
            v.description(
              'An environment variable is a map containing a value and an optional timestamp.',
            ),
          ),
        ),
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'A token to pass as a `page-token` query parameter to return the next page of results.',
          ),
        ),
      }),
    ),
  postProjectProjectSlugEnvvar: oc
    .route({
      method: 'POST',
      path: '/project/{project-slug}/envvar',
      tags: ['Project'],
      summary: 'Create an environment variable',
      description: 'Creates a new environment variable.',
      successStatus: 201,
      successDescription: 'The environment variable.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the environment variable.'),
          v.metadata({ examples: ['foo'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the environment variable.'),
          v.metadata({ examples: ['xxxx1234'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the environment variable.'),
            v.metadata({ examples: ['foo'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the environment variable.'),
            v.metadata({ examples: ['xxxx1234'] }),
          ),
          'created-at': v.optional(
            v.pipe(
              v.any(),
              v.description('The creation timestamp of the environment variable.'),
              v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
            ),
          ),
        }),
        v.description(
          'An environment variable is a map containing a value and an optional timestamp.',
        ),
      ),
    ),
  getProjectProjectSlugEnvvarName: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}/envvar/{name}',
      tags: ['Project'],
      summary: 'Get a masked environment variable',
      description: 'Returns the masked value of environment variable :name.',
      successDescription: 'The environment variable.',
    })
    .input(v.object({ 'project-slug': v.string(), name: v.string() }))
    .output(
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the environment variable.'),
            v.metadata({ examples: ['foo'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the environment variable.'),
            v.metadata({ examples: ['xxxx1234'] }),
          ),
          'created-at': v.optional(
            v.pipe(
              v.any(),
              v.description('The creation timestamp of the environment variable.'),
              v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
            ),
          ),
        }),
        v.description(
          'An environment variable is a map containing a value and an optional timestamp.',
        ),
      ),
    ),
  deleteProjectProjectSlugEnvvarName: oc
    .route({
      method: 'DELETE',
      path: '/project/{project-slug}/envvar/{name}',
      tags: ['Project'],
      summary: 'Delete an environment variable',
      description: 'Deletes the environment variable named :name.',
      successDescription: 'A confirmation message.',
    })
    .input(v.object({ 'project-slug': v.string(), name: v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  postProjectProjectSlugJobJobNumberCancel: oc
    .route({
      method: 'POST',
      path: '/project/{project-slug}/job/{job-number}/cancel',
      tags: ['Job'],
      summary: 'Cancel job by job number',
      description: 'Cancel job with a given job number.',
    })
    .input(v.object({ 'job-number': v.any(), 'project-slug': v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  getProjectProjectSlugPipeline: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}/pipeline',
      tags: ['Pipeline'],
      summary: 'Get all pipelines',
      description: 'Returns all pipelines for this project.',
      successDescription: 'A sequence of pipelines.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        branch: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        'page-token': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.array(
            v.pipe(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the pipeline.'),
                  v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                ),
                errors: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        type: v.pipe(
                          v.picklist([
                            'config',
                            'invalid-trigger-setup',
                            'config-fetch',
                            'timeout',
                            'permission',
                            'other',
                            'trigger-rule',
                            'plan',
                          ]),
                          v.description('The type of error.'),
                        ),
                        message: v.pipe(
                          v.string(),
                          v.description('A human-readable error message.'),
                        ),
                      }),
                      v.description('An error with a type and message.'),
                    ),
                  ),
                  v.description('A sequence of errors that have occurred within the pipeline.'),
                ),
                project_slug: v.pipe(
                  v.string(),
                  v.description('The project-slug for the pipeline.'),
                  v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                ),
                updated_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time the pipeline was last updated.'),
                  ),
                ),
                number: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of the pipeline.'),
                  v.metadata({ examples: [25] }),
                ),
                trigger_parameters: v.optional(
                  v.record(
                    v.string(),
                    v.union([
                      v.string(),
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.boolean(),
                      v.object({}),
                    ]),
                  ),
                ),
                state: v.pipe(
                  v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                  v.description('The current state of the pipeline.'),
                ),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the pipeline was created.'),
                ),
                warnings: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        type: v.pipe(v.string(), v.description('The type of warning.')),
                        message: v.pipe(
                          v.string(),
                          v.description('A human-readable warning message.'),
                        ),
                        description: v.pipe(
                          v.string(),
                          v.description('A short description of the warning type.'),
                        ),
                        url: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('A URL with more information about the warning.'),
                          ),
                        ),
                      }),
                      v.description('A warning with a type and message.'),
                    ),
                  ),
                  v.description('A sequence of warnings that have occurred within the pipeline.'),
                ),
                trigger: v.pipe(
                  v.object({
                    type: v.pipe(
                      v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                      v.description('The type of trigger.'),
                    ),
                    received_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the trigger was received.'),
                    ),
                    actor: v.pipe(
                      v.object({
                        login: v.pipe(
                          v.string(),
                          v.description('The login information for the user on the VCS.'),
                        ),
                        avatar_url: v.pipe(
                          v.string(),
                          v.description("URL to the user's avatar on the VCS"),
                        ),
                      }),
                      v.description('The user who triggered the Pipeline.'),
                    ),
                  }),
                  v.description('A summary of the trigger.'),
                ),
                vcs: v.optional(
                  v.pipe(
                    v.object({
                      provider_name: v.pipe(
                        v.string(),
                        v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                        v.metadata({ examples: ['GitHub'] }),
                      ),
                      target_repository_url: v.pipe(
                        v.string(),
                        v.description(
                          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                        ),
                        v.metadata({
                          examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                        }),
                      ),
                      branch: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                          ),
                          v.metadata({ examples: ['feature/design-new-api'] }),
                        ),
                      ),
                      review_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The code review id.'),
                          v.metadata({ examples: ['123'] }),
                        ),
                      ),
                      review_url: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The code review URL.'),
                          v.metadata({
                            examples: [
                              'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                            ],
                          }),
                        ),
                      ),
                      revision: v.pipe(
                        v.string(),
                        v.description('The code revision the pipeline ran.'),
                        v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                      ),
                      tag: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                          ),
                          v.metadata({ examples: ['v3.1.4159'] }),
                        ),
                      ),
                      commit: v.optional(
                        v.pipe(
                          v.object({
                            subject: v.pipe(
                              v.string(),
                              v.description('The subject of the commit message.'),
                            ),
                            body: v.pipe(
                              v.string(),
                              v.description('The body of the commit message.'),
                            ),
                          }),
                          v.description('The latest commit in the pipeline.'),
                        ),
                      ),
                      origin_repository_url: v.pipe(
                        v.string(),
                        v.description(
                          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                        ),
                        v.metadata({
                          examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                        }),
                      ),
                    }),
                    v.description('VCS information for the pipeline.'),
                  ),
                ),
              }),
              v.description('A pipeline response.'),
            ),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
        }),
        v.description('List of pipelines'),
      ),
    ),
  postProjectProjectSlugPipeline: oc
    .route({
      method: 'POST',
      path: '/project/{project-slug}/pipeline',
      tags: ['Pipeline'],
      summary: 'Trigger a new pipeline',
      description:
        '**[This endpoint is superseded by the [new Trigger Pipeline API](#tag/Pipeline/operation/triggerPipelineRun), which supports all organization and pipeline types except GitLab.]** Triggers a new pipeline on the project. Does not support triggering pipelines integrated with GitLab or GitHub App.',
      successStatus: 201,
      successDescription: 'The created pipeline.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
            ),
            v.metadata({ examples: ['feature/design-new-api'] }),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
            ),
            v.metadata({ examples: ['v3.1.4159'] }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
            ),
            v.metadata({ examples: [{ deploy_prod: true }] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the pipeline.'),
            v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
          ),
          state: v.pipe(
            v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
            v.description('The current state of the pipeline.'),
          ),
          number: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of the pipeline.'),
            v.metadata({ examples: [25] }),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was created.'),
          ),
        }),
        v.description('A pipeline creation response.'),
      ),
    ),
  getProjectProjectSlugPipelineMine: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}/pipeline/mine',
      tags: ['Pipeline'],
      summary: 'Get your pipelines',
      description: 'Returns a sequence of all pipelines for this project triggered by the user.',
      successDescription: 'A sequence of pipelines.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'page-token': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.array(
            v.pipe(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the pipeline.'),
                  v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                ),
                errors: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        type: v.pipe(
                          v.picklist([
                            'config',
                            'invalid-trigger-setup',
                            'config-fetch',
                            'timeout',
                            'permission',
                            'other',
                            'trigger-rule',
                            'plan',
                          ]),
                          v.description('The type of error.'),
                        ),
                        message: v.pipe(
                          v.string(),
                          v.description('A human-readable error message.'),
                        ),
                      }),
                      v.description('An error with a type and message.'),
                    ),
                  ),
                  v.description('A sequence of errors that have occurred within the pipeline.'),
                ),
                project_slug: v.pipe(
                  v.string(),
                  v.description('The project-slug for the pipeline.'),
                  v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                ),
                updated_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time the pipeline was last updated.'),
                  ),
                ),
                number: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of the pipeline.'),
                  v.metadata({ examples: [25] }),
                ),
                trigger_parameters: v.optional(
                  v.record(
                    v.string(),
                    v.union([
                      v.string(),
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.boolean(),
                      v.object({}),
                    ]),
                  ),
                ),
                state: v.pipe(
                  v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                  v.description('The current state of the pipeline.'),
                ),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the pipeline was created.'),
                ),
                warnings: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        type: v.pipe(v.string(), v.description('The type of warning.')),
                        message: v.pipe(
                          v.string(),
                          v.description('A human-readable warning message.'),
                        ),
                        description: v.pipe(
                          v.string(),
                          v.description('A short description of the warning type.'),
                        ),
                        url: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('A URL with more information about the warning.'),
                          ),
                        ),
                      }),
                      v.description('A warning with a type and message.'),
                    ),
                  ),
                  v.description('A sequence of warnings that have occurred within the pipeline.'),
                ),
                trigger: v.pipe(
                  v.object({
                    type: v.pipe(
                      v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                      v.description('The type of trigger.'),
                    ),
                    received_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the trigger was received.'),
                    ),
                    actor: v.pipe(
                      v.object({
                        login: v.pipe(
                          v.string(),
                          v.description('The login information for the user on the VCS.'),
                        ),
                        avatar_url: v.pipe(
                          v.string(),
                          v.description("URL to the user's avatar on the VCS"),
                        ),
                      }),
                      v.description('The user who triggered the Pipeline.'),
                    ),
                  }),
                  v.description('A summary of the trigger.'),
                ),
                vcs: v.optional(
                  v.pipe(
                    v.object({
                      provider_name: v.pipe(
                        v.string(),
                        v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                        v.metadata({ examples: ['GitHub'] }),
                      ),
                      target_repository_url: v.pipe(
                        v.string(),
                        v.description(
                          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                        ),
                        v.metadata({
                          examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                        }),
                      ),
                      branch: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                          ),
                          v.metadata({ examples: ['feature/design-new-api'] }),
                        ),
                      ),
                      review_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The code review id.'),
                          v.metadata({ examples: ['123'] }),
                        ),
                      ),
                      review_url: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The code review URL.'),
                          v.metadata({
                            examples: [
                              'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                            ],
                          }),
                        ),
                      ),
                      revision: v.pipe(
                        v.string(),
                        v.description('The code revision the pipeline ran.'),
                        v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                      ),
                      tag: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                          ),
                          v.metadata({ examples: ['v3.1.4159'] }),
                        ),
                      ),
                      commit: v.optional(
                        v.pipe(
                          v.object({
                            subject: v.pipe(
                              v.string(),
                              v.description('The subject of the commit message.'),
                            ),
                            body: v.pipe(
                              v.string(),
                              v.description('The body of the commit message.'),
                            ),
                          }),
                          v.description('The latest commit in the pipeline.'),
                        ),
                      ),
                      origin_repository_url: v.pipe(
                        v.string(),
                        v.description(
                          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                        ),
                        v.metadata({
                          examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                        }),
                      ),
                    }),
                    v.description('VCS information for the pipeline.'),
                  ),
                ),
              }),
              v.description('A pipeline response.'),
            ),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
        }),
        v.description('List of pipelines'),
      ),
    ),
  getProjectProjectSlugPipelinePipelineNumber: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}/pipeline/{pipeline-number}',
      tags: ['Pipeline'],
      summary: 'Get a pipeline by pipeline number',
      description: 'Returns a pipeline by the pipeline number.',
      successDescription: 'A pipeline object.',
    })
    .input(v.object({ 'project-slug': v.string(), 'pipeline-number': v.any() }))
    .output(
      v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the pipeline.'),
            v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
          ),
          errors: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  type: v.pipe(
                    v.picklist([
                      'config',
                      'invalid-trigger-setup',
                      'config-fetch',
                      'timeout',
                      'permission',
                      'other',
                      'trigger-rule',
                      'plan',
                    ]),
                    v.description('The type of error.'),
                  ),
                  message: v.pipe(v.string(), v.description('A human-readable error message.')),
                }),
                v.description('An error with a type and message.'),
              ),
            ),
            v.description('A sequence of errors that have occurred within the pipeline.'),
          ),
          project_slug: v.pipe(
            v.string(),
            v.description('The project-slug for the pipeline.'),
            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the pipeline was last updated.'),
            ),
          ),
          number: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The number of the pipeline.'),
            v.metadata({ examples: [25] }),
          ),
          trigger_parameters: v.optional(
            v.record(
              v.string(),
              v.union([
                v.string(),
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.boolean(),
                v.object({}),
              ]),
            ),
          ),
          state: v.pipe(
            v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
            v.description('The current state of the pipeline.'),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was created.'),
          ),
          warnings: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  type: v.pipe(v.string(), v.description('The type of warning.')),
                  message: v.pipe(v.string(), v.description('A human-readable warning message.')),
                  description: v.pipe(
                    v.string(),
                    v.description('A short description of the warning type.'),
                  ),
                  url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('A URL with more information about the warning.'),
                    ),
                  ),
                }),
                v.description('A warning with a type and message.'),
              ),
            ),
            v.description('A sequence of warnings that have occurred within the pipeline.'),
          ),
          trigger: v.pipe(
            v.object({
              type: v.pipe(
                v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                v.description('The type of trigger.'),
              ),
              received_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the trigger was received.'),
              ),
              actor: v.pipe(
                v.object({
                  login: v.pipe(
                    v.string(),
                    v.description('The login information for the user on the VCS.'),
                  ),
                  avatar_url: v.pipe(
                    v.string(),
                    v.description("URL to the user's avatar on the VCS"),
                  ),
                }),
                v.description('The user who triggered the Pipeline.'),
              ),
            }),
            v.description('A summary of the trigger.'),
          ),
          vcs: v.optional(
            v.pipe(
              v.object({
                provider_name: v.pipe(
                  v.string(),
                  v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                  v.metadata({ examples: ['GitHub'] }),
                ),
                target_repository_url: v.pipe(
                  v.string(),
                  v.description(
                    'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                  ),
                  v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
                ),
                branch: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                    ),
                    v.metadata({ examples: ['feature/design-new-api'] }),
                  ),
                ),
                review_id: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The code review id.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                ),
                review_url: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The code review URL.'),
                    v.metadata({
                      examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                    }),
                  ),
                ),
                revision: v.pipe(
                  v.string(),
                  v.description('The code revision the pipeline ran.'),
                  v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                ),
                tag: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                    ),
                    v.metadata({ examples: ['v3.1.4159'] }),
                  ),
                ),
                commit: v.optional(
                  v.pipe(
                    v.object({
                      subject: v.pipe(
                        v.string(),
                        v.description('The subject of the commit message.'),
                      ),
                      body: v.pipe(v.string(), v.description('The body of the commit message.')),
                    }),
                    v.description('The latest commit in the pipeline.'),
                  ),
                ),
                origin_repository_url: v.pipe(
                  v.string(),
                  v.description(
                    'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                  ),
                  v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
                ),
              }),
              v.description('VCS information for the pipeline.'),
            ),
          ),
        }),
        v.description('A pipeline response.'),
      ),
    ),
  getProjectProjectSlugSchedule: oc
    .route({
      method: 'GET',
      path: '/project/{project-slug}/schedule',
      tags: ['Schedule'],
      summary: 'List schedule triggers',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nFor a given project, returns all schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. Does not return schedule triggers associated with GitHub App pipelines. To fetch schedule triggers associated with GitHub App pipelines, use the [List pipeline definition triggers](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/listPipelineDefinitionTriggers) endpoint.',
      successDescription: 'A sequence of schedules.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        'page-token': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          items: v.array(
            v.pipe(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the schedule.'),
                ),
                timetable: v.pipe(
                  v.union([
                    v.object({
                      'per-hour': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Number of times a schedule triggers per hour, value must be between 1 and 60',
                        ),
                      ),
                      'hours-of-day': v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Hour in a day in UTC, value must be between 0 and 24'),
                          ),
                        ),
                        v.description('Hours in a day in which the schedule triggers.'),
                      ),
                      'days-of-week': v.pipe(
                        v.array(
                          v.pipe(
                            v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                            v.description('Day in a week, in three letters format'),
                          ),
                        ),
                        v.description('Days in a week in which the schedule triggers.'),
                      ),
                      'days-of-month': v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Day in a month, between 1 and 31.'),
                            ),
                          ),
                          v.description(
                            'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                          ),
                        ),
                      ),
                      months: v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.picklist([
                                'MAR',
                                'NOV',
                                'DEC',
                                'JUN',
                                'MAY',
                                'OCT',
                                'FEB',
                                'APR',
                                'SEP',
                                'AUG',
                                'JAN',
                                'JUL',
                              ]),
                              v.description('Month, in three letters format.'),
                            ),
                          ),
                          v.description('Months in which the schedule triggers.'),
                        ),
                      ),
                    }),
                    v.object({
                      'per-hour': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Number of times a schedule triggers per hour, value must be between 1 and 60',
                        ),
                      ),
                      'hours-of-day': v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Hour in a day in UTC, value must be between 0 and 24'),
                          ),
                        ),
                        v.description('Hours in a day in which the schedule triggers.'),
                      ),
                      'days-of-month': v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Day in a month, between 1 and 31.'),
                          ),
                        ),
                        v.description(
                          'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                        ),
                      ),
                      'days-of-week': v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                              v.description('Day in a week, in three letters format'),
                            ),
                          ),
                          v.description('Days in a week in which the schedule triggers.'),
                        ),
                      ),
                      months: v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.picklist([
                                'MAR',
                                'NOV',
                                'DEC',
                                'JUN',
                                'MAY',
                                'OCT',
                                'FEB',
                                'APR',
                                'SEP',
                                'AUG',
                                'JAN',
                                'JUL',
                              ]),
                              v.description('Month, in three letters format.'),
                            ),
                          ),
                          v.description('Months in which the schedule triggers.'),
                        ),
                      ),
                    }),
                  ]),
                  v.description('Timetable that specifies when a schedule triggers.'),
                ),
                'updated-at': v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the pipeline was last updated.'),
                ),
                name: v.pipe(v.string(), v.description('Name of the schedule.')),
                'created-at': v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the pipeline was created.'),
                ),
                'project-slug': v.pipe(
                  v.string(),
                  v.description('The project-slug for the schedule'),
                  v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                ),
                parameters: v.pipe(
                  v.record(
                    v.string(),
                    v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
                  ),
                  v.description(
                    'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                  ),
                  v.metadata({
                    examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                  }),
                ),
                actor: v.pipe(
                  v.object({
                    avatar_url: v.pipe(
                      v.string(),
                      v.description("URL to the user's avatar on the VCS"),
                    ),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The unique ID of the user.'),
                    ),
                    login: v.pipe(
                      v.string(),
                      v.description('The login information for the user on the VCS.'),
                    ),
                    name: v.pipe(v.string(), v.description('The name of the user.')),
                  }),
                  v.description('The attribution actor who will run the scheduled pipeline.'),
                ),
                description: v.pipe(v.string(), v.description('Description of the schedule.')),
              }),
              v.description('A schedule response'),
            ),
          ),
          next_page_token: v.pipe(
            v.string(),
            v.description(
              'A token to pass as a `page-token` query parameter to return the next page of results.',
            ),
          ),
        }),
        v.description('A sequence of schedules'),
      ),
    ),
  postProjectProjectSlugSchedule: oc
    .route({
      method: 'POST',
      path: '/project/{project-slug}/schedule',
      tags: ['Schedule'],
      summary: 'Create a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreates a schedule and returns the created schedule. Available only on organizations of type `bitbucket` and `github`, and for the latter will exclusively create schedule triggers associated with the GitHub OAuth pipeline definition. For projects of type `circleci`, or to create schedule triggers for GitHub App pipeline definitions, use the [Create trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/createTrigger) endpoint.',
      successStatus: 201,
      successDescription: 'A schedule object.',
    })
    .input(
      v.object({
        'project-slug': v.string(),
        name: v.pipe(v.string(), v.description('Name of the schedule.')),
        timetable: v.pipe(
          v.union([
            v.object({
              'per-hour': v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
              ),
              'hours-of-day': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Hour in a day in UTC, value must be between 0 and 24'),
                  ),
                ),
                v.description('Hours in a day in which the schedule triggers.'),
              ),
              'days-of-week': v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
              'days-of-month': v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
              ),
              months: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'MAR',
                        'NOV',
                        'DEC',
                        'JUN',
                        'MAY',
                        'OCT',
                        'FEB',
                        'APR',
                        'SEP',
                        'AUG',
                        'JAN',
                        'JUL',
                      ]),
                      v.description('Month, in three letters format.'),
                    ),
                  ),
                  v.description('Months in which the schedule triggers.'),
                ),
              ),
            }),
            v.object({
              'per-hour': v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
              ),
              'hours-of-day': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Hour in a day in UTC, value must be between 0 and 24'),
                  ),
                ),
                v.description('Hours in a day in which the schedule triggers.'),
              ),
              'days-of-month': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
              'days-of-week': v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
              ),
              months: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'MAR',
                        'NOV',
                        'DEC',
                        'JUN',
                        'MAY',
                        'OCT',
                        'FEB',
                        'APR',
                        'SEP',
                        'AUG',
                        'JAN',
                        'JUL',
                      ]),
                      v.description('Month, in three letters format.'),
                    ),
                  ),
                  v.description('Months in which the schedule triggers.'),
                ),
              ),
            }),
          ]),
          v.description('Timetable that specifies when a schedule triggers.'),
        ),
        'attribution-actor': v.pipe(
          v.picklist(['current', 'system']),
          v.description('The attribution-actor of the scheduled pipeline.'),
          v.metadata({ examples: ['current'] }),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
          v.description(
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          ),
          v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description of the schedule.'))),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the schedule.'),
          ),
          timetable: v.pipe(
            v.union([
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-week': v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
                'days-of-month': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day in a month, between 1 and 31.'),
                      ),
                    ),
                    v.description(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-month': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
                'days-of-week': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                        v.description('Day in a week, in three letters format'),
                      ),
                    ),
                    v.description('Days in a week in which the schedule triggers.'),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
            ]),
            v.description('Timetable that specifies when a schedule triggers.'),
          ),
          'updated-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was last updated.'),
          ),
          name: v.pipe(v.string(), v.description('Name of the schedule.')),
          'created-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was created.'),
          ),
          'project-slug': v.pipe(
            v.string(),
            v.description('The project-slug for the schedule'),
            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
          ),
          parameters: v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            ),
            v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
          ),
          actor: v.pipe(
            v.object({
              avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The unique ID of the user.'),
              ),
              login: v.pipe(
                v.string(),
                v.description('The login information for the user on the VCS.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the user.')),
            }),
            v.description('The attribution actor who will run the scheduled pipeline.'),
          ),
          description: v.pipe(v.string(), v.description('Description of the schedule.')),
        }),
        v.description('A schedule response'),
      ),
    ),
  getScheduleScheduleId: oc
    .route({
      method: 'GET',
      path: '/schedule/{schedule-id}',
      tags: ['Schedule'],
      summary:
        'Get a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet a schedule by id.',
      successDescription: 'A schedule object.',
    })
    .input(
      v.object({
        'schedule-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the schedule.'),
          ),
          timetable: v.pipe(
            v.union([
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-week': v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
                'days-of-month': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day in a month, between 1 and 31.'),
                      ),
                    ),
                    v.description(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-month': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
                'days-of-week': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                        v.description('Day in a week, in three letters format'),
                      ),
                    ),
                    v.description('Days in a week in which the schedule triggers.'),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
            ]),
            v.description('Timetable that specifies when a schedule triggers.'),
          ),
          'updated-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was last updated.'),
          ),
          name: v.pipe(v.string(), v.description('Name of the schedule.')),
          'created-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was created.'),
          ),
          'project-slug': v.pipe(
            v.string(),
            v.description('The project-slug for the schedule'),
            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
          ),
          parameters: v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            ),
            v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
          ),
          actor: v.pipe(
            v.object({
              avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The unique ID of the user.'),
              ),
              login: v.pipe(
                v.string(),
                v.description('The login information for the user on the VCS.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the user.')),
            }),
            v.description('The attribution actor who will run the scheduled pipeline.'),
          ),
          description: v.pipe(v.string(), v.description('Description of the schedule.')),
        }),
        v.description('A schedule response'),
      ),
    ),
  deleteScheduleScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/schedule/{schedule-id}',
      tags: ['Schedule'],
      summary: 'Delete a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDeletes a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
      successDescription: 'A confirmation message.',
    })
    .input(
      v.object({
        'schedule-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  patchScheduleScheduleId: oc
    .route({
      method: 'PATCH',
      path: '/schedule/{schedule-id}',
      tags: ['Schedule'],
      summary: 'Update a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdates a schedule and returns the updated schedule. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. To update schedule triggers for GitHub App pipeline definitions, use the [Update trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/updateTrigger) endpoint.',
      successDescription: 'A schedule object.',
    })
    .input(
      v.object({
        'schedule-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description of the schedule.'))),
        name: v.optional(v.pipe(v.string(), v.description('Name of the schedule.'))),
        timetable: v.optional(
          v.pipe(
            v.partial(
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-week': v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
                'days-of-month': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
                months: v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'MAR',
                        'NOV',
                        'DEC',
                        'JUN',
                        'MAY',
                        'OCT',
                        'FEB',
                        'APR',
                        'SEP',
                        'AUG',
                        'JAN',
                        'JUL',
                      ]),
                      v.description('Month, in three letters format.'),
                    ),
                  ),
                  v.description('Months in which the schedule triggers.'),
                ),
              }),
            ),
            v.description('Timetable that specifies when a schedule triggers.'),
          ),
        ),
        'attribution-actor': v.optional(
          v.pipe(
            v.picklist(['current', 'system']),
            v.description('The attribution-actor of the scheduled pipeline.'),
            v.metadata({ examples: ['current'] }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            ),
            v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the schedule.'),
          ),
          timetable: v.pipe(
            v.union([
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-week': v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
                'days-of-month': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day in a month, between 1 and 31.'),
                      ),
                    ),
                    v.description(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-month': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
                'days-of-week': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                        v.description('Day in a week, in three letters format'),
                      ),
                    ),
                    v.description('Days in a week in which the schedule triggers.'),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
            ]),
            v.description('Timetable that specifies when a schedule triggers.'),
          ),
          'updated-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was last updated.'),
          ),
          name: v.pipe(v.string(), v.description('Name of the schedule.')),
          'created-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the pipeline was created.'),
          ),
          'project-slug': v.pipe(
            v.string(),
            v.description('The project-slug for the schedule'),
            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
          ),
          parameters: v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            ),
            v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
          ),
          actor: v.pipe(
            v.object({
              avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The unique ID of the user.'),
              ),
              login: v.pipe(
                v.string(),
                v.description('The login information for the user on the VCS.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the user.')),
            }),
            v.description('The attribution actor who will run the scheduled pipeline.'),
          ),
          description: v.pipe(v.string(), v.description('Description of the schedule.')),
        }),
        v.description('A schedule response'),
      ),
    ),
  getUserId: oc
    .route({
      method: 'GET',
      path: '/user/{id}',
      tags: ['User'],
      summary: 'User Information',
      description: 'Provides information about the user with the given ID.',
      successDescription: 'User login information.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique ID of the user.'),
        ),
        login: v.pipe(v.string(), v.description('The login information for the user on the VCS.')),
        name: v.pipe(v.string(), v.description('The name of the user.')),
      }),
    ),
  postWorkflowIdApproveApprovalRequestId: oc
    .route({
      method: 'POST',
      path: '/workflow/{id}/approve/{approval_request_id}',
      tags: ['Workflow'],
      summary: 'Approve a job',
      description: 'Approves a pending approval job in a workflow.',
      successStatus: 202,
      successDescription: 'A confirmation message.',
    })
    .input(
      v.object({
        approval_request_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  postWorkflowIdCancel: oc
    .route({
      method: 'POST',
      path: '/workflow/{id}/cancel',
      tags: ['Workflow'],
      summary: 'Cancel a workflow',
      description: 'Cancels a running workflow.',
      successStatus: 202,
      successDescription: 'A confirmation message.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    ),
  getWorkflowIdJob: oc
    .route({
      method: 'GET',
      path: '/workflow/{id}/job',
      tags: ['Workflow'],
      summary: "Get a workflow's jobs",
      description: 'Returns a sequence of jobs for a workflow.',
      successDescription: 'A paginated sequence of jobs.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        items: v.array(
          v.pipe(
            v.object({
              canceled_by: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the user.'),
                ),
              ),
              dependencies: v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('The unique ID of the job.'),
                  ),
                ),
                v.description(
                  'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
                ),
              ),
              job_number: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('The number of the job.'),
                  v.metadata({ examples: [1] }),
                ),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The unique ID of the job.'),
              ),
              started_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the job started.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the job.')),
              approved_by: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the user.'),
                ),
              ),
              project_slug: v.pipe(
                v.string(),
                v.description('The project-slug for the job.'),
                v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
              ),
              status: v.pipe(
                v.picklist([
                  'success',
                  'running',
                  'not_run',
                  'failed',
                  'retried',
                  'queued',
                  'not_running',
                  'infrastructure_fail',
                  'timedout',
                  'on_hold',
                  'terminated-unknown',
                  'blocked',
                  'canceled',
                  'unauthorized',
                ]),
                v.description('The current status of the job.'),
              ),
              type: v.pipe(v.picklist(['build', 'approval']), v.description('The type of job.')),
              requires: v.optional(
                v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.array(
                        v.picklist(['success', 'not_run', 'failed', 'canceled', 'unauthorized']),
                      ),
                      v.description(
                        'A sequence of statuses that the job must have one of to satisfy a dependency.',
                      ),
                    ),
                  ),
                  v.description(
                    'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
                  ),
                  v.metadata({
                    examples: [
                      {
                        'd212e286-9962-4ed7-92e2-8699622ed720': ['success'],
                        '74be7583-44de-42a6-be75-8344de52a6f2': ['failed', 'canceled'],
                        'a3349b77-90f7-4a39-b49b-7790f7da3943': ['success', 'failed', 'canceled'],
                      },
                    ],
                  }),
                ),
              ),
              stopped_at: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The time when the job stopped.'),
                ),
              ),
              approval_request_id: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the job.'),
                ),
              ),
            }),
            v.description('Job'),
          ),
        ),
        next_page_token: v.pipe(
          v.string(),
          v.description(
            'A token to pass as a `page-token` query parameter to return the next page of results.',
          ),
        ),
      }),
    ),
  postWorkflowIdRerun: oc
    .route({
      method: 'POST',
      path: '/workflow/{id}/rerun',
      tags: ['Workflow'],
      summary: 'Rerun a workflow',
      description: 'Reruns a workflow.',
      successStatus: 202,
      successDescription: 'A confirmation message.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        enable_ssh: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        from_failed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        jobs: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('A list of job IDs to rerun.'),
            v.metadata({
              examples: [
                ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
              ],
            }),
          ),
        ),
        sparse_tree: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          workflow_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The ID of the newly-created workflow.'),
            v.metadata({ examples: ['0e53027b-521a-4c40-9042-47e72b3c63a3'] }),
          ),
        }),
        v.description('A response to rerunning a workflow'),
      ),
    ),
  getOrgOrgIDOidcCustomClaims: oc
    .route({
      method: 'GET',
      path: '/org/{orgID}/oidc-custom-claims',
      tags: ['OIDC Token Management'],
      summary: 'Get org-level claims',
      description: 'Fetches org-level custom claims of OIDC identity tokens',
      successDescription: 'Claims successfully fetched.',
    })
    .input(
      v.object({
        orgID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ClaimResponseSchema),
  deleteOrgOrgIDOidcCustomClaims: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgID}/oidc-custom-claims',
      tags: ['OIDC Token Management'],
      summary: 'Delete org-level claims',
      description: 'Deletes org-level custom claims of OIDC identity tokens',
      successDescription: 'Claims successfully deleted.',
    })
    .input(
      v.object({
        orgID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        claims: v.string(),
      }),
    )
    .output(ClaimResponseSchema),
  patchOrgOrgIDOidcCustomClaims: oc
    .route({
      method: 'PATCH',
      path: '/org/{orgID}/oidc-custom-claims',
      tags: ['OIDC Token Management'],
      summary: 'Patch org-level claims',
      description: 'Creates/Updates org-level custom claims of OIDC identity tokens',
      successDescription: 'Claims successfully patched.',
    })
    .input(
      v.object({
        orgID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        audience: v.optional(v.array(v.string())),
        ttl: v.optional(JSONDurationSchema),
      }),
    )
    .output(ClaimResponseSchema),
  getOrgOrgIDProjectProjectIDOidcCustomClaims: oc
    .route({
      method: 'GET',
      path: '/org/{orgID}/project/{projectID}/oidc-custom-claims',
      tags: ['OIDC Token Management'],
      summary: 'Get project-level claims',
      description: 'Fetches project-level custom claims of OIDC identity tokens',
      successDescription: 'Claims successfully fetched.',
    })
    .input(
      v.object({
        orgID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ClaimResponseSchema),
  deleteOrgOrgIDProjectProjectIDOidcCustomClaims: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgID}/project/{projectID}/oidc-custom-claims',
      tags: ['OIDC Token Management'],
      summary: 'Delete project-level claims',
      description: 'Deletes project-level custom claims of OIDC identity tokens',
      successDescription: 'Claims successfully deleted.',
    })
    .input(
      v.object({
        orgID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        claims: v.string(),
      }),
    )
    .output(ClaimResponseSchema),
  patchOrgOrgIDProjectProjectIDOidcCustomClaims: oc
    .route({
      method: 'PATCH',
      path: '/org/{orgID}/project/{projectID}/oidc-custom-claims',
      tags: ['OIDC Token Management'],
      summary: 'Patch project-level claims',
      description: 'Creates/Updates project-level custom claims of OIDC identity tokens',
      successDescription: 'Claims successfully patched.',
    })
    .input(
      v.object({
        orgID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        projectID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        audience: v.optional(v.array(v.string())),
        ttl: v.optional(JSONDurationSchema),
      }),
    )
    .output(ClaimResponseSchema),
  getOwnerOwnerIDContextContextDecision: oc
    .route({
      method: 'GET',
      path: '/owner/{ownerID}/context/{context}/decision',
      tags: ['Policy Management'],
      summary: "Retrieves the owner's decision audit logs.",
      description:
        "This endpoint will return a list of decision audit logs that were made using this owner's policies.",
      successDescription: 'Decision logs successfully retrieved.',
    })
    .input(
      v.object({
        ownerID: v.string(),
        context: v.string(),
        status: v.optional(v.string()),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        branch: v.optional(v.string()),
        project_id: v.optional(v.string()),
        build_number: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(DecisionLogSchema)),
  postOwnerOwnerIDContextContextDecision: oc
    .route({
      method: 'POST',
      path: '/owner/{ownerID}/context/{context}/decision',
      tags: ['Policy Management'],
      summary: 'Makes a decision',
      description:
        "This endpoint will evaluate input data (config+metadata) against owner's stored policies and return a decision.",
      successDescription:
        'Decision rendered by applying the policy against the provided data. Response will be modeled by the data and rego processed.',
    })
    .input(
      v.object({
        ownerID: v.string(),
        context: v.string(),
        input: v.string(),
        metadata: v.optional(v.object({})),
      }),
    )
    .output(DecisionSchema),
  getOwnerOwnerIDContextContextDecisionSettings: oc
    .route({
      method: 'GET',
      path: '/owner/{ownerID}/context/{context}/decision/settings',
      tags: ['Policy Management'],
      summary: 'Get the decision settings',
      description:
        'This endpoint retrieves the current decision settings (eg enable/disable policy evaluation)',
      successDescription: 'Decision settings successfully retrieved.',
    })
    .input(v.object({ ownerID: v.string(), context: v.string() }))
    .output(DecisionSettingsSchema),
  patchOwnerOwnerIDContextContextDecisionSettings: oc
    .route({
      method: 'PATCH',
      path: '/owner/{ownerID}/context/{context}/decision/settings',
      tags: ['Policy Management'],
      summary: 'Set the decision settings',
      description:
        'This endpoint allows modifying decision settings (eg enable/disable policy evaluation)',
      successDescription: 'Decision settings successfully set.',
    })
    .input(v.object({ ownerID: v.string(), context: v.string(), enabled: v.optional(v.boolean()) }))
    .output(DecisionSettingsSchema),
  getOwnerOwnerIDContextContextDecisionDecisionID: oc
    .route({
      method: 'GET',
      path: '/owner/{ownerID}/context/{context}/decision/{decisionID}',
      tags: ['Policy Management'],
      summary: "Retrieves the owner's decision audit log by given decisionID",
      description: 'This endpoint will retrieve a decision for a given decision log ID',
      successDescription: 'Decision log successfully retrieved.',
    })
    .input(v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }))
    .output(DecisionLogSchema),
  getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle: oc
    .route({
      method: 'GET',
      path: '/owner/{ownerID}/context/{context}/decision/{decisionID}/policy-bundle',
      tags: ['Policy Management'],
      summary: 'Retrieves Policy Bundle for a given decision log ID',
      description: 'This endpoint will retrieve a policy bundle for a given decision log ID',
      successDescription: 'Policy-Bundle retrieved successfully for given decision log ID',
    })
    .input(v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }))
    .output(PolicyBundleSchema),
  getOwnerOwnerIDContextContextPolicyBundle: oc
    .route({
      method: 'GET',
      path: '/owner/{ownerID}/context/{context}/policy-bundle',
      tags: ['Policy Management'],
      summary: 'Retrieves Policy Bundle',
      description: 'This endpoint will retrieve a policy bundle',
      successDescription: 'Policy-Bundle retrieved successfully.',
    })
    .input(v.object({ ownerID: v.string(), context: v.string() }))
    .output(PolicyBundleSchema),
  postOwnerOwnerIDContextContextPolicyBundle: oc
    .route({
      method: 'POST',
      path: '/owner/{ownerID}/context/{context}/policy-bundle',
      tags: ['Policy Management'],
      summary: 'Creates policy bundle for the context',
      description:
        'This endpoint replaces the current policy bundle with the provided policy bundle',
      successDescription: 'Policy-Bundle diff successfully returned.',
    })
    .input(
      v.object({
        ownerID: v.string(),
        context: v.string(),
        dry: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        policies: v.optional(
          v.record(v.string(), v.pipe(v.string(), v.description('policy content'))),
        ),
      }),
    )
    .output(BundleDiffSchema),
  getOwnerOwnerIDContextContextPolicyBundlePolicyName: oc
    .route({
      method: 'GET',
      path: '/owner/{ownerID}/context/{context}/policy-bundle/{policyName}',
      tags: ['Policy Management'],
      summary: 'Retrieves a policy document',
      description: 'This endpoint will retrieve a policy document.',
      successDescription: 'Policy retrieved successfully.',
    })
    .input(v.object({ ownerID: v.string(), context: v.string(), policyName: v.string() }))
    .output(PolicySchema),
  getContext: oc
    .route({
      method: 'GET',
      path: '/context',
      tags: ['Context'],
      summary: 'List contexts',
      description: 'List all contexts for an owner.',
      successDescription: 'A paginated list of contexts',
    })
    .input(
      v.object({
        'owner-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'owner-slug': v.optional(v.string()),
        'owner-type': v.optional(v.picklist(['account', 'organization'])),
        'page-token': v.optional(v.string()),
      }),
    )
    .output(ContextListSchema),
  postContext: oc
    .route({
      method: 'POST',
      path: '/context',
      tags: ['Context'],
      summary: 'Create a new context',
      description: 'Creates a new context in the specified organization.',
      successDescription: 'The new context',
    })
    .input(ContextCreatedSchema)
    .output(
      v.strictObject({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique ID of the context.'),
        ),
        name: v.pipe(v.string(), v.description('The user-defined name of the context.')),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the context was created.'),
          v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
        ),
      }),
    ),
  getContextContextId: oc
    .route({
      method: 'GET',
      path: '/context/{context_id}',
      tags: ['Context'],
      summary: 'Get a context',
      description: 'Returns basic information about a context.',
      successDescription: 'The context',
    })
    .input(
      v.object({
        context_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ContextSchema),
  deleteContextContextId: oc
    .route({
      method: 'DELETE',
      path: '/context/{context_id}',
      tags: ['Context'],
      summary: 'Delete a context',
      description:
        'Delete a context by its ID. Will also delete all environment variables inside the context.',
      successDescription: 'A confirmation message',
    })
    .input(
      v.object({
        context_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DeleteContextResponseSchema),
  getContextContextIdEnvironmentVariable: oc
    .route({
      method: 'GET',
      path: '/context/{context_id}/environment-variable',
      tags: ['Context'],
      summary: 'List environment variables',
      description:
        'List information about environment variables in a context, not including their values.',
      successDescription: 'A paginated list of environment variables',
    })
    .input(
      v.object({
        context_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'page-token': v.optional(v.string()),
      }),
    )
    .output(EnvVarListSchema),
  putContextContextIdEnvironmentVariableEnvVarName: oc
    .route({
      method: 'PUT',
      path: '/context/{context_id}/environment-variable/{env_var_name}',
      tags: ['Context'],
      summary: 'Add or update an environment variable',
      description:
        'Create or update an environment variable within a context. Returns information about the environment variable, not including its value.',
      successDescription: 'The new environment variable',
    })
    .input(
      v.object({
        context_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        env_var_name: v.string(),
        value: v.pipe(
          v.string(),
          v.description('The value of the environment variable'),
          v.metadata({ examples: ['some-secret-value'] }),
        ),
      }),
    )
    .output(UpdateEnvVarSchema),
  deleteContextContextIdEnvironmentVariableEnvVarName: oc
    .route({
      method: 'DELETE',
      path: '/context/{context_id}/environment-variable/{env_var_name}',
      tags: ['Context'],
      summary: 'Remove an environment variable',
      description: 'Delete an environment variable from a context.',
      successDescription: 'A confirmation message',
    })
    .input(
      v.object({
        context_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        env_var_name: v.string(),
      }),
    )
    .output(DeleteEnvVarSchema),
  getContextContextIdRestrictions: oc
    .route({
      method: 'GET',
      path: '/context/{context_id}/restrictions',
      tags: ['Context'],
      summary: 'Get context restrictions',
      description: 'Gets a list of project and expression restrictions associated with a context.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        context_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ContextProjectRestrictionsListSchema),
  postContextContextIdRestrictions: oc
    .route({
      method: 'POST',
      path: '/context/{context_id}/restrictions',
      tags: ['Context'],
      summary: 'Create context restriction',
      description: 'Creates project or expression restriction on a context.',
      successStatus: 201,
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        context_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        restriction_type: v.optional(
          v.pipe(
            v.picklist(['project', 'expression', 'group']),
            v.description('Type of the restriction.'),
          ),
        ),
        restriction_value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
            ),
          ),
        ),
      }),
    )
    .output(RestrictionCreatedSchema),
  deleteContextContextIdRestrictionsRestrictionId: oc
    .route({
      method: 'DELETE',
      path: '/context/{context_id}/restrictions/{restriction_id}',
      tags: ['Context'],
      summary: 'Delete context restriction',
      description: 'Deletes a project, expression or group restriction from a context.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        context_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        restriction_id: v.string(),
      }),
    )
    .output(RestrictionDeletedSchema),
  getProjectProviderOrganizationProjectSettings: oc
    .route({
      method: 'GET',
      path: '/project/{provider}/{organization}/{project}/settings',
      tags: ['Project'],
      summary: 'Get project settings',
      description:
        'Returns a list of the advanced settings for a CircleCI project, whether enabled (true) or not (false).',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
      }),
    )
    .output(ProjectSettingsSchema),
  patchProjectProviderOrganizationProjectSettings: oc
    .route({
      method: 'PATCH',
      path: '/project/{provider}/{organization}/{project}/settings',
      tags: ['Project'],
      summary: 'Update project settings',
      description: 'Updates one or more of the advanced settings for a CircleCI project.',
      successDescription:
        'Successful response. Always includes the full advanced settings object. Returned even when the provided updates match the existing settings, but can also be returned when `oss: true` fails to set.',
    })
    .input(
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
        advanced: v.optional(
          v.partial(
            v.strictObject({
              autocancel_builds: v.pipe(
                v.boolean(),
                v.description(
                  'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
                ),
              ),
              build_fork_prs: v.pipe(
                v.boolean(),
                v.description('Run builds for pull requests from forks.'),
              ),
              build_prs_only: v.pipe(
                v.boolean(),
                v.description(
                  'Once enabled, we will only build branches that have associated pull requests open.',
                ),
              ),
              disable_ssh: v.pipe(
                v.boolean(),
                v.description(
                  'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
                ),
              ),
              forks_receive_secret_env_vars: v.pipe(
                v.boolean(),
                v.description(
                  "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
                ),
              ),
              oss: v.pipe(
                v.boolean(),
                v.description(
                  'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
                ),
              ),
              set_github_status: v.pipe(
                v.boolean(),
                v.description(
                  "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
                ),
              ),
              setup_workflows: v.pipe(
                v.boolean(),
                v.description(
                  'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
                ),
              ),
              write_settings_requires_admin: v.pipe(
                v.boolean(),
                v.description(
                  'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
                ),
              ),
              pr_only_branch_overrides: v.pipe(
                v.array(v.string()),
                v.description(
                  'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(ProjectSettingsSchema),
  getOrganizationsOrgIdGroups: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/groups',
      tags: ['Groups'],
      summary: 'Groups in an organization',
      description:
        '**CircleCI Server:** Use this endpoint to get the ID of a security group (a GitHub Enterprise team) for a context restriction. Pass the returned `id` as `restriction_value`, with `restriction_type` set to `group`, to [Create context restriction](https://circleci.com/docs/api/v2/index.html#tag/Context/operation/createContextRestriction).\n\nGet all the groups in an organization.',
      successDescription:
        'Successfully get all the groups in an organization. Results are paginated.',
    })
    .input(
      v.object({
        org_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'page-token': v.optional(v.string()),
      }),
    )
    .output(GroupsSchema),
  postOrganizationsOrgIdGroups: oc
    .route({
      method: 'POST',
      path: '/organizations/{org_id}/groups',
      tags: ['Groups'],
      summary: 'Create Groups',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a new group under the organization. Currently only supported for standalone organizations.',
      successStatus: 201,
      successDescription: 'Successful creation of a group.',
    })
    .input(
      v.object({
        org_id: v.string(),
        name: v.pipe(v.string(), v.description('Name of the group')),
        description: v.optional(
          v.pipe(v.string(), v.description('Description to describe the group')),
        ),
      }),
    )
    .output(GroupSchema),
  getOrganizationsOrgIdGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/groups/{group_id}',
      tags: ['Groups'],
      summary: 'A group in an organization',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a group in an organization. Currently only supported for standalone organizations.',
      successDescription: 'Successfully gets a group. Members not included.',
    })
    .input(
      v.object({
        org_id: v.string(),
        group_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GroupSchema),
  deleteOrganizationsOrgIdGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{org_id}/groups/{group_id}',
      tags: ['Groups'],
      summary: 'Delete a group',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete a group in an organization. This will remove all members from the group as well, and the subsequent role grants tied to the group. Currently only supported for standalone organizations.',
      successDescription: 'Successful deletion of a group.',
    })
    .input(
      v.object({
        org_id: v.string(),
        group_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.strictObject({ message: v.optional(v.string(), 'Group deleted.') })),
  postOrganizationsOrgIdUsageExportJob: oc
    .route({
      method: 'POST',
      path: '/organizations/{org_id}/usage_export_job',
      tags: ['Usage'],
      summary: 'Create a usage export',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.\n\nSubmits a request to create a usage export for an organization.',
      successStatus: 201,
      successDescription: 'Usage export created successfully',
    })
    .input(
      v.object({
        org_id: v.string(),
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
          ),
        ),
        end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
          ),
        ),
        shared_org_ids: v.optional(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Additional shared org IDs to to include data for in the generated usage export.',
              ),
            ),
          ),
        ),
      }),
    )
    .output(UsageExportJobSchema),
  getOrganizationsOrgIdUsageExportJobUsageExportJobId: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/usage_export_job/{usage_export_job_id}',
      tags: ['Usage'],
      summary: 'Get a usage export',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.\n\nGets a usage export for an organization.',
      successDescription: 'Usage export fetched successfully',
    })
    .input(
      v.object({
        org_id: v.string(),
        usage_export_job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetUsageExportJobStatusSchema),
  postProjectProviderOrganizationProjectPipelineRun: oc
    .route({
      method: 'POST',
      path: '/project/{provider}/{organization}/{project}/pipeline/run',
      tags: ['Pipeline'],
      summary: '[Recommended] Trigger a new pipeline',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. To trigger a pipeline on Server, use [Trigger a new pipeline](https://circleci.com/docs/api/v2/index.html#tag/Pipeline/operation/triggerPipeline).\n\nTrigger a pipeline given a pipeline definition ID. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, or `bitbucket_oauth`.\n\nThe slash-separated project slug is shown in Project Settings > Overview.\n\nDepending on the organization type, the project slug may have a human-readable format (`vcs_type/org_name/project_name`)\nor be an opaque string (e.g. `circleci/43G3lM5RtfFE7v5sa4nWAU/44n9wujWcTnVZ2b5S8Fnat`).',
      successDescription: 'Successful response with no created pipeline.',
    })
    .input(
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
        definition_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
            ),
            v.metadata({ examples: ['2338d0ae-5541-4bbf-88a2-55e9f7281f80'] }),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                branch: v.pipe(
                  v.string(),
                  v.description(
                    'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
                  ),
                  v.metadata({ examples: ['main'] }),
                ),
                tag: v.pipe(
                  v.string(),
                  v.description(
                    'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
                  ),
                  v.metadata({ examples: ['v2'] }),
                ),
              }),
            ),
            v.metadata({ examples: [{ branch: 'main' }] }),
          ),
        ),
        checkout: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                branch: v.pipe(
                  v.string(),
                  v.description(
                    'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
                  ),
                  v.metadata({ examples: ['main'] }),
                ),
                tag: v.pipe(
                  v.string(),
                  v.description(
                    'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
                  ),
                  v.metadata({ examples: ['v2'] }),
                ),
              }),
            ),
            v.metadata({ examples: [{ tag: 'v2' }] }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
            ),
            v.metadata({
              examples: [{ example_param: 'my value', example_param2: true, example_param3: 3 }],
            }),
          ),
        ),
      }),
    )
    .output(PipelineNotTriggeredResponseSchema),
  getProjectsProjectIdPipelineDefinitions: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/pipeline-definitions',
      tags: ['Pipeline Definition'],
      summary: 'List pipeline definitions',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList all pipeline definitions for a given project. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ project_id: v.string() }))
    .output(PipelineDefinitionListSchema),
  postProjectsProjectIdPipelineDefinitions: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/pipeline-definitions',
      tags: ['Pipeline Definition'],
      summary: 'Create pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a pipeline definition for a given project. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        project_id: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the pipeline definition.'),
          v.metadata({ examples: ['Some pipeline name'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the pipeline definition.'),
            v.metadata({ examples: ['Some pipeline description'] }),
          ),
        ),
        config_source: v.union([
          v.pipe(
            v.strictObject({
              provider: v.pipe(
                v.picklist(['github_app', 'github_server']),
                v.description(
                  'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
                ),
                v.metadata({ examples: ['github_app'] }),
              ),
              repo: v.strictObject({
                external_id: v.pipe(
                  v.string(),
                  v.description(
                    'External identifier for the repository, as defined by the respective version control provider.',
                  ),
                  v.metadata({ examples: ['some-repo-id'] }),
                ),
              }),
              file_path: v.pipe(
                v.string(),
                v.description(
                  'Path to CircleCI config YAML file to use for this pipeline definition.',
                ),
                v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
              ),
            }),
            v.description('Config source for external providers (repo required)'),
          ),
          v.pipe(
            v.strictObject({
              provider: v.pipe(
                v.literal('circleci'),
                v.description('The integration provider for this resource.'),
              ),
              file_path: v.pipe(
                v.string(),
                v.description(
                  'Path to CircleCI config YAML file to use for this pipeline definition.',
                ),
                v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
              ),
            }),
            v.description('Config source for CircleCI provider (no repo required)'),
          ),
        ]),
        checkout_source: v.pipe(
          v.strictObject({
            provider: v.pipe(
              v.picklist(['github_app', 'github_server']),
              v.description(
                'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
              ),
              v.metadata({ examples: ['github_app'] }),
            ),
            repo: v.strictObject({
              external_id: v.pipe(
                v.string(),
                v.description(
                  'External identifier for the repository, as defined by the respective version control provider.',
                ),
                v.metadata({ examples: ['some-repo-id'] }),
              ),
            }),
          }),
          v.description('The resource to be used when running the `checkout` command.'),
        ),
      }),
    )
    .output(PipelineDefinitionSchema),
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
      tags: ['Pipeline Definition'],
      summary: 'Get pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, `bitbucket_oauth` or `gitlab`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ project_id: v.string(), pipeline_definition_id: v.string() }))
    .output(PipelineDefinitionSchema),
  deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
      tags: ['Pipeline Definition'],
      summary: 'Delete pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ project_id: v.string(), pipeline_definition_id: v.string() }))
    .output(PipelineDefinitionDeletedSchema),
  patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
      tags: ['Pipeline Definition'],
      summary: 'Update pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdate pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        project_id: v.string(),
        pipeline_definition_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the pipeline definition.'),
            v.metadata({ examples: ['Some pipeline name'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the pipeline definition.'),
            v.metadata({ examples: ['Some pipeline description'] }),
          ),
        ),
        config_source: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                file_path: v.pipe(
                  v.string(),
                  v.description(
                    'Path to CircleCI config YAML file to use for this pipeline definition.',
                  ),
                  v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
                ),
              }),
            ),
            v.description(
              'The resource that stores the CircleCI config YAML used for this pipeline definition.',
            ),
          ),
        ),
        checkout_source: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                provider: v.pipe(
                  v.string(),
                  v.description(
                    'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
                  ),
                  v.metadata({ examples: ['github_app'] }),
                ),
                repo: v.partial(
                  v.strictObject({
                    external_id: v.pipe(
                      v.string(),
                      v.description(
                        'External identifier for the repository, as defined by the respective version control provider.',
                      ),
                      v.metadata({ examples: ['some-repo-id'] }),
                    ),
                  }),
                ),
              }),
            ),
            v.description('The resource to be used when running the `checkout` command.'),
          ),
        ),
      }),
    )
    .output(PipelineDefinitionSchema),
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers',
      tags: ['Trigger'],
      summary: 'List pipeline definition triggers',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList all triggers for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ project_id: v.string(), pipeline_definition_id: v.string() }))
    .output(TriggerListSchema),
  postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers',
      tags: ['Trigger'],
      summary: 'Create trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a trigger for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        project_id: v.string(),
        pipeline_definition_id: v.string(),
        event_source: v.pipe(
          v.strictObject({
            provider: v.pipe(
              v.string(),
              v.description(
                'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
              ),
              v.metadata({ examples: ['github_app'] }),
            ),
            repo: v.optional(
              v.pipe(
                v.strictObject({
                  external_id: v.pipe(
                    v.string(),
                    v.description(
                      'External identifier for the repository, as defined by the respective version control provider.',
                    ),
                    v.metadata({ examples: ['some-repo-id'] }),
                  ),
                }),
                v.description(
                  'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
                ),
              ),
            ),
            webhook: v.optional(
              v.pipe(
                v.partial(
                  v.strictObject({
                    sender: v.pipe(
                      v.string(),
                      v.description('The sender of the webhook.'),
                      v.metadata({ examples: ['some-webhook-sender'] }),
                    ),
                  }),
                ),
                v.description(
                  'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
                ),
              ),
            ),
            schedule: v.optional(
              v.pipe(
                v.partial(
                  v.strictObject({
                    cron_expression: v.pipe(
                      v.string(),
                      v.description(
                        'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                      ),
                      v.metadata({ examples: ['*/5 * * * *'] }),
                    ),
                    attribution_actor: v.pipe(
                      v.picklist(['current', 'system']),
                      v.description(
                        'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                      ),
                      v.metadata({ examples: ['current'] }),
                    ),
                  }),
                ),
                v.description(
                  'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
                ),
              ),
            ),
          }),
          v.description(
            'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
          ),
        ),
        event_preset: v.optional(
          v.pipe(
            TriggerEventPresetSchema,
            v.description(
              'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
            ),
          ),
        ),
        checkout_ref: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
            ),
            v.metadata({ examples: ['some-checkout-ref'] }),
          ),
        ),
        config_ref: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
            ),
            v.metadata({ examples: ['some-config-ref'] }),
          ),
        ),
        event_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
            ),
            v.metadata({ examples: ['some-event-name'] }),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
            ),
            v.metadata({ examples: [{ deploy_env: 'staging' }] }),
          ),
        ),
      }),
    )
    .output(TriggerSchema),
  getProjectsProjectIdTriggersTriggerId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/triggers/{trigger_id}',
      tags: ['Trigger'],
      summary: 'Get trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ project_id: v.string(), trigger_id: v.string() }))
    .output(TriggerSchema),
  deleteProjectsProjectIdTriggersTriggerId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/triggers/{trigger_id}',
      tags: ['Trigger'],
      summary: 'Delete trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ project_id: v.string(), trigger_id: v.string() }))
    .output(TriggerDeletedSchema),
  patchProjectsProjectIdTriggersTriggerId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{project_id}/triggers/{trigger_id}',
      tags: ['Trigger'],
      summary: 'Update trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdate a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        project_id: v.string(),
        trigger_id: v.string(),
        event_preset: v.optional(TriggerEventPresetSchema),
        checkout_ref: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ref to use when checking out code for pipeline runs created from this trigger.',
            ),
            v.metadata({ examples: ['some-checkout-ref'] }),
          ),
        ),
        config_ref: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ref to use when fetching config for pipeline runs created from this trigger.',
            ),
            v.metadata({ examples: ['some-config-ref'] }),
          ),
        ),
        event_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
            ),
            v.metadata({ examples: ['some event name'] }),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        event_source: v.optional(
          v.partial(
            v.strictObject({
              webhook: v.partial(
                v.strictObject({
                  sender: v.pipe(
                    v.string(),
                    v.description(
                      'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
                    ),
                    v.metadata({ examples: ['some sender'] }),
                  ),
                }),
              ),
              schedule: v.pipe(
                v.partial(
                  v.strictObject({
                    cron_expression: v.pipe(
                      v.string(),
                      v.description(
                        'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                      ),
                      v.metadata({ examples: ['*/5 * * * *'] }),
                    ),
                    attribution_actor: v.pipe(
                      v.picklist(['current', 'system']),
                      v.description(
                        'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                      ),
                      v.metadata({ examples: ['current'] }),
                    ),
                  }),
                ),
                v.description(
                  'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
                ),
              ),
            }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
            ),
            v.metadata({ examples: [{ deploy_env: 'staging' }] }),
          ),
        ),
      }),
    )
    .output(TriggerSchema),
  postProjectsProjectIdRollback: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/rollback',
      tags: ['Rollback'],
      summary: 'Rollback a project',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nPerforms a rollback operation by triggering a rollback pipeline.',
      successStatus: 202,
      successDescription: 'Rollback request accepted.',
    })
    .input(
      v.object({
        project_id: v.string(),
        component_name: v.pipe(
          v.string(),
          v.description('The component name'),
          v.metadata({ examples: ['frontend'] }),
        ),
        current_version: v.pipe(
          v.string(),
          v.description('The current version'),
          v.metadata({ examples: ['1.0.0'] }),
        ),
        environment_name: v.pipe(
          v.string(),
          v.description('The environment name'),
          v.metadata({ examples: ['production'] }),
        ),
        namespace: v.optional(
          v.pipe(v.string(), v.description('The namespace'), v.metadata({ examples: ['default'] })),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('The extra parameters for the rollback pipeline'),
            v.metadata({ examples: [{ param1: 'value1', param2: 'value2' }] }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('The reason for the rollback'),
            v.metadata({ examples: ['The component is down'] }),
          ),
        ),
        target_version: v.pipe(
          v.string(),
          v.description('The target version'),
          v.metadata({ examples: ['1.0.1'] }),
        ),
      }),
    )
    .output(RollbackProjectResponseSchema),
  getDeployEnvironments: oc
    .route({
      method: 'GET',
      path: '/deploy/environments',
      tags: ['Deploy'],
      summary: 'List Environments',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows listing environments for a given organization ID.',
      successDescription: 'Paginated environments list',
    })
    .input(
      v.object({
        'org-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'page-size': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'page-token': v.optional(v.string()),
      }),
    )
    .output(PaginatedEnvironmentListSchema),
  getDeployEnvironmentsEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/deploy/environments/{environment_id}',
      tags: ['Deploy'],
      summary: 'Get Environment',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows getting an environment for a given environment ID.',
      successDescription: 'Environment',
    })
    .input(
      v.object({
        environment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EnvironmentSchema),
  getDeployComponents: oc
    .route({
      method: 'GET',
      path: '/deploy/components',
      tags: ['Deploy'],
      summary: 'List Components',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows for listing of components for a given organization ID.',
      successDescription: 'Paginated components list',
    })
    .input(
      v.object({
        'org-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'project-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'page-size': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'page-token': v.optional(v.string()),
      }),
    )
    .output(PaginatedComponentListSchema),
  getDeployComponentsComponentId: oc
    .route({
      method: 'GET',
      path: '/deploy/components/{component_id}',
      tags: ['Deploy'],
      summary: 'Get Component',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet the details of a component by ID.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ component_id: v.string() }))
    .output(ComponentSchema),
  getDeployComponentsComponentIdVersions: oc
    .route({
      method: 'GET',
      path: '/deploy/components/{component_id}/versions',
      tags: ['Deploy'],
      summary: 'List Component Versions',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList the versions for a component.',
      successDescription: 'Paginated component versions list',
    })
    .input(
      v.object({
        component_id: v.string(),
        'environment-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(PaginatedComponentVersionListSchema),
  getWebhook: oc
    .route({
      method: 'GET',
      path: '/webhook',
      tags: ['Webhook'],
      summary: 'List webhooks',
      description: 'Get a list of outbound webhooks that match the given scope-type and scope-id.',
      successDescription: 'A list of webhooks.',
    })
    .input(
      v.object({
        'scope-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'scope-type': v.literal('project'),
        'is-enabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(WebhookListSchema),
  postWebhook: oc
    .route({
      method: 'POST',
      path: '/webhook',
      tags: ['Webhook'],
      summary: 'Create an outbound webhook',
      description: 'Creates an outbound webhook for the given scope.',
      successStatus: 201,
      successDescription: 'A webhook.',
    })
    .input(CreateWebhookRequestSchema)
    .output(WebhookSchema),
  getWebhookWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhook/{webhook_id}',
      tags: ['Webhook'],
      summary: 'Get a webhook',
      description: 'Get an outbound webhook by id.',
      successDescription: 'A webhook.',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WebhookSchema),
  putWebhookWebhookId: oc
    .route({
      method: 'PUT',
      path: '/webhook/{webhook_id}',
      tags: ['Webhook'],
      summary: 'Update an outbound webhook',
      description: 'Updates an existing outbound webhook by its unique ID.',
      successDescription: 'A webhook.',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the webhook.'),
            v.metadata({ examples: ['my-webhook'] }),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.picklist(['workflow-completed', 'job-completed'])),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Events that will trigger the webhook.'),
            v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
            ),
            v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
          ),
        ),
        'signing-secret': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
            ),
            v.metadata({ examples: ['super-secret-value'] }),
          ),
        ),
        'verify-tls': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to enforce TLS certificate verification when delivering the webhook.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        'is-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the webhook is enabled. Omit it to keep the current value.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(WebhookSchema),
  deleteWebhookWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhook/{webhook_id}',
      tags: ['Webhook'],
      summary: 'Delete an outbound webhook',
      description: 'Deletes an existing outbound webhook by its unique ID.',
      successDescription: 'A confirmation message.',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WebhookDeletedSchema),
  getOtelExporters: oc
    .route({
      method: 'GET',
      path: '/otel/exporters',
      tags: ['OTel'],
      summary: '🧪 List OTLP exporters',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Returns a list of OTLP exporter configurations for the given organization.',
      successDescription: 'List of OTLP exporters.',
    })
    .input(
      v.object({
        'org-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ExporterListSchema),
  postOtelExporters: oc
    .route({
      method: 'POST',
      path: '/otel/exporters',
      tags: ['OTel'],
      summary: '🧪 Create an OTLP exporter',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Creates a new OTLP exporter configuration for the given organization. A maximum of 5 exporter configurations are allowed per organization.',
      successStatus: 201,
      successDescription: 'OTLP exporter created.',
    })
    .input(CreateExporterRequestSchema)
    .output(ExporterSchema),
  deleteOtelExportersOtelExporterId: oc
    .route({
      method: 'DELETE',
      path: '/otel/exporters/{otel_exporter_id}',
      tags: ['OTel'],
      summary: '🧪 Delete an OTLP exporter',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Deletes an OTLP exporter configuration by ID.',
      successStatus: 204,
      successDescription: 'OTLP exporter deleted.',
    })
    .input(
      v.object({
        otel_exporter_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getPipelinePipelineIdValues: oc
    .route({
      method: 'GET',
      path: '/pipeline/{pipeline_id}/values',
      tags: ['Pipeline'],
      summary: 'Get pipeline values for a pipeline',
      description:
        'Returns a map of pipeline values by pipeline ID. For more information see the [pipeline values reference page](https://circleci.com/docs/variables/#pipeline-values).',
      successDescription: 'A JSON object of pipeline values.',
    })
    .input(
      v.object({
        pipeline_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PipelineValuesSchema),
  getWorkflowId: oc
    .route({
      method: 'GET',
      path: '/workflow/{id}',
      tags: ['Workflow'],
      summary: 'Get a workflow',
      description: 'Returns summary fields of a workflow by ID.',
      successDescription: 'A workflow object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WorkflowSchema),
  getJobsJobId: oc
    .route({
      method: 'GET',
      path: '/jobs/{job_id}',
      tags: ['Job'],
      summary: 'Get a job',
      description:
        "**CircleCI Server:** This endpoint is not available on CircleCI Server. To get job details on Server, use `GET /project/{project-slug}/job/{job-number}`.\n\nGets a job's metadata by its unique ID, including its name, job number, type, status, and associated resource IDs.",
      successDescription: 'Job fetched successfully',
    })
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetJobResponseSchema),
}
