import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          integrations: v.pipe(
            v.array(ServiceNowIntegrationSchema),
            v.description('The list of ServiceNow enrichment integrations.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenow: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the integration.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('An optional description of the integration.'),
          ),
        ),
        cmdb_tables: v.pipe(
          v.pipe(v.array(ServiceNowTableInputSchema), v.minLength(1), v.maxLength(8)),
          v.description(
            'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ integration: ServiceNowIntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowIntegrationId: t.procedure
    .input(v.object({ integration_id: v.string() }))
    .output(v.partial(v.object({ integration: ServiceNowIntegrationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowIntegrationId: t.procedure
    .input(v.object({ integration_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowIntegrationIdTables: t.procedure
    .input(v.object({ integration_id: v.string(), cmdb_table: ServiceNowTableInputSchema }))
    .output(v.partial(v.object({ cmdb_table: ServiceNowTableSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: t.procedure
    .input(
      v.object({
        integration_id: v.string(),
        table_id: v.string(),
        cmdb_table: ServiceNowTableInputSchema,
      }),
    )
    .output(v.partial(v.object({ cmdb_table: ServiceNowTableSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: t.procedure
    .input(v.object({ integration_id: v.string(), table_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdEnable: t.procedure
    .input(v.object({ integration_id: v.string(), table_id: v.string() }))
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('The outcome of the enable operation.')),
          message: v.pipe(
            v.string(),
            v.description('A human-readable message describing the result.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdTest: t.procedure
    .input(v.object({ integration_id: v.string(), table_id: v.string() }))
    .output(
      v.partial(
        v.object({
          enrichment_data: v.pipe(
            v.array(v.record(v.string(), v.string())),
            v.description(
              'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowCredentials: t.procedure
    .input(v.object({ credentials: ServiceNowCredentialsInputSchema }))
    .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(v.object({ credentials_id: v.string() }))
    .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(v.object({ credentials_id: v.string(), credentials: ServiceNowCredentialsSchema }))
    .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(v.object({ credentials_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentQuery: t.procedure
    .input(
      v.object({
        schema_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the enrichment schema to query.'),
        ),
        query: v.pipe(
          v.pipe(
            v.array(
              v.object({
                field: v.pipe(v.string(), v.description('The query field name.')),
                value: v.pipe(v.string(), v.description('The value to match for this field.')),
              }),
            ),
            v.minLength(1),
            v.maxLength(3),
          ),
          v.description(
            'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          records: v.pipe(
            v.array(EnrichmentRecordSchema),
            v.description('The enrichment records matching the query.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemas: t.procedure
    .output(
      v.partial(
        v.object({
          schemas: v.pipe(
            v.array(EnrichmentSchemaSchema),
            v.description('The list of enrichment schemas.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentSchemas: t.procedure
    .input(
      v.object({
        filename: v.optional(v.string()),
        integration_type: v.optional(
          v.pipe(
            v.literal('CSV'),
            v.description(
              'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Display name of the enrichment schema.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('Description of this set of enrichment data.'),
          ),
        ),
        fields: v.pipe(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description(
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                  ),
                ),
                type: v.pipe(
                  v.picklist(['query', 'enriched']),
                  v.description(
                    'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                  ),
                ),
              }),
            ),
            v.minLength(2),
            v.maxLength(25),
          ),
          v.description(
            'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ schema: EnrichmentSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemasSchemaId: t.procedure
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ schema: EnrichmentSchemaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentSchemasSchemaId: t.procedure
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        schema: v.partial(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Display name of the enrichment schema.'),
            ),
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2048)),
              v.description('Description of this set of enrichment data.'),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ schema: EnrichmentSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentSchemasSchemaId: t.procedure
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ schema: EnrichmentSchemaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemasSchemaIdRecords: t.procedure
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          schema_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The schema the records belong to.'),
          ),
          records: v.pipe(
            v.array(EnrichmentRecordSchema),
            v.description('The page of enrichment records.'),
          ),
          next_cursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for fetching the next page, or `null` if there are no more pages.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentSchemasSchemaIdRecords: t.procedure
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        filename: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          upload_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the CSV upload operation.'),
          ),
          schema_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The schema the CSV data is being uploaded to.'),
          ),
          filename: v.pipe(
            v.nullable(v.string()),
            v.description('Original filename of the uploaded CSV file.'),
          ),
          size_bytes: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Size of the uploaded file in bytes.'),
          ),
          status: v.pipe(v.string(), v.description('Status of the upload operation.')),
          accepted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Timestamp when the upload was accepted.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentSchemasSchemaIdRecordsRecordId: t.procedure
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        record_id: v.string(),
      }),
    )
    .output(v.partial(v.object({ record: EnrichmentRecordSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichments: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          'include[]': v.array(v.literal('privileges')),
        }),
      ),
    )
    .output(EventEnrichmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentEventEnrichments: t.procedure
    .input(v.object({ event_enrichment: EventEnrichmentSchema }))
    .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsDefault: t.procedure
    .output(EventEnrichmentDefaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsDefault: t.procedure
    .input(v.partial(v.object({ default: v.nullable(EventEnrichmentReferenceSchema) })))
    .output(EventEnrichmentDefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsId: t.procedure
    .input(v.object({ id: v.string(), 'include[]': v.optional(v.array(v.literal('privileges'))) }))
    .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsId: t.procedure
    .input(v.object({ id: v.string(), event_enrichment: EventEnrichmentSchema }))
    .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentEventEnrichmentsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(
      v.object({
        id: v.string(),
        association_type: v.optional(v.picklist(['service', 'event_orchestration'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          associations: v.array(EventEnrichmentAssociationSchema),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          more: v.boolean(),
          total: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(v.object({ id: v.string(), associations: v.array(EventEnrichmentAssociationSchema) }))
    .output(v.partial(v.object({ status: v.literal('created') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(v.object({ id: v.string(), associations: v.array(EventEnrichmentAssociationSchema) }))
    .output(v.partial(v.object({ status: v.literal('ok') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsIdRules: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsIdRules: t.procedure
    .input(v.object({ id: v.string(), orchestration_path: EventEnrichmentOrchestrationPathSchema }))
    .output(v.partial(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
