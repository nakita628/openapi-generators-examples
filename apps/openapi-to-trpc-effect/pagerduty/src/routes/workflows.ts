import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CursorPaginationSchema,
  WorkflowIntegrationConnectionSchema,
  WorkflowIntegrationSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflowsIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          include_deprecated: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CursorPaginationSchema
          const M1 = Schema.Struct({
            integrations: Schema.Array(WorkflowIntegrationSchema),
            limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            next_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  getWorkflowsIntegrationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowIntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PagerDuty'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CursorPaginationSchema
          const M1 = Schema.Struct({
            connections: Schema.Array(WorkflowIntegrationConnectionSchema),
            limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            next_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  getWorkflowsIntegrationsIntegrationIdConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration_id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PagerDuty'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CursorPaginationSchema
          const M1 = Schema.Struct({
            connections: Schema.Array(WorkflowIntegrationConnectionSchema),
            limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            next_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  postWorkflowsIntegrationsIntegrationIdConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration_id: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the connection', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
          ),
          name: Schema.String.annotate({ description: 'The name given to the connection' }),
          service_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of the service that this connection is associated with',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the external system that this connection is used to connect to',
            }),
          ),
          external_id_label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The label of the external system that this connection is used to connect to',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'The scopes that this connection has access to',
              }),
            ),
          ),
          is_default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this connection is the default connection for this integration',
            }),
          ),
          health: Schema.optionalKey(
            Schema.Struct({
              is_healthy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the connection is healthy',
                  readOnly: true,
                }),
              ),
              health_message: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A message describing the health of the connection',
                  readOnly: true,
                }),
              ),
              last_checked_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The timestamp of the last health check',
                  readOnly: true,
                }),
              ),
            }).annotate({ readOnly: true }),
          ),
          configuration: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            }),
          ),
          secrets: Schema.Struct({}).annotate({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
          teams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                team_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the team' }),
                ),
                type: Schema.optionalKey(Schema.Literal('team_reference')),
              }),
            ).annotate({
              description: 'The teams whose managers are allowed to use or edit this connection',
            }),
          ),
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                app_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the app' }),
                ),
                type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
              }),
            ).annotate({ description: 'The app IDs for this connection' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowIntegrationConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowIntegrationConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration_id: Schema.String,
          id: Schema.String,
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
          ),
          name: Schema.String.annotate({ description: 'The name given to the connection' }),
          service_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of the service that this connection is associated with',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the external system that this connection is used to connect to',
            }),
          ),
          external_id_label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The label of the external system that this connection is used to connect to',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'The scopes that this connection has access to',
              }),
            ),
          ),
          is_default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this connection is the default connection for this integration',
            }),
          ),
          health: Schema.optionalKey(
            Schema.Struct({
              is_healthy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the connection is healthy',
                  readOnly: true,
                }),
              ),
              health_message: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A message describing the health of the connection',
                  readOnly: true,
                }),
              ),
              last_checked_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The timestamp of the last health check',
                  readOnly: true,
                }),
              ),
            }).annotate({ readOnly: true }),
          ),
          configuration: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            }),
          ),
          secrets: Schema.Struct({}).annotate({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
          teams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                team_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the team' }),
                ),
                type: Schema.optionalKey(Schema.Literal('team_reference')),
              }),
            ).annotate({
              description: 'The teams whose managers are allowed to use or edit this connection',
            }),
          ),
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                app_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the app' }),
                ),
                type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
              }),
            ).annotate({ description: 'The app IDs for this connection' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowIntegrationConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
