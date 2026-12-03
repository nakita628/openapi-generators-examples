import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PipelineNotTriggeredResponseSchema, ProjectSettingsSchema } from '../components'

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectProjectSlug: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlug: t.procedure
    .input(z.object({ 'project-slug': z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugCheckoutKey: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugCheckoutKey: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugCheckoutKeyFingerprint: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlugCheckoutKeyFingerprint: t.procedure
    .input(z.object({ 'project-slug': z.string(), fingerprint: z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugEnvvar: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugEnvvar: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugEnvvarName: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlugEnvvarName: t.procedure
    .input(z.object({ 'project-slug': z.string(), name: z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugJobJobNumberCancel: t.procedure
    .input(z.object({ 'job-number': z.any(), 'project-slug': z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipeline: t.procedure
    .input(
      z.object({
        'project-slug': z.string(),
        branch: z.string().exactOptional(),
        'page-token': z.string().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugPipeline: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipelineMine: t.procedure
    .input(z.object({ 'project-slug': z.string(), 'page-token': z.string().exactOptional() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipelinePipelineNumber: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugSchedule: t.procedure
    .input(z.object({ 'project-slug': z.string(), 'page-token': z.string().exactOptional() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugSchedule: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProviderOrganizationProjectSettings: t.procedure
    .input(
      z.object({
        provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: z.string(),
        project: z.string(),
      }),
    )
    .output(ProjectSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProviderOrganizationProjectSettings: t.procedure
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
    .output(ProjectSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProviderOrganizationProjectPipelineRun: t.procedure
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
    .output(PipelineNotTriggeredResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
