import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PipelineNotTriggeredResponseSchema, ProjectSettingsSchema } from '../components'

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectProjectSlug: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlug: t.procedure
    .input(v.object({ 'project-slug': v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugCheckoutKey: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugCheckoutKey: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugCheckoutKeyFingerprint: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlugCheckoutKeyFingerprint: t.procedure
    .input(v.object({ 'project-slug': v.string(), fingerprint: v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugEnvvar: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugEnvvar: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugEnvvarName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlugEnvvarName: t.procedure
    .input(v.object({ 'project-slug': v.string(), name: v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugJobJobNumberCancel: t.procedure
    .input(v.object({ 'job-number': v.any(), 'project-slug': v.string() }))
    .output(
      v.pipe(
        v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
        v.description('message response'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipeline: t.procedure
    .input(
      v.object({
        'project-slug': v.string(),
        branch: v.optional(v.string()),
        'page-token': v.optional(v.string()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugPipeline: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipelineMine: t.procedure
    .input(v.object({ 'project-slug': v.string(), 'page-token': v.optional(v.string()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipelinePipelineNumber: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugSchedule: t.procedure
    .input(v.object({ 'project-slug': v.string(), 'page-token': v.optional(v.string()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugSchedule: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProviderOrganizationProjectSettings: t.procedure
    .input(
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
      }),
    )
    .output(ProjectSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProviderOrganizationProjectSettings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProviderOrganizationProjectPipelineRun: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
