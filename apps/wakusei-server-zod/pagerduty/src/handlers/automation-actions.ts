import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
      runner_id: z.string().exactOptional(),
      classification: AutomationActionsActionClassificationEnumSchema.exactOptional(),
      team_id: z.string().exactOptional(),
      service_id: z.string().exactOptional(),
      action_type: z
        .enum(['script', 'process_automation'])
        .meta({ examples: ['process_automation'] })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.object({
          actions: z.array(
            z.xor([
              z.intersection(
                AutomationActionsScriptActionSchema,
                z.object({ action_type: z.literal('script') }),
              ),
              z.intersection(
                AutomationActionsProcessAutomationJobActionSchema,
                z.object({ action_type: z.literal('process_automation') }),
              ),
            ]),
          ),
        }),
        z.object({ privileges: AutomationActionsUserPermissionsSchema.exactOptional() }),
      ),
      CursorPaginationSchema,
    ),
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
    z.object({
      action: z.xor([
        z.intersection(
          AutomationActionsScriptActionPostBodySchema,
          z.object({ action_type: z.literal('script') }),
        ),
        z.intersection(
          AutomationActionsProcessAutomationJobActionPostBodySchema,
          z.object({ action_type: z.literal('process_automation') }),
        ),
      ]),
    }),
  )
  .output(
    z.object({
      action: z.xor([
        z.intersection(
          AutomationActionsScriptActionWithTeamsSchema,
          z.object({ action_type: z.literal('script') }),
        ),
        z.intersection(
          AutomationActionsProcessAutomationJobActionWithTeamsSchema,
          z.object({ action_type: z.literal('process_automation') }),
        ),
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
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      action: z.xor([
        z.intersection(
          AutomationActionsScriptActionWithTeamsSchema,
          z.object({ action_type: z.literal('script') }),
        ),
        z.intersection(
          AutomationActionsProcessAutomationJobActionWithTeamsSchema,
          z.object({ action_type: z.literal('process_automation') }),
        ),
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
    z.object({
      id: z.string(),
      action: z.xor([
        z.intersection(
          AutomationActionsScriptActionPutBodySchema,
          z.object({ action_type: z.literal('script') }),
        ),
        z.intersection(
          AutomationActionsProcessAutomationJobActionPutBodySchema,
          z.object({ action_type: z.literal('process_automation') }),
        ),
      ]),
    }),
  )
  .output(
    z.object({
      action: z.xor([
        z.intersection(
          AutomationActionsScriptActionWithTeamsSchema,
          z.object({ action_type: z.literal('script') }),
        ),
        z.intersection(
          AutomationActionsProcessAutomationJobActionWithTeamsSchema,
          z.object({ action_type: z.literal('process_automation') }),
        ),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      invocation: z.object({
        metadata: z.object({ incident_id: z.string(), alert_id: z.string().exactOptional() }),
      }),
    }),
  )
  .output(z.object({ invocation: z.intersection(AutomationActionsInvocationSchema, z.object({})) }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ services: z.array(ServiceReferenceSchema).exactOptional() }))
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
  .input(z.object({ id: z.string(), service: ServiceReferenceSchema }))
  .output(z.object({ service: ServiceReferenceSchema }))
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
  .input(z.object({ id: z.string(), service_id: z.string() }))
  .output(z.object({ service: ServiceReferenceSchema.exactOptional() }))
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
  .input(z.object({ id: z.string(), service_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsIdTeams = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}/teams',
    tags: ['Automation Actions'],
    summary: 'Get all team references associated with an Automation Action',
    description: 'Gets all team references associated with an Automation Action',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ teams: z.array(TeamReferenceSchema).exactOptional() }))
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
  .input(z.object({ id: z.string(), team: TeamReferenceSchema }))
  .output(z.object({ team: TeamReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsActionsIdTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/automation_actions/actions/{id}/teams/{team_id}',
    tags: ['Automation Actions'],
    summary: 'Get the details of an Automation Action / team relation',
    description: 'Gets the details of an Automation Action / team relation',
  })
  .input(z.object({ id: z.string(), team_id: z.string() }))
  .output(z.object({ team: TeamReferenceSchema.exactOptional() }))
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
  .input(z.object({ id: z.string(), team_id: z.string() }))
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
    z.object({
      invocation_state: z
        .enum([
          'prepared',
          'created',
          'sent',
          'queued',
          'running',
          'aborted',
          'completed',
          'error',
          'unknown',
        ])
        .meta({
          description:
            'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
          examples: ['sent'],
        })
        .exactOptional(),
      not_invocation_state: AutomationActionsInvocationStateSchemaParamsSchema.exactOptional(),
      incident_id: z
        .string()
        .meta({ examples: ['Q2LAR4ADCXC8IB'] })
        .exactOptional(),
      action_id: z
        .string()
        .meta({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      invocations: z
        .array(AutomationActionsInvocationSchema)
        .meta({
          description:
            'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
        }),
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ invocation: AutomationActionsInvocationSchema }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
      'include[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.literal('associated_actions').meta({ examples: ['associated_actions'] }))
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.object({ runners: z.array(AutomationActionsRunnerSchema).exactOptional() }),
        z.object({ privileges: AutomationActionsUserPermissionsSchema.exactOptional() }),
      ),
      CursorPaginationSchema,
    ),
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
    z.object({
      runner: z.xor([
        z.intersection(
          AutomationActionsRunnerSidecarPostBodySchema,
          z.object({ runner_type: z.literal('AutomationActionsRunnerSidecarPostBody') }),
        ),
        z.intersection(
          AutomationActionsRunnerRunbookPostBodySchema,
          z.object({ runner_type: z.literal('AutomationActionsRunnerRunbookPostBody') }),
        ),
      ]),
    }),
  )
  .output(
    z.object({
      runner: z.intersection(
        AutomationActionsRunnerSchema,
        z.object({
          secret: z
            .string()
            .meta({ description: 'Secret used for authentication of sidecar runner_types' })
            .exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ runner: AutomationActionsRunnerSchema }))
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
    z.object({
      id: z.string(),
      runner: z.xor([
        z.intersection(
          AutomationActionsRunnerSidecarBodySchema,
          z.object({ runner_type: z.literal('AutomationActionsRunnerSidecarBody') }),
        ),
        z.intersection(
          AutomationActionsRunnerRunbookBodySchema,
          z.object({ runner_type: z.literal('AutomationActionsRunnerRunbookBody') }),
        ),
      ]),
    }),
  )
  .output(z.object({ runner: AutomationActionsRunnerSchema }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsRunnersIdTeams = os
  .route({
    method: 'GET',
    path: '/automation_actions/runners/{id}/teams',
    tags: ['Automation Actions'],
    summary: 'Get all team references associated with a runner',
    description: 'Gets all team references associated with a runner',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ teams: z.array(TeamReferenceSchema).exactOptional() }))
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
  .input(z.object({ id: z.string(), team: TeamReferenceSchema }))
  .output(z.object({ team: TeamReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActionsRunnersIdTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/automation_actions/runners/{id}/teams/{team_id}',
    tags: ['Automation Actions'],
    summary: 'Get the details of a runner / team relation',
    description: 'Gets the details of a runner / team relation',
  })
  .input(z.object({ id: z.string(), team_id: z.string() }))
  .output(z.object({ team: TeamReferenceSchema.exactOptional() }))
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
  .input(z.object({ id: z.string(), team_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
