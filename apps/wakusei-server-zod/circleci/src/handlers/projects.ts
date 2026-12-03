import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ project_id: z.string() }))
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
    z.object({
      project_id: z.string(),
      name: z
        .string()
        .meta({
          description: 'The name of the pipeline definition.',
          examples: ['Some pipeline name'],
        }),
      description: z
        .string()
        .meta({
          description: 'The description of the pipeline definition.',
          examples: ['Some pipeline description'],
        })
        .exactOptional(),
      config_source: z.xor([
        z
          .strictObject({
            provider: z
              .enum(['github_app', 'github_server'])
              .meta({
                description:
                  'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
                examples: ['github_app'],
              }),
            repo: z.strictObject({
              external_id: z
                .string()
                .meta({
                  description:
                    'External identifier for the repository, as defined by the respective version control provider.',
                  examples: ['some-repo-id'],
                }),
            }),
            file_path: z
              .string()
              .meta({
                description:
                  'Path to CircleCI config YAML file to use for this pipeline definition.',
                examples: ['.circleci/some-pipeline.yml'],
              }),
          })
          .meta({ description: 'Config source for external providers (repo required)' }),
        z
          .strictObject({
            provider: z
              .literal('circleci')
              .meta({ description: 'The integration provider for this resource.' }),
            file_path: z
              .string()
              .meta({
                description:
                  'Path to CircleCI config YAML file to use for this pipeline definition.',
                examples: ['.circleci/some-pipeline.yml'],
              }),
          })
          .meta({ description: 'Config source for CircleCI provider (no repo required)' }),
      ]),
      checkout_source: z
        .strictObject({
          provider: z
            .enum(['github_app', 'github_server'])
            .meta({
              description:
                'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
              examples: ['github_app'],
            }),
          repo: z.strictObject({
            external_id: z
              .string()
              .meta({
                description:
                  'External identifier for the repository, as defined by the respective version control provider.',
                examples: ['some-repo-id'],
              }),
          }),
        })
        .meta({ description: 'The resource to be used when running the `checkout` command.' }),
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
  .input(z.object({ project_id: z.string(), pipeline_definition_id: z.string() }))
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
  .input(z.object({ project_id: z.string(), pipeline_definition_id: z.string() }))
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
    z.object({
      project_id: z.string(),
      pipeline_definition_id: z.string(),
      name: z
        .string()
        .meta({
          description: 'The name of the pipeline definition.',
          examples: ['Some pipeline name'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the pipeline definition.',
          examples: ['Some pipeline description'],
        })
        .exactOptional(),
      config_source: z
        .strictObject({
          file_path: z
            .string()
            .meta({
              description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
              examples: ['.circleci/some-pipeline.yml'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The resource that stores the CircleCI config YAML used for this pipeline definition.',
        })
        .exactOptional(),
      checkout_source: z
        .strictObject({
          provider: z
            .string()
            .meta({
              description:
                'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
              examples: ['github_app'],
            })
            .exactOptional(),
          repo: z
            .strictObject({
              external_id: z
                .string()
                .meta({
                  description:
                    'External identifier for the repository, as defined by the respective version control provider.',
                  examples: ['some-repo-id'],
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ description: 'The resource to be used when running the `checkout` command.' })
        .exactOptional(),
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
  .input(z.object({ project_id: z.string(), pipeline_definition_id: z.string() }))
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
    z.object({
      project_id: z.string(),
      pipeline_definition_id: z.string(),
      event_source: z
        .strictObject({
          provider: z
            .string()
            .meta({
              description:
                'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
              examples: ['github_app'],
            }),
          repo: z
            .strictObject({
              external_id: z
                .string()
                .meta({
                  description:
                    'External identifier for the repository, as defined by the respective version control provider.',
                  examples: ['some-repo-id'],
                }),
            })
            .meta({
              description:
                'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
            })
            .exactOptional(),
          webhook: z
            .strictObject({
              sender: z
                .string()
                .meta({
                  description: 'The sender of the webhook.',
                  examples: ['some-webhook-sender'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
            })
            .exactOptional(),
          schedule: z
            .strictObject({
              cron_expression: z
                .string()
                .meta({
                  description:
                    'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                  examples: ['*/5 * * * *'],
                })
                .exactOptional(),
              attribution_actor: z
                .enum(['current', 'system'])
                .meta({
                  description:
                    'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                  examples: ['current'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
        }),
      event_preset: TriggerEventPresetSchema.meta({
        description:
          'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
      }).exactOptional(),
      checkout_ref: z
        .string()
        .meta({
          description:
            'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
          examples: ['some-checkout-ref'],
        })
        .exactOptional(),
      config_ref: z
        .string()
        .meta({
          description:
            'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
          examples: ['some-config-ref'],
        })
        .exactOptional(),
      event_name: z
        .string()
        .meta({
          description:
            'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
          examples: ['some-event-name'],
        })
        .exactOptional(),
      disabled: z
        .boolean()
        .meta({
          description:
            'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
          examples: [false],
        })
        .exactOptional(),
      parameters: z
        .any()
        .meta({
          description:
            'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
          examples: [{ deploy_env: 'staging' }],
        })
        .exactOptional(),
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
  .input(z.object({ project_id: z.string(), trigger_id: z.string() }))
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
  .input(z.object({ project_id: z.string(), trigger_id: z.string() }))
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
    z.object({
      project_id: z.string(),
      trigger_id: z.string(),
      event_preset: TriggerEventPresetSchema.exactOptional(),
      checkout_ref: z
        .string()
        .meta({
          description:
            'The ref to use when checking out code for pipeline runs created from this trigger.',
          examples: ['some-checkout-ref'],
        })
        .exactOptional(),
      config_ref: z
        .string()
        .meta({
          description:
            'The ref to use when fetching config for pipeline runs created from this trigger.',
          examples: ['some-config-ref'],
        })
        .exactOptional(),
      event_name: z
        .string()
        .meta({
          description:
            'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
          examples: ['some event name'],
        })
        .exactOptional(),
      disabled: z
        .boolean()
        .meta({
          description:
            'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
          examples: [false],
        })
        .exactOptional(),
      event_source: z
        .strictObject({
          webhook: z
            .strictObject({
              sender: z
                .string()
                .meta({
                  description:
                    'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
                  examples: ['some sender'],
                })
                .exactOptional(),
            })
            .exactOptional(),
          schedule: z
            .strictObject({
              cron_expression: z
                .string()
                .meta({
                  description:
                    'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                  examples: ['*/5 * * * *'],
                })
                .exactOptional(),
              attribution_actor: z
                .enum(['current', 'system'])
                .meta({
                  description:
                    'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                  examples: ['current'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      parameters: z
        .any()
        .meta({
          description:
            'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
          examples: [{ deploy_env: 'staging' }],
        })
        .exactOptional(),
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
    z.object({
      project_id: z.string(),
      component_name: z
        .string()
        .meta({ description: 'The component name', examples: ['frontend'] }),
      current_version: z.string().meta({ description: 'The current version', examples: ['1.0.0'] }),
      environment_name: z
        .string()
        .meta({ description: 'The environment name', examples: ['production'] }),
      namespace: z
        .string()
        .meta({ description: 'The namespace', examples: ['default'] })
        .exactOptional(),
      parameters: z
        .record(z.string(), z.any())
        .meta({
          description: 'The extra parameters for the rollback pipeline',
          examples: [{ param1: 'value1', param2: 'value2' }],
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({ description: 'The reason for the rollback', examples: ['The component is down'] })
        .exactOptional(),
      target_version: z.string().meta({ description: 'The target version', examples: ['1.0.1'] }),
    }),
  )
  .output(RollbackProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
