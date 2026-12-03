import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        integrations: z
          .array(ServiceNowIntegrationSchema)
          .meta({ description: 'The list of ServiceNow enrichment integrations.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenow: t.procedure
    .input(
      z.object({
        name: z.string().max(100).meta({ description: 'The name of the integration.' }),
        description: z
          .string()
          .max(500)
          .meta({ description: 'An optional description of the integration.' })
          .exactOptional(),
        cmdb_tables: z
          .array(ServiceNowTableInputSchema)
          .min(1)
          .max(8)
          .meta({
            description:
              'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          }),
      }),
    )
    .output(z.object({ integration: ServiceNowIntegrationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowIntegrationId: t.procedure
    .input(z.object({ integration_id: z.string() }))
    .output(z.object({ integration: ServiceNowIntegrationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowIntegrationId: t.procedure
    .input(z.object({ integration_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowIntegrationIdTables: t.procedure
    .input(z.object({ integration_id: z.string(), cmdb_table: ServiceNowTableInputSchema }))
    .output(z.object({ cmdb_table: ServiceNowTableSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: t.procedure
    .input(
      z.object({
        integration_id: z.string(),
        table_id: z.string(),
        cmdb_table: ServiceNowTableInputSchema,
      }),
    )
    .output(z.object({ cmdb_table: ServiceNowTableSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: t.procedure
    .input(z.object({ integration_id: z.string(), table_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdEnable: t.procedure
    .input(z.object({ integration_id: z.string(), table_id: z.string() }))
    .output(
      z.object({
        status: z
          .string()
          .meta({ description: 'The outcome of the enable operation.' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'A human-readable message describing the result.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdTest: t.procedure
    .input(z.object({ integration_id: z.string(), table_id: z.string() }))
    .output(
      z.object({
        enrichment_data: z
          .array(z.record(z.string(), z.string()))
          .meta({
            description:
              'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentIntegrationsServicenowCredentials: t.procedure
    .input(z.object({ credentials: ServiceNowCredentialsInputSchema }))
    .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(z.object({ credentials_id: z.string() }))
    .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(z.object({ credentials_id: z.string(), credentials: ServiceNowCredentialsSchema }))
    .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentIntegrationsServicenowCredentialsCredentialsId: t.procedure
    .input(z.object({ credentials_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentQuery: t.procedure
    .input(
      z.object({
        schema_id: z.uuid().meta({ description: 'The ID of the enrichment schema to query.' }),
        query: z
          .array(
            z.object({
              field: z.string().meta({ description: 'The query field name.' }),
              value: z.string().meta({ description: 'The value to match for this field.' }),
            }),
          )
          .min(1)
          .max(3)
          .meta({
            description:
              'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          }),
      }),
    )
    .output(
      z.object({
        records: z
          .array(EnrichmentRecordSchema)
          .meta({ description: 'The enrichment records matching the query.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemas: t.procedure
    .output(
      z.object({
        schemas: z
          .array(EnrichmentSchemaSchema)
          .meta({ description: 'The list of enrichment schemas.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentSchemas: t.procedure
    .input(
      z.object({
        filename: z.string().exactOptional(),
        integration_type: z
          .literal('CSV')
          .meta({
            description:
              'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
          })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Display name of the enrichment schema.' }),
        description: z
          .string()
          .max(2048)
          .meta({ description: 'Description of this set of enrichment data.' })
          .exactOptional(),
        fields: z
          .array(
            z.object({
              name: z
                .string()
                .max(256)
                .meta({
                  description:
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                }),
              type: z
                .enum(['query', 'enriched'])
                .meta({
                  description:
                    'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                }),
            }),
          )
          .min(2)
          .max(25)
          .meta({
            description:
              'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          }),
      }),
    )
    .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemasSchemaId: t.procedure
    .input(z.object({ schema_id: z.uuid() }))
    .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentSchemasSchemaId: t.procedure
    .input(
      z.object({
        schema_id: z.uuid(),
        schema: z.object({
          name: z
            .string()
            .max(50)
            .meta({ description: 'Display name of the enrichment schema.' })
            .exactOptional(),
          description: z
            .string()
            .max(2048)
            .meta({ description: 'Description of this set of enrichment data.' })
            .exactOptional(),
        }),
      }),
    )
    .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentSchemasSchemaId: t.procedure
    .input(z.object({ schema_id: z.uuid() }))
    .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentSchemasSchemaIdRecords: t.procedure
    .input(
      z.object({
        schema_id: z.uuid(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        schema_id: z
          .uuid()
          .meta({ description: 'The schema the records belong to.' })
          .exactOptional(),
        records: z
          .array(EnrichmentRecordSchema)
          .meta({ description: 'The page of enrichment records.' })
          .exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor for fetching the next page, or `null` if there are no more pages.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentSchemasSchemaIdRecords: t.procedure
    .input(z.object({ schema_id: z.uuid(), filename: z.string().exactOptional() }))
    .output(
      z.object({
        upload_id: z
          .uuid()
          .meta({ description: 'Unique identifier for the CSV upload operation.' })
          .exactOptional(),
        schema_id: z
          .uuid()
          .meta({ description: 'The schema the CSV data is being uploaded to.' })
          .exactOptional(),
        filename: z
          .string()
          .nullable()
          .meta({ description: 'Original filename of the uploaded CSV file.' })
          .exactOptional(),
        size_bytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Size of the uploaded file in bytes.' })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of the upload operation.' }).exactOptional(),
        accepted_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the upload was accepted.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentSchemasSchemaIdRecordsRecordId: t.procedure
    .input(z.object({ schema_id: z.uuid(), record_id: z.string() }))
    .output(z.object({ record: EnrichmentRecordSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichments: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        'include[]': z.array(z.literal('privileges')).exactOptional(),
      }),
    )
    .output(EventEnrichmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentEventEnrichments: t.procedure
    .input(z.object({ event_enrichment: EventEnrichmentSchema }))
    .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsDefault: t.procedure
    .output(EventEnrichmentDefaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsDefault: t.procedure
    .input(z.object({ default: EventEnrichmentReferenceSchema.nullable().exactOptional() }))
    .output(EventEnrichmentDefaultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsId: t.procedure
    .input(
      z.object({ id: z.string(), 'include[]': z.array(z.literal('privileges')).exactOptional() }),
    )
    .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsId: t.procedure
    .input(z.object({ id: z.string(), event_enrichment: EventEnrichmentSchema }))
    .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentEventEnrichmentsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(
      z.object({
        id: z.string(),
        association_type: z.enum(['service', 'event_orchestration']).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        associations: z.array(EventEnrichmentAssociationSchema).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        more: z.boolean().exactOptional(),
        total: z.int().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(z.object({ id: z.string(), associations: z.array(EventEnrichmentAssociationSchema) }))
    .output(z.object({ status: z.literal('created').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichmentEventEnrichmentsIdAssociations: t.procedure
    .input(z.object({ id: z.string(), associations: z.array(EventEnrichmentAssociationSchema) }))
    .output(z.object({ status: z.literal('ok').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichmentEventEnrichmentsIdRules: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichmentEventEnrichmentsIdRules: t.procedure
    .input(z.object({ id: z.string(), orchestration_path: EventEnrichmentOrchestrationPathSchema }))
    .output(
      z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
