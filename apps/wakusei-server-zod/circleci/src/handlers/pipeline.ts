import { os } from '@orpc/server'
import * as z from 'zod'
import { PipelineValuesSchema } from '../components'

export const getPipeline = os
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
                      message: z.string().meta({ description: 'A human-readable error message.' }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPipelineContinue = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPipelinePipelineId = os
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
          .meta({ description: 'A sequence of warnings that have occurred within the pipeline.' }),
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
                avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPipelinePipelineIdConfig = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPipelinePipelineIdWorkflow = os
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
                  .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPipelinePipelineIdValues = os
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
  .output(PipelineValuesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
