import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PipelineDefinitionDeletedSchema,
  PipelineDefinitionListSchema,
  PipelineDefinitionSchema,
  RollbackProjectResponseSchema,
  TriggerDeletedSchema,
  TriggerEventPresetSchema,
  TriggerListSchema,
  TriggerSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsProjectIdPipelineDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PipelineDefinitionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPipelineDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the pipeline definition.',
            jsonSchemaExamples: ['Some pipeline name'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the pipeline definition.',
              jsonSchemaExamples: ['Some pipeline description'],
            }),
          ),
          config_source: Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                provider: Schema.Literals(['github_app', 'github_server']).annotate({
                  description:
                    'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
                  jsonSchemaExamples: ['github_app'],
                }),
                repo: Schema.StructWithRest(
                  Schema.Struct({
                    external_id: Schema.String.annotate({
                      description:
                        'External identifier for the repository, as defined by the respective version control provider.',
                      jsonSchemaExamples: ['some-repo-id'],
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['external_id'].includes(key)),
                  ),
                ),
                file_path: Schema.String.annotate({
                  description:
                    'Path to CircleCI config YAML file to use for this pipeline definition.',
                  jsonSchemaExamples: ['.circleci/some-pipeline.yml'],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['provider', 'repo', 'file_path'].includes(key),
                  ),
                ),
              )
              .annotate({ description: 'Config source for external providers (repo required)' }),
            Schema.StructWithRest(
              Schema.Struct({
                provider: Schema.Literal('circleci').annotate({
                  description: 'The integration provider for this resource.',
                }),
                file_path: Schema.String.annotate({
                  description:
                    'Path to CircleCI config YAML file to use for this pipeline definition.',
                  jsonSchemaExamples: ['.circleci/some-pipeline.yml'],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['provider', 'file_path'].includes(key)),
                ),
              )
              .annotate({ description: 'Config source for CircleCI provider (no repo required)' }),
          ]),
          checkout_source: Schema.StructWithRest(
            Schema.Struct({
              provider: Schema.Literals(['github_app', 'github_server']).annotate({
                description:
                  'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
                jsonSchemaExamples: ['github_app'],
              }),
              repo: Schema.StructWithRest(
                Schema.Struct({
                  external_id: Schema.String.annotate({
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
                    jsonSchemaExamples: ['some-repo-id'],
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['external_id'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['provider', 'repo'].includes(key)),
              ),
            )
            .annotate({
              description: 'The resource to be used when running the `checkout` command.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, pipeline_definition_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, pipeline_definition_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineDefinitionDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          pipeline_definition_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the pipeline definition.',
              jsonSchemaExamples: ['Some pipeline name'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the pipeline definition.',
              jsonSchemaExamples: ['Some pipeline description'],
            }),
          ),
          config_source: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                file_path: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Path to CircleCI config YAML file to use for this pipeline definition.',
                    jsonSchemaExamples: ['.circleci/some-pipeline.yml'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['file_path'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'The resource that stores the CircleCI config YAML used for this pipeline definition.',
              }),
          ),
          checkout_source: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                provider: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
                    jsonSchemaExamples: ['github_app'],
                  }),
                ),
                repo: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      external_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'External identifier for the repository, as defined by the respective version control provider.',
                          jsonSchemaExamples: ['some-repo-id'],
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['external_id'].includes(key)),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['provider', 'repo'].includes(key)),
                ),
              )
              .annotate({
                description: 'The resource to be used when running the `checkout` command.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, pipeline_definition_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          pipeline_definition_id: Schema.String,
          event_source: Schema.StructWithRest(
            Schema.Struct({
              provider: Schema.String.annotate({
                description:
                  'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
                jsonSchemaExamples: ['github_app'],
              }),
              repo: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    external_id: Schema.String.annotate({
                      description:
                        'External identifier for the repository, as defined by the respective version control provider.',
                      jsonSchemaExamples: ['some-repo-id'],
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['external_id'].includes(key)),
                    ),
                  )
                  .annotate({
                    description:
                      'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
                  }),
              ),
              webhook: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    sender: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The sender of the webhook.',
                        jsonSchemaExamples: ['some-webhook-sender'],
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['sender'].includes(key)),
                    ),
                  )
                  .annotate({
                    description:
                      'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
                  }),
              ),
              schedule: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    cron_expression: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                        jsonSchemaExamples: ['*/5 * * * *'],
                      }),
                    ),
                    attribution_actor: Schema.optionalKey(
                      Schema.Literals(['current', 'system']).annotate({
                        description:
                          'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                        jsonSchemaExamples: ['current'],
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['cron_expression', 'attribution_actor'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['provider', 'repo', 'webhook', 'schedule'].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
            }),
          event_preset: Schema.optionalKey(
            TriggerEventPresetSchema.annotate({
              description:
                'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
            }),
          ),
          checkout_ref: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
              jsonSchemaExamples: ['some-checkout-ref'],
            }),
          ),
          config_ref: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
              jsonSchemaExamples: ['some-config-ref'],
            }),
          ),
          event_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
              jsonSchemaExamples: ['some-event-name'],
            }),
          ),
          disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
              jsonSchemaExamples: [false],
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
              jsonSchemaExamples: [{ deploy_env: 'staging' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, trigger_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, trigger_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdTriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          trigger_id: Schema.String,
          event_preset: Schema.optionalKey(TriggerEventPresetSchema),
          checkout_ref: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ref to use when checking out code for pipeline runs created from this trigger.',
              jsonSchemaExamples: ['some-checkout-ref'],
            }),
          ),
          config_ref: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ref to use when fetching config for pipeline runs created from this trigger.',
              jsonSchemaExamples: ['some-config-ref'],
            }),
          ),
          event_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
              jsonSchemaExamples: ['some event name'],
            }),
          ),
          disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
              jsonSchemaExamples: [false],
            }),
          ),
          event_source: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                webhook: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      sender: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
                          jsonSchemaExamples: ['some sender'],
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['sender'].includes(key)),
                    ),
                  ),
                ),
                schedule: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      cron_expression: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                          jsonSchemaExamples: ['*/5 * * * *'],
                        }),
                      ),
                      attribution_actor: Schema.optionalKey(
                        Schema.Literals(['current', 'system']).annotate({
                          description:
                            'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                          jsonSchemaExamples: ['current'],
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['cron_expression', 'attribution_actor'].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description:
                        'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
                    }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['webhook', 'schedule'].includes(key)),
              ),
            ),
          ),
          parameters: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
              jsonSchemaExamples: [{ deploy_env: 'staging' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdRollback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          component_name: Schema.String.annotate({
            description: 'The component name',
            jsonSchemaExamples: ['frontend'],
          }),
          current_version: Schema.String.annotate({
            description: 'The current version',
            jsonSchemaExamples: ['1.0.0'],
          }),
          environment_name: Schema.String.annotate({
            description: 'The environment name',
            jsonSchemaExamples: ['production'],
          }),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The namespace',
              jsonSchemaExamples: ['default'],
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'The extra parameters for the rollback pipeline',
              jsonSchemaExamples: [{ param1: 'value1', param2: 'value2' }],
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reason for the rollback',
              jsonSchemaExamples: ['The component is down'],
            }),
          ),
          target_version: Schema.String.annotate({
            description: 'The target version',
            jsonSchemaExamples: ['1.0.1'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RollbackProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
