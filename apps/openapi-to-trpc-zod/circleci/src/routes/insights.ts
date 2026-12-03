import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const insightsRouter = t.router({
  getInsightsPagesProjectSlugSummary: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInsightsPagesProjectSlugSummary: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobs: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsOrgSlugSummary: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsProjectSlugBranches: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsProjectSlugFlakyTests: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsProjectSlugWorkflows: t.procedure
    .input(
      z.object({
        'project-slug': z.string(),
        'page-token': z.string().exactOptional(),
        'all-branches': z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsProjectSlugWorkflowsWorkflowName: t.procedure
    .input(
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        'all-branches': z.boolean().exactOptional(),
        branch: z.string().exactOptional(),
        'page-token': z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsProjectSlugWorkflowsWorkflowNameJobs: t.procedure
    .input(
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        'page-token': z.string().exactOptional(),
        'all-branches': z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsProjectSlugWorkflowsWorkflowNameSummary: t.procedure
    .input(
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        'all-branches': z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsProjectSlugWorkflowsWorkflowNameTestMetrics: t.procedure
    .input(
      z.object({
        'project-slug': z.string(),
        'workflow-name': z.string(),
        branch: z.string().exactOptional(),
        'all-branches': z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
