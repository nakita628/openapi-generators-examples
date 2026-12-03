import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getProjectsProjectIdPipelineDefinitions = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/pipeline-definitions',
    tags: ['Pipeline Definition'],
    summary: 'List pipeline definitions',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList all pipeline definitions for a given project. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
    successDescription: 'Successful response.',
  })
  .input(v.object({ project_id: v.string() }))
  .output(PipelineDefinitionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdPipelineDefinitions = os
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
    v.object({
      project_id: v.string(),
      name: v.pipe(
        v.string(),
        v.description('The name of the pipeline definition.'),
        v.metadata({ examples: ['Some pipeline name'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the pipeline definition.'),
          v.metadata({ examples: ['Some pipeline description'] }),
        ),
      ),
      config_source: v.union([
        v.pipe(
          v.strictObject({
            provider: v.pipe(
              v.picklist(['github_app', 'github_server']),
              v.description(
                'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
              ),
              v.metadata({ examples: ['github_app'] }),
            ),
            repo: v.strictObject({
              external_id: v.pipe(
                v.string(),
                v.description(
                  'External identifier for the repository, as defined by the respective version control provider.',
                ),
                v.metadata({ examples: ['some-repo-id'] }),
              ),
            }),
            file_path: v.pipe(
              v.string(),
              v.description(
                'Path to CircleCI config YAML file to use for this pipeline definition.',
              ),
              v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
            ),
          }),
          v.description('Config source for external providers (repo required)'),
        ),
        v.pipe(
          v.strictObject({
            provider: v.pipe(
              v.literal('circleci'),
              v.description('The integration provider for this resource.'),
            ),
            file_path: v.pipe(
              v.string(),
              v.description(
                'Path to CircleCI config YAML file to use for this pipeline definition.',
              ),
              v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
            ),
          }),
          v.description('Config source for CircleCI provider (no repo required)'),
        ),
      ]),
      checkout_source: v.pipe(
        v.strictObject({
          provider: v.pipe(
            v.picklist(['github_app', 'github_server']),
            v.description(
              'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
            ),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: v.strictObject({
            external_id: v.pipe(
              v.string(),
              v.description(
                'External identifier for the repository, as defined by the respective version control provider.',
              ),
              v.metadata({ examples: ['some-repo-id'] }),
            ),
          }),
        }),
        v.description('The resource to be used when running the `checkout` command.'),
      ),
    }),
  )
  .output(PipelineDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionId = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
    tags: ['Pipeline Definition'],
    summary: 'Get pipeline definition',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, `bitbucket_oauth` or `gitlab`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
    successDescription: 'Successful response.',
  })
  .input(v.object({ project_id: v.string(), pipeline_definition_id: v.string() }))
  .output(PipelineDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
    tags: ['Pipeline Definition'],
    summary: 'Delete pipeline definition',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
    successDescription: 'Successful response.',
  })
  .input(v.object({ project_id: v.string(), pipeline_definition_id: v.string() }))
  .output(PipelineDefinitionDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionId = os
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
    v.object({
      project_id: v.string(),
      pipeline_definition_id: v.string(),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the pipeline definition.'),
          v.metadata({ examples: ['Some pipeline name'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the pipeline definition.'),
          v.metadata({ examples: ['Some pipeline description'] }),
        ),
      ),
      config_source: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              file_path: v.pipe(
                v.string(),
                v.description(
                  'Path to CircleCI config YAML file to use for this pipeline definition.',
                ),
                v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
              ),
            }),
          ),
          v.description(
            'The resource that stores the CircleCI config YAML used for this pipeline definition.',
          ),
        ),
      ),
      checkout_source: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              provider: v.pipe(
                v.string(),
                v.description(
                  'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
                ),
                v.metadata({ examples: ['github_app'] }),
              ),
              repo: v.partial(
                v.strictObject({
                  external_id: v.pipe(
                    v.string(),
                    v.description(
                      'External identifier for the repository, as defined by the respective version control provider.',
                    ),
                    v.metadata({ examples: ['some-repo-id'] }),
                  ),
                }),
              ),
            }),
          ),
          v.description('The resource to be used when running the `checkout` command.'),
        ),
      ),
    }),
  )
  .output(PipelineDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers',
    tags: ['Trigger'],
    summary: 'List pipeline definition triggers',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList all triggers for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
    successDescription: 'Successful response.',
  })
  .input(v.object({ project_id: v.string(), pipeline_definition_id: v.string() }))
  .output(TriggerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers = os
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
    v.object({
      project_id: v.string(),
      pipeline_definition_id: v.string(),
      event_source: v.pipe(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description(
              'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
            ),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: v.optional(
            v.pipe(
              v.strictObject({
                external_id: v.pipe(
                  v.string(),
                  v.description(
                    'External identifier for the repository, as defined by the respective version control provider.',
                  ),
                  v.metadata({ examples: ['some-repo-id'] }),
                ),
              }),
              v.description(
                'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
              ),
            ),
          ),
          webhook: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  sender: v.pipe(
                    v.string(),
                    v.description('The sender of the webhook.'),
                    v.metadata({ examples: ['some-webhook-sender'] }),
                  ),
                }),
              ),
              v.description(
                'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  cron_expression: v.pipe(
                    v.string(),
                    v.description(
                      'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                    ),
                    v.metadata({ examples: ['*/5 * * * *'] }),
                  ),
                  attribution_actor: v.pipe(
                    v.picklist(['current', 'system']),
                    v.description(
                      'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                    ),
                    v.metadata({ examples: ['current'] }),
                  ),
                }),
              ),
              v.description(
                'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
              ),
            ),
          ),
        }),
        v.description(
          'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
        ),
      ),
      event_preset: v.optional(
        v.pipe(
          TriggerEventPresetSchema,
          v.description(
            'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
          ),
        ),
      ),
      checkout_ref: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
          ),
          v.metadata({ examples: ['some-checkout-ref'] }),
        ),
      ),
      config_ref: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
          ),
          v.metadata({ examples: ['some-config-ref'] }),
        ),
      ),
      event_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
          ),
          v.metadata({ examples: ['some-event-name'] }),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      parameters: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
          ),
          v.metadata({ examples: [{ deploy_env: 'staging' }] }),
        ),
      ),
    }),
  )
  .output(TriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdTriggersTriggerId = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/triggers/{trigger_id}',
    tags: ['Trigger'],
    summary: 'Get trigger',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
    successDescription: 'Successful response.',
  })
  .input(v.object({ project_id: v.string(), trigger_id: v.string() }))
  .output(TriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdTriggersTriggerId = os
  .route({
    method: 'DELETE',
    path: '/projects/{project_id}/triggers/{trigger_id}',
    tags: ['Trigger'],
    summary: 'Delete trigger',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
    successDescription: 'Successful response.',
  })
  .input(v.object({ project_id: v.string(), trigger_id: v.string() }))
  .output(TriggerDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdTriggersTriggerId = os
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
    v.object({
      project_id: v.string(),
      trigger_id: v.string(),
      event_preset: v.optional(TriggerEventPresetSchema),
      checkout_ref: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ref to use when checking out code for pipeline runs created from this trigger.',
          ),
          v.metadata({ examples: ['some-checkout-ref'] }),
        ),
      ),
      config_ref: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ref to use when fetching config for pipeline runs created from this trigger.',
          ),
          v.metadata({ examples: ['some-config-ref'] }),
        ),
      ),
      event_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
          ),
          v.metadata({ examples: ['some event name'] }),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      event_source: v.optional(
        v.partial(
          v.strictObject({
            webhook: v.partial(
              v.strictObject({
                sender: v.pipe(
                  v.string(),
                  v.description(
                    'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
                  ),
                  v.metadata({ examples: ['some sender'] }),
                ),
              }),
            ),
            schedule: v.pipe(
              v.partial(
                v.strictObject({
                  cron_expression: v.pipe(
                    v.string(),
                    v.description(
                      'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                    ),
                    v.metadata({ examples: ['*/5 * * * *'] }),
                  ),
                  attribution_actor: v.pipe(
                    v.picklist(['current', 'system']),
                    v.description(
                      'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                    ),
                    v.metadata({ examples: ['current'] }),
                  ),
                }),
              ),
              v.description(
                'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
              ),
            ),
          }),
        ),
      ),
      parameters: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
          ),
          v.metadata({ examples: [{ deploy_env: 'staging' }] }),
        ),
      ),
    }),
  )
  .output(TriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdRollback = os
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
    v.object({
      project_id: v.string(),
      component_name: v.pipe(
        v.string(),
        v.description('The component name'),
        v.metadata({ examples: ['frontend'] }),
      ),
      current_version: v.pipe(
        v.string(),
        v.description('The current version'),
        v.metadata({ examples: ['1.0.0'] }),
      ),
      environment_name: v.pipe(
        v.string(),
        v.description('The environment name'),
        v.metadata({ examples: ['production'] }),
      ),
      namespace: v.optional(
        v.pipe(v.string(), v.description('The namespace'), v.metadata({ examples: ['default'] })),
      ),
      parameters: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description('The extra parameters for the rollback pipeline'),
          v.metadata({ examples: [{ param1: 'value1', param2: 'value2' }] }),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.string(),
          v.description('The reason for the rollback'),
          v.metadata({ examples: ['The component is down'] }),
        ),
      ),
      target_version: v.pipe(
        v.string(),
        v.description('The target version'),
        v.metadata({ examples: ['1.0.1'] }),
      ),
    }),
  )
  .output(RollbackProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
