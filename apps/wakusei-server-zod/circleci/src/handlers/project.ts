import { os } from '@orpc/server'
import * as z from 'zod'
import { PipelineNotTriggeredResponseSchema, ProjectSettingsSchema } from '../components'

export const getProjectProjectSlug = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectSlug = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSlugCheckoutKey = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectSlugCheckoutKey = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSlugCheckoutKeyFingerprint = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectSlugCheckoutKeyFingerprint = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSlugEnvvar = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectSlugEnvvar = os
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
          .meta({ description: 'The value of the environment variable.', examples: ['xxxx1234'] }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSlugEnvvarName = os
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
          .meta({ description: 'The value of the environment variable.', examples: ['xxxx1234'] }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectProjectSlugEnvvarName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectSlugJobJobNumberCancel = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSlugPipeline = os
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

export const postProjectProjectSlugPipeline = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProjectSlugPipelineMine = os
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

export const getProjectProjectSlugPipelinePipelineNumber = os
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

export const getProjectProjectSlugSchedule = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProjectSlugSchedule = os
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
      description: z.string().meta({ description: 'Description of the schedule.' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectProviderOrganizationProjectSettings = os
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
  .output(ProjectSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectProviderOrganizationProjectSettings = os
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
  .output(ProjectSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectProviderOrganizationProjectPipelineRun = os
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
  .output(PipelineNotTriggeredResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
