import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          query: Schema.optionalKey(Schema.String),
          'include[]': Schema.optionalKey(Schema.Literals(['steps', 'team'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ incident_workflows: Schema.Array(IncidentWorkflowSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ incident_workflow: IncidentWorkflowSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_workflow: IncidentWorkflowSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_workflow: IncidentWorkflowSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentWorkflowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, incident_workflow: IncidentWorkflowSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_workflow: IncidentWorkflowSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflowsIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          incident_workflow_instance: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An identifier to help differentiate between workflow executions.',
                jsonSchemaExamples: ['P3SNKQS'],
              }),
            ),
            incident: Schema.optionalKey(
              Schema.Struct({
                id: Schema.String.annotate({ jsonSchemaExamples: ['Q1R2DLCB21K7NP'] }),
                type: Schema.optionalKey(Schema.Literal('incident_reference')),
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ incident_workflow_instance: IncidentWorkflowInstanceSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          keyword: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['slack'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CursorPaginationSchema
          const M1 = Schema.Struct({
            more: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Indicates if there are additional records to return',
                readOnly: true,
              }),
            ),
            actions: Schema.optionalKey(Schema.Array(IncidentWorkflowActionSchema)),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsActionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.optionalKey(IncidentWorkflowActionSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['P4RG7YW'] }),
          ),
          incident_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Q2LAR4ADCXC8IB'] }),
          ),
          service_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['P4RG7YW'] }),
          ),
          trigger_type: Schema.optionalKey(
            Schema.Literals(['manual', 'conditional', 'incident_type']),
          ),
          workflow_name_contains: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['High Priority'] }),
          ),
          is_disabled: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.optionalKey(
            Schema.Literals([
              'workflow_id',
              'workflow_id asc',
              'workflow_id desc',
              'workflow_name',
              'workflow_name asc',
              'workflow_name desc',
            ]),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CursorPaginationSchema
          const M1 = Schema.Struct({
            more: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Indicates if there are additional records to return',
                readOnly: true,
              }),
            ),
            triggers: Schema.optionalKey(Schema.Array(IncidentWorkflowTriggerSchema)),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflowsTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger: Schema.Unknown.check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.Literal('workflow_trigger')),
                  trigger_type: Schema.optionalKey(
                    Schema.Literals(['conditional', 'manual', 'incident_type']),
                  ),
                  condition: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
                    }),
                  ),
                  trigger_url: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                  incident_types: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
                    }),
                  ),
                  workflow: Schema.optionalKey(
                    Schema.Struct({ id: Schema.optionalKey(Schema.String) }).annotate({
                      description: 'Workflow to start when this trigger is invoked',
                    }),
                  ),
                  services: Schema.optionalKey(
                    Schema.Array(Schema.Struct({ id: Schema.optionalKey(Schema.String) })).annotate(
                      {
                        description:
                          'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
                      },
                    ),
                  ),
                  is_subscribed_to_all_services: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates that the Trigger should be associated with All Services',
                    }),
                  ),
                  permissions: Schema.optionalKey(
                    Schema.Struct({
                      restricted: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                        }),
                      ),
                      team_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
                    }),
                  ),
                  is_disabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
                      jsonSchemaDeprecated: true,
                    }),
                  ),
                }),
              )(input),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ trigger: IncidentWorkflowTriggerSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsTriggersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ trigger: Schema.optionalKey(IncidentWorkflowTriggerSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentWorkflowsTriggersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          trigger: Schema.Unknown.check(
            Schema.makeFilter((input) =>
              Schema.is(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.Literal('workflow_trigger')),
                  trigger_type_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Human readable name for the trigger type',
                      readOnly: true,
                    }),
                  ),
                  condition: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
                    }),
                  ),
                  services: Schema.optionalKey(
                    Schema.Array(Schema.Struct({ id: Schema.optionalKey(Schema.String) })).annotate(
                      {
                        description:
                          'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
                      },
                    ),
                  ),
                  is_subscribed_to_all_services: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates that the Trigger should be associated with All Services',
                    }),
                  ),
                  permissions: Schema.optionalKey(
                    Schema.Struct({
                      restricted: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                        }),
                      ),
                      team_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
                    }),
                  ),
                  is_disabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
                      jsonSchemaDeprecated: true,
                    }),
                  ),
                  incident_types: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
                    }),
                  ),
                }),
              )(input),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ trigger: IncidentWorkflowTriggerSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsTriggersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflowsTriggersIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          service: Schema.Struct({ id: Schema.optionalKey(Schema.String) }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ trigger: IncidentWorkflowTriggerSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsTriggersTriggerIdServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ trigger_id: Schema.String, service_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ trigger: IncidentWorkflowTriggerSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
