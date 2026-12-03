import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'project-slug': type('string'),
        'reporting-window?': type(
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        ),
        'branches?': type({}),
        'workflow-names?': type({}),
      }),
    )
    .output(
      type({
        'org_id?': type('unknown').describe('The unique ID of the organization'),
        'project_id?': type('unknown').describe('The unique ID of the project'),
        'project_data?': type({
          metrics: type({
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            total_duration_secs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('Total duration, in seconds.'),
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The average number of runs per day.'),
          }).describe('Metrics aggregated across all workflows and branches for a project.'),
          trends: type({
            total_runs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total number of runs.'),
            total_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Trend value for total duration.'),
            total_credits_used: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total credits consumed.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for the success rate.'),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Trend value for the average number of runs per day.'),
          }).describe('Metric trends aggregated across all workflows and branches for a project.'),
        }).describe('Metrics and trends data aggregated for a given project.'),
        'project_workflow_data?': type(
          type({
            workflow_name: type('string').describe('The name of the workflow.'),
            metrics: type({
              total_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The total credits consumed over the current timeseries interval.'),
              p95_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The 95th percentile duration among a group of workflow runs.'),
              total_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }).describe('Metrics aggregated across a workflow or branchfor a project.'),
            trends: type({
              total_credits_used: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total credits consumed.'),
              p95_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The 95th percentile duration among a group of workflow runs.'),
              total_runs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total number of runs.'),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for the success rate.'),
            }).describe('Trends aggregated across a workflow or branch for a project.'),
          }),
        )
          .array()
          .describe('A list of metrics and trends data for workflows for a given project.'),
        'project_workflow_branch_data?': type(
          type({
            workflow_name: type('string').describe('The name of the workflow.'),
            branch: type('string').describe("The VCS branch of a workflow's trigger."),
            metrics: type({
              total_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The total credits consumed over the current timeseries interval.'),
              p95_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The 95th percentile duration among a group of workflow runs.'),
              total_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }).describe('Metrics aggregated across a workflow or branchfor a project.'),
            trends: type({
              total_credits_used: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total credits consumed.'),
              p95_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The 95th percentile duration among a group of workflow runs.'),
              total_runs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total number of runs.'),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for the success rate.'),
            }).describe('Trends aggregated across a workflow or branch for a project.'),
          }),
        )
          .array()
          .describe('A list of metrics and trends data for branches for a given project.'),
        'all_branches?': type(type('string').describe("The VCS branch of a workflow's trigger."))
          .array()
          .describe('A list of all the branches for a given project.'),
        'all_workflows?': type(type('string').describe('The name of the workflow.'))
          .array()
          .describe('A list of all the workflows for a given project.'),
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
      type({
        'project-slug': type('string'),
        'reporting-window?': type(
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        ).describe(
          'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
        ),
        'branches?': type('string[]').describe(
          "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
        ),
        'workflow-names?': type('string[]').describe(
          'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
        ),
      }),
    )
    .output(
      type({
        'org_id?': type('unknown').describe('The unique ID of the organization'),
        'project_id?': type('unknown').describe('The unique ID of the project'),
        'project_data?': type({
          metrics: type({
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            total_duration_secs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('Total duration, in seconds.'),
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The average number of runs per day.'),
          }).describe('Metrics aggregated across all workflows and branches for a project.'),
          trends: type({
            total_runs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total number of runs.'),
            total_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Trend value for total duration.'),
            total_credits_used: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total credits consumed.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for the success rate.'),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Trend value for the average number of runs per day.'),
          }).describe('Metric trends aggregated across all workflows and branches for a project.'),
        }).describe('Metrics and trends data aggregated for a given project.'),
        'project_workflow_data?': type(
          type({
            workflow_name: type('string').describe('The name of the workflow.'),
            metrics: type({
              total_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The total credits consumed over the current timeseries interval.'),
              p95_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The 95th percentile duration among a group of workflow runs.'),
              total_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }).describe('Metrics aggregated across a workflow or branchfor a project.'),
            trends: type({
              total_credits_used: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total credits consumed.'),
              p95_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The 95th percentile duration among a group of workflow runs.'),
              total_runs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total number of runs.'),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for the success rate.'),
            }).describe('Trends aggregated across a workflow or branch for a project.'),
          }),
        )
          .array()
          .describe('A list of metrics and trends data for workflows for a given project.'),
        'project_workflow_branch_data?': type(
          type({
            workflow_name: type('string').describe('The name of the workflow.'),
            branch: type('string').describe("The VCS branch of a workflow's trigger."),
            metrics: type({
              total_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The total credits consumed over the current timeseries interval.'),
              p95_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The 95th percentile duration among a group of workflow runs.'),
              total_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }).describe('Metrics aggregated across a workflow or branchfor a project.'),
            trends: type({
              total_credits_used: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total credits consumed.'),
              p95_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The 95th percentile duration among a group of workflow runs.'),
              total_runs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total number of runs.'),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for the success rate.'),
            }).describe('Trends aggregated across a workflow or branch for a project.'),
          }),
        )
          .array()
          .describe('A list of metrics and trends data for branches for a given project.'),
        'all_branches?': type(type('string').describe("The VCS branch of a workflow's trigger."))
          .array()
          .describe('A list of all the branches for a given project.'),
        'all_workflows?': type(type('string').describe('The name of the workflow.'))
          .array()
          .describe('A list of all the workflows for a given project.'),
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
      type({
        'project-slug': type('string'),
        'workflow-name': type('string'),
        'branch?': type('string'),
        'granularity?': type("'daily' | 'hourly'"),
        'start-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
        items: type(
          type({
            name: type('string').describe('The name of the workflow.'),
            min_started_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The start time for the earliest execution included in the metrics.'),
            max_ended_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The end time of the last execution included in the metrics.'),
            timestamp: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The start of the interval for timeseries metrics.'),
            metrics: type({
              total_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              failed_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of failed runs.'),
              successful_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of successful runs.'),
              throughput: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The average number of runs per day.'),
              median_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The median credits consumed over the current timeseries interval.'),
              total_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The total credits consumed over the current timeseries interval.'),
              duration_metrics: type({
                min: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The minimum duration, in seconds, among a group of runs.'),
                median: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The median duration, in seconds, among a group of runs.'),
                max: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The max duration, in seconds, among a group of runs.'),
                p95: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The 95th percentile duration, in seconds, among a group of runs.'),
                total: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The total duration, in seconds, added across a group of runs.'),
              }).describe('Metrics relating to the duration of runs for a workflow.'),
            }).describe("Metrics relating to a workflow's runs."),
          }),
        )
          .array()
          .describe('Aggregate metrics for a workflow at a time granularity'),
      }).describe('Project level timeseries metrics response'),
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
      type({
        'org-slug': type('string'),
        'reporting-window?': type(
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        ),
        'project-names?': type({}),
      }),
    )
    .output(
      type({
        org_data: type({
          metrics: type({
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            total_duration_secs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('Total duration, in seconds.'),
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The average number of runs per day.'),
          }).describe('Metrics for a single org metrics.'),
          trends: type({
            total_runs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total number of runs.'),
            total_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Trend value for total duration.'),
            total_credits_used: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total credits consumed.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for the success rate.'),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Trend value for the average number of runs per day.'),
          }).describe('Trends for a single org.'),
        }).describe('Aggregated metrics for an org, with trends.'),
        org_project_data: type(
          type({
            project_name: type('string').describe('The name of the project.'),
            metrics: type({
              total_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The total credits consumed over the current timeseries interval.'),
              total_duration_secs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('Total duration, in seconds.'),
              total_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }).describe('Metrics for a single project, across all branches.'),
            trends: type({
              total_credits_used: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total credits consumed.'),
              total_duration_secs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Trend value for total duration.'),
              total_runs: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for total number of runs.'),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The trend value for the success rate.'),
            }).describe('Trends for a single project, across all branches.'),
          }),
        )
          .array()
          .describe('Metrics for a single project, across all branches'),
        all_projects: type('string[]').describe(
          'A list of all the project names in the organization.',
        ),
      }).describe('Summary metrics with trends for the entire org, and for each project.'),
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
    .input(type({ 'project-slug': type('string'), 'workflow-name?': type('string') }))
    .output(
      type({
        org_id: type('unknown').describe('The unique ID of the organization'),
        project_id: type('unknown').describe('The unique ID of the project'),
        branches: type(type('string').describe("The VCS branch of a workflow's trigger."))
          .array()
          .describe('A list of all the branches for a given project.'),
      }).describe('Project branches response.'),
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
    .input(type({ 'project-slug': type('string') }))
    .output(
      type({
        'flaky-tests': type(
          type({
            'time-wasted?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).and(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            ),
            'workflow-created-at': type('string').describe(
              'The date and time when workflow was created.',
            ),
            'workflow-id': type('unknown').describe(
              'The ID of the workflow associated with the provided test counts',
            ),
            classname: type('string').describe('The class the test belongs to.'),
            'pipeline-number': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            )
              .and(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
              )
              .describe('The number of the pipeline.'),
            'workflow-name': type('string').describe('The name of the workflow.'),
            'test-name': type('string').describe('The name of the test.'),
            'job-name': type('string').describe('The name of the job.'),
            'job-number': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            )
              .and(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
              )
              .describe('The number of the job.'),
            'times-flaked': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of times the test flaked.'),
            source: type('string').describe('The source of the test.'),
            file: type('string').describe('The file the test belongs to.'),
          }),
        )
          .array()
          .describe(
            'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
          ),
        'total-flaky-tests': type('number').describe(
          'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
        ),
      }).describe('Flaky tests response'),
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
      type({
        'project-slug': type('string'),
        'page-token?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': type('string'),
        'reporting-window?': type(
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        ),
      }),
    )
    .output(
      type({
        items: type(
          type({
            name: type('string').describe('The name of the workflow.'),
            metrics: type({
              total_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              successful_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of successful runs.'),
              mttr: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The mean time to recovery (mean time between failures and their next success) in seconds.',
                ),
              total_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                ),
              failed_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of failed runs.'),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              duration_metrics: type({
                min: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The minimum duration, in seconds, among a group of runs.'),
                mean: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The mean duration, in seconds, among a group of runs.'),
                median: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The median duration, in seconds, among a group of runs.'),
                p95: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The 95th percentile duration, in seconds, among a group of runs.'),
                max: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The max duration, in seconds, among a group of runs.'),
                standard_deviation: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The standard deviation, in seconds, among a group of runs.'),
              }).describe('Metrics relating to the duration of runs for a workflow.'),
              total_recoveries: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of recovered workflow executions per day.'),
              throughput: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The average number of runs per day.'),
            }).describe("Metrics relating to a workflow's runs."),
            window_start: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp of the first build within the requested reporting window.'),
            window_end: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp of the last build within the requested reporting window.'),
            project_id: type('unknown').describe('The unique ID of the project'),
          }),
        )
          .array()
          .describe('Workflow summary metrics.'),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('Paginated workflow summary metrics.'),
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
      type({
        'project-slug': type('string'),
        'workflow-name': type('string'),
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': type('string'),
        'page-token?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'start-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        items: type(
          type({
            id: type('string.uuid').describe('The unique ID of the workflow.'),
            branch: type('string').describe("The VCS branch of a Workflow's trigger."),
            duration: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The duration in seconds of a run.'),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the workflow was created.'),
            stopped_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the workflow stopped.'),
            credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              ),
            status: type("'success' | 'failed' | 'error' | 'canceled' | 'unauthorized'").describe(
              'Workflow status.',
            ),
            is_approval: type('boolean').describe(
              'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
            ),
          }),
        )
          .array()
          .describe('Recent workflow runs.'),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('Paginated recent workflow runs.'),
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
      type({
        'project-slug': type('string'),
        'workflow-name': type('string'),
        'page-token?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': type('string'),
        'reporting-window?': type(
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        ),
        'job-name?': type('string'),
      }),
    )
    .output(
      type({
        items: type(
          type({
            name: type('string').describe('The name of the job.'),
            metrics: type({
              total_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              failed_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of failed runs.'),
              successful_runs: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of successful runs.'),
              duration_metrics: type({
                min: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The minimum duration, in seconds, among a group of runs.'),
                mean: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The mean duration, in seconds, among a group of runs.'),
                median: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The median duration, in seconds, among a group of runs.'),
                p95: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The 95th percentile duration, in seconds, among a group of runs.'),
                max: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('The max duration, in seconds, among a group of runs.'),
                standard_deviation: type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe('The standard deviation, in seconds, among a group of runs.'),
              }).describe('Metrics relating to the duration of runs for a workflow job.'),
              success_rate: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              total_credits_used: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe(
                  'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                ),
              throughput: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The average number of runs per day.'),
            }).describe("Metrics relating to a workflow job's runs."),
            window_start: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp of the first build within the requested reporting window.'),
            window_end: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The timestamp of the last build within the requested reporting window.'),
          }),
        )
          .array()
          .describe('Job summary metrics.'),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('Paginated workflow job summary metrics.'),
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
      type({
        'project-slug': type('string'),
        'workflow-name': type('string'),
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': type('string'),
      }),
    )
    .output(
      type({
        metrics: type({
          total_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe(
              'The total number of runs, including runs that are still on-hold or running.',
            ),
          successful_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The number of successful runs.'),
          mttr: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe(
              'The mean time to recovery (mean time between failures and their next success) in seconds.',
            ),
          total_credits_used: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe(
              'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
            ),
          failed_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The number of failed runs.'),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          completed_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The number of runs that ran to completion within the aggregation window'),
          window_start: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the first build within the requested reporting window.'),
          duration_metrics: type({
            min: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The minimum duration, in seconds, among a group of runs.'),
            mean: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The mean duration, in seconds, among a group of runs.'),
            median: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The median duration, in seconds, among a group of runs.'),
            p95: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The 95th percentile duration, in seconds, among a group of runs.'),
            max: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The max duration, in seconds, among a group of runs.'),
            standard_deviation: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The standard deviation, in seconds, among a group of runs.'),
          }).describe('Metrics relating to the duration of runs for a workflow.'),
          window_end: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the last build within the requested reporting window.'),
          throughput: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The average number of runs per day.'),
        }).describe('Metrics aggregated across a workflow for a given time window.'),
        trends: type({
          total_runs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for total number of runs.'),
          failed_runs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for number of failed runs.'),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for the success rate.'),
          p95_duration_secs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Trend value for the 95th percentile duration for a workflow for a given time window.',
            ),
          median_duration_secs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Trend value for the 50th percentile duration for a workflow for a given time window.',
            ),
          total_credits_used: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for total credits consumed.'),
          mttr: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'trend for mean time to recovery (mean time between failures and their next success).',
            ),
          throughput: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Trend value for the average number of runs per day.'),
        }).describe('Trends for aggregated metrics across a workflow for a given time window.'),
        workflow_names: type('string[]').describe(
          'A list of all the workflow names for a given project.',
        ),
      }).describe('Workflow level aggregated metrics and trends response'),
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
      type({
        'project-slug': type('string'),
        'workflow-name': type('string'),
        'branch?': type('string'),
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        average_test_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('The average number of tests executed per run'),
        most_failed_tests: type(
          type({
            p95_duration: type('number').describe(
              'The 95th percentile duration, in seconds, among a group of test runs.',
            ),
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total number of times the test was run.'),
            classname: type('string').describe('The class the test belongs to.'),
            failed_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of times the test failed'),
            flaky: type('boolean').describe('Whether the test is flaky.'),
            source: type('string').describe('The source of the test.'),
            file: type('string').describe('The file the test belongs to.'),
            job_name: type('string').describe('The name of the job.'),
            test_name: type('string').describe('The name of the test.'),
          }),
        )
          .array()
          .describe('Metrics for the most frequently failing tests'),
        most_failed_tests_extra: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'The number of tests with the same success rate being omitted from most_failed_tests',
          ),
        slowest_tests: type(
          type({
            p95_duration: type('number').describe(
              'The 95th percentile duration, in seconds, among a group of test runs.',
            ),
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total number of times the test was run.'),
            classname: type('string').describe('The class the test belongs to.'),
            failed_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of times the test failed'),
            flaky: type('boolean').describe('Whether the test is flaky.'),
            source: type('string').describe('The source of the test.'),
            file: type('string').describe('The file the test belongs to.'),
            job_name: type('string').describe('The name of the job.'),
            test_name: type('string').describe('The name of the test.'),
          }),
        )
          .array()
          .describe('Metrics for the slowest running tests'),
        slowest_tests_extra: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'The number of tests with the same duration rate being omitted from slowest_tests',
          ),
        total_test_runs: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('The total number of test runs'),
        test_runs: type(
          type({
            pipeline_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of the pipeline associated with the provided test counts'),
            workflow_id: type('unknown').describe(
              'The ID of the workflow associated with the provided test counts',
            ),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The success rate calculated from test counts'),
            test_counts: type({
              error: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of tests with the error status'),
              failure: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of tests with the failure status'),
              skipped: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of tests with the skipped status'),
              success: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The number of tests with the success status'),
              total: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The total number of tests'),
            }).describe('Test counts for a given pipeline number'),
          }),
        )
          .array()
          .describe('Test counts grouped by pipeline number and workflow id'),
      }).describe('Project level test metrics response'),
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
    .input(type({ 'job-id': type('string.uuid') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
      type({
        avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        id: type('string.uuid').describe('The unique ID of the user.'),
        login: type('string').describe('The login information for the user on the VCS.'),
        name: type('string').describe('The name of the user.'),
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
      type(
        type({
          id: type('string.uuid').describe('The UUID of the organization'),
          'vcs-type': type('string').describe('The VCS provider'),
          name: type('string').describe('The name of the organization'),
          avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          slug: type('string').describe('The slug of the organization'),
        }),
      ).array(),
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
      type({
        name: type('string').describe('The name of the organization.'),
        vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
          'The version control system type for the organization.',
        ),
      }),
    )
    .output(
      type({
        id: type('string').describe('The unique ID of the organization.'),
        name: type('string').describe('The name of the organization.'),
        slug: type('string').describe(
          'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
        ),
        vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
          'The version control system type for the organization.',
        ),
        'avatar_url?': type('string').describe('The URL for the avatar for the organization.'),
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
    .input(type({ 'org-slug-or-id': type('string') }))
    .output(
      type({
        id: type('string').describe('The unique ID of the organization.'),
        name: type('string').describe('The name of the organization.'),
        slug: type('string').describe(
          'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
        ),
        vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
          'The version control system type for the organization.',
        ),
        'avatar_url?': type('string').describe('The URL for the avatar for the organization.'),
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
    .input(type({ 'org-slug-or-id': type('string') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
      type({
        'org-slug-or-id': type('string'),
        name: type('string').describe('The name of the project'),
      }),
    )
    .output(
      type({
        slug: type('string').describe(
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
        ),
        name: type('string').describe('The name of the project'),
        id: 'string.uuid',
        organization_name: type('string').describe(
          'The name of the organization the project belongs to',
        ),
        organization_slug: type('string').describe(
          'The slug of the organization the project belongs to',
        ),
        organization_id: type('string.uuid').describe(
          'The id of the organization the project belongs to',
        ),
        vcs_info: type({
          vcs_url: type('string').describe("URL to the repository hosting the project's code"),
          provider: type("'Bitbucket' | 'CircleCI' | 'GitHub'").describe('The VCS provider'),
          default_branch: 'string',
        }).describe('Information about the VCS that hosts the project source code.'),
      }).describe('NOTE: The definition of Project is subject to change.'),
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
    .input(type({ 'org-slug-or-id': type('string') }))
    .output(
      type({
        items: type(
          type({
            id: type('string').describe('URL orb allow-list entry UUID.'),
            name: type('string').describe('Name of the URL orb allow-list entry.'),
            prefix: type('unknown').describe(
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            ),
            auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
              'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
            ),
          }),
        ).array(),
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
      type({
        'org-slug-or-id': type('string'),
        name: type('string').describe('Name of the URL orb allow-list entry.'),
        prefix: type('unknown').describe(
          'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
        ),
        auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
          'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
        ),
      }),
    )
    .output(
      type({
        id: type('string').describe('URL orb allow-list entry UUID.'),
        message: type('string').describe('Message describing the outcome of an operation'),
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
    .input(type({ 'org-slug-or-id': type('string'), 'allow-list-entry-id': type('string') }))
    .output(
      type({
        id: type('string').describe('URL orb allow-list entry UUID.'),
        message: type('string').describe('Message describing the outcome of an operation'),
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
      type({
        'org-slug?': type('string'),
        'page-token?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        items: type(
          type({
            id: type('string.uuid').describe('The unique ID of the pipeline.'),
            errors: type(
              type({
                type: type(
                  "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
                ).describe('The type of error.'),
                message: type('string').describe('A human-readable error message.'),
              }).describe('An error with a type and message.'),
            )
              .array()
              .describe('A sequence of errors that have occurred within the pipeline.'),
            project_slug: type('string').describe('The project-slug for the pipeline.'),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was last updated.'),
            number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of the pipeline.'),
            'trigger_parameters?': type({
              '[string]': type(
                type(
                  type('string').or(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ),
                ).or('boolean'),
              ).or(type({})),
            }),
            state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
              'The current state of the pipeline.',
            ),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was created.'),
            warnings: type(
              type({
                type: type('string').describe('The type of warning.'),
                message: type('string').describe('A human-readable warning message.'),
                description: type('string').describe('A short description of the warning type.'),
                'url?': type('string').describe('A URL with more information about the warning.'),
              }).describe('A warning with a type and message.'),
            )
              .array()
              .describe('A sequence of warnings that have occurred within the pipeline.'),
            trigger: type({
              type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
                'The type of trigger.',
              ),
              received_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date and time the trigger was received.'),
              actor: type({
                login: type('string').describe('The login information for the user on the VCS.'),
                avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
              }).describe('The user who triggered the Pipeline.'),
            }).describe('A summary of the trigger.'),
            'vcs?': type({
              provider_name: type('string').describe(
                'Name of the VCS provider (e.g. GitHub, Bitbucket).',
              ),
              target_repository_url: type('string').describe(
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              ),
              'branch?': type('string').describe(
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              ),
              'review_id?': type('string').describe('The code review id.'),
              'review_url?': type('string').describe('The code review URL.'),
              revision: type('string').describe('The code revision the pipeline ran.'),
              'tag?': type('string').describe(
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              ),
              'commit?': type({
                subject: type('string').describe('The subject of the commit message.'),
                body: type('string').describe('The body of the commit message.'),
              }).describe('The latest commit in the pipeline.'),
              origin_repository_url: type('string').describe(
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              ),
            }).describe('VCS information for the pipeline.'),
          }).describe('A pipeline response.'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('List of pipelines'),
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
      type({
        'continuation-key': type('string').describe('A pipeline continuation key.'),
        configuration: type('string').describe('A configuration string for the pipeline.'),
        'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
          'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
        ),
      }),
    )
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
    .input(type({ 'pipeline-id': type('string.uuid') }))
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the pipeline.'),
        errors: type(
          type({
            type: type(
              "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
            ).describe('The type of error.'),
            message: type('string').describe('A human-readable error message.'),
          }).describe('An error with a type and message.'),
        )
          .array()
          .describe('A sequence of errors that have occurred within the pipeline.'),
        project_slug: type('string').describe('The project-slug for the pipeline.'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was last updated.'),
        number: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of the pipeline.'),
        'trigger_parameters?': type({
          '[string]': type(
            type(
              type('string').or(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ),
            ).or('boolean'),
          ).or(type({})),
        }),
        state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
          'The current state of the pipeline.',
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
        warnings: type(
          type({
            type: type('string').describe('The type of warning.'),
            message: type('string').describe('A human-readable warning message.'),
            description: type('string').describe('A short description of the warning type.'),
            'url?': type('string').describe('A URL with more information about the warning.'),
          }).describe('A warning with a type and message.'),
        )
          .array()
          .describe('A sequence of warnings that have occurred within the pipeline.'),
        trigger: type({
          type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
            'The type of trigger.',
          ),
          received_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the trigger was received.'),
          actor: type({
            login: type('string').describe('The login information for the user on the VCS.'),
            avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          }).describe('The user who triggered the Pipeline.'),
        }).describe('A summary of the trigger.'),
        'vcs?': type({
          provider_name: type('string').describe(
            'Name of the VCS provider (e.g. GitHub, Bitbucket).',
          ),
          target_repository_url: type('string').describe(
            'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
          ),
          'branch?': type('string').describe(
            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
          ),
          'review_id?': type('string').describe('The code review id.'),
          'review_url?': type('string').describe('The code review URL.'),
          revision: type('string').describe('The code revision the pipeline ran.'),
          'tag?': type('string').describe(
            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
          ),
          'commit?': type({
            subject: type('string').describe('The subject of the commit message.'),
            body: type('string').describe('The body of the commit message.'),
          }).describe('The latest commit in the pipeline.'),
          origin_repository_url: type('string').describe(
            'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
          ),
        }).describe('VCS information for the pipeline.'),
      }).describe('A pipeline response.'),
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
    .input(type({ 'pipeline-id': type('string.uuid') }))
    .output(
      type({
        source: type('string').describe(
          'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
        ),
        compiled: type('string').describe(
          "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
        ),
        'setup-config?': type('string').describe(
          "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
        ),
        'compiled-setup-config?': type('string').describe(
          "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
        ),
      }).describe('The configuration strings for the pipeline.'),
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
      type({
        'pipeline-id': type('string.uuid'),
        'page-token?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
      }),
    )
    .output(
      type({
        items: type(
          type({
            pipeline_id: type('string.uuid').describe(
              'The ID of the pipeline this workflow belongs to.',
            ),
            'canceled_by?': 'string.uuid',
            id: type('string.uuid').describe('The unique ID of the workflow.'),
            'auto_rerun_number?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .describe(
                'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
              ),
            name: type('string').describe('The name of the workflow.'),
            project_slug: type('string').describe(
              'The project-slug for the pipeline this workflow belongs to.',
            ),
            'errored_by?': 'string.uuid',
            'tag?': type("'setup'").describe('Tag used for the workflow'),
            status: type(
              "'success' | 'running' | 'not_run' | 'failed' | 'error' | 'failing' | 'on_hold' | 'canceled' | 'unauthorized'",
            ).describe('The current status of the workflow.'),
            started_by: 'string.uuid',
            'max_auto_reruns?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .describe('The maximum number of auto reruns specified for the workflow.'),
            pipeline_number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of the pipeline this workflow belongs to.'),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the workflow was created.'),
            stopped_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the workflow stopped.'),
          }).describe('A workflow'),
        )
          .array()
          .describe('A list of workflows.'),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('A list of workflows and associated pagination token.'),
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
    .input(type({ 'project-slug': type('string') }))
    .output(
      type({
        slug: type('string').describe(
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
        ),
        name: type('string').describe('The name of the project'),
        id: 'string.uuid',
        organization_name: type('string').describe(
          'The name of the organization the project belongs to',
        ),
        organization_slug: type('string').describe(
          'The slug of the organization the project belongs to',
        ),
        organization_id: type('string.uuid').describe(
          'The id of the organization the project belongs to',
        ),
        vcs_info: type({
          vcs_url: type('string').describe("URL to the repository hosting the project's code"),
          provider: type("'Bitbucket' | 'CircleCI' | 'GitHub'").describe('The VCS provider'),
          default_branch: 'string',
        }).describe('Information about the VCS that hosts the project source code.'),
      }).describe('NOTE: The definition of Project is subject to change.'),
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
    .input(type({ 'project-slug': type('string') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
    .input(type({ 'project-slug': type('string'), 'digest?': type("'sha256' | 'md5'") }))
    .output(
      type({
        items: type(
          type({
            'public-key': type('string').describe('A public SSH key.'),
            type: type("'deploy-key' | 'github-user-key'").describe(
              'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
            ),
            fingerprint: type('string').describe('An SSH key fingerprint.'),
            preferred: type('boolean').describe(
              'A boolean value that indicates if this key is preferred.',
            ),
            'created-at': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the checkout key was created.'),
          }).describe('A checkout key'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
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
      type({
        'project-slug': type('string'),
        type: type("'user-key' | 'deploy-key'").describe(
          'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
        ),
      }),
    )
    .output(
      type({
        'public-key': type('string').describe('A public SSH key.'),
        type: type("'deploy-key' | 'github-user-key'").describe(
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        ),
        fingerprint: type('string').describe('An SSH key fingerprint.'),
        preferred: type('boolean').describe(
          'A boolean value that indicates if this key is preferred.',
        ),
        'created-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the checkout key was created.'),
      }).describe('A checkout key'),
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
    .input(type({ 'project-slug': type('string'), fingerprint: type('string') }))
    .output(
      type({
        'public-key': type('string').describe('A public SSH key.'),
        type: type("'deploy-key' | 'github-user-key'").describe(
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        ),
        fingerprint: type('string').describe('An SSH key fingerprint.'),
        preferred: type('boolean').describe(
          'A boolean value that indicates if this key is preferred.',
        ),
        'created-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the checkout key was created.'),
      }).describe('A checkout key'),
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
    .input(type({ 'project-slug': type('string'), fingerprint: type('string') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
    .input(type({ 'project-slug': type('string') }))
    .output(
      type({
        items: type(
          type({
            name: type('string').describe('The name of the environment variable.'),
            value: type('string').describe('The value of the environment variable.'),
            'created-at?': type('unknown').describe(
              'The creation timestamp of the environment variable.',
            ),
          }).describe(
            'An environment variable is a map containing a value and an optional timestamp.',
          ),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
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
      type({
        'project-slug': type('string'),
        name: type('string').describe('The name of the environment variable.'),
        value: type('string').describe('The value of the environment variable.'),
      }),
    )
    .output(
      type({
        name: type('string').describe('The name of the environment variable.'),
        value: type('string').describe('The value of the environment variable.'),
        'created-at?': type('unknown').describe(
          'The creation timestamp of the environment variable.',
        ),
      }).describe('An environment variable is a map containing a value and an optional timestamp.'),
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
    .input(type({ 'project-slug': type('string'), name: type('string') }))
    .output(
      type({
        name: type('string').describe('The name of the environment variable.'),
        value: type('string').describe('The value of the environment variable.'),
        'created-at?': type('unknown').describe(
          'The creation timestamp of the environment variable.',
        ),
      }).describe('An environment variable is a map containing a value and an optional timestamp.'),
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
    .input(type({ 'project-slug': type('string'), name: type('string') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
    .input(type({ 'job-number': type('unknown'), 'project-slug': type('string') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
      type({
        'project-slug': type('string'),
        'branch?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'page-token?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
      }),
    )
    .output(
      type({
        items: type(
          type({
            id: type('string.uuid').describe('The unique ID of the pipeline.'),
            errors: type(
              type({
                type: type(
                  "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
                ).describe('The type of error.'),
                message: type('string').describe('A human-readable error message.'),
              }).describe('An error with a type and message.'),
            )
              .array()
              .describe('A sequence of errors that have occurred within the pipeline.'),
            project_slug: type('string').describe('The project-slug for the pipeline.'),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was last updated.'),
            number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of the pipeline.'),
            'trigger_parameters?': type({
              '[string]': type(
                type(
                  type('string').or(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ),
                ).or('boolean'),
              ).or(type({})),
            }),
            state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
              'The current state of the pipeline.',
            ),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was created.'),
            warnings: type(
              type({
                type: type('string').describe('The type of warning.'),
                message: type('string').describe('A human-readable warning message.'),
                description: type('string').describe('A short description of the warning type.'),
                'url?': type('string').describe('A URL with more information about the warning.'),
              }).describe('A warning with a type and message.'),
            )
              .array()
              .describe('A sequence of warnings that have occurred within the pipeline.'),
            trigger: type({
              type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
                'The type of trigger.',
              ),
              received_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date and time the trigger was received.'),
              actor: type({
                login: type('string').describe('The login information for the user on the VCS.'),
                avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
              }).describe('The user who triggered the Pipeline.'),
            }).describe('A summary of the trigger.'),
            'vcs?': type({
              provider_name: type('string').describe(
                'Name of the VCS provider (e.g. GitHub, Bitbucket).',
              ),
              target_repository_url: type('string').describe(
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              ),
              'branch?': type('string').describe(
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              ),
              'review_id?': type('string').describe('The code review id.'),
              'review_url?': type('string').describe('The code review URL.'),
              revision: type('string').describe('The code revision the pipeline ran.'),
              'tag?': type('string').describe(
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              ),
              'commit?': type({
                subject: type('string').describe('The subject of the commit message.'),
                body: type('string').describe('The body of the commit message.'),
              }).describe('The latest commit in the pipeline.'),
              origin_repository_url: type('string').describe(
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              ),
            }).describe('VCS information for the pipeline.'),
          }).describe('A pipeline response.'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('List of pipelines'),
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
      type({
        'project-slug': type('string'),
        'branch?': type('string').describe(
          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
        ),
        'tag?': type('string').describe(
          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
        ),
        'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
          'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
        ),
      }),
    )
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the pipeline.'),
        state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
          'The current state of the pipeline.',
        ),
        number: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of the pipeline.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
      }).describe('A pipeline creation response.'),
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
      type({
        'project-slug': type('string'),
        'page-token?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
      }),
    )
    .output(
      type({
        items: type(
          type({
            id: type('string.uuid').describe('The unique ID of the pipeline.'),
            errors: type(
              type({
                type: type(
                  "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
                ).describe('The type of error.'),
                message: type('string').describe('A human-readable error message.'),
              }).describe('An error with a type and message.'),
            )
              .array()
              .describe('A sequence of errors that have occurred within the pipeline.'),
            project_slug: type('string').describe('The project-slug for the pipeline.'),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was last updated.'),
            number: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of the pipeline.'),
            'trigger_parameters?': type({
              '[string]': type(
                type(
                  type('string').or(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ),
                ).or('boolean'),
              ).or(type({})),
            }),
            state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
              'The current state of the pipeline.',
            ),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was created.'),
            warnings: type(
              type({
                type: type('string').describe('The type of warning.'),
                message: type('string').describe('A human-readable warning message.'),
                description: type('string').describe('A short description of the warning type.'),
                'url?': type('string').describe('A URL with more information about the warning.'),
              }).describe('A warning with a type and message.'),
            )
              .array()
              .describe('A sequence of warnings that have occurred within the pipeline.'),
            trigger: type({
              type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
                'The type of trigger.',
              ),
              received_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date and time the trigger was received.'),
              actor: type({
                login: type('string').describe('The login information for the user on the VCS.'),
                avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
              }).describe('The user who triggered the Pipeline.'),
            }).describe('A summary of the trigger.'),
            'vcs?': type({
              provider_name: type('string').describe(
                'Name of the VCS provider (e.g. GitHub, Bitbucket).',
              ),
              target_repository_url: type('string').describe(
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              ),
              'branch?': type('string').describe(
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              ),
              'review_id?': type('string').describe('The code review id.'),
              'review_url?': type('string').describe('The code review URL.'),
              revision: type('string').describe('The code revision the pipeline ran.'),
              'tag?': type('string').describe(
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              ),
              'commit?': type({
                subject: type('string').describe('The subject of the commit message.'),
                body: type('string').describe('The body of the commit message.'),
              }).describe('The latest commit in the pipeline.'),
              origin_repository_url: type('string').describe(
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              ),
            }).describe('VCS information for the pipeline.'),
          }).describe('A pipeline response.'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('List of pipelines'),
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
    .input(type({ 'project-slug': type('string'), 'pipeline-number': type('unknown') }))
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the pipeline.'),
        errors: type(
          type({
            type: type(
              "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
            ).describe('The type of error.'),
            message: type('string').describe('A human-readable error message.'),
          }).describe('An error with a type and message.'),
        )
          .array()
          .describe('A sequence of errors that have occurred within the pipeline.'),
        project_slug: type('string').describe('The project-slug for the pipeline.'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was last updated.'),
        number: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of the pipeline.'),
        'trigger_parameters?': type({
          '[string]': type(
            type(
              type('string').or(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ),
            ).or('boolean'),
          ).or(type({})),
        }),
        state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
          'The current state of the pipeline.',
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
        warnings: type(
          type({
            type: type('string').describe('The type of warning.'),
            message: type('string').describe('A human-readable warning message.'),
            description: type('string').describe('A short description of the warning type.'),
            'url?': type('string').describe('A URL with more information about the warning.'),
          }).describe('A warning with a type and message.'),
        )
          .array()
          .describe('A sequence of warnings that have occurred within the pipeline.'),
        trigger: type({
          type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
            'The type of trigger.',
          ),
          received_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the trigger was received.'),
          actor: type({
            login: type('string').describe('The login information for the user on the VCS.'),
            avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          }).describe('The user who triggered the Pipeline.'),
        }).describe('A summary of the trigger.'),
        'vcs?': type({
          provider_name: type('string').describe(
            'Name of the VCS provider (e.g. GitHub, Bitbucket).',
          ),
          target_repository_url: type('string').describe(
            'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
          ),
          'branch?': type('string').describe(
            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
          ),
          'review_id?': type('string').describe('The code review id.'),
          'review_url?': type('string').describe('The code review URL.'),
          revision: type('string').describe('The code revision the pipeline ran.'),
          'tag?': type('string').describe(
            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
          ),
          'commit?': type({
            subject: type('string').describe('The subject of the commit message.'),
            body: type('string').describe('The body of the commit message.'),
          }).describe('The latest commit in the pipeline.'),
          origin_repository_url: type('string').describe(
            'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
          ),
        }).describe('VCS information for the pipeline.'),
      }).describe('A pipeline response.'),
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
      type({
        'project-slug': type('string'),
        'page-token?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
      }),
    )
    .output(
      type({
        items: type(
          type({
            id: type('string.uuid').describe('The unique ID of the schedule.'),
            timetable: type(
              type({
                'per-hour': type('number.integer').describe(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
                'hours-of-day': type(
                  type('number.integer').describe(
                    'Hour in a day in UTC, value must be between 0 and 24',
                  ),
                )
                  .array()
                  .describe('Hours in a day in which the schedule triggers.'),
                'days-of-week': type(
                  type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                    'Day in a week, in three letters format',
                  ),
                )
                  .array()
                  .describe('Days in a week in which the schedule triggers.'),
                'days-of-month?': type(
                  type('number.integer').describe('Day in a month, between 1 and 31.'),
                )
                  .array()
                  .describe(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                'months?': type(
                  type(
                    "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                  ).describe('Month, in three letters format.'),
                )
                  .array()
                  .describe('Months in which the schedule triggers.'),
              }),
            )
              .or(
                type({
                  'per-hour': type('number.integer').describe(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                  'hours-of-day': type(
                    type('number.integer').describe(
                      'Hour in a day in UTC, value must be between 0 and 24',
                    ),
                  )
                    .array()
                    .describe('Hours in a day in which the schedule triggers.'),
                  'days-of-month': type(
                    type('number.integer').describe('Day in a month, between 1 and 31.'),
                  )
                    .array()
                    .describe(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  'days-of-week?': type(
                    type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                      'Day in a week, in three letters format',
                    ),
                  )
                    .array()
                    .describe('Days in a week in which the schedule triggers.'),
                  'months?': type(
                    type(
                      "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                    ).describe('Month, in three letters format.'),
                  )
                    .array()
                    .describe('Months in which the schedule triggers.'),
                }),
              )
              .describe('Timetable that specifies when a schedule triggers.'),
            'updated-at': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was last updated.'),
            name: type('string').describe('Name of the schedule.'),
            'created-at': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the pipeline was created.'),
            'project-slug': type('string').describe('The project-slug for the schedule'),
            parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            ),
            actor: type({
              avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
              id: type('string.uuid').describe('The unique ID of the user.'),
              login: type('string').describe('The login information for the user on the VCS.'),
              name: type('string').describe('The name of the user.'),
            }).describe('The attribution actor who will run the scheduled pipeline.'),
            description: type('string').describe('Description of the schedule.'),
          }).describe('A schedule response'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      }).describe('A sequence of schedules'),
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
      type({
        'project-slug': type('string'),
        name: type('string').describe('Name of the schedule.'),
        timetable: type(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-week': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'days-of-month?': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
          .or(
            type({
              'per-hour': type('number.integer').describe(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
              'hours-of-day': type(
                type('number.integer').describe(
                  'Hour in a day in UTC, value must be between 0 and 24',
                ),
              )
                .array()
                .describe('Hours in a day in which the schedule triggers.'),
              'days-of-month': type(
                type('number.integer').describe('Day in a month, between 1 and 31.'),
              )
                .array()
                .describe(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              'days-of-week?': type(
                type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                  'Day in a week, in three letters format',
                ),
              )
                .array()
                .describe('Days in a week in which the schedule triggers.'),
              'months?': type(
                type(
                  "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                ).describe('Month, in three letters format.'),
              )
                .array()
                .describe('Months in which the schedule triggers.'),
            }),
          )
          .describe('Timetable that specifies when a schedule triggers.'),
        'attribution-actor': type("'current' | 'system'").describe(
          'The attribution-actor of the scheduled pipeline.',
        ),
        parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        'description?': type('string').describe('Description of the schedule.'),
      }),
    )
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the schedule.'),
        timetable: type(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-week': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'days-of-month?': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
          .or(
            type({
              'per-hour': type('number.integer').describe(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
              'hours-of-day': type(
                type('number.integer').describe(
                  'Hour in a day in UTC, value must be between 0 and 24',
                ),
              )
                .array()
                .describe('Hours in a day in which the schedule triggers.'),
              'days-of-month': type(
                type('number.integer').describe('Day in a month, between 1 and 31.'),
              )
                .array()
                .describe(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              'days-of-week?': type(
                type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                  'Day in a week, in three letters format',
                ),
              )
                .array()
                .describe('Days in a week in which the schedule triggers.'),
              'months?': type(
                type(
                  "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                ).describe('Month, in three letters format.'),
              )
                .array()
                .describe('Months in which the schedule triggers.'),
            }),
          )
          .describe('Timetable that specifies when a schedule triggers.'),
        'updated-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was last updated.'),
        name: type('string').describe('Name of the schedule.'),
        'created-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
        'project-slug': type('string').describe('The project-slug for the schedule'),
        parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        actor: type({
          avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          id: type('string.uuid').describe('The unique ID of the user.'),
          login: type('string').describe('The login information for the user on the VCS.'),
          name: type('string').describe('The name of the user.'),
        }).describe('The attribution actor who will run the scheduled pipeline.'),
        description: type('string').describe('Description of the schedule.'),
      }).describe('A schedule response'),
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
    .input(type({ 'schedule-id': type('string.uuid') }))
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the schedule.'),
        timetable: type(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-week': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'days-of-month?': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
          .or(
            type({
              'per-hour': type('number.integer').describe(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
              'hours-of-day': type(
                type('number.integer').describe(
                  'Hour in a day in UTC, value must be between 0 and 24',
                ),
              )
                .array()
                .describe('Hours in a day in which the schedule triggers.'),
              'days-of-month': type(
                type('number.integer').describe('Day in a month, between 1 and 31.'),
              )
                .array()
                .describe(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              'days-of-week?': type(
                type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                  'Day in a week, in three letters format',
                ),
              )
                .array()
                .describe('Days in a week in which the schedule triggers.'),
              'months?': type(
                type(
                  "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                ).describe('Month, in three letters format.'),
              )
                .array()
                .describe('Months in which the schedule triggers.'),
            }),
          )
          .describe('Timetable that specifies when a schedule triggers.'),
        'updated-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was last updated.'),
        name: type('string').describe('Name of the schedule.'),
        'created-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
        'project-slug': type('string').describe('The project-slug for the schedule'),
        parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        actor: type({
          avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          id: type('string.uuid').describe('The unique ID of the user.'),
          login: type('string').describe('The login information for the user on the VCS.'),
          name: type('string').describe('The name of the user.'),
        }).describe('The attribution actor who will run the scheduled pipeline.'),
        description: type('string').describe('Description of the schedule.'),
      }).describe('A schedule response'),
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
    .input(type({ 'schedule-id': type('string.uuid') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
      type({
        'schedule-id': type('string.uuid'),
        'description?': type('string').describe('Description of the schedule.'),
        'name?': type('string').describe('Name of the schedule.'),
        'timetable?': type({
          'per-hour?': type('number.integer').describe(
            'Number of times a schedule triggers per hour, value must be between 1 and 60',
          ),
          'hours-of-day?': type(
            type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
          )
            .array()
            .describe('Hours in a day in which the schedule triggers.'),
          'days-of-week?': type(
            type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
              'Day in a week, in three letters format',
            ),
          )
            .array()
            .describe('Days in a week in which the schedule triggers.'),
          'days-of-month?': type(
            type('number.integer').describe('Day in a month, between 1 and 31.'),
          )
            .array()
            .describe(
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            ),
          'months?': type(
            type(
              "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
            ).describe('Month, in three letters format.'),
          )
            .array()
            .describe('Months in which the schedule triggers.'),
        }).describe('Timetable that specifies when a schedule triggers.'),
        'attribution-actor?': type("'current' | 'system'").describe(
          'The attribution-actor of the scheduled pipeline.',
        ),
        'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
      }),
    )
    .output(
      type({
        id: type('string.uuid').describe('The unique ID of the schedule.'),
        timetable: type(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-week': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'days-of-month?': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
          .or(
            type({
              'per-hour': type('number.integer').describe(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
              'hours-of-day': type(
                type('number.integer').describe(
                  'Hour in a day in UTC, value must be between 0 and 24',
                ),
              )
                .array()
                .describe('Hours in a day in which the schedule triggers.'),
              'days-of-month': type(
                type('number.integer').describe('Day in a month, between 1 and 31.'),
              )
                .array()
                .describe(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              'days-of-week?': type(
                type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                  'Day in a week, in three letters format',
                ),
              )
                .array()
                .describe('Days in a week in which the schedule triggers.'),
              'months?': type(
                type(
                  "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                ).describe('Month, in three letters format.'),
              )
                .array()
                .describe('Months in which the schedule triggers.'),
            }),
          )
          .describe('Timetable that specifies when a schedule triggers.'),
        'updated-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was last updated.'),
        name: type('string').describe('Name of the schedule.'),
        'created-at': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the pipeline was created.'),
        'project-slug': type('string').describe('The project-slug for the schedule'),
        parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        actor: type({
          avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
          id: type('string.uuid').describe('The unique ID of the user.'),
          login: type('string').describe('The login information for the user on the VCS.'),
          name: type('string').describe('The name of the user.'),
        }).describe('The attribution actor who will run the scheduled pipeline.'),
        description: type('string').describe('Description of the schedule.'),
      }).describe('A schedule response'),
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
    .input(type({ id: type('string.uuid') }))
    .output(
      type({
        avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        id: type('string.uuid').describe('The unique ID of the user.'),
        login: type('string').describe('The login information for the user on the VCS.'),
        name: type('string').describe('The name of the user.'),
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
    .input(type({ approval_request_id: type('string.uuid'), id: type('string.uuid') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
    .input(type({ id: type('string.uuid') }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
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
    .input(type({ id: type('string.uuid') }))
    .output(
      type({
        items: type(
          type({
            'canceled_by?': type('string.uuid').describe('The unique ID of the user.'),
            dependencies: type(type('string.uuid').describe('The unique ID of the job.'))
              .array()
              .describe(
                'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
              ),
            'job_number?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('The number of the job.'),
            id: type('string.uuid').describe('The unique ID of the job.'),
            started_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the job started.'),
            name: type('string').describe('The name of the job.'),
            'approved_by?': type('string.uuid').describe('The unique ID of the user.'),
            project_slug: type('string').describe('The project-slug for the job.'),
            status: type(
              "'success' | 'running' | 'not_run' | 'failed' | 'retried' | 'queued' | 'not_running' | 'infrastructure_fail' | 'timedout' | 'on_hold' | 'terminated-unknown' | 'blocked' | 'canceled' | 'unauthorized'",
            ).describe('The current status of the job.'),
            type: type("'build' | 'approval'").describe('The type of job.'),
            'requires?': type({
              '[string]': type("'success' | 'not_run' | 'failed' | 'canceled' | 'unauthorized'")
                .array()
                .describe(
                  'A sequence of statuses that the job must have one of to satisfy a dependency.',
                ),
            }).describe(
              'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
            ),
            'stopped_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time when the job stopped.'),
            'approval_request_id?': type('string.uuid').describe('The unique ID of the job.'),
          }).describe('Job'),
        ).array(),
        next_page_token: type('string').describe(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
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
      type({
        id: type('string.uuid'),
        'enable_ssh?': type('boolean').describe(
          'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
        ),
        'from_failed?': type('boolean').describe(
          'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
        ),
        'jobs?': type('string.uuid[]').describe('A list of job IDs to rerun.'),
        'sparse_tree?': type('boolean').describe(
          'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
        ),
      }),
    )
    .output(
      type({
        workflow_id: type('string.uuid').describe('The ID of the newly-created workflow.'),
      }).describe('A response to rerunning a workflow'),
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
    .input(type({ orgID: type('string.uuid') }))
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
    .input(type({ orgID: type('string.uuid'), claims: type('string') }))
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
      type({
        orgID: type('string.uuid'),
        'audience?': type('string[]'),
        'ttl?': JSONDurationSchema,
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
    .input(type({ orgID: type('string.uuid'), projectID: type('string.uuid') }))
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
      type({ orgID: type('string.uuid'), projectID: type('string.uuid'), claims: type('string') }),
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
      type({
        orgID: type('string.uuid'),
        projectID: type('string.uuid'),
        'audience?': type('string[]'),
        'ttl?': JSONDurationSchema,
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
      type({
        ownerID: type('string'),
        context: type('string'),
        'status?': type('string'),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'branch?': type('string'),
        'project_id?': type('string'),
        'build_number?': type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(DecisionLogSchema).array()),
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
      type({
        ownerID: type('string'),
        context: type('string'),
        input: type('string'),
        'metadata?': type({}),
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
    .input(type({ ownerID: type('string'), context: type('string') }))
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
    .input(type({ ownerID: type('string'), context: type('string'), 'enabled?': type('boolean') }))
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
    .input(type({ ownerID: type('string'), context: type('string'), decisionID: type('string') }))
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
    .input(type({ ownerID: type('string'), context: type('string'), decisionID: type('string') }))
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
    .input(type({ ownerID: type('string'), context: type('string') }))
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
      type({
        ownerID: type('string'),
        context: type('string'),
        'dry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'policies?': type({ '[string]': type('string').describe('policy content') }),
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
    .input(type({ ownerID: type('string'), context: type('string'), policyName: type('string') }))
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
      type({
        'owner-id?': type('string.uuid'),
        'owner-slug?': type('string'),
        'owner-type?': type("'account' | 'organization'"),
        'page-token?': type('string'),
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
      type({
        id: type('string.uuid').describe('The unique ID of the context.'),
        name: type('string').describe('The user-defined name of the context.'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the context was created.'),
        '+': 'reject',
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
    .input(type({ context_id: type('string.uuid') }))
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
    .input(type({ context_id: type('string.uuid') }))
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
    .input(type({ context_id: type('string.uuid'), 'page-token?': type('string') }))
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
      type({
        context_id: type('string.uuid'),
        env_var_name: type('string'),
        value: type('string').describe('The value of the environment variable'),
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
    .input(type({ context_id: type('string.uuid'), env_var_name: type('string') }))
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
    .input(type({ context_id: type('string.uuid') }))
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
      type({
        context_id: type('string.uuid'),
        'restriction_type?': type("'project' | 'expression' | 'group'").describe(
          'Type of the restriction.',
        ),
        'restriction_value?': type('string').describe(
          'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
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
    .input(type({ context_id: type('string.uuid'), restriction_id: type('string') }))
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
      type({
        provider: type("'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'"),
        organization: type('string'),
        project: type('string'),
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
      type({
        provider: type("'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'"),
        organization: type('string'),
        project: type('string'),
        'advanced?': type({
          'autocancel_builds?': type('boolean').describe(
            'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
          ),
          'build_fork_prs?': type('boolean').describe('Run builds for pull requests from forks.'),
          'build_prs_only?': type('boolean').describe(
            'Once enabled, we will only build branches that have associated pull requests open.',
          ),
          'disable_ssh?': type('boolean').describe(
            'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
          ),
          'forks_receive_secret_env_vars?': type('boolean').describe(
            "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
          ),
          'oss?': type('boolean').describe(
            'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
          ),
          'set_github_status?': type('boolean').describe(
            "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
          ),
          'setup_workflows?': type('boolean').describe(
            'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
          ),
          'write_settings_requires_admin?': type('boolean').describe(
            'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
          ),
          'pr_only_branch_overrides?': type('string[]').describe(
            'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
          ),
          '+': 'reject',
        }),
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
      type({
        org_id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page-token?': type('string'),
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
      type({
        org_id: type('string'),
        name: type('string').describe('Name of the group'),
        'description?': type('string').describe('Description to describe the group'),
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
    .input(type({ org_id: type('string'), group_id: type('string.uuid') }))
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
    .input(type({ org_id: type('string'), group_id: type('string.uuid') }))
    .output(type({ 'message?': 'string', '+': 'reject' })),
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
      type({
        org_id: type('string'),
        start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
        ),
        end: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
        ),
        'shared_org_ids?': type(
          type('string.uuid').describe(
            'Additional shared org IDs to to include data for in the generated usage export.',
          ),
        ).array(),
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
    .input(type({ org_id: type('string'), usage_export_job_id: type('string.uuid') }))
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
      type({
        provider: type("'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'"),
        organization: type('string'),
        project: type('string'),
        'definition_id?': type('string.uuid').describe(
          'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
        ),
        'config?': type({
          'branch?': type('string').describe(
            'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
          ),
          'tag?': type('string').describe(
            'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
          ),
          '+': 'reject',
        }),
        'checkout?': type({
          'branch?': type('string').describe(
            'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
          ),
          'tag?': type('string').describe(
            'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
          ),
          '+': 'reject',
        }),
        'parameters?': type('unknown').describe(
          'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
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
    .input(type({ project_id: type('string') }))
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
      type({
        project_id: type('string'),
        name: type('string').describe('The name of the pipeline definition.'),
        'description?': type('string').describe('The description of the pipeline definition.'),
        config_source: type(
          type({
            provider: type("'github_app' | 'github_server'").describe(
              'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
            ),
            repo: type({
              external_id: type('string').describe(
                'External identifier for the repository, as defined by the respective version control provider.',
              ),
              '+': 'reject',
            }),
            file_path: type('string').describe(
              'Path to CircleCI config YAML file to use for this pipeline definition.',
            ),
            '+': 'reject',
          }).describe('Config source for external providers (repo required)'),
        ).or(
          type({
            provider: type("'circleci'").describe('The integration provider for this resource.'),
            file_path: type('string').describe(
              'Path to CircleCI config YAML file to use for this pipeline definition.',
            ),
            '+': 'reject',
          }).describe('Config source for CircleCI provider (no repo required)'),
        ),
        checkout_source: type({
          provider: type("'github_app' | 'github_server'").describe(
            'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
          ),
          repo: type({
            external_id: type('string').describe(
              'External identifier for the repository, as defined by the respective version control provider.',
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }).describe('The resource to be used when running the `checkout` command.'),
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
    .input(type({ project_id: type('string'), pipeline_definition_id: type('string') }))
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
    .input(type({ project_id: type('string'), pipeline_definition_id: type('string') }))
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
      type({
        project_id: type('string'),
        pipeline_definition_id: type('string'),
        'name?': type('string').describe('The name of the pipeline definition.'),
        'description?': type('string').describe('The description of the pipeline definition.'),
        'config_source?': type({
          'file_path?': type('string').describe(
            'Path to CircleCI config YAML file to use for this pipeline definition.',
          ),
          '+': 'reject',
        }).describe(
          'The resource that stores the CircleCI config YAML used for this pipeline definition.',
        ),
        'checkout_source?': type({
          'provider?': type('string').describe(
            'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
          ),
          'repo?': type({
            'external_id?': type('string').describe(
              'External identifier for the repository, as defined by the respective version control provider.',
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }).describe('The resource to be used when running the `checkout` command.'),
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
    .input(type({ project_id: type('string'), pipeline_definition_id: type('string') }))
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
      type({
        project_id: type('string'),
        pipeline_definition_id: type('string'),
        event_source: type({
          provider: type('string').describe(
            'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
          ),
          'repo?': type({
            external_id: type('string').describe(
              'External identifier for the repository, as defined by the respective version control provider.',
            ),
            '+': 'reject',
          }).describe(
            'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
          ),
          'webhook?': type({
            'sender?': type('string').describe('The sender of the webhook.'),
            '+': 'reject',
          }).describe(
            'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
          ),
          'schedule?': type({
            'cron_expression?': type('string').describe(
              'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
            ),
            'attribution_actor?': type("'current' | 'system'").describe(
              'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
            ),
            '+': 'reject',
          }).describe(
            'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
          ),
          '+': 'reject',
        }).describe(
          'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
        ),
        'event_preset?': TriggerEventPresetSchema.describe(
          'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
        ),
        'checkout_ref?': type('string').describe(
          'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
        ),
        'config_ref?': type('string').describe(
          'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
        ),
        'event_name?': type('string').describe(
          'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
        ),
        'disabled?': type('boolean').describe(
          'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
        ),
        'parameters?': type('unknown').describe(
          'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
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
    .input(type({ project_id: type('string'), trigger_id: type('string') }))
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
    .input(type({ project_id: type('string'), trigger_id: type('string') }))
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
      type({
        project_id: type('string'),
        trigger_id: type('string'),
        'event_preset?': TriggerEventPresetSchema,
        'checkout_ref?': type('string').describe(
          'The ref to use when checking out code for pipeline runs created from this trigger.',
        ),
        'config_ref?': type('string').describe(
          'The ref to use when fetching config for pipeline runs created from this trigger.',
        ),
        'event_name?': type('string').describe(
          'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
        ),
        'disabled?': type('boolean').describe(
          'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
        ),
        'event_source?': type({
          'webhook?': type({
            'sender?': type('string').describe(
              'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
            ),
            '+': 'reject',
          }),
          'schedule?': type({
            'cron_expression?': type('string').describe(
              'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
            ),
            'attribution_actor?': type("'current' | 'system'").describe(
              'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
            ),
            '+': 'reject',
          }).describe(
            'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
          ),
          '+': 'reject',
        }),
        'parameters?': type('unknown').describe(
          'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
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
      type({
        project_id: type('string'),
        component_name: type('string').describe('The component name'),
        current_version: type('string').describe('The current version'),
        environment_name: type('string').describe('The environment name'),
        'namespace?': type('string').describe('The namespace'),
        'parameters?': type({ '[string]': 'unknown' }).describe(
          'The extra parameters for the rollback pipeline',
        ),
        'reason?': type('string').describe('The reason for the rollback'),
        target_version: type('string').describe('The target version'),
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
      type({
        'org-id': type('string.uuid'),
        'page-size': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page-token?': type('string'),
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
    .input(type({ environment_id: type('string.uuid') }))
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
      type({
        'org-id': type('string.uuid'),
        'project-id?': type('string.uuid'),
        'page-size': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page-token?': type('string'),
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
    .input(type({ component_id: type('string') }))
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
    .input(type({ component_id: type('string'), 'environment-id?': type('string.uuid') }))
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
      type({
        'scope-id': type('string.uuid'),
        'scope-type': type("'project'"),
        'is-enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ webhook_id: type('string.uuid') }))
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
      type({
        webhook_id: type('string.uuid'),
        'name?': type('string').describe('Name of the webhook.'),
        'events?': type("'workflow-completed' | 'job-completed'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Events that will trigger the webhook.'),
        'url?': type('string').describe(
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
        ),
        'signing-secret?': type('string').describe(
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
        ),
        'verify-tls?': type('boolean').describe(
          'Whether to enforce TLS certificate verification when delivering the webhook.',
        ),
        'is-enabled?': type('boolean').describe(
          'Whether the webhook is enabled. Omit it to keep the current value.',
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
    .input(type({ webhook_id: type('string.uuid') }))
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
    .input(type({ 'org-id': type('string.uuid') }))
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
    .input(type({ otel_exporter_id: type('string.uuid') })),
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
    .input(type({ pipeline_id: type('string.uuid') }))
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ job_id: type('string.uuid') }))
    .output(GetJobResponseSchema),
}
