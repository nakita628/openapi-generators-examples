import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EnrichmentRecordSchema,
  EnrichmentSchemaSchema,
  EventEnrichmentAssociationSchema,
  EventEnrichmentDefaultSchema,
  EventEnrichmentOrchestrationPathSchema,
  EventEnrichmentReferenceSchema,
  EventEnrichmentSchema,
  EventEnrichmentsSchema,
  ServiceNowCredentialsInputSchema,
  ServiceNowCredentialsSchema,
  ServiceNowIntegrationSchema,
  ServiceNowTableInputSchema,
  ServiceNowTableSchema,
} from '../components'

const t = initTRPC.create()

export const enrichmentRouter = t.router({
  getEnrichmentIntegrationsServicenow: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrations: Schema.optionalKey(
            Schema.Array(ServiceNowIntegrationSchema).annotate({
              description: 'The list of ServiceNow enrichment integrations.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The name of the integration.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'An optional description of the integration.' }),
          ),
          cmdb_tables: Schema.Array(ServiceNowTableInputSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(8))
            .annotate({
              description:
                'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration: Schema.optionalKey(ServiceNowIntegrationSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowIntegrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration: Schema.optionalKey(ServiceNowIntegrationSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowIntegrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowIntegrationIdTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, cmdb_table: ServiceNowTableInputSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cmdb_table: Schema.optionalKey(ServiceNowTableSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration_id: Schema.String,
          table_id: Schema.String,
          cmdb_table: ServiceNowTableInputSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cmdb_table: Schema.optionalKey(ServiceNowTableSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, table_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, table_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'The outcome of the enable operation.' }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A human-readable message describing the result.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, table_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enrichment_data: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ credentials: ServiceNowCredentialsInputSchema })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ credentials: Schema.optionalKey(ServiceNowCredentialsSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ credentials_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ credentials: Schema.optionalKey(ServiceNowCredentialsSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ credentials_id: Schema.String, credentials: ServiceNowCredentialsSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ credentials: Schema.optionalKey(ServiceNowCredentialsSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ credentials_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the enrichment schema to query.',
          }),
          query: Schema.Array(
            Schema.Struct({
              field: Schema.String.annotate({ description: 'The query field name.' }),
              value: Schema.String.annotate({ description: 'The value to match for this field.' }),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(3))
            .annotate({
              description:
                'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          records: Schema.optionalKey(
            Schema.Array(EnrichmentRecordSchema).annotate({
              description: 'The enrichment records matching the query.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemas: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemas: Schema.optionalKey(
            Schema.Array(EnrichmentSchemaSchema).annotate({
              description: 'The list of enrichment schemas.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.optionalKey(Schema.String),
          integration_type: Schema.optionalKey(
            Schema.Literal('CSV').annotate({
              description:
                'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Display name of the enrichment schema.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'Description of this set of enrichment data.' }),
          ),
          fields: Schema.Array(
            Schema.Struct({
              name: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({
                description:
                  'The name of the field. Must be unique within the schema (case-insensitive).',
              }),
              type: Schema.Literals(['query', 'enriched']).annotate({
                description:
                  'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
              }),
            }),
          )
            .check(Schema.isMinLength(2), Schema.isMaxLength(25))
            .annotate({
              description:
                'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemasSchemaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ schema_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentSchemasSchemaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_id: Schema.String.check(Schema.isUUID()),
          schema: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Display name of the enrichment schema.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ).annotate({ description: 'Description of this set of enrichment data.' }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentSchemasSchemaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ schema_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ schema: Schema.optionalKey(EnrichmentSchemaSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemasSchemaIdRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_id: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The schema the records belong to.',
            }),
          ),
          records: Schema.optionalKey(
            Schema.Array(EnrichmentRecordSchema).annotate({
              description: 'The page of enrichment records.',
            }),
          ),
          next_cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for fetching the next page, or `null` if there are no more pages.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentSchemasSchemaIdRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_id: Schema.String.check(Schema.isUUID()),
          filename: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier for the CSV upload operation.',
            }),
          ),
          schema_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The schema the CSV data is being uploaded to.',
            }),
          ),
          filename: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Original filename of the uploaded CSV file.',
            }),
          ),
          size_bytes: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Size of the uploaded file in bytes.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of the upload operation.' }),
          ),
          accepted_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Timestamp when the upload was accepted.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentSchemasSchemaIdRecordsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema_id: Schema.String.check(Schema.isUUID()),
          record_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ record: Schema.optionalKey(EnrichmentRecordSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'include[]': Schema.optionalKey(Schema.Array(Schema.Literal('privileges'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventEnrichmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentEventEnrichments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_enrichment: EventEnrichmentSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_enrichment: Schema.optionalKey(EventEnrichmentSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsDefault: t.procedure
    .output(Schema.toStandardSchemaV1(EventEnrichmentDefaultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.optionalKey(Schema.NullOr(EventEnrichmentReferenceSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventEnrichmentDefaultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'include[]': Schema.optionalKey(Schema.Array(Schema.Literal('privileges'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_enrichment: Schema.optionalKey(EventEnrichmentSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, event_enrichment: EventEnrichmentSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_enrichment: Schema.optionalKey(EventEnrichmentSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentEventEnrichmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          association_type: Schema.optionalKey(Schema.Literals(['service', 'event_orchestration'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associations: Schema.optionalKey(Schema.Array(EventEnrichmentAssociationSchema)),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          more: Schema.optionalKey(Schema.Boolean),
          total: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          associations: Schema.Array(EventEnrichmentAssociationSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literal('created')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          associations: Schema.Array(EventEnrichmentAssociationSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literal('ok')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsIdRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orchestration_path: Schema.optionalKey(EventEnrichmentOrchestrationPathSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          orchestration_path: EventEnrichmentOrchestrationPathSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orchestration_path: Schema.optionalKey(EventEnrichmentOrchestrationPathSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
