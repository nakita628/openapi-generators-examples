import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  FeatureEnablementSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationGlobalSchema,
  OrchestrationIntegrationSchema,
  OrchestrationRouterSchema,
  OrchestrationSchema,
  OrchestrationUnroutedSchema,
  OrchestrationWarningIneligibleSchema,
  OrchestrationWarningInvalidDataSchema,
  PaginationSchema,
  ServiceOrchestrationSchema,
} from '../components'

const t = initTRPC.create()

export const eventOrchestrationsRouter = t.router({
  getEventOrchestrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort_by: Schema.Literals([
            'name:asc',
            'name:desc',
            'routes:asc',
            'routes:desc',
            'created_at:asc',
            'created_at:desc',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('name:asc'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({
            orchestrations: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the Orchestration.',
                      readOnly: true,
                    }),
                  ),
                  self: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      {
                        description: 'The API show URL at which the object is accessible',
                        readOnly: true,
                      },
                    ),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Name of the Orchestration.' }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "A description of this Orchestration's purpose.",
                    }),
                  ),
                  team: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A string that determines the schema of the object',
                          readOnly: true,
                        }),
                      ),
                      self: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'The API show URL at which the object is accessible',
                          readOnly: true,
                        }),
                      ),
                    }).annotate({
                      description:
                        'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
                    }),
                  ),
                  routes: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of different Service Orchestration being routed to',
                      readOnly: true,
                    }),
                  ),
                  created_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'The date the Orchestration was created at.',
                      readOnly: true,
                    }),
                  ),
                  created_by: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A string that determines the schema of the object',
                          readOnly: true,
                        }),
                      ),
                      self: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'The API show URL at which the object is accessible',
                          readOnly: true,
                        }),
                      ),
                    }).annotate({
                      description: 'Reference to the user that has created the Orchestration.',
                      readOnly: true,
                    }),
                  ),
                  updated_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'The date the Orchestration was last updated.',
                      readOnly: true,
                    }),
                  ),
                  updated_by: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A string that determines the schema of the object',
                          readOnly: true,
                        }),
                      ),
                      self: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'The API show URL at which the object is accessible',
                          readOnly: true,
                        }),
                      ),
                    }).annotate({
                      description: 'Reference to the user that has updated the Orchestration last.',
                      readOnly: true,
                    }),
                  ),
                  version: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Version of the Orchestration.',
                      readOnly: true,
                    }),
                  ),
                }),
              ),
            ),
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
  postEventOrchestrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orchestration: OrchestrationSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orchestration: Schema.optionalKey(OrchestrationSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orchestration: Schema.optionalKey(OrchestrationSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, orchestration: OrchestrationSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orchestration: Schema.optionalKey(OrchestrationSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdIntegrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrations: Schema.optionalKey(Schema.Array(OrchestrationIntegrationSchema)),
          total: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          integration: Schema.Struct({
            label: Schema.String.annotate({ description: 'Name of the Integration.' }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration: Schema.optionalKey(OrchestrationIntegrationSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, integration_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration: Schema.optionalKey(OrchestrationIntegrationSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          integration_id: Schema.String,
          integration: Schema.Struct({
            label: Schema.String.annotate({ description: 'Name of the Integration.' }),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration: Schema.optionalKey(OrchestrationIntegrationSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdIntegrationsIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, integration_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdIntegrationsMigration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          source_id: Schema.String.annotate({
            description:
              "The ID of the Event Orchestration you'll be moving the Integration away from",
          }),
          source_type: Schema.Literal('orchestration').annotate({
            description: 'The type of of the `source_id` object',
          }),
          integration_id: Schema.String.annotate({
            description: "The ID of the Integration you'll be moving",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrations: Schema.optionalKey(Schema.Array(OrchestrationIntegrationSchema)),
          total: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdGlobal: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrchestrationGlobalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdGlobal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: OrchestrationGlobalSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = OrchestrationGlobalSchema
          const M1 = Schema.Struct({
            warnings: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  OrchestrationWarningIneligibleSchema,
                  OrchestrationWarningInvalidDataSchema,
                ]),
              ),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdRouter: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrchestrationRouterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdRouter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: OrchestrationRouterSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = OrchestrationRouterSchema
          const M1 = Schema.Struct({
            warnings: Schema.optionalKey(
              Schema.Array(Schema.Union([OrchestrationWarningIneligibleSchema])).annotate({
                description:
                  'List of applicable warnings messages for each rule using a feature not available on your account plan.',
              }),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdUnrouted: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrchestrationUnroutedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdUnrouted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: OrchestrationUnroutedSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = OrchestrationUnroutedSchema
          const M1 = Schema.Struct({
            warnings: Schema.optionalKey(
              Schema.Array(Schema.Union([OrchestrationWarningIneligibleSchema])).annotate({
                description:
                  'List of applicable warnings messages for each rule using a feature not available on your account plan.',
              }),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          'include[]': Schema.optionalKey(Schema.Literal('migrated_metadata')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceOrchestrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, body: ServiceOrchestrationSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ServiceOrchestrationSchema
          const M1 = Schema.Struct({
            warnings: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  OrchestrationWarningIneligibleSchema,
                  OrchestrationWarningInvalidDataSchema,
                ]),
              ),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdActive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the service orchestration.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          body: Schema.suspend(
            () => OrchestrationPathServiceActiveResponseContentApplication1jsonSchemaResponse,
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the service orchestration.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_variables: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                OrchestrationCacheVariableRecentValueSchema,
                OrchestrationCacheVariableTriggerEventCountSchema,
                OrchestrationCacheVariableExternalDataSchema,
              ]),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsIdCacheVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cache_variable: Schema.Union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_variable: Schema.optionalKey(
            Schema.Union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, cache_variable_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_variable: Schema.optionalKey(
            Schema.Union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cache_variable_id: Schema.String,
          cache_variable: Schema.Union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_variable: Schema.optionalKey(
            Schema.Union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, cache_variable_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, cache_variable_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            cache_variable_data: Schema.String.annotate({
              description:
                'The string value to set on an external data cache variable configured with `data_type: string`.',
              jsonSchemaExamples: ['Hello World!'],
            }),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              }),
            ),
          }),
          Schema.Struct({
            cache_variable_data: Schema.Number.annotate({
              description:
                'The number value to set on an external data cache variable configured with `data_type: number`.',
              jsonSchemaExamples: [45.678],
            }),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              }),
            ),
          }),
          Schema.Struct({
            cache_variable_data: Schema.Boolean.annotate({
              description:
                'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
              jsonSchemaExamples: [true],
            }),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              }),
            ),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cache_variable_id: Schema.String,
          body: Schema.Union([
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
            ),
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
            ),
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
            ),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, cache_variable_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_variables: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                OrchestrationCacheVariableRecentValueSchema,
                OrchestrationCacheVariableTriggerEventCountSchema,
                OrchestrationCacheVariableExternalDataSchema,
              ]),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventOrchestrationsServicesServiceIdCacheVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          cache_variable: Schema.Union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_variable: Schema.optionalKey(
            Schema.Union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, cache_variable_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_variable: Schema.optionalKey(
            Schema.Union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          cache_variable_id: Schema.String,
          cache_variable: Schema.Union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_variable: Schema.optionalKey(
            Schema.Union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, cache_variable_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, cache_variable_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            cache_variable_data: Schema.String.annotate({
              description:
                'The string value to set on an external data cache variable configured with `data_type: string`.',
              jsonSchemaExamples: ['Hello World!'],
            }),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              }),
            ),
          }),
          Schema.Struct({
            cache_variable_data: Schema.Number.annotate({
              description:
                'The number value to set on an external data cache variable configured with `data_type: number`.',
              jsonSchemaExamples: [45.678],
            }),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              }),
            ),
          }),
          Schema.Struct({
            cache_variable_data: Schema.Boolean.annotate({
              description:
                'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
              jsonSchemaExamples: [true],
            }),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The date/time the cache variable data was last updated.',
                readOnly: true,
              }),
            ),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          cache_variable_id: Schema.String,
          body: Schema.Union([
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf0Response,
            ),
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf1Response,
            ),
            Schema.suspend(
              () =>
                OrchestrationCacheVariableGetDataResponseContentApplication1jsonSchemaOneOf2Response,
            ),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, cache_variable_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventOrchestrationsIdEnablements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enablements: Schema.optionalKey(
            Schema.Array(FeatureEnablementSchema).annotate({
              description: 'Array of feature enablement settings.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventOrchestrationsIdEnablementsFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          feature_name: Schema.Literal('aiops'),
          enablement: FeatureEnablementSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ enablement: Schema.optionalKey(FeatureEnablementSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
