import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'project-slug': type('string') }))
  .output(
    type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    ),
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
  .input(type({ 'project-slug': type('string'), fingerprint: type('string') }))
  .output(
    type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    ),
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
  .input(type({ 'project-slug': type('string'), name: type('string') }))
  .output(
    type({
      name: type('string').describe('The name of the environment variable.'),
      value: type('string').describe('The value of the environment variable.'),
      'created-at?': type('unknown').describe(
        'The creation timestamp of the environment variable.',
      ),
    }).describe('An environment variable is a map containing a value and an optional timestamp.'),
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
  .input(type({ 'project-slug': type('string'), name: type('string') }))
  .output(
    type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    ),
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
  .input(type({ 'job-number': type('unknown'), 'project-slug': type('string') }))
  .output(
    type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    ),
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
    type({
      'project-slug': type('string'),
      name: type('string').describe('Name of the schedule.'),
      timetable: type(
        type({
          'per-hour': type('number.integer').describe(
            'Number of times a schedule triggers per hour, value must be between 1 and 60',
          ),
          'hours-of-day': type(
            type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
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
            type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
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
    type({
      provider: type("'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'"),
      organization: type('string'),
      project: type('string'),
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
  .output(PipelineNotTriggeredResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
