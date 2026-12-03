import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CursorPaginationSchema,
  IncidentWorkflowActionSchema,
  IncidentWorkflowInstanceSchema,
  IncidentWorkflowSchema,
  IncidentWorkflowTriggerSchema,
  PaginationSchema,
} from '../components'

const t = initTRPC.create()

export const incidentWorkflowsRouter = t.router({
  getIncidentWorkflows: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflows: t.procedure
    .input(z.object({ incident_workflow: IncidentWorkflowSchema }))
    .output(z.object({ incident_workflow: IncidentWorkflowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ incident_workflow: IncidentWorkflowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentWorkflowsId: t.procedure
    .input(z.object({ id: z.string(), incident_workflow: IncidentWorkflowSchema }))
    .output(z.object({ incident_workflow: IncidentWorkflowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIncidentWorkflowsIdInstances: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsActions: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsActionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ action: IncidentWorkflowActionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsTriggers: t.procedure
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
        is_disabled: z.boolean().exactOptional(),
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
        limit: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflowsTriggers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsTriggersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ trigger: IncidentWorkflowTriggerSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentWorkflowsTriggersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsTriggersId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflowsTriggersIdServices: t.procedure
    .input(z.object({ id: z.string(), service: z.object({ id: z.string().exactOptional() }) }))
    .output(z.object({ trigger: IncidentWorkflowTriggerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsTriggersTriggerIdServicesServiceId: t.procedure
    .input(z.object({ trigger_id: z.string(), service_id: z.string() }))
    .output(z.object({ trigger: IncidentWorkflowTriggerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
