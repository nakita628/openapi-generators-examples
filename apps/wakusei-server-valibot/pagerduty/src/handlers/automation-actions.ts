import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      name: v.optional(v.string()),
      runner_id: v.optional(v.string()),
      classification: v.optional(AutomationActionsActionClassificationEnumSchema),
      team_id: v.optional(v.string()),
      service_id: v.optional(v.string()),
      action_type: v.optional(
        v.pipe(
          v.picklist(['script', 'process_automation']),
          v.metadata({ examples: ['process_automation'] }),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        actions: v.array(
          v.union([
            v.intersect([
              AutomationActionsScriptActionSchema,
              v.object({ action_type: v.literal('script') }),
            ]),
            v.intersect([
              AutomationActionsProcessAutomationJobActionSchema,
              v.object({ action_type: v.literal('process_automation') }),
            ]),
          ]),
        ),
      }),
      v.partial(v.object({ privileges: AutomationActionsUserPermissionsSchema })),
      CursorPaginationSchema,
    ]),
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
    v.object({
      action: v.union([
        v.intersect([
          AutomationActionsScriptActionPostBodySchema,
          v.object({ action_type: v.literal('script') }),
        ]),
        v.intersect([
          AutomationActionsProcessAutomationJobActionPostBodySchema,
          v.object({ action_type: v.literal('process_automation') }),
        ]),
      ]),
    }),
  )
  .output(
    v.object({
      action: v.union([
        v.intersect([
          AutomationActionsScriptActionWithTeamsSchema,
          v.object({ action_type: v.literal('script') }),
        ]),
        v.intersect([
          AutomationActionsProcessAutomationJobActionWithTeamsSchema,
          v.object({ action_type: v.literal('process_automation') }),
        ]),
      ]),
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
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      action: v.union([
        v.intersect([
          AutomationActionsScriptActionWithTeamsSchema,
          v.object({ action_type: v.literal('script') }),
        ]),
        v.intersect([
          AutomationActionsProcessAutomationJobActionWithTeamsSchema,
          v.object({ action_type: v.literal('process_automation') }),
        ]),
      ]),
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
    v.object({
      id: v.string(),
      action: v.union([
        v.intersect([
          AutomationActionsScriptActionPutBodySchema,
          v.object({ action_type: v.literal('script') }),
        ]),
        v.intersect([
          AutomationActionsProcessAutomationJobActionPutBodySchema,
          v.object({ action_type: v.literal('process_automation') }),
        ]),
      ]),
    }),
  )
  .output(
    v.object({
      action: v.union([
        v.intersect([
          AutomationActionsScriptActionWithTeamsSchema,
          v.object({ action_type: v.literal('script') }),
        ]),
        v.intersect([
          AutomationActionsProcessAutomationJobActionWithTeamsSchema,
          v.object({ action_type: v.literal('process_automation') }),
        ]),
      ]),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      invocation: v.object({
        metadata: v.object({ incident_id: v.string(), alert_id: v.optional(v.string()) }),
      }),
    }),
  )
  .output(v.object({ invocation: v.intersect([AutomationActionsInvocationSchema, v.object({})]) }))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ services: v.array(ServiceReferenceSchema) })))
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
  .input(v.object({ id: v.string(), service: ServiceReferenceSchema }))
  .output(v.object({ service: ServiceReferenceSchema }))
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
  .input(v.object({ id: v.string(), service_id: v.string() }))
  .output(v.partial(v.object({ service: ServiceReferenceSchema })))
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
  .input(v.object({ id: v.string(), service_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsIdTeams = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}/teams',
    tags: ['Automation Actions'],
    summary: 'Get all team references associated with an Automation Action',
    description: 'Gets all team references associated with an Automation Action',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ teams: v.array(TeamReferenceSchema) })))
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
  .input(v.object({ id: v.string(), team: TeamReferenceSchema }))
  .output(v.object({ team: TeamReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsIdTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}/teams/{team_id}',
    tags: ['Automation Actions'],
    summary: 'Get the details of an Automation Action / team relation',
    description: 'Gets the details of an Automation Action / team relation',
  })
  .input(v.object({ id: v.string(), team_id: v.string() }))
  .output(v.partial(v.object({ team: TeamReferenceSchema })))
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
  .input(v.object({ id: v.string(), team_id: v.string() }))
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
    v.object({
      invocation_state: v.optional(
        v.pipe(
          v.picklist([
            'prepared',
            'created',
            'sent',
            'queued',
            'running',
            'aborted',
            'completed',
            'error',
            'unknown',
          ]),
          v.description(
            'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
          ),
          v.metadata({ examples: ['sent'] }),
        ),
      ),
      not_invocation_state: v.optional(AutomationActionsInvocationStateSchemaParamsSchema),
      incident_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] }))),
      action_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })),
      ),
    }),
  )
  .output(
    v.object({
      invocations: v.pipe(
        v.array(AutomationActionsInvocationSchema),
        v.description(
          'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
        ),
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ invocation: AutomationActionsInvocationSchema }))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      name: v.optional(v.string()),
      'include[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.literal('associated_actions'),
              v.metadata({ examples: ['associated_actions'] }),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.partial(v.object({ runners: v.array(AutomationActionsRunnerSchema) })),
      v.partial(v.object({ privileges: AutomationActionsUserPermissionsSchema })),
      CursorPaginationSchema,
    ]),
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
    v.object({
      runner: v.union([
        v.intersect([
          AutomationActionsRunnerSidecarPostBodySchema,
          v.object({ runner_type: v.literal('AutomationActionsRunnerSidecarPostBody') }),
        ]),
        v.intersect([
          AutomationActionsRunnerRunbookPostBodySchema,
          v.object({ runner_type: v.literal('AutomationActionsRunnerRunbookPostBody') }),
        ]),
      ]),
    }),
  )
  .output(
    v.object({
      runner: v.intersect([
        AutomationActionsRunnerSchema,
        v.partial(
          v.object({
            secret: v.pipe(
              v.string(),
              v.description('Secret used for authentication of sidecar runner_types'),
            ),
          }),
        ),
      ]),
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ runner: AutomationActionsRunnerSchema }))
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
    v.object({
      id: v.string(),
      runner: v.union([
        v.intersect([
          AutomationActionsRunnerSidecarBodySchema,
          v.object({ runner_type: v.literal('AutomationActionsRunnerSidecarBody') }),
        ]),
        v.intersect([
          AutomationActionsRunnerRunbookBodySchema,
          v.object({ runner_type: v.literal('AutomationActionsRunnerRunbookBody') }),
        ]),
      ]),
    }),
  )
  .output(v.object({ runner: AutomationActionsRunnerSchema }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsRunnersIdTeams = os
  .route({
    method: 'GET',
    path: '/automation_actions/runners/{id}/teams',
    tags: ['Automation Actions'],
    summary: 'Get all team references associated with a runner',
    description: 'Gets all team references associated with a runner',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ teams: v.array(TeamReferenceSchema) })))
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
  .input(v.object({ id: v.string(), team: TeamReferenceSchema }))
  .output(v.object({ team: TeamReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsRunnersIdTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/automation_actions/runners/{id}/teams/{team_id}',
    tags: ['Automation Actions'],
    summary: 'Get the details of a runner / team relation',
    description: 'Gets the details of a runner / team relation',
  })
  .input(v.object({ id: v.string(), team_id: v.string() }))
  .output(v.partial(v.object({ team: TeamReferenceSchema })))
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
  .input(v.object({ id: v.string(), team_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
