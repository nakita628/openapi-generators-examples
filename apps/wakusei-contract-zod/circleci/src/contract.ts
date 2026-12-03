import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        'project-slug': z.string(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        branches: z.object({}).exactOptional(),
        'workflow-names': z.object({}).exactOptional(),
      }),
    )
    .output(
      z.object({
        org_id: z.any().meta({ description: 'The unique ID of the organization' }).exactOptional(),
        project_id: z.any().meta({ description: 'The unique ID of the project' }).exactOptional(),
        project_data: z
          .object({
            metrics: z
              .object({
                total_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The total number of runs, including runs that are still on-hold or running.',
                  }),
                total_duration_secs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'Total duration, in seconds.' }),
                total_credits_used: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description: 'The total credits consumed over the current timeseries interval.',
                  }),
                success_rate: z.float32(),
                throughput: z
                  .float32()
                  .meta({ description: 'The average number of runs per day.' }),
              })
              .meta({
                description: 'Metrics aggregated across all workflows and branches for a project.',
              }),
            trends: z
              .object({
                total_runs: z
                  .float32()
                  .meta({ description: 'The trend value for total number of runs.' }),
                total_duration_secs: z
                  .float32()
                  .meta({ description: 'Trend value for total duration.' }),
                total_credits_used: z
                  .float32()
                  .meta({ description: 'The trend value for total credits consumed.' }),
                success_rate: z
                  .float32()
                  .meta({ description: 'The trend value for the success rate.' }),
                throughput: z
                  .float32()
                  .meta({ description: 'Trend value for the average number of runs per day.' }),
              })
              .meta({
                description:
                  'Metric trends aggregated across all workflows and branches for a project.',
              }),
          })
          .meta({ description: 'Metrics and trends data aggregated for a given project.' })
          .exactOptional(),
        project_workflow_data: z
          .array(
            z.object({
              workflow_name: z
                .string()
                .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
              metrics: z
                .object({
                  total_credits_used: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total credits consumed over the current timeseries interval.',
                    }),
                  p95_duration_secs: z
                    .float32()
                    .meta({
                      description: 'The 95th percentile duration among a group of workflow runs.',
                    }),
                  total_runs: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total number of runs, including runs that are still on-hold or running.',
                    }),
                  success_rate: z.float32(),
                })
                .meta({
                  description: 'Metrics aggregated across a workflow or branchfor a project.',
                }),
              trends: z
                .object({
                  total_credits_used: z
                    .float32()
                    .meta({ description: 'The trend value for total credits consumed.' }),
                  p95_duration_secs: z
                    .float32()
                    .meta({
                      description: 'The 95th percentile duration among a group of workflow runs.',
                    }),
                  total_runs: z
                    .float32()
                    .meta({ description: 'The trend value for total number of runs.' }),
                  success_rate: z
                    .float32()
                    .meta({ description: 'The trend value for the success rate.' }),
                })
                .meta({
                  description: 'Trends aggregated across a workflow or branch for a project.',
                }),
            }),
          )
          .meta({
            description: 'A list of metrics and trends data for workflows for a given project.',
          })
          .exactOptional(),
        project_workflow_branch_data: z
          .array(
            z.object({
              workflow_name: z
                .string()
                .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
              branch: z
                .string()
                .meta({
                  description: "The VCS branch of a workflow's trigger.",
                  examples: ['main'],
                }),
              metrics: z
                .object({
                  total_credits_used: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total credits consumed over the current timeseries interval.',
                    }),
                  p95_duration_secs: z
                    .float32()
                    .meta({
                      description: 'The 95th percentile duration among a group of workflow runs.',
                    }),
                  total_runs: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total number of runs, including runs that are still on-hold or running.',
                    }),
                  success_rate: z.float32(),
                })
                .meta({
                  description: 'Metrics aggregated across a workflow or branchfor a project.',
                }),
              trends: z
                .object({
                  total_credits_used: z
                    .float32()
                    .meta({ description: 'The trend value for total credits consumed.' }),
                  p95_duration_secs: z
                    .float32()
                    .meta({
                      description: 'The 95th percentile duration among a group of workflow runs.',
                    }),
                  total_runs: z
                    .float32()
                    .meta({ description: 'The trend value for total number of runs.' }),
                  success_rate: z
                    .float32()
                    .meta({ description: 'The trend value for the success rate.' }),
                })
                .meta({
                  description: 'Trends aggregated across a workflow or branch for a project.',
                }),
            }),
          )
          .meta({
            description: 'A list of metrics and trends data for branches for a given project.',
          })
          .exactOptional(),
        all_branches: z
          .array(
            z
              .string()
              .meta({ description: "The VCS branch of a workflow's trigger.", examples: ['main'] }),
          )
          .meta({ description: 'A list of all the branches for a given project.' })
          .exactOptional(),
        all_workflows: z
          .array(
            z
              .string()
              .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
          )
          .meta({ description: 'A list of all the workflows for a given project.' })
          .exactOptional(),
      }),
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
      z.object({
        'project-slug': z.string(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .meta({
            description:
              'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
            examples: ['last-90-days'],
          })
          .exactOptional(),
        branches: z
          .array(z.string())
          .meta({
            description:
              "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
            examples: [['main', 'feature']],
          })
          .exactOptional(),
        'workflow-names': z
          .array(z.string())
          .meta({
            description:
              'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
            examples: [['build', 'test-and-deploy']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        org_id: z.any().meta({ description: 'The unique ID of the organization' }).exactOptional(),
        project_id: z.any().meta({ description: 'The unique ID of the project' }).exactOptional(),
        project_data: z
          .object({
            metrics: z
              .object({
                total_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The total number of runs, including runs that are still on-hold or running.',
                  }),
                total_duration_secs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'Total duration, in seconds.' }),
                total_credits_used: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description: 'The total credits consumed over the current timeseries interval.',
                  }),
                success_rate: z.float32(),
                throughput: z
                  .float32()
                  .meta({ description: 'The average number of runs per day.' }),
              })
              .meta({
                description: 'Metrics aggregated across all workflows and branches for a project.',
              }),
            trends: z
              .object({
                total_runs: z
                  .float32()
                  .meta({ description: 'The trend value for total number of runs.' }),
                total_duration_secs: z
                  .float32()
                  .meta({ description: 'Trend value for total duration.' }),
                total_credits_used: z
                  .float32()
                  .meta({ description: 'The trend value for total credits consumed.' }),
                success_rate: z
                  .float32()
                  .meta({ description: 'The trend value for the success rate.' }),
                throughput: z
                  .float32()
                  .meta({ description: 'Trend value for the average number of runs per day.' }),
              })
              .meta({
                description:
                  'Metric trends aggregated across all workflows and branches for a project.',
              }),
          })
          .meta({ description: 'Metrics and trends data aggregated for a given project.' })
          .exactOptional(),
        project_workflow_data: z
          .array(
            z.object({
              workflow_name: z
                .string()
                .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
              metrics: z
                .object({
                  total_credits_used: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total credits consumed over the current timeseries interval.',
                    }),
                  p95_duration_secs: z
                    .float32()
                    .meta({
                      description: 'The 95th percentile duration among a group of workflow runs.',
                    }),
                  total_runs: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total number of runs, including runs that are still on-hold or running.',
                    }),
                  success_rate: z.float32(),
                })
                .meta({
                  description: 'Metrics aggregated across a workflow or branchfor a project.',
                }),
              trends: z
                .object({
                  total_credits_used: z
                    .float32()
                    .meta({ description: 'The trend value for total credits consumed.' }),
                  p95_duration_secs: z
                    .float32()
                    .meta({
                      description: 'The 95th percentile duration among a group of workflow runs.',
                    }),
                  total_runs: z
                    .float32()
                    .meta({ description: 'The trend value for total number of runs.' }),
                  success_rate: z
                    .float32()
                    .meta({ description: 'The trend value for the success rate.' }),
                })
                .meta({
                  description: 'Trends aggregated across a workflow or branch for a project.',
                }),
            }),
          )
          .meta({
            description: 'A list of metrics and trends data for workflows for a given project.',
          })
          .exactOptional(),
        project_workflow_branch_data: z
          .array(
            z.object({
              workflow_name: z
                .string()
                .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
              branch: z
                .string()
                .meta({
                  description: "The VCS branch of a workflow's trigger.",
                  examples: ['main'],
                }),
              metrics: z
                .object({
                  total_credits_used: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total credits consumed over the current timeseries interval.',
                    }),
                  p95_duration_secs: z
                    .float32()
                    .meta({
                      description: 'The 95th percentile duration among a group of workflow runs.',
                    }),
                  total_runs: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total number of runs, including runs that are still on-hold or running.',
                    }),
                  success_rate: z.float32(),
                })
                .meta({
                  description: 'Metrics aggregated across a workflow or branchfor a project.',
                }),
              trends: z
                .object({
                  total_credits_used: z
                    .float32()
                    .meta({ description: 'The trend value for total credits consumed.' }),
                  p95_duration_secs: z
                    .float32()
                    .meta({
                      description: 'The 95th percentile duration among a group of workflow runs.',
                    }),
                  total_runs: z
                    .float32()
                    .meta({ description: 'The trend value for total number of runs.' }),
                  success_rate: z
                    .float32()
                    .meta({ description: 'The trend value for the success rate.' }),
                })
                .meta({
                  description: 'Trends aggregated across a workflow or branch for a project.',
                }),
            }),
          )
          .meta({
            description: 'A list of metrics and trends data for branches for a given project.',
          })
          .exactOptional(),
        all_branches: z
          .array(
            z
              .string()
              .meta({ description: "The VCS branch of a workflow's trigger.", examples: ['main'] }),
          )
          .meta({ description: 'A list of all the branches for a given project.' })
          .exactOptional(),
        all_workflows: z
          .array(
            z
              .string()
              .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
          )
          .meta({ description: 'A list of all the workflows for a given project.' })
          .exactOptional(),
      }),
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
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        branch: z.string().exactOptional(),
        granularity: z.enum(['daily', 'hourly']).exactOptional(),
        'start-date': z.iso.datetime({ offset: true }).exactOptional(),
        'end-date': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
          items: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
                min_started_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The start time for the earliest execution included in the metrics.',
                  }),
                max_ended_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The end time of the last execution included in the metrics.',
                  }),
                timestamp: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The start of the interval for timeseries metrics.' }),
                metrics: z
                  .object({
                    total_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total number of runs, including runs that are still on-hold or running.',
                      }),
                    failed_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of failed runs.' }),
                    successful_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of successful runs.' }),
                    throughput: z
                      .float32()
                      .meta({ description: 'The average number of runs per day.' }),
                    median_credits_used: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The median credits consumed over the current timeseries interval.',
                      }),
                    total_credits_used: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total credits consumed over the current timeseries interval.',
                      }),
                    duration_metrics: z
                      .object({
                        min: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The minimum duration, in seconds, among a group of runs.',
                          }),
                        median: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The median duration, in seconds, among a group of runs.',
                          }),
                        max: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The max duration, in seconds, among a group of runs.',
                          }),
                        p95: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description:
                              'The 95th percentile duration, in seconds, among a group of runs.',
                          }),
                        total: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description:
                              'The total duration, in seconds, added across a group of runs.',
                          }),
                      })
                      .meta({
                        description: 'Metrics relating to the duration of runs for a workflow.',
                      }),
                  })
                  .meta({ description: "Metrics relating to a workflow's runs." }),
              }),
            )
            .meta({ description: 'Aggregate metrics for a workflow at a time granularity' }),
        })
        .meta({ description: 'Project level timeseries metrics response' }),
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
      z.object({
        'org-slug': z.string(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        'project-names': z.object({}).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          org_data: z
            .object({
              metrics: z
                .object({
                  total_runs: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total number of runs, including runs that are still on-hold or running.',
                    }),
                  total_duration_secs: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({ description: 'Total duration, in seconds.' }),
                  total_credits_used: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The total credits consumed over the current timeseries interval.',
                    }),
                  success_rate: z.float32(),
                  throughput: z
                    .float32()
                    .meta({ description: 'The average number of runs per day.' }),
                })
                .meta({ description: 'Metrics for a single org metrics.' }),
              trends: z
                .object({
                  total_runs: z
                    .float32()
                    .meta({ description: 'The trend value for total number of runs.' }),
                  total_duration_secs: z
                    .float32()
                    .meta({ description: 'Trend value for total duration.' }),
                  total_credits_used: z
                    .float32()
                    .meta({ description: 'The trend value for total credits consumed.' }),
                  success_rate: z
                    .float32()
                    .meta({ description: 'The trend value for the success rate.' }),
                  throughput: z
                    .float32()
                    .meta({ description: 'Trend value for the average number of runs per day.' }),
                })
                .meta({ description: 'Trends for a single org.' }),
            })
            .meta({ description: 'Aggregated metrics for an org, with trends.' }),
          org_project_data: z
            .array(
              z.object({
                project_name: z
                  .string()
                  .meta({
                    description: 'The name of the project.',
                    examples: ['api-preview-docs'],
                  }),
                metrics: z
                  .object({
                    total_credits_used: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total credits consumed over the current timeseries interval.',
                      }),
                    total_duration_secs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'Total duration, in seconds.' }),
                    total_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total number of runs, including runs that are still on-hold or running.',
                      }),
                    success_rate: z.float32(),
                  })
                  .meta({ description: 'Metrics for a single project, across all branches.' }),
                trends: z
                  .object({
                    total_credits_used: z
                      .float32()
                      .meta({ description: 'The trend value for total credits consumed.' }),
                    total_duration_secs: z
                      .float32()
                      .meta({ description: 'Trend value for total duration.' }),
                    total_runs: z
                      .float32()
                      .meta({ description: 'The trend value for total number of runs.' }),
                    success_rate: z
                      .float32()
                      .meta({ description: 'The trend value for the success rate.' }),
                  })
                  .meta({ description: 'Trends for a single project, across all branches.' }),
              }),
            )
            .meta({ description: 'Metrics for a single project, across all branches' }),
          all_projects: z
            .array(z.string())
            .meta({ description: 'A list of all the project names in the organization.' }),
        })
        .meta({
          description: 'Summary metrics with trends for the entire org, and for each project.',
        }),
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
    .input(z.object({ 'project-slug': z.string(), 'workflow-name': z.string().exactOptional() }))
    .output(
      z
        .object({
          org_id: z.any().meta({ description: 'The unique ID of the organization' }),
          project_id: z.any().meta({ description: 'The unique ID of the project' }),
          branches: z
            .array(
              z
                .string()
                .meta({
                  description: "The VCS branch of a workflow's trigger.",
                  examples: ['main'],
                }),
            )
            .meta({ description: 'A list of all the branches for a given project.' }),
        })
        .meta({ description: 'Project branches response.' }),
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
    .input(z.object({ 'project-slug': z.string() }))
    .output(
      z
        .object({
          'flaky-tests': z
            .array(
              z.object({
                'time-wasted': z
                  .intersection(
                    z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64()),
                    z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n)),
                  )
                  .exactOptional(),
                'workflow-created-at': z
                  .string()
                  .meta({ description: 'The date and time when workflow was created.' }),
                'workflow-id': z
                  .any()
                  .meta({
                    description: 'The ID of the workflow associated with the provided test counts',
                  }),
                classname: z.string().meta({ description: 'The class the test belongs to.' }),
                'pipeline-number': z
                  .intersection(
                    z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64()),
                    z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n)),
                  )
                  .meta({ description: 'The number of the pipeline.' }),
                'workflow-name': z.string().meta({ description: 'The name of the workflow.' }),
                'test-name': z.string().meta({ description: 'The name of the test.' }),
                'job-name': z.string().meta({ description: 'The name of the job.' }),
                'job-number': z
                  .intersection(
                    z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64()),
                    z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n)),
                  )
                  .meta({ description: 'The number of the job.' }),
                'times-flaked': z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of times the test flaked.' }),
                source: z.string().meta({ description: 'The source of the test.' }),
                file: z.string().meta({ description: 'The file the test belongs to.' }),
              }),
            )
            .meta({
              description:
                'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
            }),
          'total-flaky-tests': z
            .number()
            .meta({
              description:
                'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
              examples: [5],
            }),
        })
        .meta({ description: 'Flaky tests response' }),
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
      z.object({
        'project-slug': z.string(),
        'page-token': z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
                metrics: z
                  .object({
                    total_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total number of runs, including runs that are still on-hold or running.',
                      }),
                    successful_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of successful runs.' }),
                    mttr: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The mean time to recovery (mean time between failures and their next success) in seconds.',
                      }),
                    total_credits_used: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                      }),
                    failed_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of failed runs.' }),
                    success_rate: z.float32(),
                    duration_metrics: z
                      .object({
                        min: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The minimum duration, in seconds, among a group of runs.',
                          }),
                        mean: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The mean duration, in seconds, among a group of runs.',
                          }),
                        median: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The median duration, in seconds, among a group of runs.',
                          }),
                        p95: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description:
                              'The 95th percentile duration, in seconds, among a group of runs.',
                          }),
                        max: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The max duration, in seconds, among a group of runs.',
                          }),
                        standard_deviation: z
                          .float32()
                          .meta({
                            description:
                              'The standard deviation, in seconds, among a group of runs.',
                          }),
                      })
                      .meta({
                        description: 'Metrics relating to the duration of runs for a workflow.',
                      }),
                    total_recoveries: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The number of recovered workflow executions per day.',
                      }),
                    throughput: z
                      .float32()
                      .meta({ description: 'The average number of runs per day.' }),
                  })
                  .meta({ description: "Metrics relating to a workflow's runs." }),
                window_start: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The timestamp of the first build within the requested reporting window.',
                  }),
                window_end: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The timestamp of the last build within the requested reporting window.',
                  }),
                project_id: z.any().meta({ description: 'The unique ID of the project' }),
              }),
            )
            .meta({ description: 'Workflow summary metrics.' }),
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
        })
        .meta({ description: 'Paginated workflow summary metrics.' }),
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
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'page-token': z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        'start-date': z.iso.datetime({ offset: true }).exactOptional(),
        'end-date': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z
            .array(
              z.object({
                id: z.uuid().meta({ description: 'The unique ID of the workflow.' }),
                branch: z
                  .string()
                  .meta({
                    description: "The VCS branch of a Workflow's trigger.",
                    examples: ['main'],
                  }),
                duration: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The duration in seconds of a run.' }),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the workflow was created.' }),
                stopped_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the workflow stopped.' }),
                credits_used: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                  }),
                status: z
                  .enum(['success', 'failed', 'error', 'canceled', 'unauthorized'])
                  .meta({ description: 'Workflow status.' }),
                is_approval: z
                  .boolean()
                  .meta({
                    description:
                      'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
                    examples: [false],
                  }),
              }),
            )
            .meta({ description: 'Recent workflow runs.' }),
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
        })
        .meta({ description: 'Paginated recent workflow runs.' }),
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
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        'page-token': z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        'job-name': z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z
            .array(
              z.object({
                name: z.string().meta({ description: 'The name of the job.' }),
                metrics: z
                  .object({
                    total_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total number of runs, including runs that are still on-hold or running.',
                      }),
                    failed_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of failed runs.' }),
                    successful_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of successful runs.' }),
                    duration_metrics: z
                      .object({
                        min: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The minimum duration, in seconds, among a group of runs.',
                          }),
                        mean: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The mean duration, in seconds, among a group of runs.',
                          }),
                        median: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The median duration, in seconds, among a group of runs.',
                          }),
                        p95: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description:
                              'The 95th percentile duration, in seconds, among a group of runs.',
                          }),
                        max: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description: 'The max duration, in seconds, among a group of runs.',
                          }),
                        standard_deviation: z
                          .float32()
                          .meta({
                            description:
                              'The standard deviation, in seconds, among a group of runs.',
                          }),
                      })
                      .meta({
                        description: 'Metrics relating to the duration of runs for a workflow job.',
                      }),
                    success_rate: z.float32(),
                    total_credits_used: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                      }),
                    throughput: z
                      .float32()
                      .meta({ description: 'The average number of runs per day.' }),
                  })
                  .meta({ description: "Metrics relating to a workflow job's runs." }),
                window_start: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The timestamp of the first build within the requested reporting window.',
                  }),
                window_end: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The timestamp of the last build within the requested reporting window.',
                  }),
              }),
            )
            .meta({ description: 'Job summary metrics.' }),
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
        })
        .meta({ description: 'Paginated workflow job summary metrics.' }),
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
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          metrics: z
            .object({
              total_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              successful_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'The number of successful runs.' }),
              mttr: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The mean time to recovery (mean time between failures and their next success) in seconds.',
                }),
              total_credits_used: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                }),
              failed_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'The number of failed runs.' }),
              success_rate: z.float32(),
              completed_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The number of runs that ran to completion within the aggregation window',
                }),
              window_start: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The timestamp of the first build within the requested reporting window.',
                }),
              duration_metrics: z
                .object({
                  min: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description: 'The minimum duration, in seconds, among a group of runs.',
                    }),
                  mean: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({ description: 'The mean duration, in seconds, among a group of runs.' }),
                  median: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description: 'The median duration, in seconds, among a group of runs.',
                    }),
                  p95: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({
                      description:
                        'The 95th percentile duration, in seconds, among a group of runs.',
                    }),
                  max: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n))
                    .meta({ description: 'The max duration, in seconds, among a group of runs.' }),
                  standard_deviation: z
                    .float32()
                    .meta({
                      description: 'The standard deviation, in seconds, among a group of runs.',
                    }),
                })
                .meta({ description: 'Metrics relating to the duration of runs for a workflow.' }),
              window_end: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The timestamp of the last build within the requested reporting window.',
                }),
              throughput: z.float32().meta({ description: 'The average number of runs per day.' }),
            })
            .meta({ description: 'Metrics aggregated across a workflow for a given time window.' }),
          trends: z
            .object({
              total_runs: z
                .float32()
                .meta({ description: 'The trend value for total number of runs.' }),
              failed_runs: z
                .float32()
                .meta({ description: 'The trend value for number of failed runs.' }),
              success_rate: z
                .float32()
                .meta({ description: 'The trend value for the success rate.' }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description:
                    'Trend value for the 95th percentile duration for a workflow for a given time window.',
                }),
              median_duration_secs: z
                .float32()
                .meta({
                  description:
                    'Trend value for the 50th percentile duration for a workflow for a given time window.',
                }),
              total_credits_used: z
                .float32()
                .meta({ description: 'The trend value for total credits consumed.' }),
              mttr: z
                .float32()
                .meta({
                  description:
                    'trend for mean time to recovery (mean time between failures and their next success).',
                }),
              throughput: z
                .float32()
                .meta({ description: 'Trend value for the average number of runs per day.' }),
            })
            .meta({
              description:
                'Trends for aggregated metrics across a workflow for a given time window.',
            }),
          workflow_names: z
            .array(z.string())
            .meta({ description: 'A list of all the workflow names for a given project.' }),
        })
        .meta({ description: 'Workflow level aggregated metrics and trends response' }),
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
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        branch: z.string().exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          average_test_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({ description: 'The average number of tests executed per run' }),
          most_failed_tests: z
            .array(
              z.object({
                p95_duration: z
                  .number()
                  .meta({
                    description:
                      'The 95th percentile duration, in seconds, among a group of test runs.',
                  }),
                total_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The total number of times the test was run.' }),
                classname: z.string().meta({ description: 'The class the test belongs to.' }),
                failed_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of times the test failed' }),
                flaky: z.boolean().meta({ description: 'Whether the test is flaky.' }),
                source: z.string().meta({ description: 'The source of the test.' }),
                file: z.string().meta({ description: 'The file the test belongs to.' }),
                job_name: z.string().meta({ description: 'The name of the job.' }),
                test_name: z.string().meta({ description: 'The name of the test.' }),
              }),
            )
            .meta({ description: 'Metrics for the most frequently failing tests' }),
          most_failed_tests_extra: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({
              description:
                'The number of tests with the same success rate being omitted from most_failed_tests',
            }),
          slowest_tests: z
            .array(
              z.object({
                p95_duration: z
                  .number()
                  .meta({
                    description:
                      'The 95th percentile duration, in seconds, among a group of test runs.',
                  }),
                total_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The total number of times the test was run.' }),
                classname: z.string().meta({ description: 'The class the test belongs to.' }),
                failed_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of times the test failed' }),
                flaky: z.boolean().meta({ description: 'Whether the test is flaky.' }),
                source: z.string().meta({ description: 'The source of the test.' }),
                file: z.string().meta({ description: 'The file the test belongs to.' }),
                job_name: z.string().meta({ description: 'The name of the job.' }),
                test_name: z.string().meta({ description: 'The name of the test.' }),
              }),
            )
            .meta({ description: 'Metrics for the slowest running tests' }),
          slowest_tests_extra: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({
              description:
                'The number of tests with the same duration rate being omitted from slowest_tests',
            }),
          total_test_runs: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({ description: 'The total number of test runs' }),
          test_runs: z
            .array(
              z.object({
                pipeline_number: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The number of the pipeline associated with the provided test counts',
                  }),
                workflow_id: z
                  .any()
                  .meta({
                    description: 'The ID of the workflow associated with the provided test counts',
                  }),
                success_rate: z
                  .float32()
                  .meta({ description: 'The success rate calculated from test counts' }),
                test_counts: z
                  .object({
                    error: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of tests with the error status' }),
                    failure: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of tests with the failure status' }),
                    skipped: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of tests with the skipped status' }),
                    success: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The number of tests with the success status' }),
                    total: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The total number of tests' }),
                  })
                  .meta({ description: 'Test counts for a given pipeline number' }),
              }),
            )
            .meta({ description: 'Test counts grouped by pipeline number and workflow id' }),
        })
        .meta({ description: 'Project level test metrics response' }),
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
    .input(z.object({ 'job-id': z.uuid() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
      z.object({
        avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
        id: z.uuid().meta({ description: 'The unique ID of the user.' }),
        login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
        name: z.string().meta({ description: 'The name of the user.' }),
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
      z.array(
        z.object({
          id: z.uuid().meta({ description: 'The UUID of the organization' }),
          'vcs-type': z.string().meta({ description: 'The VCS provider' }),
          name: z.string().meta({ description: 'The name of the organization' }),
          avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
          slug: z.string().meta({ description: 'The slug of the organization' }),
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
      z.object({
        name: z.string().meta({ description: 'The name of the organization.' }),
        vcs_type: z
          .enum(['github', 'bitbucket', 'circleci'])
          .meta({
            description: 'The version control system type for the organization.',
            examples: ['github'],
          }),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The unique ID of the organization.' }),
        name: z.string().meta({ description: 'The name of the organization.' }),
        slug: z
          .string()
          .meta({
            description:
              'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
          }),
        vcs_type: z
          .enum(['github', 'bitbucket', 'circleci'])
          .meta({
            description: 'The version control system type for the organization.',
            examples: ['github'],
          }),
        avatar_url: z
          .string()
          .meta({ description: 'The URL for the avatar for the organization.' })
          .exactOptional(),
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
    .input(z.object({ 'org-slug-or-id': z.string() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'The unique ID of the organization.' }),
        name: z.string().meta({ description: 'The name of the organization.' }),
        slug: z
          .string()
          .meta({
            description:
              'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
          }),
        vcs_type: z
          .enum(['github', 'bitbucket', 'circleci'])
          .meta({
            description: 'The version control system type for the organization.',
            examples: ['github'],
          }),
        avatar_url: z
          .string()
          .meta({ description: 'The URL for the avatar for the organization.' })
          .exactOptional(),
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
    .input(z.object({ 'org-slug-or-id': z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
      z.object({
        'org-slug-or-id': z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
      }),
    )
    .output(
      z
        .object({
          slug: z
            .string()
            .meta({
              description:
                'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
              examples: ['gh/CircleCI-Public/api-preview-docs'],
            }),
          name: z
            .string()
            .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
          id: z.uuid(),
          organization_name: z
            .string()
            .meta({
              description: 'The name of the organization the project belongs to',
              examples: ['CircleCI-Public'],
            }),
          organization_slug: z
            .string()
            .meta({
              description: 'The slug of the organization the project belongs to',
              examples: ['gh/CircleCI-Public'],
            }),
          organization_id: z
            .uuid()
            .meta({
              description: 'The id of the organization the project belongs to',
              examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
            }),
          vcs_info: z
            .object({
              vcs_url: z
                .string()
                .meta({
                  description: "URL to the repository hosting the project's code",
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                }),
              provider: z
                .enum(['Bitbucket', 'CircleCI', 'GitHub'])
                .meta({ description: 'The VCS provider' }),
              default_branch: z.string().meta({ examples: ['main'] }),
            })
            .meta({ description: 'Information about the VCS that hosts the project source code.' }),
        })
        .meta({ description: 'NOTE: The definition of Project is subject to change.' }),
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
    .input(z.object({ 'org-slug-or-id': z.string() }))
    .output(
      z.object({
        items: z.array(
          z.object({
            id: z
              .string()
              .meta({
                description: 'URL orb allow-list entry UUID.',
                examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
              }),
            name: z
              .string()
              .meta({
                description: 'Name of the URL orb allow-list entry.',
                examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
              }),
            prefix: z
              .any()
              .meta({
                description:
                  'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
                examples: [
                  'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
                ],
              }),
            auth: z
              .enum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'])
              .meta({
                description:
                  'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
                examples: ['github-app'],
              }),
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
      z.object({
        'org-slug-or-id': z.string(),
        name: z
          .string()
          .meta({
            description: 'Name of the URL orb allow-list entry.',
            examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
        prefix: z
          .any()
          .meta({
            description:
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
          }),
        auth: z
          .enum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'])
          .meta({
            description:
              'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
            examples: ['github-app'],
          }),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({
            description: 'URL orb allow-list entry UUID.',
            examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
          }),
        message: z
          .string()
          .meta({
            description: 'Message describing the outcome of an operation',
            examples: ['Created.'],
          }),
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
    .input(z.object({ 'org-slug-or-id': z.string(), 'allow-list-entry-id': z.string() }))
    .output(
      z.object({
        id: z
          .string()
          .meta({
            description: 'URL orb allow-list entry UUID.',
            examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
          }),
        message: z
          .string()
          .meta({
            description: 'Message describing the outcome of an operation',
            examples: ['Created.'],
          }),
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
      z.object({
        'org-slug': z.string().exactOptional(),
        'page-token': z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(
            z
              .object({
                id: z
                  .uuid()
                  .meta({
                    description: 'The unique ID of the pipeline.',
                    examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                  }),
                errors: z
                  .array(
                    z
                      .object({
                        type: z
                          .enum([
                            'config',
                            'invalid-trigger-setup',
                            'config-fetch',
                            'timeout',
                            'permission',
                            'other',
                            'trigger-rule',
                            'plan',
                          ])
                          .meta({ description: 'The type of error.' }),
                        message: z
                          .string()
                          .meta({ description: 'A human-readable error message.' }),
                      })
                      .meta({ description: 'An error with a type and message.' }),
                  )
                  .meta({
                    description: 'A sequence of errors that have occurred within the pipeline.',
                  }),
                project_slug: z
                  .string()
                  .meta({
                    description: 'The project-slug for the pipeline.',
                    examples: ['gh/CircleCI-Public/api-preview-docs'],
                  }),
                updated_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the pipeline was last updated.' })
                  .exactOptional(),
                number: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of the pipeline.', examples: [25] }),
                trigger_parameters: z
                  .record(
                    z.string(),
                    z.union([
                      z.string(),
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                      z.boolean(),
                      z.object({}),
                    ]),
                  )
                  .exactOptional(),
                state: z
                  .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
                  .meta({ description: 'The current state of the pipeline.' }),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the pipeline was created.' }),
                warnings: z
                  .array(
                    z
                      .object({
                        type: z.string().meta({ description: 'The type of warning.' }),
                        message: z
                          .string()
                          .meta({ description: 'A human-readable warning message.' }),
                        description: z
                          .string()
                          .meta({ description: 'A short description of the warning type.' }),
                        url: z
                          .string()
                          .meta({ description: 'A URL with more information about the warning.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'A warning with a type and message.' }),
                  )
                  .meta({
                    description: 'A sequence of warnings that have occurred within the pipeline.',
                  }),
                trigger: z
                  .object({
                    type: z
                      .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
                      .meta({ description: 'The type of trigger.' }),
                    received_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time the trigger was received.' }),
                    actor: z
                      .object({
                        login: z
                          .string()
                          .meta({ description: 'The login information for the user on the VCS.' }),
                        avatar_url: z
                          .string()
                          .meta({ description: "URL to the user's avatar on the VCS" }),
                      })
                      .meta({ description: 'The user who triggered the Pipeline.' }),
                  })
                  .meta({ description: 'A summary of the trigger.' }),
                vcs: z
                  .object({
                    provider_name: z
                      .string()
                      .meta({
                        description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                        examples: ['GitHub'],
                      }),
                    target_repository_url: z
                      .string()
                      .meta({
                        description:
                          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                      }),
                    branch: z
                      .string()
                      .meta({
                        description:
                          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                        examples: ['feature/design-new-api'],
                      })
                      .exactOptional(),
                    review_id: z
                      .string()
                      .meta({ description: 'The code review id.', examples: ['123'] })
                      .exactOptional(),
                    review_url: z
                      .string()
                      .meta({
                        description: 'The code review URL.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                      })
                      .exactOptional(),
                    revision: z
                      .string()
                      .meta({
                        description: 'The code revision the pipeline ran.',
                        examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                      }),
                    tag: z
                      .string()
                      .meta({
                        description:
                          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                        examples: ['v3.1.4159'],
                      })
                      .exactOptional(),
                    commit: z
                      .object({
                        subject: z
                          .string()
                          .meta({ description: 'The subject of the commit message.' }),
                        body: z.string().meta({ description: 'The body of the commit message.' }),
                      })
                      .meta({ description: 'The latest commit in the pipeline.' })
                      .exactOptional(),
                    origin_repository_url: z
                      .string()
                      .meta({
                        description:
                          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                      }),
                  })
                  .meta({ description: 'VCS information for the pipeline.' })
                  .exactOptional(),
              })
              .meta({ description: 'A pipeline response.' }),
          ),
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
        })
        .meta({ description: 'List of pipelines' }),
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
      z.object({
        'continuation-key': z.string().meta({ description: 'A pipeline continuation key.' }),
        configuration: z.string().meta({ description: 'A configuration string for the pipeline.' }),
        parameters: z
          .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
          .meta({
            description:
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
            examples: [{ deploy_prod: true }],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
    .input(z.object({ 'pipeline-id': z.uuid() }))
    .output(
      z
        .object({
          id: z
            .uuid()
            .meta({
              description: 'The unique ID of the pipeline.',
              examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
            }),
          errors: z
            .array(
              z
                .object({
                  type: z
                    .enum([
                      'config',
                      'invalid-trigger-setup',
                      'config-fetch',
                      'timeout',
                      'permission',
                      'other',
                      'trigger-rule',
                      'plan',
                    ])
                    .meta({ description: 'The type of error.' }),
                  message: z.string().meta({ description: 'A human-readable error message.' }),
                })
                .meta({ description: 'An error with a type and message.' }),
            )
            .meta({ description: 'A sequence of errors that have occurred within the pipeline.' }),
          project_slug: z
            .string()
            .meta({
              description: 'The project-slug for the pipeline.',
              examples: ['gh/CircleCI-Public/api-preview-docs'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was last updated.' })
            .exactOptional(),
          number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of the pipeline.', examples: [25] }),
          trigger_parameters: z
            .record(
              z.string(),
              z.union([
                z.string(),
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                z.boolean(),
                z.object({}),
              ]),
            )
            .exactOptional(),
          state: z
            .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
            .meta({ description: 'The current state of the pipeline.' }),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was created.' }),
          warnings: z
            .array(
              z
                .object({
                  type: z.string().meta({ description: 'The type of warning.' }),
                  message: z.string().meta({ description: 'A human-readable warning message.' }),
                  description: z
                    .string()
                    .meta({ description: 'A short description of the warning type.' }),
                  url: z
                    .string()
                    .meta({ description: 'A URL with more information about the warning.' })
                    .exactOptional(),
                })
                .meta({ description: 'A warning with a type and message.' }),
            )
            .meta({
              description: 'A sequence of warnings that have occurred within the pipeline.',
            }),
          trigger: z
            .object({
              type: z
                .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
                .meta({ description: 'The type of trigger.' }),
              received_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The date and time the trigger was received.' }),
              actor: z
                .object({
                  login: z
                    .string()
                    .meta({ description: 'The login information for the user on the VCS.' }),
                  avatar_url: z
                    .string()
                    .meta({ description: "URL to the user's avatar on the VCS" }),
                })
                .meta({ description: 'The user who triggered the Pipeline.' }),
            })
            .meta({ description: 'A summary of the trigger.' }),
          vcs: z
            .object({
              provider_name: z
                .string()
                .meta({
                  description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                  examples: ['GitHub'],
                }),
              target_repository_url: z
                .string()
                .meta({
                  description:
                    'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                }),
              branch: z
                .string()
                .meta({
                  description:
                    'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                  examples: ['feature/design-new-api'],
                })
                .exactOptional(),
              review_id: z
                .string()
                .meta({ description: 'The code review id.', examples: ['123'] })
                .exactOptional(),
              review_url: z
                .string()
                .meta({
                  description: 'The code review URL.',
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                })
                .exactOptional(),
              revision: z
                .string()
                .meta({
                  description: 'The code revision the pipeline ran.',
                  examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                }),
              tag: z
                .string()
                .meta({
                  description:
                    'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                  examples: ['v3.1.4159'],
                })
                .exactOptional(),
              commit: z
                .object({
                  subject: z.string().meta({ description: 'The subject of the commit message.' }),
                  body: z.string().meta({ description: 'The body of the commit message.' }),
                })
                .meta({ description: 'The latest commit in the pipeline.' })
                .exactOptional(),
              origin_repository_url: z
                .string()
                .meta({
                  description:
                    'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                }),
            })
            .meta({ description: 'VCS information for the pipeline.' })
            .exactOptional(),
        })
        .meta({ description: 'A pipeline response.' }),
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
    .input(z.object({ 'pipeline-id': z.uuid() }))
    .output(
      z
        .object({
          source: z
            .string()
            .meta({
              description:
                'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
            }),
          compiled: z
            .string()
            .meta({
              description:
                "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
            }),
          'setup-config': z
            .string()
            .meta({
              description:
                "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
            })
            .exactOptional(),
          'compiled-setup-config': z
            .string()
            .meta({
              description:
                "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
            })
            .exactOptional(),
        })
        .meta({ description: 'The configuration strings for the pipeline.' }),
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
      z.object({
        'pipeline-id': z.uuid(),
        'page-token': z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z
            .array(
              z
                .object({
                  pipeline_id: z
                    .uuid()
                    .meta({
                      description: 'The ID of the pipeline this workflow belongs to.',
                      examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                    }),
                  canceled_by: z.uuid().exactOptional(),
                  id: z.uuid().meta({ description: 'The unique ID of the workflow.' }),
                  auto_rerun_number: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(1n))
                    .meta({
                      description:
                        'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
                      examples: [1],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the workflow.',
                      examples: ['build-and-test'],
                    }),
                  project_slug: z
                    .string()
                    .meta({
                      description: 'The project-slug for the pipeline this workflow belongs to.',
                      examples: ['gh/CircleCI-Public/api-preview-docs'],
                    }),
                  errored_by: z.uuid().exactOptional(),
                  tag: z
                    .literal('setup')
                    .meta({ description: 'Tag used for the workflow', examples: ['setup'] })
                    .exactOptional(),
                  status: z
                    .enum([
                      'success',
                      'running',
                      'not_run',
                      'failed',
                      'error',
                      'failing',
                      'on_hold',
                      'canceled',
                      'unauthorized',
                    ])
                    .meta({ description: 'The current status of the workflow.' }),
                  started_by: z.uuid(),
                  max_auto_reruns: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(1n))
                    .meta({
                      description: 'The maximum number of auto reruns specified for the workflow.',
                      examples: [5],
                    })
                    .exactOptional(),
                  pipeline_number: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'The number of the pipeline this workflow belongs to.',
                      examples: [25],
                    }),
                  created_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The date and time the workflow was created.' }),
                  stopped_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The date and time the workflow stopped.' }),
                })
                .meta({ description: 'A workflow' }),
            )
            .meta({ description: 'A list of workflows.' }),
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
        })
        .meta({ description: 'A list of workflows and associated pagination token.' }),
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
    .input(z.object({ 'project-slug': z.string() }))
    .output(
      z
        .object({
          slug: z
            .string()
            .meta({
              description:
                'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
              examples: ['gh/CircleCI-Public/api-preview-docs'],
            }),
          name: z
            .string()
            .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
          id: z.uuid(),
          organization_name: z
            .string()
            .meta({
              description: 'The name of the organization the project belongs to',
              examples: ['CircleCI-Public'],
            }),
          organization_slug: z
            .string()
            .meta({
              description: 'The slug of the organization the project belongs to',
              examples: ['gh/CircleCI-Public'],
            }),
          organization_id: z
            .uuid()
            .meta({
              description: 'The id of the organization the project belongs to',
              examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
            }),
          vcs_info: z
            .object({
              vcs_url: z
                .string()
                .meta({
                  description: "URL to the repository hosting the project's code",
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                }),
              provider: z
                .enum(['Bitbucket', 'CircleCI', 'GitHub'])
                .meta({ description: 'The VCS provider' }),
              default_branch: z.string().meta({ examples: ['main'] }),
            })
            .meta({ description: 'Information about the VCS that hosts the project source code.' }),
        })
        .meta({ description: 'NOTE: The definition of Project is subject to change.' }),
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
    .input(z.object({ 'project-slug': z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
      z.object({ 'project-slug': z.string(), digest: z.enum(['sha256', 'md5']).exactOptional() }),
    )
    .output(
      z.object({
        items: z.array(
          z
            .object({
              'public-key': z
                .string()
                .meta({ description: 'A public SSH key.', examples: ['ssh-rsa ...'] }),
              type: z
                .enum(['deploy-key', 'github-user-key'])
                .meta({
                  description:
                    'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                  examples: ['deploy-key'],
                }),
              fingerprint: z
                .string()
                .meta({
                  description: 'An SSH key fingerprint.',
                  examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
                }),
              preferred: z
                .boolean()
                .meta({
                  description: 'A boolean value that indicates if this key is preferred.',
                  examples: [true],
                }),
              'created-at': z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The date and time the checkout key was created.',
                  examples: ['2015-09-21T17:29:21.042Z'],
                }),
            })
            .meta({ description: 'A checkout key' }),
        ),
        next_page_token: z
          .string()
          .meta({
            description:
              'A token to pass as a `page-token` query parameter to return the next page of results.',
          }),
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
      z.object({
        'project-slug': z.string(),
        type: z
          .enum(['user-key', 'deploy-key'])
          .meta({
            description:
              'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
            examples: ['deploy-key'],
          }),
      }),
    )
    .output(
      z
        .object({
          'public-key': z
            .string()
            .meta({ description: 'A public SSH key.', examples: ['ssh-rsa ...'] }),
          type: z
            .enum(['deploy-key', 'github-user-key'])
            .meta({
              description:
                'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
              examples: ['deploy-key'],
            }),
          fingerprint: z
            .string()
            .meta({
              description: 'An SSH key fingerprint.',
              examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
            }),
          preferred: z
            .boolean()
            .meta({
              description: 'A boolean value that indicates if this key is preferred.',
              examples: [true],
            }),
          'created-at': z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date and time the checkout key was created.',
              examples: ['2015-09-21T17:29:21.042Z'],
            }),
        })
        .meta({ description: 'A checkout key' }),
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
    .input(z.object({ 'project-slug': z.string(), fingerprint: z.string() }))
    .output(
      z
        .object({
          'public-key': z
            .string()
            .meta({ description: 'A public SSH key.', examples: ['ssh-rsa ...'] }),
          type: z
            .enum(['deploy-key', 'github-user-key'])
            .meta({
              description:
                'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
              examples: ['deploy-key'],
            }),
          fingerprint: z
            .string()
            .meta({
              description: 'An SSH key fingerprint.',
              examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
            }),
          preferred: z
            .boolean()
            .meta({
              description: 'A boolean value that indicates if this key is preferred.',
              examples: [true],
            }),
          'created-at': z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date and time the checkout key was created.',
              examples: ['2015-09-21T17:29:21.042Z'],
            }),
        })
        .meta({ description: 'A checkout key' }),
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
    .input(z.object({ 'project-slug': z.string(), fingerprint: z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
    .input(z.object({ 'project-slug': z.string() }))
    .output(
      z.object({
        items: z.array(
          z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
              value: z
                .string()
                .meta({
                  description: 'The value of the environment variable.',
                  examples: ['xxxx1234'],
                }),
              'created-at': z
                .any()
                .meta({
                  description: 'The creation timestamp of the environment variable.',
                  examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'An environment variable is a map containing a value and an optional timestamp.',
            }),
        ),
        next_page_token: z
          .string()
          .meta({
            description:
              'A token to pass as a `page-token` query parameter to return the next page of results.',
          }),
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
      z.object({
        'project-slug': z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
        value: z
          .string()
          .meta({ description: 'The value of the environment variable.', examples: ['xxxx1234'] }),
      }),
    )
    .output(
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
          value: z
            .string()
            .meta({
              description: 'The value of the environment variable.',
              examples: ['xxxx1234'],
            }),
          'created-at': z
            .any()
            .meta({
              description: 'The creation timestamp of the environment variable.',
              examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An environment variable is a map containing a value and an optional timestamp.',
        }),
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
    .input(z.object({ 'project-slug': z.string(), name: z.string() }))
    .output(
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
          value: z
            .string()
            .meta({
              description: 'The value of the environment variable.',
              examples: ['xxxx1234'],
            }),
          'created-at': z
            .any()
            .meta({
              description: 'The creation timestamp of the environment variable.',
              examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An environment variable is a map containing a value and an optional timestamp.',
        }),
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
    .input(z.object({ 'project-slug': z.string(), name: z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
    ),
  postProjectProjectSlugJobJobNumberCancel: oc
    .route({
      method: 'POST',
      path: '/project/{project-slug}/job/{job-number}/cancel',
      tags: ['Job'],
      summary: 'Cancel job by job number',
      description: 'Cancel job with a given job number.',
    })
    .input(z.object({ 'job-number': z.any(), 'project-slug': z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
      z.object({
        'project-slug': z.string(),
        branch: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        'page-token': z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(
            z
              .object({
                id: z
                  .uuid()
                  .meta({
                    description: 'The unique ID of the pipeline.',
                    examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                  }),
                errors: z
                  .array(
                    z
                      .object({
                        type: z
                          .enum([
                            'config',
                            'invalid-trigger-setup',
                            'config-fetch',
                            'timeout',
                            'permission',
                            'other',
                            'trigger-rule',
                            'plan',
                          ])
                          .meta({ description: 'The type of error.' }),
                        message: z
                          .string()
                          .meta({ description: 'A human-readable error message.' }),
                      })
                      .meta({ description: 'An error with a type and message.' }),
                  )
                  .meta({
                    description: 'A sequence of errors that have occurred within the pipeline.',
                  }),
                project_slug: z
                  .string()
                  .meta({
                    description: 'The project-slug for the pipeline.',
                    examples: ['gh/CircleCI-Public/api-preview-docs'],
                  }),
                updated_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the pipeline was last updated.' })
                  .exactOptional(),
                number: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of the pipeline.', examples: [25] }),
                trigger_parameters: z
                  .record(
                    z.string(),
                    z.union([
                      z.string(),
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                      z.boolean(),
                      z.object({}),
                    ]),
                  )
                  .exactOptional(),
                state: z
                  .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
                  .meta({ description: 'The current state of the pipeline.' }),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the pipeline was created.' }),
                warnings: z
                  .array(
                    z
                      .object({
                        type: z.string().meta({ description: 'The type of warning.' }),
                        message: z
                          .string()
                          .meta({ description: 'A human-readable warning message.' }),
                        description: z
                          .string()
                          .meta({ description: 'A short description of the warning type.' }),
                        url: z
                          .string()
                          .meta({ description: 'A URL with more information about the warning.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'A warning with a type and message.' }),
                  )
                  .meta({
                    description: 'A sequence of warnings that have occurred within the pipeline.',
                  }),
                trigger: z
                  .object({
                    type: z
                      .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
                      .meta({ description: 'The type of trigger.' }),
                    received_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time the trigger was received.' }),
                    actor: z
                      .object({
                        login: z
                          .string()
                          .meta({ description: 'The login information for the user on the VCS.' }),
                        avatar_url: z
                          .string()
                          .meta({ description: "URL to the user's avatar on the VCS" }),
                      })
                      .meta({ description: 'The user who triggered the Pipeline.' }),
                  })
                  .meta({ description: 'A summary of the trigger.' }),
                vcs: z
                  .object({
                    provider_name: z
                      .string()
                      .meta({
                        description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                        examples: ['GitHub'],
                      }),
                    target_repository_url: z
                      .string()
                      .meta({
                        description:
                          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                      }),
                    branch: z
                      .string()
                      .meta({
                        description:
                          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                        examples: ['feature/design-new-api'],
                      })
                      .exactOptional(),
                    review_id: z
                      .string()
                      .meta({ description: 'The code review id.', examples: ['123'] })
                      .exactOptional(),
                    review_url: z
                      .string()
                      .meta({
                        description: 'The code review URL.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                      })
                      .exactOptional(),
                    revision: z
                      .string()
                      .meta({
                        description: 'The code revision the pipeline ran.',
                        examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                      }),
                    tag: z
                      .string()
                      .meta({
                        description:
                          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                        examples: ['v3.1.4159'],
                      })
                      .exactOptional(),
                    commit: z
                      .object({
                        subject: z
                          .string()
                          .meta({ description: 'The subject of the commit message.' }),
                        body: z.string().meta({ description: 'The body of the commit message.' }),
                      })
                      .meta({ description: 'The latest commit in the pipeline.' })
                      .exactOptional(),
                    origin_repository_url: z
                      .string()
                      .meta({
                        description:
                          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                      }),
                  })
                  .meta({ description: 'VCS information for the pipeline.' })
                  .exactOptional(),
              })
              .meta({ description: 'A pipeline response.' }),
          ),
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
        })
        .meta({ description: 'List of pipelines' }),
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
      z.object({
        'project-slug': z.string(),
        branch: z
          .string()
          .meta({
            description:
              'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
            examples: ['feature/design-new-api'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
            examples: ['v3.1.4159'],
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
          .meta({
            description:
              'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
            examples: [{ deploy_prod: true }],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          id: z
            .uuid()
            .meta({
              description: 'The unique ID of the pipeline.',
              examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
            }),
          state: z
            .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
            .meta({ description: 'The current state of the pipeline.' }),
          number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of the pipeline.', examples: [25] }),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was created.' }),
        })
        .meta({ description: 'A pipeline creation response.' }),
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
      z.object({
        'project-slug': z.string(),
        'page-token': z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(
            z
              .object({
                id: z
                  .uuid()
                  .meta({
                    description: 'The unique ID of the pipeline.',
                    examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                  }),
                errors: z
                  .array(
                    z
                      .object({
                        type: z
                          .enum([
                            'config',
                            'invalid-trigger-setup',
                            'config-fetch',
                            'timeout',
                            'permission',
                            'other',
                            'trigger-rule',
                            'plan',
                          ])
                          .meta({ description: 'The type of error.' }),
                        message: z
                          .string()
                          .meta({ description: 'A human-readable error message.' }),
                      })
                      .meta({ description: 'An error with a type and message.' }),
                  )
                  .meta({
                    description: 'A sequence of errors that have occurred within the pipeline.',
                  }),
                project_slug: z
                  .string()
                  .meta({
                    description: 'The project-slug for the pipeline.',
                    examples: ['gh/CircleCI-Public/api-preview-docs'],
                  }),
                updated_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the pipeline was last updated.' })
                  .exactOptional(),
                number: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'The number of the pipeline.', examples: [25] }),
                trigger_parameters: z
                  .record(
                    z.string(),
                    z.union([
                      z.string(),
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                      z.boolean(),
                      z.object({}),
                    ]),
                  )
                  .exactOptional(),
                state: z
                  .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
                  .meta({ description: 'The current state of the pipeline.' }),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the pipeline was created.' }),
                warnings: z
                  .array(
                    z
                      .object({
                        type: z.string().meta({ description: 'The type of warning.' }),
                        message: z
                          .string()
                          .meta({ description: 'A human-readable warning message.' }),
                        description: z
                          .string()
                          .meta({ description: 'A short description of the warning type.' }),
                        url: z
                          .string()
                          .meta({ description: 'A URL with more information about the warning.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'A warning with a type and message.' }),
                  )
                  .meta({
                    description: 'A sequence of warnings that have occurred within the pipeline.',
                  }),
                trigger: z
                  .object({
                    type: z
                      .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
                      .meta({ description: 'The type of trigger.' }),
                    received_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The date and time the trigger was received.' }),
                    actor: z
                      .object({
                        login: z
                          .string()
                          .meta({ description: 'The login information for the user on the VCS.' }),
                        avatar_url: z
                          .string()
                          .meta({ description: "URL to the user's avatar on the VCS" }),
                      })
                      .meta({ description: 'The user who triggered the Pipeline.' }),
                  })
                  .meta({ description: 'A summary of the trigger.' }),
                vcs: z
                  .object({
                    provider_name: z
                      .string()
                      .meta({
                        description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                        examples: ['GitHub'],
                      }),
                    target_repository_url: z
                      .string()
                      .meta({
                        description:
                          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                      }),
                    branch: z
                      .string()
                      .meta({
                        description:
                          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                        examples: ['feature/design-new-api'],
                      })
                      .exactOptional(),
                    review_id: z
                      .string()
                      .meta({ description: 'The code review id.', examples: ['123'] })
                      .exactOptional(),
                    review_url: z
                      .string()
                      .meta({
                        description: 'The code review URL.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                      })
                      .exactOptional(),
                    revision: z
                      .string()
                      .meta({
                        description: 'The code revision the pipeline ran.',
                        examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                      }),
                    tag: z
                      .string()
                      .meta({
                        description:
                          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                        examples: ['v3.1.4159'],
                      })
                      .exactOptional(),
                    commit: z
                      .object({
                        subject: z
                          .string()
                          .meta({ description: 'The subject of the commit message.' }),
                        body: z.string().meta({ description: 'The body of the commit message.' }),
                      })
                      .meta({ description: 'The latest commit in the pipeline.' })
                      .exactOptional(),
                    origin_repository_url: z
                      .string()
                      .meta({
                        description:
                          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                      }),
                  })
                  .meta({ description: 'VCS information for the pipeline.' })
                  .exactOptional(),
              })
              .meta({ description: 'A pipeline response.' }),
          ),
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
        })
        .meta({ description: 'List of pipelines' }),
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
    .input(z.object({ 'project-slug': z.string(), 'pipeline-number': z.any() }))
    .output(
      z
        .object({
          id: z
            .uuid()
            .meta({
              description: 'The unique ID of the pipeline.',
              examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
            }),
          errors: z
            .array(
              z
                .object({
                  type: z
                    .enum([
                      'config',
                      'invalid-trigger-setup',
                      'config-fetch',
                      'timeout',
                      'permission',
                      'other',
                      'trigger-rule',
                      'plan',
                    ])
                    .meta({ description: 'The type of error.' }),
                  message: z.string().meta({ description: 'A human-readable error message.' }),
                })
                .meta({ description: 'An error with a type and message.' }),
            )
            .meta({ description: 'A sequence of errors that have occurred within the pipeline.' }),
          project_slug: z
            .string()
            .meta({
              description: 'The project-slug for the pipeline.',
              examples: ['gh/CircleCI-Public/api-preview-docs'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was last updated.' })
            .exactOptional(),
          number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of the pipeline.', examples: [25] }),
          trigger_parameters: z
            .record(
              z.string(),
              z.union([
                z.string(),
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                z.boolean(),
                z.object({}),
              ]),
            )
            .exactOptional(),
          state: z
            .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
            .meta({ description: 'The current state of the pipeline.' }),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was created.' }),
          warnings: z
            .array(
              z
                .object({
                  type: z.string().meta({ description: 'The type of warning.' }),
                  message: z.string().meta({ description: 'A human-readable warning message.' }),
                  description: z
                    .string()
                    .meta({ description: 'A short description of the warning type.' }),
                  url: z
                    .string()
                    .meta({ description: 'A URL with more information about the warning.' })
                    .exactOptional(),
                })
                .meta({ description: 'A warning with a type and message.' }),
            )
            .meta({
              description: 'A sequence of warnings that have occurred within the pipeline.',
            }),
          trigger: z
            .object({
              type: z
                .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
                .meta({ description: 'The type of trigger.' }),
              received_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The date and time the trigger was received.' }),
              actor: z
                .object({
                  login: z
                    .string()
                    .meta({ description: 'The login information for the user on the VCS.' }),
                  avatar_url: z
                    .string()
                    .meta({ description: "URL to the user's avatar on the VCS" }),
                })
                .meta({ description: 'The user who triggered the Pipeline.' }),
            })
            .meta({ description: 'A summary of the trigger.' }),
          vcs: z
            .object({
              provider_name: z
                .string()
                .meta({
                  description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                  examples: ['GitHub'],
                }),
              target_repository_url: z
                .string()
                .meta({
                  description:
                    'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                }),
              branch: z
                .string()
                .meta({
                  description:
                    'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                  examples: ['feature/design-new-api'],
                })
                .exactOptional(),
              review_id: z
                .string()
                .meta({ description: 'The code review id.', examples: ['123'] })
                .exactOptional(),
              review_url: z
                .string()
                .meta({
                  description: 'The code review URL.',
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                })
                .exactOptional(),
              revision: z
                .string()
                .meta({
                  description: 'The code revision the pipeline ran.',
                  examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                }),
              tag: z
                .string()
                .meta({
                  description:
                    'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                  examples: ['v3.1.4159'],
                })
                .exactOptional(),
              commit: z
                .object({
                  subject: z.string().meta({ description: 'The subject of the commit message.' }),
                  body: z.string().meta({ description: 'The body of the commit message.' }),
                })
                .meta({ description: 'The latest commit in the pipeline.' })
                .exactOptional(),
              origin_repository_url: z
                .string()
                .meta({
                  description:
                    'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                }),
            })
            .meta({ description: 'VCS information for the pipeline.' })
            .exactOptional(),
        })
        .meta({ description: 'A pipeline response.' }),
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
      z.object({
        'project-slug': z.string(),
        'page-token': z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          items: z.array(
            z
              .object({
                id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
                timetable: z
                  .union([
                    z.object({
                      'per-hour': z
                        .int()
                        .meta({
                          description:
                            'Number of times a schedule triggers per hour, value must be between 1 and 60',
                        }),
                      'hours-of-day': z
                        .array(
                          z
                            .int()
                            .meta({
                              description: 'Hour in a day in UTC, value must be between 0 and 24',
                            }),
                        )
                        .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                      'days-of-week': z
                        .array(
                          z
                            .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                            .meta({ description: 'Day in a week, in three letters format' }),
                        )
                        .meta({ description: 'Days in a week in which the schedule triggers.' }),
                      'days-of-month': z
                        .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                        .meta({
                          description:
                            'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                        })
                        .exactOptional(),
                      months: z
                        .array(
                          z
                            .enum([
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
                            ])
                            .meta({ description: 'Month, in three letters format.' }),
                        )
                        .meta({ description: 'Months in which the schedule triggers.' })
                        .exactOptional(),
                    }),
                    z.object({
                      'per-hour': z
                        .int()
                        .meta({
                          description:
                            'Number of times a schedule triggers per hour, value must be between 1 and 60',
                        }),
                      'hours-of-day': z
                        .array(
                          z
                            .int()
                            .meta({
                              description: 'Hour in a day in UTC, value must be between 0 and 24',
                            }),
                        )
                        .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                      'days-of-month': z
                        .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                        .meta({
                          description:
                            'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                        }),
                      'days-of-week': z
                        .array(
                          z
                            .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                            .meta({ description: 'Day in a week, in three letters format' }),
                        )
                        .meta({ description: 'Days in a week in which the schedule triggers.' })
                        .exactOptional(),
                      months: z
                        .array(
                          z
                            .enum([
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
                            ])
                            .meta({ description: 'Month, in three letters format.' }),
                        )
                        .meta({ description: 'Months in which the schedule triggers.' })
                        .exactOptional(),
                    }),
                  ])
                  .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
                'updated-at': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the pipeline was last updated.' }),
                name: z.string().meta({ description: 'Name of the schedule.' }),
                'created-at': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the pipeline was created.' }),
                'project-slug': z
                  .string()
                  .meta({
                    description: 'The project-slug for the schedule',
                    examples: ['gh/CircleCI-Public/api-preview-docs'],
                  }),
                parameters: z
                  .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
                  .meta({
                    description:
                      'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                    examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                  }),
                actor: z
                  .object({
                    avatar_url: z
                      .string()
                      .meta({ description: "URL to the user's avatar on the VCS" }),
                    id: z.uuid().meta({ description: 'The unique ID of the user.' }),
                    login: z
                      .string()
                      .meta({ description: 'The login information for the user on the VCS.' }),
                    name: z.string().meta({ description: 'The name of the user.' }),
                  })
                  .meta({
                    description: 'The attribution actor who will run the scheduled pipeline.',
                  }),
                description: z.string().meta({ description: 'Description of the schedule.' }),
              })
              .meta({ description: 'A schedule response' }),
          ),
          next_page_token: z
            .string()
            .meta({
              description:
                'A token to pass as a `page-token` query parameter to return the next page of results.',
            }),
        })
        .meta({ description: 'A sequence of schedules' }),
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
      z.object({
        'project-slug': z.string(),
        name: z.string().meta({ description: 'Name of the schedule.' }),
        timetable: z
          .union([
            z.object({
              'per-hour': z
                .int()
                .meta({
                  description:
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                }),
              'hours-of-day': z
                .array(
                  z
                    .int()
                    .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
                )
                .meta({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-week': z
                .array(
                  z
                    .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                    .meta({ description: 'Day in a week, in three letters format' }),
                )
                .meta({ description: 'Days in a week in which the schedule triggers.' }),
              'days-of-month': z
                .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                .meta({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                })
                .exactOptional(),
              months: z
                .array(
                  z
                    .enum([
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
                    ])
                    .meta({ description: 'Month, in three letters format.' }),
                )
                .meta({ description: 'Months in which the schedule triggers.' })
                .exactOptional(),
            }),
            z.object({
              'per-hour': z
                .int()
                .meta({
                  description:
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                }),
              'hours-of-day': z
                .array(
                  z
                    .int()
                    .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
                )
                .meta({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-month': z
                .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                .meta({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              'days-of-week': z
                .array(
                  z
                    .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                    .meta({ description: 'Day in a week, in three letters format' }),
                )
                .meta({ description: 'Days in a week in which the schedule triggers.' })
                .exactOptional(),
              months: z
                .array(
                  z
                    .enum([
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
                    ])
                    .meta({ description: 'Month, in three letters format.' }),
                )
                .meta({ description: 'Months in which the schedule triggers.' })
                .exactOptional(),
            }),
          ])
          .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
        'attribution-actor': z
          .enum(['current', 'system'])
          .meta({
            description: 'The attribution-actor of the scheduled pipeline.',
            examples: ['current'],
          }),
        parameters: z
          .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
          .meta({
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
          }),
        description: z
          .string()
          .meta({ description: 'Description of the schedule.' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
          timetable: z
            .union([
              z.object({
                'per-hour': z
                  .int()
                  .meta({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                'hours-of-day': z
                  .array(
                    z
                      .int()
                      .meta({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                  )
                  .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                'days-of-week': z
                  .array(
                    z
                      .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                      .meta({ description: 'Day in a week, in three letters format' }),
                  )
                  .meta({ description: 'Days in a week in which the schedule triggers.' }),
                'days-of-month': z
                  .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                  .meta({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  })
                  .exactOptional(),
                months: z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({ description: 'Month, in three letters format.' }),
                  )
                  .meta({ description: 'Months in which the schedule triggers.' })
                  .exactOptional(),
              }),
              z.object({
                'per-hour': z
                  .int()
                  .meta({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                'hours-of-day': z
                  .array(
                    z
                      .int()
                      .meta({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                  )
                  .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                'days-of-month': z
                  .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                  .meta({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  }),
                'days-of-week': z
                  .array(
                    z
                      .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                      .meta({ description: 'Day in a week, in three letters format' }),
                  )
                  .meta({ description: 'Days in a week in which the schedule triggers.' })
                  .exactOptional(),
                months: z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({ description: 'Month, in three letters format.' }),
                  )
                  .meta({ description: 'Months in which the schedule triggers.' })
                  .exactOptional(),
              }),
            ])
            .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
          'updated-at': z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was last updated.' }),
          name: z.string().meta({ description: 'Name of the schedule.' }),
          'created-at': z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was created.' }),
          'project-slug': z
            .string()
            .meta({
              description: 'The project-slug for the schedule',
              examples: ['gh/CircleCI-Public/api-preview-docs'],
            }),
          parameters: z
            .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
            .meta({
              description:
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
            }),
          actor: z
            .object({
              avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
              id: z.uuid().meta({ description: 'The unique ID of the user.' }),
              login: z
                .string()
                .meta({ description: 'The login information for the user on the VCS.' }),
              name: z.string().meta({ description: 'The name of the user.' }),
            })
            .meta({ description: 'The attribution actor who will run the scheduled pipeline.' }),
          description: z.string().meta({ description: 'Description of the schedule.' }),
        })
        .meta({ description: 'A schedule response' }),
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
    .input(z.object({ 'schedule-id': z.uuid() }))
    .output(
      z
        .object({
          id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
          timetable: z
            .union([
              z.object({
                'per-hour': z
                  .int()
                  .meta({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                'hours-of-day': z
                  .array(
                    z
                      .int()
                      .meta({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                  )
                  .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                'days-of-week': z
                  .array(
                    z
                      .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                      .meta({ description: 'Day in a week, in three letters format' }),
                  )
                  .meta({ description: 'Days in a week in which the schedule triggers.' }),
                'days-of-month': z
                  .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                  .meta({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  })
                  .exactOptional(),
                months: z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({ description: 'Month, in three letters format.' }),
                  )
                  .meta({ description: 'Months in which the schedule triggers.' })
                  .exactOptional(),
              }),
              z.object({
                'per-hour': z
                  .int()
                  .meta({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                'hours-of-day': z
                  .array(
                    z
                      .int()
                      .meta({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                  )
                  .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                'days-of-month': z
                  .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                  .meta({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  }),
                'days-of-week': z
                  .array(
                    z
                      .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                      .meta({ description: 'Day in a week, in three letters format' }),
                  )
                  .meta({ description: 'Days in a week in which the schedule triggers.' })
                  .exactOptional(),
                months: z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({ description: 'Month, in three letters format.' }),
                  )
                  .meta({ description: 'Months in which the schedule triggers.' })
                  .exactOptional(),
              }),
            ])
            .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
          'updated-at': z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was last updated.' }),
          name: z.string().meta({ description: 'Name of the schedule.' }),
          'created-at': z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was created.' }),
          'project-slug': z
            .string()
            .meta({
              description: 'The project-slug for the schedule',
              examples: ['gh/CircleCI-Public/api-preview-docs'],
            }),
          parameters: z
            .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
            .meta({
              description:
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
            }),
          actor: z
            .object({
              avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
              id: z.uuid().meta({ description: 'The unique ID of the user.' }),
              login: z
                .string()
                .meta({ description: 'The login information for the user on the VCS.' }),
              name: z.string().meta({ description: 'The name of the user.' }),
            })
            .meta({ description: 'The attribution actor who will run the scheduled pipeline.' }),
          description: z.string().meta({ description: 'Description of the schedule.' }),
        })
        .meta({ description: 'A schedule response' }),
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
    .input(z.object({ 'schedule-id': z.uuid() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
      z.object({
        'schedule-id': z.uuid(),
        description: z
          .string()
          .meta({ description: 'Description of the schedule.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the schedule.' }).exactOptional(),
        timetable: z
          .object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              })
              .exactOptional(),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' })
              .exactOptional(),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' })
              .exactOptional(),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          })
          .meta({ description: 'Timetable that specifies when a schedule triggers.' })
          .exactOptional(),
        'attribution-actor': z
          .enum(['current', 'system'])
          .meta({
            description: 'The attribution-actor of the scheduled pipeline.',
            examples: ['current'],
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
          .meta({
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
          timetable: z
            .union([
              z.object({
                'per-hour': z
                  .int()
                  .meta({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                'hours-of-day': z
                  .array(
                    z
                      .int()
                      .meta({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                  )
                  .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                'days-of-week': z
                  .array(
                    z
                      .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                      .meta({ description: 'Day in a week, in three letters format' }),
                  )
                  .meta({ description: 'Days in a week in which the schedule triggers.' }),
                'days-of-month': z
                  .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                  .meta({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  })
                  .exactOptional(),
                months: z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({ description: 'Month, in three letters format.' }),
                  )
                  .meta({ description: 'Months in which the schedule triggers.' })
                  .exactOptional(),
              }),
              z.object({
                'per-hour': z
                  .int()
                  .meta({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                'hours-of-day': z
                  .array(
                    z
                      .int()
                      .meta({
                        description: 'Hour in a day in UTC, value must be between 0 and 24',
                      }),
                  )
                  .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                'days-of-month': z
                  .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                  .meta({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  }),
                'days-of-week': z
                  .array(
                    z
                      .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                      .meta({ description: 'Day in a week, in three letters format' }),
                  )
                  .meta({ description: 'Days in a week in which the schedule triggers.' })
                  .exactOptional(),
                months: z
                  .array(
                    z
                      .enum([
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
                      ])
                      .meta({ description: 'Month, in three letters format.' }),
                  )
                  .meta({ description: 'Months in which the schedule triggers.' })
                  .exactOptional(),
              }),
            ])
            .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
          'updated-at': z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was last updated.' }),
          name: z.string().meta({ description: 'Name of the schedule.' }),
          'created-at': z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the pipeline was created.' }),
          'project-slug': z
            .string()
            .meta({
              description: 'The project-slug for the schedule',
              examples: ['gh/CircleCI-Public/api-preview-docs'],
            }),
          parameters: z
            .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
            .meta({
              description:
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
            }),
          actor: z
            .object({
              avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
              id: z.uuid().meta({ description: 'The unique ID of the user.' }),
              login: z
                .string()
                .meta({ description: 'The login information for the user on the VCS.' }),
              name: z.string().meta({ description: 'The name of the user.' }),
            })
            .meta({ description: 'The attribution actor who will run the scheduled pipeline.' }),
          description: z.string().meta({ description: 'Description of the schedule.' }),
        })
        .meta({ description: 'A schedule response' }),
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
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
        id: z.uuid().meta({ description: 'The unique ID of the user.' }),
        login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
        name: z.string().meta({ description: 'The name of the user.' }),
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
    .input(z.object({ approval_request_id: z.uuid(), id: z.uuid() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
    .input(z.object({ id: z.uuid() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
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
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        items: z.array(
          z
            .object({
              canceled_by: z
                .uuid()
                .meta({ description: 'The unique ID of the user.' })
                .exactOptional(),
              dependencies: z
                .array(z.uuid().meta({ description: 'The unique ID of the job.' }))
                .meta({
                  description:
                    'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
                }),
              job_number: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The number of the job.', examples: [1] })
                .exactOptional(),
              id: z.uuid().meta({ description: 'The unique ID of the job.' }),
              started_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The date and time the job started.' }),
              name: z.string().meta({ description: 'The name of the job.' }),
              approved_by: z
                .uuid()
                .meta({ description: 'The unique ID of the user.' })
                .exactOptional(),
              project_slug: z
                .string()
                .meta({
                  description: 'The project-slug for the job.',
                  examples: ['gh/CircleCI-Public/api-preview-docs'],
                }),
              status: z
                .enum([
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
                ])
                .meta({ description: 'The current status of the job.' }),
              type: z.enum(['build', 'approval']).meta({ description: 'The type of job.' }),
              requires: z
                .record(
                  z.string(),
                  z
                    .array(z.enum(['success', 'not_run', 'failed', 'canceled', 'unauthorized']))
                    .meta({
                      description:
                        'A sequence of statuses that the job must have one of to satisfy a dependency.',
                    }),
                )
                .meta({
                  description:
                    'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
                  examples: [
                    {
                      'd212e286-9962-4ed7-92e2-8699622ed720': ['success'],
                      '74be7583-44de-42a6-be75-8344de52a6f2': ['failed', 'canceled'],
                      'a3349b77-90f7-4a39-b49b-7790f7da3943': ['success', 'failed', 'canceled'],
                    },
                  ],
                })
                .exactOptional(),
              stopped_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time when the job stopped.' })
                .exactOptional(),
              approval_request_id: z
                .uuid()
                .meta({ description: 'The unique ID of the job.' })
                .exactOptional(),
            })
            .meta({ description: 'Job' }),
        ),
        next_page_token: z
          .string()
          .meta({
            description:
              'A token to pass as a `page-token` query parameter to return the next page of results.',
          }),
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
      z.object({
        id: z.uuid(),
        enable_ssh: z
          .boolean()
          .meta({
            description:
              'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
            examples: [false],
          })
          .exactOptional(),
        from_failed: z
          .boolean()
          .meta({
            description:
              'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
            examples: [false],
          })
          .exactOptional(),
        jobs: z
          .array(z.uuid())
          .meta({
            description: 'A list of job IDs to rerun.',
            examples: [
              ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
            ],
          })
          .exactOptional(),
        sparse_tree: z
          .boolean()
          .meta({
            description:
              'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          workflow_id: z
            .uuid()
            .meta({
              description: 'The ID of the newly-created workflow.',
              examples: ['0e53027b-521a-4c40-9042-47e72b3c63a3'],
            }),
        })
        .meta({ description: 'A response to rerunning a workflow' }),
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
    .input(z.object({ orgID: z.uuid() }))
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
    .input(z.object({ orgID: z.uuid(), claims: z.string() }))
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
      z.object({
        orgID: z.uuid(),
        audience: z.array(z.string()).exactOptional(),
        ttl: JSONDurationSchema.exactOptional(),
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
    .input(z.object({ orgID: z.uuid(), projectID: z.uuid() }))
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
    .input(z.object({ orgID: z.uuid(), projectID: z.uuid(), claims: z.string() }))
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
      z.object({
        orgID: z.uuid(),
        projectID: z.uuid(),
        audience: z.array(z.string()).exactOptional(),
        ttl: JSONDurationSchema.exactOptional(),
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
      z.object({
        ownerID: z.string(),
        context: z.string(),
        status: z.string().exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        branch: z.string().exactOptional(),
        project_id: z.string().exactOptional(),
        build_number: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(DecisionLogSchema)),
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
      z.object({
        ownerID: z.string(),
        context: z.string(),
        input: z.string(),
        metadata: z.object({}).exactOptional(),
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
    .input(z.object({ ownerID: z.string(), context: z.string() }))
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
    .input(
      z.object({ ownerID: z.string(), context: z.string(), enabled: z.boolean().exactOptional() }),
    )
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
    .input(z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }))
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
    .input(z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }))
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
    .input(z.object({ ownerID: z.string(), context: z.string() }))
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
      z.object({
        ownerID: z.string(),
        context: z.string(),
        dry: z.stringbool().exactOptional(),
        policies: z
          .record(z.string(), z.string().meta({ description: 'policy content' }))
          .exactOptional(),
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
    .input(z.object({ ownerID: z.string(), context: z.string(), policyName: z.string() }))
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
      z.object({
        'owner-id': z.uuid().exactOptional(),
        'owner-slug': z.string().exactOptional(),
        'owner-type': z.enum(['account', 'organization']).exactOptional(),
        'page-token': z.string().exactOptional(),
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
      z.strictObject({
        id: z.uuid().meta({ description: 'The unique ID of the context.' }),
        name: z.string().meta({ description: 'The user-defined name of the context.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time the context was created.',
            examples: ['2015-09-21T17:29:21.042Z'],
          }),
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
    .input(z.object({ context_id: z.uuid() }))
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
    .input(z.object({ context_id: z.uuid() }))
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
    .input(z.object({ context_id: z.uuid(), 'page-token': z.string().exactOptional() }))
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
      z.object({
        context_id: z.uuid(),
        env_var_name: z.string(),
        value: z
          .string()
          .meta({
            description: 'The value of the environment variable',
            examples: ['some-secret-value'],
          }),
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
    .input(z.object({ context_id: z.uuid(), env_var_name: z.string() }))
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
    .input(z.object({ context_id: z.uuid() }))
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
      z.object({
        context_id: z.uuid(),
        restriction_type: z
          .enum(['project', 'expression', 'group'])
          .meta({ description: 'Type of the restriction.' })
          .exactOptional(),
        restriction_value: z
          .string()
          .meta({
            description:
              'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
          })
          .exactOptional(),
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
    .input(z.object({ context_id: z.uuid(), restriction_id: z.string() }))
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
      z.object({
        provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: z.string(),
        project: z.string(),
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
      z.object({
        provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: z.string(),
        project: z.string(),
        advanced: z
          .strictObject({
            autocancel_builds: z
              .boolean()
              .meta({
                description:
                  'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
              })
              .exactOptional(),
            build_fork_prs: z
              .boolean()
              .meta({ description: 'Run builds for pull requests from forks.' })
              .exactOptional(),
            build_prs_only: z
              .boolean()
              .meta({
                description:
                  'Once enabled, we will only build branches that have associated pull requests open.',
              })
              .exactOptional(),
            disable_ssh: z
              .boolean()
              .meta({
                description:
                  'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
              })
              .exactOptional(),
            forks_receive_secret_env_vars: z
              .boolean()
              .meta({
                description:
                  "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
              })
              .exactOptional(),
            oss: z
              .boolean()
              .meta({
                description:
                  'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
              })
              .exactOptional(),
            set_github_status: z
              .boolean()
              .meta({
                description:
                  "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
              })
              .exactOptional(),
            setup_workflows: z
              .boolean()
              .meta({
                description:
                  'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
              })
              .exactOptional(),
            write_settings_requires_admin: z
              .boolean()
              .meta({
                description:
                  'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
              })
              .exactOptional(),
            pr_only_branch_overrides: z
              .array(z.string())
              .meta({
                description:
                  'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
              })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        org_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'page-token': z.string().exactOptional(),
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
      z.object({
        org_id: z.string(),
        name: z.string().meta({ description: 'Name of the group' }),
        description: z
          .string()
          .meta({ description: 'Description to describe the group' })
          .exactOptional(),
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
    .input(z.object({ org_id: z.string(), group_id: z.uuid() }))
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
    .input(z.object({ org_id: z.string(), group_id: z.uuid() }))
    .output(z.strictObject({ message: z.string().default('Group deleted.').exactOptional() })),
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
      z.object({
        org_id: z.string(),
        start: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
          }),
        end: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
          }),
        shared_org_ids: z
          .array(
            z
              .uuid()
              .meta({
                description:
                  'Additional shared org IDs to to include data for in the generated usage export.',
              }),
          )
          .exactOptional(),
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
    .input(z.object({ org_id: z.string(), usage_export_job_id: z.uuid() }))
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
      z.object({
        provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: z.string(),
        project: z.string(),
        definition_id: z
          .uuid()
          .meta({
            description:
              'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
            examples: ['2338d0ae-5541-4bbf-88a2-55e9f7281f80'],
          })
          .exactOptional(),
        config: z
          .strictObject({
            branch: z
              .string()
              .meta({
                description:
                  'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
                examples: ['main'],
              })
              .exactOptional(),
            tag: z
              .string()
              .meta({
                description:
                  'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
                examples: ['v2'],
              })
              .exactOptional(),
          })
          .meta({ examples: [{ branch: 'main' }] })
          .exactOptional(),
        checkout: z
          .strictObject({
            branch: z
              .string()
              .meta({
                description:
                  'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
                examples: ['main'],
              })
              .exactOptional(),
            tag: z
              .string()
              .meta({
                description:
                  'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
                examples: ['v2'],
              })
              .exactOptional(),
          })
          .meta({ examples: [{ tag: 'v2' }] })
          .exactOptional(),
        parameters: z
          .any()
          .meta({
            description:
              'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
            examples: [{ example_param: 'my value', example_param2: true, example_param3: 3 }],
          })
          .exactOptional(),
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
    .input(z.object({ project_id: z.string() }))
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
      z.object({
        project_id: z.string(),
        name: z
          .string()
          .meta({
            description: 'The name of the pipeline definition.',
            examples: ['Some pipeline name'],
          }),
        description: z
          .string()
          .meta({
            description: 'The description of the pipeline definition.',
            examples: ['Some pipeline description'],
          })
          .exactOptional(),
        config_source: z.xor([
          z
            .strictObject({
              provider: z
                .enum(['github_app', 'github_server'])
                .meta({
                  description:
                    'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
                  examples: ['github_app'],
                }),
              repo: z.strictObject({
                external_id: z
                  .string()
                  .meta({
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
                    examples: ['some-repo-id'],
                  }),
              }),
              file_path: z
                .string()
                .meta({
                  description:
                    'Path to CircleCI config YAML file to use for this pipeline definition.',
                  examples: ['.circleci/some-pipeline.yml'],
                }),
            })
            .meta({ description: 'Config source for external providers (repo required)' }),
          z
            .strictObject({
              provider: z
                .literal('circleci')
                .meta({ description: 'The integration provider for this resource.' }),
              file_path: z
                .string()
                .meta({
                  description:
                    'Path to CircleCI config YAML file to use for this pipeline definition.',
                  examples: ['.circleci/some-pipeline.yml'],
                }),
            })
            .meta({ description: 'Config source for CircleCI provider (no repo required)' }),
        ]),
        checkout_source: z
          .strictObject({
            provider: z
              .enum(['github_app', 'github_server'])
              .meta({
                description:
                  'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
                examples: ['github_app'],
              }),
            repo: z.strictObject({
              external_id: z
                .string()
                .meta({
                  description:
                    'External identifier for the repository, as defined by the respective version control provider.',
                  examples: ['some-repo-id'],
                }),
            }),
          })
          .meta({ description: 'The resource to be used when running the `checkout` command.' }),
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
    .input(z.object({ project_id: z.string(), pipeline_definition_id: z.string() }))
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
    .input(z.object({ project_id: z.string(), pipeline_definition_id: z.string() }))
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
      z.object({
        project_id: z.string(),
        pipeline_definition_id: z.string(),
        name: z
          .string()
          .meta({
            description: 'The name of the pipeline definition.',
            examples: ['Some pipeline name'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the pipeline definition.',
            examples: ['Some pipeline description'],
          })
          .exactOptional(),
        config_source: z
          .strictObject({
            file_path: z
              .string()
              .meta({
                description:
                  'Path to CircleCI config YAML file to use for this pipeline definition.',
                examples: ['.circleci/some-pipeline.yml'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The resource that stores the CircleCI config YAML used for this pipeline definition.',
          })
          .exactOptional(),
        checkout_source: z
          .strictObject({
            provider: z
              .string()
              .meta({
                description:
                  'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
                examples: ['github_app'],
              })
              .exactOptional(),
            repo: z
              .strictObject({
                external_id: z
                  .string()
                  .meta({
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
                    examples: ['some-repo-id'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({ description: 'The resource to be used when running the `checkout` command.' })
          .exactOptional(),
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
    .input(z.object({ project_id: z.string(), pipeline_definition_id: z.string() }))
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
      z.object({
        project_id: z.string(),
        pipeline_definition_id: z.string(),
        event_source: z
          .strictObject({
            provider: z
              .string()
              .meta({
                description:
                  'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
                examples: ['github_app'],
              }),
            repo: z
              .strictObject({
                external_id: z
                  .string()
                  .meta({
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
                    examples: ['some-repo-id'],
                  }),
              })
              .meta({
                description:
                  'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
              })
              .exactOptional(),
            webhook: z
              .strictObject({
                sender: z
                  .string()
                  .meta({
                    description: 'The sender of the webhook.',
                    examples: ['some-webhook-sender'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
              })
              .exactOptional(),
            schedule: z
              .strictObject({
                cron_expression: z
                  .string()
                  .meta({
                    description:
                      'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                    examples: ['*/5 * * * *'],
                  })
                  .exactOptional(),
                attribution_actor: z
                  .enum(['current', 'system'])
                  .meta({
                    description:
                      'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                    examples: ['current'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
          }),
        event_preset: TriggerEventPresetSchema.meta({
          description:
            'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
        }).exactOptional(),
        checkout_ref: z
          .string()
          .meta({
            description:
              'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
            examples: ['some-checkout-ref'],
          })
          .exactOptional(),
        config_ref: z
          .string()
          .meta({
            description:
              'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
            examples: ['some-config-ref'],
          })
          .exactOptional(),
        event_name: z
          .string()
          .meta({
            description:
              'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
            examples: ['some-event-name'],
          })
          .exactOptional(),
        disabled: z
          .boolean()
          .meta({
            description:
              'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
            examples: [false],
          })
          .exactOptional(),
        parameters: z
          .any()
          .meta({
            description:
              'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
            examples: [{ deploy_env: 'staging' }],
          })
          .exactOptional(),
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
    .input(z.object({ project_id: z.string(), trigger_id: z.string() }))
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
    .input(z.object({ project_id: z.string(), trigger_id: z.string() }))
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
      z.object({
        project_id: z.string(),
        trigger_id: z.string(),
        event_preset: TriggerEventPresetSchema.exactOptional(),
        checkout_ref: z
          .string()
          .meta({
            description:
              'The ref to use when checking out code for pipeline runs created from this trigger.',
            examples: ['some-checkout-ref'],
          })
          .exactOptional(),
        config_ref: z
          .string()
          .meta({
            description:
              'The ref to use when fetching config for pipeline runs created from this trigger.',
            examples: ['some-config-ref'],
          })
          .exactOptional(),
        event_name: z
          .string()
          .meta({
            description:
              'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
            examples: ['some event name'],
          })
          .exactOptional(),
        disabled: z
          .boolean()
          .meta({
            description:
              'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
            examples: [false],
          })
          .exactOptional(),
        event_source: z
          .strictObject({
            webhook: z
              .strictObject({
                sender: z
                  .string()
                  .meta({
                    description:
                      'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
                    examples: ['some sender'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            schedule: z
              .strictObject({
                cron_expression: z
                  .string()
                  .meta({
                    description:
                      'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                    examples: ['*/5 * * * *'],
                  })
                  .exactOptional(),
                attribution_actor: z
                  .enum(['current', 'system'])
                  .meta({
                    description:
                      'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                    examples: ['current'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        parameters: z
          .any()
          .meta({
            description:
              'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
            examples: [{ deploy_env: 'staging' }],
          })
          .exactOptional(),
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
      z.object({
        project_id: z.string(),
        component_name: z
          .string()
          .meta({ description: 'The component name', examples: ['frontend'] }),
        current_version: z
          .string()
          .meta({ description: 'The current version', examples: ['1.0.0'] }),
        environment_name: z
          .string()
          .meta({ description: 'The environment name', examples: ['production'] }),
        namespace: z
          .string()
          .meta({ description: 'The namespace', examples: ['default'] })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.any())
          .meta({
            description: 'The extra parameters for the rollback pipeline',
            examples: [{ param1: 'value1', param2: 'value2' }],
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({ description: 'The reason for the rollback', examples: ['The component is down'] })
          .exactOptional(),
        target_version: z.string().meta({ description: 'The target version', examples: ['1.0.1'] }),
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
      z.object({
        'org-id': z.uuid(),
        'page-size': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'page-token': z.string().exactOptional(),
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
    .input(z.object({ environment_id: z.uuid() }))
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
      z.object({
        'org-id': z.uuid(),
        'project-id': z.uuid().exactOptional(),
        'page-size': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'page-token': z.string().exactOptional(),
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
    .input(z.object({ component_id: z.string() }))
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
    .input(z.object({ component_id: z.string(), 'environment-id': z.uuid().exactOptional() }))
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
      z.object({
        'scope-id': z.uuid(),
        'scope-type': z.literal('project'),
        'is-enabled': z.stringbool().exactOptional(),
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
    .input(z.object({ webhook_id: z.uuid() }))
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
      z.object({
        webhook_id: z.uuid(),
        name: z
          .string()
          .meta({ description: 'Name of the webhook.', examples: ['my-webhook'] })
          .exactOptional(),
        events: z
          .array(z.enum(['workflow-completed', 'job-completed']))
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'Events that will trigger the webhook.',
            examples: [['workflow-completed', 'job-completed']],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
            examples: ['https://example.com/hooks/circleci'],
          })
          .exactOptional(),
        'signing-secret': z
          .string()
          .meta({
            description:
              'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
            examples: ['super-secret-value'],
          })
          .exactOptional(),
        'verify-tls': z
          .boolean()
          .meta({
            description:
              'Whether to enforce TLS certificate verification when delivering the webhook.',
            examples: [true],
          })
          .exactOptional(),
        'is-enabled': z
          .boolean()
          .meta({
            description: 'Whether the webhook is enabled. Omit it to keep the current value.',
            examples: [false],
          })
          .exactOptional(),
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
    .input(z.object({ webhook_id: z.uuid() }))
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
    .input(z.object({ 'org-id': z.uuid() }))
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
    .input(z.object({ otel_exporter_id: z.uuid() })),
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
    .input(z.object({ pipeline_id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ job_id: z.uuid() }))
    .output(GetJobResponseSchema),
}
