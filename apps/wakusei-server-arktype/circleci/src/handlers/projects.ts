import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ project_id: type('string') }))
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
    type({
      project_id: type('string'),
      name: type('string').describe('The name of the pipeline definition.'),
      'description?': type('string').describe('The description of the pipeline definition.'),
      config_source: type(
        type({
          provider: type("'github_app' | 'github_server'").describe(
            'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
          ),
          repo: type({
            external_id: type('string').describe(
              'External identifier for the repository, as defined by the respective version control provider.',
            ),
            '+': 'reject',
          }),
          file_path: type('string').describe(
            'Path to CircleCI config YAML file to use for this pipeline definition.',
          ),
          '+': 'reject',
        }).describe('Config source for external providers (repo required)'),
      ).or(
        type({
          provider: type("'circleci'").describe('The integration provider for this resource.'),
          file_path: type('string').describe(
            'Path to CircleCI config YAML file to use for this pipeline definition.',
          ),
          '+': 'reject',
        }).describe('Config source for CircleCI provider (no repo required)'),
      ),
      checkout_source: type({
        provider: type("'github_app' | 'github_server'").describe(
          'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
        ),
        repo: type({
          external_id: type('string').describe(
            'External identifier for the repository, as defined by the respective version control provider.',
          ),
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe('The resource to be used when running the `checkout` command.'),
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
  .input(type({ project_id: type('string'), pipeline_definition_id: type('string') }))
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
  .input(type({ project_id: type('string'), pipeline_definition_id: type('string') }))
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
    type({
      project_id: type('string'),
      pipeline_definition_id: type('string'),
      'name?': type('string').describe('The name of the pipeline definition.'),
      'description?': type('string').describe('The description of the pipeline definition.'),
      'config_source?': type({
        'file_path?': type('string').describe(
          'Path to CircleCI config YAML file to use for this pipeline definition.',
        ),
        '+': 'reject',
      }).describe(
        'The resource that stores the CircleCI config YAML used for this pipeline definition.',
      ),
      'checkout_source?': type({
        'provider?': type('string').describe(
          'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
        ),
        'repo?': type({
          'external_id?': type('string').describe(
            'External identifier for the repository, as defined by the respective version control provider.',
          ),
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe('The resource to be used when running the `checkout` command.'),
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
  .input(type({ project_id: type('string'), pipeline_definition_id: type('string') }))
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
    type({
      project_id: type('string'),
      pipeline_definition_id: type('string'),
      event_source: type({
        provider: type('string').describe(
          'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
        ),
        'repo?': type({
          external_id: type('string').describe(
            'External identifier for the repository, as defined by the respective version control provider.',
          ),
          '+': 'reject',
        }).describe(
          'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
        ),
        'webhook?': type({
          'sender?': type('string').describe('The sender of the webhook.'),
          '+': 'reject',
        }).describe(
          'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
        ),
        'schedule?': type({
          'cron_expression?': type('string').describe(
            'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
          ),
          'attribution_actor?': type("'current' | 'system'").describe(
            'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
          ),
          '+': 'reject',
        }).describe(
          'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
        ),
        '+': 'reject',
      }).describe(
        'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
      ),
      'event_preset?': TriggerEventPresetSchema.describe(
        'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
      ),
      'checkout_ref?': type('string').describe(
        'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      ),
      'config_ref?': type('string').describe(
        'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      ),
      'event_name?': type('string').describe(
        'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      ),
      'disabled?': type('boolean').describe(
        'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      ),
      'parameters?': type('unknown').describe(
        'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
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
  .input(type({ project_id: type('string'), trigger_id: type('string') }))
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
  .input(type({ project_id: type('string'), trigger_id: type('string') }))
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
    type({
      project_id: type('string'),
      trigger_id: type('string'),
      'event_preset?': TriggerEventPresetSchema,
      'checkout_ref?': type('string').describe(
        'The ref to use when checking out code for pipeline runs created from this trigger.',
      ),
      'config_ref?': type('string').describe(
        'The ref to use when fetching config for pipeline runs created from this trigger.',
      ),
      'event_name?': type('string').describe(
        'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      ),
      'disabled?': type('boolean').describe(
        'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      ),
      'event_source?': type({
        'webhook?': type({
          'sender?': type('string').describe(
            'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
          ),
          '+': 'reject',
        }),
        'schedule?': type({
          'cron_expression?': type('string').describe(
            'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
          ),
          'attribution_actor?': type("'current' | 'system'").describe(
            'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
          ),
          '+': 'reject',
        }).describe(
          'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
        ),
        '+': 'reject',
      }),
      'parameters?': type('unknown').describe(
        'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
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
    type({
      project_id: type('string'),
      component_name: type('string').describe('The component name'),
      current_version: type('string').describe('The current version'),
      environment_name: type('string').describe('The environment name'),
      'namespace?': type('string').describe('The namespace'),
      'parameters?': type({ '[string]': 'unknown' }).describe(
        'The extra parameters for the rollback pipeline',
      ),
      'reason?': type('string').describe('The reason for the rollback'),
      target_version: type('string').describe('The target version'),
    }),
  )
  .output(RollbackProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
