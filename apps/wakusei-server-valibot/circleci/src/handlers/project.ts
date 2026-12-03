import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ 'project-slug': v.string() }))
  .output(
    v.pipe(
      v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
      v.description('message response'),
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
  .input(v.object({ 'project-slug': v.string(), fingerprint: v.string() }))
  .output(
    v.pipe(
      v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
      v.description('message response'),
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
  .input(v.object({ 'project-slug': v.string(), name: v.string() }))
  .output(
    v.pipe(
      v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
      v.description('message response'),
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
  .input(v.object({ 'job-number': v.any(), 'project-slug': v.string() }))
  .output(
    v.pipe(
      v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
      v.description('message response'),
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
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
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
                v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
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
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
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
    v.object({
      provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
      organization: v.string(),
      project: v.string(),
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
  .output(PipelineNotTriggeredResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
