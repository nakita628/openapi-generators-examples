import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CursorPaginationSchema,
  IncidentWorkflowActionSchema,
  IncidentWorkflowInstanceSchema,
  IncidentWorkflowSchema,
  IncidentWorkflowTriggerSchema,
  PaginationSchema,
} from '../components'

export const getIncidentWorkflows = os
  .route({
    method: 'GET',
    path: '/incident_workflows',
    tags: ['Incident Workflows'],
    summary: 'List Incident Workflows',
    description:
      'List existing Incident Workflows.\n\nThis is the best method to use to list all Incident Workflows in your account. If your use case requires listing Incident Workflows associated with a particular Service, you can use the "List Triggers" method to find Incident Workflows configured to start for Incidents in a given Service.\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.read`\n',
    successDescription: 'A paginated array of Incident Workflows.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'query?': type('string'),
      'include[]?': type("'steps' | 'team'"),
    }),
  )
  .output(
    type(PaginationSchema).and(type({ incident_workflows: type(IncidentWorkflowSchema).array() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentWorkflows = os
  .route({
    method: 'POST',
    path: '/incident_workflows',
    tags: ['Incident Workflows'],
    summary: 'Create an Incident Workflow',
    description:
      'Create a new Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
    successStatus: 201,
    successDescription: 'The new Incident Workflow',
  })
  .input(type({ incident_workflow: IncidentWorkflowSchema }))
  .output(type({ incident_workflow: IncidentWorkflowSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentWorkflowsId = os
  .route({
    method: 'GET',
    path: '/incident_workflows/{id}',
    tags: ['Incident Workflows'],
    summary: 'Get an Incident Workflow',
    description:
      'Get an existing Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.read`\n',
    successStatus: 201,
    successDescription: 'The Incident Workflow',
  })
  .input(type({ id: type('string') }))
  .output(type({ incident_workflow: IncidentWorkflowSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentWorkflowsId = os
  .route({
    method: 'PUT',
    path: '/incident_workflows/{id}',
    tags: ['Incident Workflows'],
    summary: 'Update an Incident Workflow',
    description:
      'Update an Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
    successDescription: 'The changed Incident Workflow',
  })
  .input(type({ id: type('string'), incident_workflow: IncidentWorkflowSchema }))
  .output(type({ incident_workflow: IncidentWorkflowSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIncidentWorkflowsId = os
  .route({
    method: 'DELETE',
    path: '/incident_workflows/{id}',
    tags: ['Incident Workflows'],
    summary: 'Delete an Incident Workflow',
    description:
      'Delete an existing Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
    successDescription: 'The Incident Workflow was deleted successfully',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentWorkflowsIdInstances = os
  .route({
    method: 'POST',
    path: '/incident_workflows/{id}/instances',
    tags: ['Incident Workflows'],
    summary: 'Start an Incident Workflow Instance',
    description:
      'Start an Instance of an Incident Workflow. Sometimes referred to as "triggering a workflow on an incident."\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows:instances.write`\n',
    successStatus: 201,
    successDescription: 'The Incident Workflow Instance',
  })
  .input(
    type({
      id: type('string'),
      incident_workflow_instance: type({
        'id?': type('string').describe(
          'An identifier to help differentiate between workflow executions.',
        ),
        'incident?': type({ id: 'string', 'type?': "'incident_reference'" }),
      }),
    }),
  )
  .output(type({ incident_workflow_instance: IncidentWorkflowInstanceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentWorkflowsActions = os
  .route({
    method: 'GET',
    path: '/incident_workflows/actions',
    tags: ['Incident Workflows'],
    summary: 'List Actions',
    description:
      'List Incident Workflow Actions\n\nScoped OAuth requires: `incident_workflows.read`\n',
    successDescription: 'A paginated array of Incident Workflow Actions',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'keyword?': type('string'),
    }),
  )
  .output(
    type(CursorPaginationSchema).and(
      type({
        'more?': type('boolean').describe('Indicates if there are additional records to return'),
        'actions?': type(IncidentWorkflowActionSchema).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentWorkflowsActionsId = os
  .route({
    method: 'GET',
    path: '/incident_workflows/actions/{id}',
    tags: ['Incident Workflows'],
    summary: 'Get an Action',
    description:
      'Get an Incident Workflow Action\n\nScoped OAuth requires: `incident_workflows.read`\n',
    successDescription: 'An Incident Workflow Action',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'action?': IncidentWorkflowActionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentWorkflowsTriggers = os
  .route({
    method: 'GET',
    path: '/incident_workflows/triggers',
    tags: ['Incident Workflows'],
    summary: 'List Triggers',
    description:
      'List existing Incident Workflow Triggers\n\nScoped OAuth requires: `incident_workflows.read`\n',
    successDescription: 'A paginated array of Incident Workflow Triggers',
  })
  .input(
    type({
      'workflow_id?': type('string'),
      'incident_id?': type('string'),
      'service_id?': type('string'),
      'trigger_type?': type("'manual' | 'conditional' | 'incident_type'"),
      'workflow_name_contains?': type('string'),
      'is_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': type(
        "'workflow_id' | 'workflow_id asc' | 'workflow_id desc' | 'workflow_name' | 'workflow_name asc' | 'workflow_name desc'",
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type(CursorPaginationSchema).and(
      type({
        'more?': type('boolean').describe('Indicates if there are additional records to return'),
        'triggers?': type(IncidentWorkflowTriggerSchema).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentWorkflowsTriggers = os
  .route({
    method: 'POST',
    path: '/incident_workflows/triggers',
    tags: ['Incident Workflows'],
    summary: 'Create a Trigger',
    description:
      'Create new Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
    successStatus: 201,
    successDescription: 'The newly created Incident Workflow Trigger',
  })
  .input(
    type({
      trigger: type('unknown').and(
        type({
          'type?': "'workflow_trigger'",
          'trigger_type?': "'conditional' | 'manual' | 'incident_type'",
          'condition?': type('string').describe(
            'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
          ),
          'trigger_url?': 'string.url',
          'incident_types?': type('string[]').describe(
            'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
          ),
          'workflow?': type({ 'id?': 'string' }).describe(
            'Workflow to start when this trigger is invoked',
          ),
          'services?': type(type({ 'id?': 'string' }))
            .array()
            .describe(
              'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
            ),
          'is_subscribed_to_all_services?': type('boolean').describe(
            'Indicates that the Trigger should be associated with All Services',
          ),
          'permissions?': type({
            'restricted?': type('boolean').describe(
              'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
            ),
            'team_id?': type('string').describe(
              'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
            ),
          }).describe(
            'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
          ),
          'is_disabled?': type('boolean').describe(
            'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
          ),
        }),
      ),
    }),
  )
  .output(type({ trigger: IncidentWorkflowTriggerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentWorkflowsTriggersId = os
  .route({
    method: 'GET',
    path: '/incident_workflows/triggers/{id}',
    tags: ['Incident Workflows'],
    summary: 'Get a Trigger',
    description:
      'Retrieve an existing Incident Workflows Trigger\n\nScoped OAuth requires: `incident_workflows.read`\n',
    successDescription: 'The Incident Workflows Trigger',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'trigger?': IncidentWorkflowTriggerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentWorkflowsTriggersId = os
  .route({
    method: 'PUT',
    path: '/incident_workflows/triggers/{id}',
    tags: ['Incident Workflows'],
    summary: 'Update a Trigger',
    description:
      'Update an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
    successDescription: 'The updated Incident Workflow Trigger',
  })
  .input(
    type({
      id: type('string'),
      trigger: type('unknown').and(
        type({
          'type?': "'workflow_trigger'",
          'trigger_type_name?': type('string').describe('Human readable name for the trigger type'),
          'condition?': type('string').describe(
            'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
          ),
          'services?': type(type({ 'id?': 'string' }))
            .array()
            .describe(
              'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
            ),
          'is_subscribed_to_all_services?': type('boolean').describe(
            'Indicates that the Trigger should be associated with All Services',
          ),
          'permissions?': type({
            'restricted?': type('boolean').describe(
              'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
            ),
            'team_id?': type('string').describe(
              'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
            ),
          }).describe(
            'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
          ),
          'is_disabled?': type('boolean').describe(
            'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
          ),
          'incident_types?': type('string[]').describe(
            'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
          ),
        }),
      ),
    }),
  )
  .output(type({ trigger: IncidentWorkflowTriggerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIncidentWorkflowsTriggersId = os
  .route({
    method: 'DELETE',
    path: '/incident_workflows/triggers/{id}',
    tags: ['Incident Workflows'],
    summary: 'Delete a Trigger',
    description:
      'Delete an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
    successStatus: 204,
    successDescription: 'The Incident Workflow Trigger was deleted successfully.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentWorkflowsTriggersIdServices = os
  .route({
    method: 'POST',
    path: '/incident_workflows/triggers/{id}/services',
    tags: ['Incident Workflows'],
    summary: 'Associate a Trigger and Service',
    description:
      'Associate a Service with an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
    successStatus: 201,
    successDescription: 'The updated Incident Workflow Trigger',
  })
  .input(type({ id: type('string'), service: type({ 'id?': 'string' }) }))
  .output(type({ trigger: IncidentWorkflowTriggerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIncidentWorkflowsTriggersTriggerIdServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/incident_workflows/triggers/{trigger_id}/services/{service_id}',
    tags: ['Incident Workflows'],
    summary: 'Dissociate a Trigger and Service',
    description:
      'Remove a an existing Service from an Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
    successStatus: 201,
    successDescription: 'The updated Incident Workflow Trigger',
  })
  .input(type({ trigger_id: type('string'), service_id: type('string') }))
  .output(type({ trigger: IncidentWorkflowTriggerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
