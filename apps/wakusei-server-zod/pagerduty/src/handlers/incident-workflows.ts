import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      query: z.string().exactOptional(),
      'include[]': z.enum(['steps', 'team']).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ incident_workflows: z.array(IncidentWorkflowSchema) }),
    ),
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
  .input(z.object({ incident_workflow: IncidentWorkflowSchema }))
  .output(z.object({ incident_workflow: IncidentWorkflowSchema }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ incident_workflow: IncidentWorkflowSchema }))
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
  .input(z.object({ id: z.string(), incident_workflow: IncidentWorkflowSchema }))
  .output(z.object({ incident_workflow: IncidentWorkflowSchema }))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      incident_workflow_instance: z.object({
        id: z
          .string()
          .meta({
            description: 'An identifier to help differentiate between workflow executions.',
            examples: ['P3SNKQS'],
          })
          .exactOptional(),
        incident: z
          .object({
            id: z.string().meta({ examples: ['Q1R2DLCB21K7NP'] }),
            type: z.literal('incident_reference').exactOptional(),
          })
          .exactOptional(),
      }),
    }),
  )
  .output(z.object({ incident_workflow_instance: IncidentWorkflowInstanceSchema }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      keyword: z
        .string()
        .meta({ examples: ['slack'] })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      CursorPaginationSchema,
      z.object({
        more: z
          .boolean()
          .meta({
            description: 'Indicates if there are additional records to return',
            readOnly: true,
          })
          .exactOptional(),
        actions: z.array(IncidentWorkflowActionSchema).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ action: IncidentWorkflowActionSchema.exactOptional() }))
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
    z.object({
      workflow_id: z
        .string()
        .meta({ examples: ['P4RG7YW'] })
        .exactOptional(),
      incident_id: z
        .string()
        .meta({ examples: ['Q2LAR4ADCXC8IB'] })
        .exactOptional(),
      service_id: z
        .string()
        .meta({ examples: ['P4RG7YW'] })
        .exactOptional(),
      trigger_type: z.enum(['manual', 'conditional', 'incident_type']).exactOptional(),
      workflow_name_contains: z
        .string()
        .meta({ examples: ['High Priority'] })
        .exactOptional(),
      is_disabled: z.stringbool().exactOptional(),
      sort_by: z
        .enum([
          'workflow_id',
          'workflow_id asc',
          'workflow_id desc',
          'workflow_name',
          'workflow_name asc',
          'workflow_name desc',
        ])
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      CursorPaginationSchema,
      z.object({
        more: z
          .boolean()
          .meta({
            description: 'Indicates if there are additional records to return',
            readOnly: true,
          })
          .exactOptional(),
        triggers: z.array(IncidentWorkflowTriggerSchema).exactOptional(),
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
    z.object({
      trigger: z.intersection(
        z.unknown(),
        z.object({
          type: z.literal('workflow_trigger').exactOptional(),
          trigger_type: z.enum(['conditional', 'manual', 'incident_type']).exactOptional(),
          condition: z
            .string()
            .meta({
              description:
                'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
            })
            .exactOptional(),
          trigger_url: z.url().exactOptional(),
          incident_types: z
            .array(z.string())
            .meta({
              description:
                'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
            })
            .exactOptional(),
          workflow: z
            .object({ id: z.string().exactOptional() })
            .meta({ description: 'Workflow to start when this trigger is invoked' })
            .exactOptional(),
          services: z
            .array(z.object({ id: z.string().exactOptional() }))
            .meta({
              description:
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
            })
            .exactOptional(),
          is_subscribed_to_all_services: z
            .boolean()
            .meta({
              description: 'Indicates that the Trigger should be associated with All Services',
            })
            .exactOptional(),
          permissions: z
            .object({
              restricted: z
                .boolean()
                .meta({
                  description:
                    'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                })
                .exactOptional(),
              team_id: z
                .string()
                .meta({
                  description:
                    'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            })
            .exactOptional(),
          is_disabled: z
            .boolean()
            .meta({
              description:
                'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
              deprecated: true,
            })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(z.object({ trigger: IncidentWorkflowTriggerSchema }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ trigger: IncidentWorkflowTriggerSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      trigger: z.intersection(
        z.unknown(),
        z.object({
          type: z.literal('workflow_trigger').exactOptional(),
          trigger_type_name: z
            .string()
            .meta({ description: 'Human readable name for the trigger type', readOnly: true })
            .exactOptional(),
          condition: z
            .string()
            .meta({
              description:
                'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
            })
            .exactOptional(),
          services: z
            .array(z.object({ id: z.string().exactOptional() }))
            .meta({
              description:
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
            })
            .exactOptional(),
          is_subscribed_to_all_services: z
            .boolean()
            .meta({
              description: 'Indicates that the Trigger should be associated with All Services',
            })
            .exactOptional(),
          permissions: z
            .object({
              restricted: z
                .boolean()
                .meta({
                  description:
                    'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                })
                .exactOptional(),
              team_id: z
                .string()
                .meta({
                  description:
                    'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            })
            .exactOptional(),
          is_disabled: z
            .boolean()
            .meta({
              description:
                'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
              deprecated: true,
            })
            .exactOptional(),
          incident_types: z
            .array(z.string())
            .meta({
              description:
                'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
            })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(z.object({ trigger: IncidentWorkflowTriggerSchema }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), service: z.object({ id: z.string().exactOptional() }) }))
  .output(z.object({ trigger: IncidentWorkflowTriggerSchema }))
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
  .input(z.object({ trigger_id: z.string(), service_id: z.string() }))
  .output(z.object({ trigger: IncidentWorkflowTriggerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
