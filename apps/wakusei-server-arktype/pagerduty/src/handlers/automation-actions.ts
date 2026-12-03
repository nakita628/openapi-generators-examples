import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AutomationActionsActionClassificationEnumSchema,
  AutomationActionsInvocationSchema,
  AutomationActionsProcessAutomationJobActionPostBodySchema,
  AutomationActionsProcessAutomationJobActionPutBodySchema,
  AutomationActionsProcessAutomationJobActionSchema,
  AutomationActionsProcessAutomationJobActionWithTeamsSchema,
  AutomationActionsRunnerRunbookBodySchema,
  AutomationActionsRunnerRunbookPostBodySchema,
  AutomationActionsRunnerSchema,
  AutomationActionsRunnerSidecarBodySchema,
  AutomationActionsRunnerSidecarPostBodySchema,
  AutomationActionsScriptActionPostBodySchema,
  AutomationActionsScriptActionPutBodySchema,
  AutomationActionsScriptActionSchema,
  AutomationActionsScriptActionWithTeamsSchema,
  AutomationActionsUserPermissionsSchema,
  CursorPaginationSchema,
  ServiceReferenceSchema,
  TeamReferenceSchema,
} from '../components'

export const getAutomationActionsActions = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions',
    tags: ['Automation Actions'],
    summary: 'List Automation Actions',
    description:
      'Lists Automation Actions matching provided query params.\n\nThe returned records are sorted by action name in alphabetical order.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n',
    successDescription: 'An array of actions',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'name?': type('string'),
      'runner_id?': type('string'),
      'classification?': AutomationActionsActionClassificationEnumSchema,
      'team_id?': type('string'),
      'service_id?': type('string'),
      'action_type?': type("'script' | 'process_automation'"),
    }),
  )
  .output(
    type(
      type(
        type({
          actions: type(
            type(type(AutomationActionsScriptActionSchema).and({ action_type: "'script'" })).or(
              type(AutomationActionsProcessAutomationJobActionSchema).and({
                action_type: "'process_automation'",
              }),
            ),
          ).array(),
        }),
      ).and(type({ 'privileges?': AutomationActionsUserPermissionsSchema })),
    ).and(CursorPaginationSchema),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActionsActions = os
  .route({
    method: 'POST',
    path: '/automation_actions/actions',
    tags: ['Automation Actions'],
    summary: 'Create an Automation Action',
    description: 'Create a Script, Process Automation, or Runbook Automation action\n',
    successStatus: 201,
    successDescription: 'Action information',
  })
  .input(
    type({
      action: type(
        type(AutomationActionsScriptActionPostBodySchema).and({ action_type: "'script'" }),
      ).or(
        type(AutomationActionsProcessAutomationJobActionPostBodySchema).and({
          action_type: "'process_automation'",
        }),
      ),
    }),
  )
  .output(
    type({
      action: type(
        type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
      ).or(
        type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
          action_type: "'process_automation'",
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsId = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}',
    tags: ['Automation Actions'],
    summary: 'Get an Automation Action',
    description: 'Get an Automation Action\n',
    successDescription: 'Action information',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      action: type(
        type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
      ).or(
        type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
          action_type: "'process_automation'",
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationActionsActionsId = os
  .route({
    method: 'PUT',
    path: '/automation_actions/actions/{id}',
    tags: ['Automation Actions'],
    summary: 'Update an Automation Action',
    description: 'Updates an Automation Action\n',
    successDescription: 'Action information',
  })
  .input(
    type({
      id: type('string'),
      action: type(
        type(AutomationActionsScriptActionPutBodySchema).and({ action_type: "'script'" }),
      ).or(
        type(AutomationActionsProcessAutomationJobActionPutBodySchema).and({
          action_type: "'process_automation'",
        }),
      ),
    }),
  )
  .output(
    type({
      action: type(
        type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
      ).or(
        type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
          action_type: "'process_automation'",
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationActionsActionsId = os
  .route({
    method: 'DELETE',
    path: '/automation_actions/actions/{id}',
    tags: ['Automation Actions'],
    summary: 'Delete an Automation Action',
    description: 'Delete an Automation Action\n',
    successStatus: 204,
    successDescription: 'Deleted successfully.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActionsActionsIdInvocations = os
  .route({
    method: 'POST',
    path: '/automation_actions/actions/{id}/invocations',
    tags: ['Automation Actions'],
    summary: 'Create an Invocation',
    description: 'Invokes an Action\n',
    successStatus: 201,
    successDescription: 'Created invocation',
  })
  .input(
    type({
      id: type('string'),
      invocation: type({ metadata: type({ incident_id: 'string', 'alert_id?': 'string' }) }),
    }),
  )
  .output(type({ invocation: type(AutomationActionsInvocationSchema).and(type({})) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsIdServices = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}/services',
    tags: ['Automation Actions'],
    summary: 'Get all service references associated with an Automation Action',
    description: 'Gets all service references associated with an Automation Action',
    successDescription: 'An array of service references',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'services?': type(ServiceReferenceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActionsActionsIdServices = os
  .route({
    method: 'POST',
    path: '/automation_actions/actions/{id}/services',
    tags: ['Automation Actions'],
    summary: 'Associate an Automation Action with a service',
    description: 'Associate an Automation Action with a service\n',
    successStatus: 201,
    successDescription: 'The action-service association was created',
  })
  .input(type({ id: type('string'), service: ServiceReferenceSchema }))
  .output(type({ service: ServiceReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsIdServicesServiceId = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}/services/{service_id}',
    tags: ['Automation Actions'],
    summary: 'Get the details of an Automation Action / service relation',
    description: 'Gets the details of a Automation Action / service relation',
    successDescription: 'Service reference',
  })
  .input(type({ id: type('string'), service_id: type('string') }))
  .output(type({ 'service?': ServiceReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationActionsActionsIdServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/automation_actions/actions/{id}/services/{service_id}',
    tags: ['Automation Actions'],
    summary: 'Disassociate an Automation Action from a service',
    description: 'Disassociate an Automation Action from a service\n',
    successStatus: 204,
    successDescription: 'Ok.',
  })
  .input(type({ id: type('string'), service_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsIdTeams = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}/teams',
    tags: ['Automation Actions'],
    summary: 'Get all team references associated with an Automation Action',
    description: 'Gets all team references associated with an Automation Action',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'teams?': type(TeamReferenceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActionsActionsIdTeams = os
  .route({
    method: 'POST',
    path: '/automation_actions/actions/{id}/teams',
    tags: ['Automation Actions'],
    summary: 'Associate an Automation Action with a team',
    description: 'Associate an Automation Action with a team\n',
    successStatus: 201,
    successDescription: 'The action-team association was created',
  })
  .input(type({ id: type('string'), team: TeamReferenceSchema }))
  .output(type({ team: TeamReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsIdTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}/teams/{team_id}',
    tags: ['Automation Actions'],
    summary: 'Get the details of an Automation Action / team relation',
    description: 'Gets the details of an Automation Action / team relation',
  })
  .input(type({ id: type('string'), team_id: type('string') }))
  .output(type({ 'team?': TeamReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationActionsActionsIdTeamsTeamId = os
  .route({
    method: 'DELETE',
    path: '/automation_actions/actions/{id}/teams/{team_id}',
    tags: ['Automation Actions'],
    summary: 'Disassociate an Automation Action from a team',
    description: 'Disassociate an Automation Action from a team\n',
    successStatus: 204,
    successDescription: 'Ok.',
  })
  .input(type({ id: type('string'), team_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsInvocations = os
  .route({
    method: 'GET',
    path: '/automation_actions/invocations',
    tags: ['Automation Actions'],
    summary: 'List Invocations',
    description: 'List Invocations\n',
    successDescription: 'Invocations matching the criteria',
  })
  .input(
    type({
      'invocation_state?': type(
        "'prepared' | 'created' | 'sent' | 'queued' | 'running' | 'aborted' | 'completed' | 'error' | 'unknown'",
      ).describe(
        'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
      ),
      'not_invocation_state?': AutomationActionsInvocationStateSchemaParamsSchema,
      'incident_id?': type('string'),
      'action_id?': type('string'),
    }),
  )
  .output(
    type({
      invocations: type(AutomationActionsInvocationSchema)
        .array()
        .describe(
          'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsInvocationsId = os
  .route({
    method: 'GET',
    path: '/automation_actions/invocations/{id}',
    tags: ['Automation Actions'],
    summary: 'Get an Invocation',
    description: 'Get an Automation Action Invocation\n',
    successDescription: 'Invocation information',
  })
  .input(type({ id: type('string') }))
  .output(type({ invocation: AutomationActionsInvocationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsRunners = os
  .route({
    method: 'GET',
    path: '/automation_actions/runners',
    tags: ['Automation Actions'],
    summary: 'List Automation Action runners',
    description:
      'Lists Automation Action runners matching provided query params.\nThe returned records are sorted by runner name in alphabetical order.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n',
    successDescription: 'Runners matching the criteria.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'name?': type('string'),
      'include[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'associated_actions'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      ),
    }),
  )
  .output(
    type(
      type(type({ 'runners?': type(AutomationActionsRunnerSchema).array() })).and(
        type({ 'privileges?': AutomationActionsUserPermissionsSchema }),
      ),
    ).and(CursorPaginationSchema),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActionsRunners = os
  .route({
    method: 'POST',
    path: '/automation_actions/runners',
    tags: ['Automation Actions'],
    summary: 'Create an Automation Action runner.',
    description: 'Create a Process Automation or a Runbook Automation runner.\n',
    successStatus: 201,
    successDescription: 'Runner information',
  })
  .input(
    type({
      runner: type(
        type(AutomationActionsRunnerSidecarPostBodySchema).and({
          runner_type: "'AutomationActionsRunnerSidecarPostBody'",
        }),
      ).or(
        type(AutomationActionsRunnerRunbookPostBodySchema).and({
          runner_type: "'AutomationActionsRunnerRunbookPostBody'",
        }),
      ),
    }),
  )
  .output(
    type({
      runner: type(AutomationActionsRunnerSchema).and(
        type({
          'secret?': type('string').describe(
            'Secret used for authentication of sidecar runner_types',
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsRunnersId = os
  .route({
    method: 'GET',
    path: '/automation_actions/runners/{id}',
    tags: ['Automation Actions'],
    summary: 'Get an Automation Action runner',
    description: 'Get an Automation Action runner\n',
    successDescription: 'Runner information',
  })
  .input(type({ id: type('string') }))
  .output(type({ runner: AutomationActionsRunnerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationActionsRunnersId = os
  .route({
    method: 'PUT',
    path: '/automation_actions/runners/{id}',
    tags: ['Automation Actions'],
    summary: 'Update an Automation Action runner',
    description: 'Update an Automation Action runner\n',
    successDescription: 'Runner information',
  })
  .input(
    type({
      id: type('string'),
      runner: type(
        type(AutomationActionsRunnerSidecarBodySchema).and({
          runner_type: "'AutomationActionsRunnerSidecarBody'",
        }),
      ).or(
        type(AutomationActionsRunnerRunbookBodySchema).and({
          runner_type: "'AutomationActionsRunnerRunbookBody'",
        }),
      ),
    }),
  )
  .output(type({ runner: AutomationActionsRunnerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationActionsRunnersId = os
  .route({
    method: 'DELETE',
    path: '/automation_actions/runners/{id}',
    tags: ['Automation Actions'],
    summary: 'Delete an Automation Action runner',
    description: 'Delete an Automation Action runner\n',
    successStatus: 204,
    successDescription: 'Deleted successfully.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsRunnersIdTeams = os
  .route({
    method: 'GET',
    path: '/automation_actions/runners/{id}/teams',
    tags: ['Automation Actions'],
    summary: 'Get all team references associated with a runner',
    description: 'Gets all team references associated with a runner',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'teams?': type(TeamReferenceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActionsRunnersIdTeams = os
  .route({
    method: 'POST',
    path: '/automation_actions/runners/{id}/teams',
    tags: ['Automation Actions'],
    summary: 'Associate a runner with a team',
    description: 'Associate a runner with a team\n',
    successStatus: 201,
    successDescription: 'The runner-team association that was created.',
  })
  .input(type({ id: type('string'), team: TeamReferenceSchema }))
  .output(type({ team: TeamReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsRunnersIdTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/automation_actions/runners/{id}/teams/{team_id}',
    tags: ['Automation Actions'],
    summary: 'Get the details of a runner / team relation',
    description: 'Gets the details of a runner / team relation',
  })
  .input(type({ id: type('string'), team_id: type('string') }))
  .output(type({ 'team?': TeamReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationActionsRunnersIdTeamsTeamId = os
  .route({
    method: 'DELETE',
    path: '/automation_actions/runners/{id}/teams/{team_id}',
    tags: ['Automation Actions'],
    summary: 'Disassociate a runner from a team',
    description: 'Disassociates a runner from a team\n',
    successStatus: 204,
    successDescription: 'Ok.',
  })
  .input(type({ id: type('string'), team_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
