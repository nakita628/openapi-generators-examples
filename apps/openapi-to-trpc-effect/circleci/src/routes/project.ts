import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { PipelineNotTriggeredResponseSchema, ProjectSettingsSchema } from '../components'

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectProjectSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({
            description:
              'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the project',
            jsonSchemaExamples: ['api-preview-docs'],
          }),
          id: Schema.String.check(Schema.isUUID()),
          organization_name: Schema.String.annotate({
            description: 'The name of the organization the project belongs to',
            jsonSchemaExamples: ['CircleCI-Public'],
          }),
          organization_slug: Schema.String.annotate({
            description: 'The slug of the organization the project belongs to',
            jsonSchemaExamples: ['gh/CircleCI-Public'],
          }),
          organization_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The id of the organization the project belongs to',
            jsonSchemaExamples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
          }),
          vcs_info: Schema.Struct({
            vcs_url: Schema.String.annotate({
              description: "URL to the repository hosting the project's code",
              jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
            }),
            provider: Schema.Literals(['Bitbucket', 'CircleCI', 'GitHub']).annotate({
              description: 'The VCS provider',
            }),
            default_branch: Schema.String.annotate({ jsonSchemaExamples: ['main'] }),
          }).annotate({
            description: 'Information about the VCS that hosts the project source code.',
          }),
        }).annotate({ description: 'NOTE: The definition of Project is subject to change.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({ description: 'A human-readable message' }),
        }).annotate({ description: 'message response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugCheckoutKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-slug': Schema.String,
          digest: Schema.optionalKey(Schema.Literals(['sha256', 'md5'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              'public-key': Schema.String.annotate({
                description: 'A public SSH key.',
                jsonSchemaExamples: ['ssh-rsa ...'],
              }),
              type: Schema.Literals(['deploy-key', 'github-user-key']).annotate({
                description:
                  'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                jsonSchemaExamples: ['deploy-key'],
              }),
              fingerprint: Schema.String.annotate({
                description: 'An SSH key fingerprint.',
                jsonSchemaExamples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
              }),
              preferred: Schema.Boolean.annotate({
                description: 'A boolean value that indicates if this key is preferred.',
                jsonSchemaExamples: [true],
              }),
              'created-at': Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The date and time the checkout key was created.',
                jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
              }),
            }).annotate({ description: 'A checkout key' }),
          ),
          next_page_token: Schema.String.annotate({
            description:
              'A token to pass as a `page-token` query parameter to return the next page of results.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugCheckoutKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-slug': Schema.String,
          type: Schema.Literals(['user-key', 'deploy-key']).annotate({
            description:
              'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
            jsonSchemaExamples: ['deploy-key'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'public-key': Schema.String.annotate({
            description: 'A public SSH key.',
            jsonSchemaExamples: ['ssh-rsa ...'],
          }),
          type: Schema.Literals(['deploy-key', 'github-user-key']).annotate({
            description:
              'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
            jsonSchemaExamples: ['deploy-key'],
          }),
          fingerprint: Schema.String.annotate({
            description: 'An SSH key fingerprint.',
            jsonSchemaExamples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
          }),
          preferred: Schema.Boolean.annotate({
            description: 'A boolean value that indicates if this key is preferred.',
            jsonSchemaExamples: [true],
          }),
          'created-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time the checkout key was created.',
            jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
          }),
        }).annotate({ description: 'A checkout key' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugCheckoutKeyFingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, fingerprint: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'public-key': Schema.String.annotate({
            description: 'A public SSH key.',
            jsonSchemaExamples: ['ssh-rsa ...'],
          }),
          type: Schema.Literals(['deploy-key', 'github-user-key']).annotate({
            description:
              'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
            jsonSchemaExamples: ['deploy-key'],
          }),
          fingerprint: Schema.String.annotate({
            description: 'An SSH key fingerprint.',
            jsonSchemaExamples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
          }),
          preferred: Schema.Boolean.annotate({
            description: 'A boolean value that indicates if this key is preferred.',
            jsonSchemaExamples: [true],
          }),
          'created-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time the checkout key was created.',
            jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
          }),
        }).annotate({ description: 'A checkout key' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlugCheckoutKeyFingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, fingerprint: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({ description: 'A human-readable message' }),
        }).annotate({ description: 'message response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugEnvvar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The name of the environment variable.',
                jsonSchemaExamples: ['foo'],
              }),
              value: Schema.String.annotate({
                description: 'The value of the environment variable.',
                jsonSchemaExamples: ['xxxx1234'],
              }),
              'created-at': Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The creation timestamp of the environment variable.',
                  jsonSchemaExamples: ['#joda/inst 2023-04-14T21:20:14+0000'],
                }),
              ),
            }).annotate({
              description:
                'An environment variable is a map containing a value and an optional timestamp.',
            }),
          ),
          next_page_token: Schema.String.annotate({
            description:
              'A token to pass as a `page-token` query parameter to return the next page of results.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugEnvvar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-slug': Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the environment variable.',
            jsonSchemaExamples: ['foo'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the environment variable.',
            jsonSchemaExamples: ['xxxx1234'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the environment variable.',
            jsonSchemaExamples: ['foo'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the environment variable.',
            jsonSchemaExamples: ['xxxx1234'],
          }),
          'created-at': Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The creation timestamp of the environment variable.',
              jsonSchemaExamples: ['#joda/inst 2023-04-14T21:20:14+0000'],
            }),
          ),
        }).annotate({
          description:
            'An environment variable is a map containing a value and an optional timestamp.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugEnvvarName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, name: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the environment variable.',
            jsonSchemaExamples: ['foo'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the environment variable.',
            jsonSchemaExamples: ['xxxx1234'],
          }),
          'created-at': Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The creation timestamp of the environment variable.',
              jsonSchemaExamples: ['#joda/inst 2023-04-14T21:20:14+0000'],
            }),
          ),
        }).annotate({
          description:
            'An environment variable is a map containing a value and an optional timestamp.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectProjectSlugEnvvarName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, name: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({ description: 'A human-readable message' }),
        }).annotate({ description: 'message response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugJobJobNumberCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'job-number': Schema.Unknown, 'project-slug': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({ description: 'A human-readable message' }),
        }).annotate({ description: 'message response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-slug': Schema.String,
          branch: Schema.optionalKey(Schema.String),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.check(Schema.isUUID()).annotate({
                description: 'The unique ID of the pipeline.',
                jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
              }),
              errors: Schema.Array(
                Schema.Struct({
                  type: Schema.Literals([
                    'config',
                    'invalid-trigger-setup',
                    'config-fetch',
                    'timeout',
                    'permission',
                    'other',
                    'trigger-rule',
                    'plan',
                  ]).annotate({ description: 'The type of error.' }),
                  message: Schema.String.annotate({
                    description: 'A human-readable error message.',
                  }),
                }).annotate({ description: 'An error with a type and message.' }),
              ).annotate({
                description: 'A sequence of errors that have occurred within the pipeline.',
              }),
              project_slug: Schema.String.annotate({
                description: 'The project-slug for the pipeline.',
                jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
              }),
              updated_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The date and time the pipeline was last updated.' }),
              ),
              number: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
              trigger_parameters: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.String,
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    Schema.Boolean,
                    Schema.Struct({}),
                  ]),
                ),
              ),
              state: Schema.Literals([
                'created',
                'errored',
                'setup-pending',
                'setup',
                'pending',
              ]).annotate({ description: 'The current state of the pipeline.' }),
              created_at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The date and time the pipeline was created.' }),
              warnings: Schema.Array(
                Schema.Struct({
                  type: Schema.String.annotate({ description: 'The type of warning.' }),
                  message: Schema.String.annotate({
                    description: 'A human-readable warning message.',
                  }),
                  description: Schema.String.annotate({
                    description: 'A short description of the warning type.',
                  }),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'A URL with more information about the warning.',
                    }),
                  ),
                }).annotate({ description: 'A warning with a type and message.' }),
              ).annotate({
                description: 'A sequence of warnings that have occurred within the pipeline.',
              }),
              trigger: Schema.Struct({
                type: Schema.Literals([
                  'scheduled_pipeline',
                  'explicit',
                  'api',
                  'webhook',
                ]).annotate({ description: 'The type of trigger.' }),
                received_at: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The date and time the trigger was received.' }),
                actor: Schema.Struct({
                  login: Schema.String.annotate({
                    description: 'The login information for the user on the VCS.',
                  }),
                  avatar_url: Schema.String.annotate({
                    description: "URL to the user's avatar on the VCS",
                  }),
                }).annotate({ description: 'The user who triggered the Pipeline.' }),
              }).annotate({ description: 'A summary of the trigger.' }),
              vcs: Schema.optionalKey(
                Schema.Struct({
                  provider_name: Schema.String.annotate({
                    description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                    jsonSchemaExamples: ['GitHub'],
                  }),
                  target_repository_url: Schema.String.annotate({
                    description:
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
                  branch: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                      jsonSchemaExamples: ['feature/design-new-api'],
                    }),
                  ),
                  review_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The code review id.',
                      jsonSchemaExamples: ['123'],
                    }),
                  ),
                  review_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The code review URL.',
                      jsonSchemaExamples: [
                        'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                      ],
                    }),
                  ),
                  revision: Schema.String.annotate({
                    description: 'The code revision the pipeline ran.',
                    jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                  }),
                  tag: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                      jsonSchemaExamples: ['v3.1.4159'],
                    }),
                  ),
                  commit: Schema.optionalKey(
                    Schema.Struct({
                      subject: Schema.String.annotate({
                        description: 'The subject of the commit message.',
                      }),
                      body: Schema.String.annotate({
                        description: 'The body of the commit message.',
                      }),
                    }).annotate({ description: 'The latest commit in the pipeline.' }),
                  ),
                  origin_repository_url: Schema.String.annotate({
                    description:
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
                }).annotate({ description: 'VCS information for the pipeline.' }),
              ),
            }).annotate({ description: 'A pipeline response.' }),
          ),
          next_page_token: Schema.String.annotate({
            description:
              'A token to pass as a `page-token` query parameter to return the next page of results.',
          }),
        }).annotate({ description: 'List of pipelines' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugPipeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-slug': Schema.String,
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              jsonSchemaExamples: ['feature/design-new-api'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              jsonSchemaExamples: ['v3.1.4159'],
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
            ).annotate({
              description:
                'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
              jsonSchemaExamples: [{ deploy_prod: true }],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the pipeline.',
            jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
          }),
          state: Schema.Literals([
            'created',
            'errored',
            'setup-pending',
            'setup',
            'pending',
          ]).annotate({ description: 'The current state of the pipeline.' }),
          number: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
        }).annotate({ description: 'A pipeline creation response.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipelineMine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-slug': Schema.String,
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.check(Schema.isUUID()).annotate({
                description: 'The unique ID of the pipeline.',
                jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
              }),
              errors: Schema.Array(
                Schema.Struct({
                  type: Schema.Literals([
                    'config',
                    'invalid-trigger-setup',
                    'config-fetch',
                    'timeout',
                    'permission',
                    'other',
                    'trigger-rule',
                    'plan',
                  ]).annotate({ description: 'The type of error.' }),
                  message: Schema.String.annotate({
                    description: 'A human-readable error message.',
                  }),
                }).annotate({ description: 'An error with a type and message.' }),
              ).annotate({
                description: 'A sequence of errors that have occurred within the pipeline.',
              }),
              project_slug: Schema.String.annotate({
                description: 'The project-slug for the pipeline.',
                jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
              }),
              updated_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The date and time the pipeline was last updated.' }),
              ),
              number: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
              trigger_parameters: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.String,
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    Schema.Boolean,
                    Schema.Struct({}),
                  ]),
                ),
              ),
              state: Schema.Literals([
                'created',
                'errored',
                'setup-pending',
                'setup',
                'pending',
              ]).annotate({ description: 'The current state of the pipeline.' }),
              created_at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The date and time the pipeline was created.' }),
              warnings: Schema.Array(
                Schema.Struct({
                  type: Schema.String.annotate({ description: 'The type of warning.' }),
                  message: Schema.String.annotate({
                    description: 'A human-readable warning message.',
                  }),
                  description: Schema.String.annotate({
                    description: 'A short description of the warning type.',
                  }),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'A URL with more information about the warning.',
                    }),
                  ),
                }).annotate({ description: 'A warning with a type and message.' }),
              ).annotate({
                description: 'A sequence of warnings that have occurred within the pipeline.',
              }),
              trigger: Schema.Struct({
                type: Schema.Literals([
                  'scheduled_pipeline',
                  'explicit',
                  'api',
                  'webhook',
                ]).annotate({ description: 'The type of trigger.' }),
                received_at: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The date and time the trigger was received.' }),
                actor: Schema.Struct({
                  login: Schema.String.annotate({
                    description: 'The login information for the user on the VCS.',
                  }),
                  avatar_url: Schema.String.annotate({
                    description: "URL to the user's avatar on the VCS",
                  }),
                }).annotate({ description: 'The user who triggered the Pipeline.' }),
              }).annotate({ description: 'A summary of the trigger.' }),
              vcs: Schema.optionalKey(
                Schema.Struct({
                  provider_name: Schema.String.annotate({
                    description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                    jsonSchemaExamples: ['GitHub'],
                  }),
                  target_repository_url: Schema.String.annotate({
                    description:
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
                  branch: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                      jsonSchemaExamples: ['feature/design-new-api'],
                    }),
                  ),
                  review_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The code review id.',
                      jsonSchemaExamples: ['123'],
                    }),
                  ),
                  review_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The code review URL.',
                      jsonSchemaExamples: [
                        'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                      ],
                    }),
                  ),
                  revision: Schema.String.annotate({
                    description: 'The code revision the pipeline ran.',
                    jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                  }),
                  tag: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                      jsonSchemaExamples: ['v3.1.4159'],
                    }),
                  ),
                  commit: Schema.optionalKey(
                    Schema.Struct({
                      subject: Schema.String.annotate({
                        description: 'The subject of the commit message.',
                      }),
                      body: Schema.String.annotate({
                        description: 'The body of the commit message.',
                      }),
                    }).annotate({ description: 'The latest commit in the pipeline.' }),
                  ),
                  origin_repository_url: Schema.String.annotate({
                    description:
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
                }).annotate({ description: 'VCS information for the pipeline.' }),
              ),
            }).annotate({ description: 'A pipeline response.' }),
          ),
          next_page_token: Schema.String.annotate({
            description:
              'A token to pass as a `page-token` query parameter to return the next page of results.',
          }),
        }).annotate({ description: 'List of pipelines' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugPipelinePipelineNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'project-slug': Schema.String, 'pipeline-number': Schema.Unknown }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the pipeline.',
            jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
          }),
          errors: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'config',
                'invalid-trigger-setup',
                'config-fetch',
                'timeout',
                'permission',
                'other',
                'trigger-rule',
                'plan',
              ]).annotate({ description: 'The type of error.' }),
              message: Schema.String.annotate({ description: 'A human-readable error message.' }),
            }).annotate({ description: 'An error with a type and message.' }),
          ).annotate({
            description: 'A sequence of errors that have occurred within the pipeline.',
          }),
          project_slug: Schema.String.annotate({
            description: 'The project-slug for the pipeline.',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time the pipeline was last updated.' }),
          ),
          number: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
          trigger_parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.String,
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.Boolean,
                Schema.Struct({}),
              ]),
            ),
          ),
          state: Schema.Literals([
            'created',
            'errored',
            'setup-pending',
            'setup',
            'pending',
          ]).annotate({ description: 'The current state of the pipeline.' }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
          warnings: Schema.Array(
            Schema.Struct({
              type: Schema.String.annotate({ description: 'The type of warning.' }),
              message: Schema.String.annotate({ description: 'A human-readable warning message.' }),
              description: Schema.String.annotate({
                description: 'A short description of the warning type.',
              }),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A URL with more information about the warning.',
                }),
              ),
            }).annotate({ description: 'A warning with a type and message.' }),
          ).annotate({
            description: 'A sequence of warnings that have occurred within the pipeline.',
          }),
          trigger: Schema.Struct({
            type: Schema.Literals(['scheduled_pipeline', 'explicit', 'api', 'webhook']).annotate({
              description: 'The type of trigger.',
            }),
            received_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time the trigger was received.' }),
            actor: Schema.Struct({
              login: Schema.String.annotate({
                description: 'The login information for the user on the VCS.',
              }),
              avatar_url: Schema.String.annotate({
                description: "URL to the user's avatar on the VCS",
              }),
            }).annotate({ description: 'The user who triggered the Pipeline.' }),
          }).annotate({ description: 'A summary of the trigger.' }),
          vcs: Schema.optionalKey(
            Schema.Struct({
              provider_name: Schema.String.annotate({
                description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                jsonSchemaExamples: ['GitHub'],
              }),
              target_repository_url: Schema.String.annotate({
                description:
                  'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
              branch: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                  jsonSchemaExamples: ['feature/design-new-api'],
                }),
              ),
              review_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code review id.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
              review_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code review URL.',
                  jsonSchemaExamples: [
                    'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                  ],
                }),
              ),
              revision: Schema.String.annotate({
                description: 'The code revision the pipeline ran.',
                jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
              }),
              tag: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                  jsonSchemaExamples: ['v3.1.4159'],
                }),
              ),
              commit: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.String.annotate({
                    description: 'The subject of the commit message.',
                  }),
                  body: Schema.String.annotate({ description: 'The body of the commit message.' }),
                }).annotate({ description: 'The latest commit in the pipeline.' }),
              ),
              origin_repository_url: Schema.String.annotate({
                description:
                  'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
            }).annotate({ description: 'VCS information for the pipeline.' }),
          ),
        }).annotate({ description: 'A pipeline response.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProjectSlugSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-slug': Schema.String,
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.check(Schema.isUUID()).annotate({
                description: 'The unique ID of the schedule.',
              }),
              timetable: Schema.Union([
                Schema.Struct({
                  'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                  'hours-of-day': Schema.Array(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Hour in a day in UTC, value must be between 0 and 24',
                    }),
                  ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
                  'days-of-week': Schema.Array(
                    Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                      description: 'Day in a week, in three letters format',
                    }),
                  ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
                  'days-of-month': Schema.optionalKey(
                    Schema.Array(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Day in a month, between 1 and 31.',
                      }),
                    ).annotate({
                      description:
                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    }),
                  ),
                  months: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals([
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
                      ]).annotate({ description: 'Month, in three letters format.' }),
                    ).annotate({ description: 'Months in which the schedule triggers.' }),
                  ),
                }),
                Schema.Struct({
                  'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  }),
                  'hours-of-day': Schema.Array(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Hour in a day in UTC, value must be between 0 and 24',
                    }),
                  ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
                  'days-of-month': Schema.Array(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Day in a month, between 1 and 31.',
                    }),
                  ).annotate({
                    description:
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  }),
                  'days-of-week': Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                        description: 'Day in a week, in three letters format',
                      }),
                    ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
                  ),
                  months: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals([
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
                      ]).annotate({ description: 'Month, in three letters format.' }),
                    ).annotate({ description: 'Months in which the schedule triggers.' }),
                  ),
                }),
              ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
              'updated-at': Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The date and time the pipeline was last updated.' }),
              name: Schema.String.annotate({ description: 'Name of the schedule.' }),
              'created-at': Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The date and time the pipeline was created.' }),
              'project-slug': Schema.String.annotate({
                description: 'The project-slug for the schedule',
                jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
              }),
              parameters: Schema.Record(
                Schema.String,
                Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
              ).annotate({
                description:
                  'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
              }),
              actor: Schema.Struct({
                avatar_url: Schema.String.annotate({
                  description: "URL to the user's avatar on the VCS",
                }),
                id: Schema.String.check(Schema.isUUID()).annotate({
                  description: 'The unique ID of the user.',
                }),
                login: Schema.String.annotate({
                  description: 'The login information for the user on the VCS.',
                }),
                name: Schema.String.annotate({ description: 'The name of the user.' }),
              }).annotate({
                description: 'The attribution actor who will run the scheduled pipeline.',
              }),
              description: Schema.String.annotate({ description: 'Description of the schedule.' }),
            }).annotate({ description: 'A schedule response' }),
          ),
          next_page_token: Schema.String.annotate({
            description:
              'A token to pass as a `page-token` query parameter to return the next page of results.',
          }),
        }).annotate({ description: 'A sequence of schedules' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProjectSlugSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-slug': Schema.String,
          name: Schema.String.annotate({ description: 'Name of the schedule.' }),
          timetable: Schema.Union([
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-week': Schema.Array(
                Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                  description: 'Day in a week, in three letters format',
                }),
              ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              'days-of-month': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day in a month, between 1 and 31.',
                  }),
                ).annotate({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-month': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day in a month, between 1 and 31.',
                }),
              ).annotate({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
              'days-of-week': Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                    description: 'Day in a week, in three letters format',
                  }),
                ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
          ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
          'attribution-actor': Schema.Literals(['current', 'system']).annotate({
            description: 'The attribution-actor of the scheduled pipeline.',
            jsonSchemaExamples: ['current'],
          }),
          parameters: Schema.Record(
            Schema.String,
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
          ).annotate({
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the schedule.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the schedule.',
          }),
          timetable: Schema.Union([
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-week': Schema.Array(
                Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                  description: 'Day in a week, in three letters format',
                }),
              ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              'days-of-month': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day in a month, between 1 and 31.',
                  }),
                ).annotate({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-month': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day in a month, between 1 and 31.',
                }),
              ).annotate({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
              'days-of-week': Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                    description: 'Day in a week, in three letters format',
                  }),
                ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
          ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
          'updated-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was last updated.' }),
          name: Schema.String.annotate({ description: 'Name of the schedule.' }),
          'created-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
          'project-slug': Schema.String.annotate({
            description: 'The project-slug for the schedule',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          parameters: Schema.Record(
            Schema.String,
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
          ).annotate({
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
          }),
          actor: Schema.Struct({
            avatar_url: Schema.String.annotate({
              description: "URL to the user's avatar on the VCS",
            }),
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the user.',
            }),
            login: Schema.String.annotate({
              description: 'The login information for the user on the VCS.',
            }),
            name: Schema.String.annotate({ description: 'The name of the user.' }),
          }).annotate({
            description: 'The attribution actor who will run the scheduled pipeline.',
          }),
          description: Schema.String.annotate({ description: 'Description of the schedule.' }),
        }).annotate({ description: 'A schedule response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectProviderOrganizationProjectSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
          organization: Schema.String,
          project: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectProviderOrganizationProjectSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
          organization: Schema.String,
          project: Schema.String,
          advanced: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                autocancel_builds: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
                  }),
                ),
                build_fork_prs: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Run builds for pull requests from forks.',
                  }),
                ),
                build_prs_only: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Once enabled, we will only build branches that have associated pull requests open.',
                  }),
                ),
                disable_ssh: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
                  }),
                ),
                forks_receive_secret_env_vars: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
                  }),
                ),
                oss: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
                  }),
                ),
                set_github_status: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
                  }),
                ),
                setup_workflows: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
                  }),
                ),
                write_settings_requires_admin: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
                  }),
                ),
                pr_only_branch_overrides: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'autocancel_builds',
                    'build_fork_prs',
                    'build_prs_only',
                    'disable_ssh',
                    'forks_receive_secret_env_vars',
                    'oss',
                    'set_github_status',
                    'setup_workflows',
                    'write_settings_requires_admin',
                    'pr_only_branch_overrides',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectProviderOrganizationProjectPipelineRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
          organization: Schema.String,
          project: Schema.String,
          definition_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
              jsonSchemaExamples: ['2338d0ae-5541-4bbf-88a2-55e9f7281f80'],
            }),
          ),
          config: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                branch: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
                    jsonSchemaExamples: ['main'],
                  }),
                ),
                tag: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
                    jsonSchemaExamples: ['v2'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['branch', 'tag'].includes(key)),
                ),
              )
              .annotate({ jsonSchemaExamples: [{ branch: 'main' }] }),
          ),
          checkout: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                branch: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
                    jsonSchemaExamples: ['main'],
                  }),
                ),
                tag: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
                    jsonSchemaExamples: ['v2'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['branch', 'tag'].includes(key)),
                ),
              )
              .annotate({ jsonSchemaExamples: [{ tag: 'v2' }] }),
          ),
          parameters: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
              jsonSchemaExamples: [
                { example_param: 'my value', example_param2: true, example_param3: 3 },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineNotTriggeredResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
