import { os } from '@orpc/server'
import * as v from 'valibot'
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
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(v.string()),
      'include[]': v.optional(v.picklist(['steps', 'team'])),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.object({ incident_workflows: v.array(IncidentWorkflowSchema) }),
    ]),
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
  .input(v.object({ incident_workflow: IncidentWorkflowSchema }))
  .output(v.object({ incident_workflow: IncidentWorkflowSchema }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ incident_workflow: IncidentWorkflowSchema }))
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
  .input(v.object({ id: v.string(), incident_workflow: IncidentWorkflowSchema }))
  .output(v.object({ incident_workflow: IncidentWorkflowSchema }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      incident_workflow_instance: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('An identifier to help differentiate between workflow executions.'),
            v.metadata({ examples: ['P3SNKQS'] }),
          ),
          incident: v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['Q1R2DLCB21K7NP'] })),
            type: v.optional(v.literal('incident_reference')),
          }),
        }),
      ),
    }),
  )
  .output(v.object({ incident_workflow_instance: IncidentWorkflowInstanceSchema }))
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
      keyword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['slack'] }))),
    }),
  )
  .output(
    v.intersect([
      CursorPaginationSchema,
      v.partial(
        v.object({
          more: v.pipe(
            v.boolean(),
            v.description('Indicates if there are additional records to return'),
            v.metadata({ readOnly: true }),
          ),
          actions: v.array(IncidentWorkflowActionSchema),
        }),
      ),
    ]),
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ action: IncidentWorkflowActionSchema })))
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
    v.object({
      workflow_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] }))),
      incident_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] }))),
      service_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] }))),
      trigger_type: v.optional(v.picklist(['manual', 'conditional', 'incident_type'])),
      workflow_name_contains: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['High Priority'] })),
      ),
      is_disabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort_by: v.optional(
        v.picklist([
          'workflow_id',
          'workflow_id asc',
          'workflow_id desc',
          'workflow_name',
          'workflow_name asc',
          'workflow_name desc',
        ]),
      ),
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
    }),
  )
  .output(
    v.intersect([
      CursorPaginationSchema,
      v.partial(
        v.object({
          more: v.pipe(
            v.boolean(),
            v.description('Indicates if there are additional records to return'),
            v.metadata({ readOnly: true }),
          ),
          triggers: v.array(IncidentWorkflowTriggerSchema),
        }),
      ),
    ]),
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
    v.object({
      trigger: v.intersect([
        v.unknown(),
        v.partial(
          v.object({
            type: v.literal('workflow_trigger'),
            trigger_type: v.picklist(['conditional', 'manual', 'incident_type']),
            condition: v.pipe(
              v.string(),
              v.description(
                'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
              ),
            ),
            trigger_url: v.pipe(v.string(), v.url()),
            incident_types: v.pipe(
              v.array(v.string()),
              v.description(
                'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
              ),
            ),
            workflow: v.pipe(
              v.partial(v.object({ id: v.string() })),
              v.description('Workflow to start when this trigger is invoked'),
            ),
            services: v.pipe(
              v.array(v.partial(v.object({ id: v.string() }))),
              v.description(
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              ),
            ),
            is_subscribed_to_all_services: v.pipe(
              v.boolean(),
              v.description('Indicates that the Trigger should be associated with All Services'),
            ),
            permissions: v.pipe(
              v.partial(
                v.object({
                  restricted: v.pipe(
                    v.boolean(),
                    v.description(
                      'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                    ),
                  ),
                  team_id: v.pipe(
                    v.string(),
                    v.description(
                      'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                    ),
                  ),
                }),
              ),
              v.description(
                'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
              ),
            ),
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
              ),
              v.metadata({ deprecated: true }),
            ),
          }),
        ),
      ]),
    }),
  )
  .output(v.object({ trigger: IncidentWorkflowTriggerSchema }))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ trigger: IncidentWorkflowTriggerSchema })))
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
    v.object({
      id: v.string(),
      trigger: v.intersect([
        v.unknown(),
        v.partial(
          v.object({
            type: v.literal('workflow_trigger'),
            trigger_type_name: v.pipe(
              v.string(),
              v.description('Human readable name for the trigger type'),
              v.metadata({ readOnly: true }),
            ),
            condition: v.pipe(
              v.string(),
              v.description(
                'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
              ),
            ),
            services: v.pipe(
              v.array(v.partial(v.object({ id: v.string() }))),
              v.description(
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              ),
            ),
            is_subscribed_to_all_services: v.pipe(
              v.boolean(),
              v.description('Indicates that the Trigger should be associated with All Services'),
            ),
            permissions: v.pipe(
              v.partial(
                v.object({
                  restricted: v.pipe(
                    v.boolean(),
                    v.description(
                      'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                    ),
                  ),
                  team_id: v.pipe(
                    v.string(),
                    v.description(
                      'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                    ),
                  ),
                }),
              ),
              v.description(
                'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
              ),
            ),
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
              ),
              v.metadata({ deprecated: true }),
            ),
            incident_types: v.pipe(
              v.array(v.string()),
              v.description(
                'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
              ),
            ),
          }),
        ),
      ]),
    }),
  )
  .output(v.object({ trigger: IncidentWorkflowTriggerSchema }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), service: v.partial(v.object({ id: v.string() })) }))
  .output(v.object({ trigger: IncidentWorkflowTriggerSchema }))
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
  .input(v.object({ trigger_id: v.string(), service_id: v.string() }))
  .output(v.object({ trigger: IncidentWorkflowTriggerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
