import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflows: t.procedure
    .input(v.object({ incident_workflow: IncidentWorkflowSchema }))
    .output(v.object({ incident_workflow: IncidentWorkflowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ incident_workflow: IncidentWorkflowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentWorkflowsId: t.procedure
    .input(v.object({ id: v.string(), incident_workflow: IncidentWorkflowSchema }))
    .output(v.object({ incident_workflow: IncidentWorkflowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIncidentWorkflowsIdInstances: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsActions: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
          keyword: v.pipe(v.string(), v.metadata({ examples: ['slack'] })),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsActionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ action: IncidentWorkflowActionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsTriggers: t.procedure
    .input(
      v.partial(
        v.object({
          workflow_id: v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] })),
          incident_id: v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] })),
          service_id: v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] })),
          trigger_type: v.picklist(['manual', 'conditional', 'incident_type']),
          workflow_name_contains: v.pipe(v.string(), v.metadata({ examples: ['High Priority'] })),
          is_disabled: v.boolean(),
          sort_by: v.picklist([
            'workflow_id',
            'workflow_id asc',
            'workflow_id desc',
            'workflow_name',
            'workflow_name asc',
            'workflow_name desc',
          ]),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflowsTriggers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsTriggersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ trigger: IncidentWorkflowTriggerSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentWorkflowsTriggersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsTriggersId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflowsTriggersIdServices: t.procedure
    .input(v.object({ id: v.string(), service: v.partial(v.object({ id: v.string() })) }))
    .output(v.object({ trigger: IncidentWorkflowTriggerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsTriggersTriggerIdServicesServiceId: t.procedure
    .input(v.object({ trigger_id: v.string(), service_id: v.string() }))
    .output(v.object({ trigger: IncidentWorkflowTriggerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
