import { os } from '@orpc/server'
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

export const getEnrichmentIntegrationsServicenow = os
  .route({
    method: 'GET',
    path: '/enrichment/integrations/servicenow',
    tags: ['Enrichment Integrations'],
    summary: 'List ServiceNow integrations',
    description:
      'Lists the ServiceNow enrichment integrations for the account, including their CMDB tables, field mappings, and credentials. Because only one integration is allowed per account, this returns at most one integration.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
    successDescription:
      'The list of ServiceNow enrichment integrations for the account. Returns at most one integration due to product limits.',
  })
  .output(
    z.object({
      integrations: z
        .array(ServiceNowIntegrationSchema)
        .meta({ description: 'The list of ServiceNow enrichment integrations.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentIntegrationsServicenow = os
  .route({
    method: 'POST',
    path: '/enrichment/integrations/servicenow',
    tags: ['Enrichment Integrations'],
    summary: 'Create a ServiceNow integration',
    description:
      'Creates a ServiceNow enrichment integration with one or more CMDB table configurations. Only one integration is allowed per account. Each CMDB table must define between 2 and 20 field mappings, and an integration may contain at most 8 tables. Credentials are managed separately through the credentials endpoints.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successStatus: 201,
    successDescription: 'The ServiceNow enrichment integration was created successfully.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentIntegrationsServicenowIntegrationId = os
  .route({
    method: 'GET',
    path: '/enrichment/integrations/servicenow/{integration_id}',
    tags: ['Enrichment Integrations'],
    summary: 'Get a ServiceNow integration',
    description:
      'Retrieves a single ServiceNow enrichment integration by ID, including its CMDB tables, field mappings, the current sync status of each table, and credentials.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
    successDescription:
      'The requested ServiceNow enrichment integration, including its CMDB tables, field mappings, and credentials.',
  })
  .input(z.object({ integration_id: z.string() }))
  .output(z.object({ integration: ServiceNowIntegrationSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnrichmentIntegrationsServicenowIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/enrichment/integrations/servicenow/{integration_id}',
    tags: ['Enrichment Integrations'],
    summary: 'Delete a ServiceNow integration',
    description:
      'Deletes a ServiceNow enrichment integration, including all of its CMDB table configurations and their generated enrichment schemas, and disables any associated data synchronization.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successStatus: 204,
    successDescription: 'The ServiceNow integration was deleted successfully.',
  })
  .input(z.object({ integration_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentIntegrationsServicenowIntegrationIdTables = os
  .route({
    method: 'POST',
    path: '/enrichment/integrations/servicenow/{integration_id}/tables',
    tags: ['Enrichment Integrations'],
    summary: 'Add a CMDB table',
    description:
      'Adds a new ServiceNow CMDB table configuration to an existing integration. An integration may contain at most 8 tables. New tables are created with `status: disabled`; enable synchronization separately once the configuration has been validated.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successStatus: 201,
    successDescription: 'The CMDB table was added to the integration successfully.',
  })
  .input(z.object({ integration_id: z.string(), cmdb_table: ServiceNowTableInputSchema }))
  .output(z.object({ cmdb_table: ServiceNowTableSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnrichmentIntegrationsServicenowIntegrationIdTablesTableId = os
  .route({
    method: 'PUT',
    path: '/enrichment/integrations/servicenow/{integration_id}/tables/{table_id}',
    tags: ['Enrichment Integrations'],
    summary: 'Update a CMDB table',
    description:
      'Replaces a ServiceNow CMDB table configuration. This is a full replacement — all fields, including `ci_table_name` and the complete `field_mappings` list, must be provided. A table can only be updated while its synchronization is disabled and before its initial backfill has started.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successDescription: 'The CMDB table configuration was updated successfully.',
  })
  .input(
    z.object({
      integration_id: z.string(),
      table_id: z.string(),
      cmdb_table: ServiceNowTableInputSchema,
    }),
  )
  .output(z.object({ cmdb_table: ServiceNowTableSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnrichmentIntegrationsServicenowIntegrationIdTablesTableId = os
  .route({
    method: 'DELETE',
    path: '/enrichment/integrations/servicenow/{integration_id}/tables/{table_id}',
    tags: ['Enrichment Integrations'],
    summary: 'Remove a CMDB table',
    description:
      "Removes a ServiceNow CMDB table configuration from an integration. The table's generated enrichment schema is removed and its data synchronization is disabled.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
    successStatus: 204,
    successDescription: 'The CMDB table was removed successfully.',
  })
  .input(z.object({ integration_id: z.string(), table_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdEnable = os
  .route({
    method: 'POST',
    path: '/enrichment/integrations/servicenow/{integration_id}/tables/{table_id}/enable',
    tags: ['Enrichment Integrations'],
    summary: 'Enable CMDB table sync',
    description:
      "Enables data synchronization for a ServiceNow CMDB table configuration. Once enabled, the table's enrichment schema is populated with CI data from ServiceNow and kept up to date with periodic syncs. This operation is idempotent — enabling an already-enabled table succeeds.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
    successDescription:
      'Data synchronization was enabled for the CMDB table. This operation is idempotent — enabling an already-enabled table succeeds.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdTest = os
  .route({
    method: 'GET',
    path: '/enrichment/integrations/servicenow/{integration_id}/tables/{table_id}/test',
    tags: ['Enrichment Integrations'],
    summary: 'Test a CMDB table',
    description:
      'Validates a ServiceNow CMDB table configuration by running a live query against ServiceNow and returning up to 10 sample records. Use this before enabling synchronization to confirm that the credentials, table name, query filter, and mapped fields are correct. Records are returned keyed by ServiceNow field name.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
    successDescription:
      'Up to 10 sample records returned from a live query against ServiceNow. The records are keyed by ServiceNow field name (not the mapped `event_field` names), so you can verify that the correct ServiceNow fields are configured.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentIntegrationsServicenowCredentials = os
  .route({
    method: 'POST',
    path: '/enrichment/integrations/servicenow/credentials',
    tags: ['Enrichment Integrations'],
    summary: 'Create ServiceNow credentials',
    description:
      "Creates the ServiceNow API credentials used to authenticate synchronization and test requests. Only one credential set is allowed per account, and it is shared across the account's ServiceNow integration. The password is never returned in responses.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
    successStatus: 201,
    successDescription:
      'The ServiceNow credentials were created successfully. The password is never returned.',
  })
  .input(z.object({ credentials: ServiceNowCredentialsInputSchema }))
  .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentIntegrationsServicenowCredentialsCredentialsId = os
  .route({
    method: 'GET',
    path: '/enrichment/integrations/servicenow/credentials/{credentials_id}',
    tags: ['Enrichment Integrations'],
    summary: 'Get ServiceNow credentials',
    description:
      'Retrieves the ServiceNow credentials by ID. The password is never returned.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
    successDescription: 'The requested ServiceNow credentials. The password is never returned.',
  })
  .input(z.object({ credentials_id: z.string() }))
  .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnrichmentIntegrationsServicenowCredentialsCredentialsId = os
  .route({
    method: 'PUT',
    path: '/enrichment/integrations/servicenow/credentials/{credentials_id}',
    tags: ['Enrichment Integrations'],
    summary: 'Update ServiceNow credentials',
    description:
      'Updates the ServiceNow credentials. Supports partial updates — only the fields provided in the request are changed. If a password is provided, it replaces the stored password. The password is never returned.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successDescription:
      'The ServiceNow credentials were updated successfully. The password is never returned.',
  })
  .input(z.object({ credentials_id: z.string(), credentials: ServiceNowCredentialsSchema }))
  .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnrichmentIntegrationsServicenowCredentialsCredentialsId = os
  .route({
    method: 'DELETE',
    path: '/enrichment/integrations/servicenow/credentials/{credentials_id}',
    tags: ['Enrichment Integrations'],
    summary: 'Delete ServiceNow credentials',
    description:
      'Deletes the ServiceNow credentials. Credentials cannot be deleted while they are associated with an existing ServiceNow integration; delete the integration first.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successStatus: 204,
    successDescription: 'The ServiceNow credentials were deleted successfully.',
  })
  .input(z.object({ credentials_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentQuery = os
  .route({
    method: 'POST',
    path: '/enrichment/query',
    tags: ['Enrichment Schemas'],
    summary: 'Query enrichment data',
    description:
      'Query an enrichment schema for records matching a set of field values. Supply up to 3 query fields; all must match. Returns at most one record for standard schemas, or multiple records for schemas that use a discriminator field.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
    successDescription:
      'The enrichment records matching the query. Returns 0-1 records for standard schemas, or 0-N records for schemas that use a discriminator field.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentSchemas = os
  .route({
    method: 'GET',
    path: '/enrichment/schemas',
    tags: ['Enrichment Schemas'],
    summary: 'List enrichment schemas',
    description:
      'Lists all enrichment schemas for the account.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
    successDescription: 'The list of enrichment schemas for the account.',
  })
  .output(
    z.object({
      schemas: z
        .array(EnrichmentSchemaSchema)
        .meta({ description: 'The list of enrichment schemas.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentSchemas = os
  .route({
    method: 'POST',
    path: '/enrichment/schemas',
    tags: ['Enrichment Schemas'],
    summary: 'Create an enrichment schema',
    description:
      "Creates an enrichment schema. Provide a JSON body to define the schema explicitly (returns `201`), or upload a CSV file as `multipart/form-data` or `text/csv` to auto-generate a schema from the file's columns — the first column becomes a query field and the rest become enriched fields (returns `202` once the file is accepted for processing). A schema must include 1-3 query fields and at least one enriched field, up to 25 fields total, with unique (case-insensitive) field names. Schemas created through the API are always `CSV`, and an account may have at most 25 CSV schemas. CSV uploads are limited to 10 MB.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
    successStatus: 201,
    successDescription: 'The enrichment schema was created successfully.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentSchemasSchemaId = os
  .route({
    method: 'GET',
    path: '/enrichment/schemas/{schema_id}',
    tags: ['Enrichment Schemas'],
    summary: 'Get an enrichment schema',
    description:
      'Retrieves a specific enrichment schema by ID.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
    successDescription: 'The requested enrichment schema.',
  })
  .input(z.object({ schema_id: z.uuid() }))
  .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnrichmentSchemasSchemaId = os
  .route({
    method: 'PUT',
    path: '/enrichment/schemas/{schema_id}',
    tags: ['Enrichment Schemas'],
    summary: 'Update an enrichment schema',
    description:
      'Updates the name and/or description of an enrichment schema. At least one of `name` or `description` must be provided. Schema fields cannot be changed after creation.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successDescription: 'The enrichment schema was updated successfully.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnrichmentSchemasSchemaId = os
  .route({
    method: 'DELETE',
    path: '/enrichment/schemas/{schema_id}',
    tags: ['Enrichment Schemas'],
    summary: 'Delete an enrichment schema',
    description:
      'Soft-deletes an enrichment schema and returns the deleted schema. Only `CSV` schemas can be deleted; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successDescription:
      'The enrichment schema was deleted successfully. Only `CSV` schemas can be deleted.',
  })
  .input(z.object({ schema_id: z.uuid() }))
  .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentSchemasSchemaIdRecords = os
  .route({
    method: 'GET',
    path: '/enrichment/schemas/{schema_id}/records',
    tags: ['Enrichment Schemas'],
    summary: 'List enrichment records',
    description:
      'Retrieves a page of enrichment records for a schema. Results are cursor-paginated.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
    successDescription: 'A page of enrichment records for the schema.',
  })
  .input(
    z.object({
      schema_id: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentSchemasSchemaIdRecords = os
  .route({
    method: 'POST',
    path: '/enrichment/schemas/{schema_id}/records',
    tags: ['Enrichment Schemas'],
    summary: 'Upload CSV records',
    description:
      "Uploads a CSV file of enrichment records into an existing schema, as `multipart/form-data` or `text/csv`. The file is accepted for asynchronous processing (returns `202`) and is limited to 10 MB. The CSV columns must align with the schema's fields: missing columns result in empty values and extra columns are ignored. Records are keyed by their query-field values, so uploading a row whose query values match an existing record updates that record.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
    successStatus: 202,
    successDescription: 'The CSV file was accepted for asynchronous processing.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnrichmentSchemasSchemaIdRecordsRecordId = os
  .route({
    method: 'DELETE',
    path: '/enrichment/schemas/{schema_id}/records/{record_id}',
    tags: ['Enrichment Schemas'],
    summary: 'Delete an enrichment record',
    description:
      'Deletes a single enrichment record by ID and returns the deleted record.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
    successDescription: 'The enrichment record was deleted successfully.',
  })
  .input(z.object({ schema_id: z.uuid(), record_id: z.string() }))
  .output(z.object({ record: EnrichmentRecordSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentEventEnrichments = os
  .route({
    method: 'GET',
    path: '/enrichment/event_enrichments',
    tags: ['Event Enrichments'],
    summary: 'List Event Enrichments',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve a list of all Event Enrichments in the account.\n",
    successDescription: 'A list of Event Enrichments for the account.',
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
      'include[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('privileges')),
        )
        .exactOptional(),
    }),
  )
  .output(EventEnrichmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentEventEnrichments = os
  .route({
    method: 'POST',
    path: '/enrichment/event_enrichments',
    tags: ['Event Enrichments'],
    summary: 'Create an Event Enrichment',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nCreate a new Event Enrichment.\n",
    successDescription: 'The Event Enrichment was created successfully.',
  })
  .input(z.object({ event_enrichment: EventEnrichmentSchema }))
  .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentEventEnrichmentsDefault = os
  .route({
    method: 'GET',
    path: '/enrichment/event_enrichments/default',
    tags: ['Event Enrichments'],
    summary: 'Get the account default Event Enrichment',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nThe default Event Enrichment gets applied to every Event Orchestration or Service that is not already associated to any other Event Enrichment\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve the account default Event Enrichment.\n",
    successDescription: 'The account default Event Enrichment.',
  })
  .output(EventEnrichmentDefaultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnrichmentEventEnrichmentsDefault = os
  .route({
    method: 'PUT',
    path: '/enrichment/event_enrichments/default',
    tags: ['Event Enrichments'],
    summary: 'Mark an Event Enrichment as the account default',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nThe default Event Enrichment gets applied to every Event Orchestration or Service that is not already associated to any other Event Enrichment\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nMark a specific Event Enrichment as the account default. Set the request body to `default: null` to clear the current default.\n",
    successDescription: 'The updated account default Event Enrichment.',
  })
  .input(z.object({ default: EventEnrichmentReferenceSchema.nullable().exactOptional() }))
  .output(EventEnrichmentDefaultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentEventEnrichmentsId = os
  .route({
    method: 'GET',
    path: '/enrichment/event_enrichments/{id}',
    tags: ['Event Enrichments'],
    summary: 'Get an Event Enrichment',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve details of a specific Event Enrichment.\n",
    successDescription: 'The Event Enrichment object.',
  })
  .input(
    z.object({
      id: z.string(),
      'include[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('privileges')),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnrichmentEventEnrichmentsId = os
  .route({
    method: 'PUT',
    path: '/enrichment/event_enrichments/{id}',
    tags: ['Event Enrichments'],
    summary: 'Update an Event Enrichment',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nUpdate an existing Event Enrichment.\n",
    successDescription: 'The updated Event Enrichment object.',
  })
  .input(z.object({ id: z.string(), event_enrichment: EventEnrichmentSchema }))
  .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnrichmentEventEnrichmentsId = os
  .route({
    method: 'DELETE',
    path: '/enrichment/event_enrichments/{id}',
    tags: ['Event Enrichments'],
    summary: 'Delete an Event Enrichment',
    description:
      'Event Enrichments allow you to automatically add contextual data to events as they\'re ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nDelete a specific Event Enrichment. The user must have "Delete" privileges for both the Event Enrichment and all of its associated items.\n',
    successStatus: 204,
    successDescription: 'The Event Enrichment was deleted successfully.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentEventEnrichmentsIdAssociations = os
  .route({
    method: 'GET',
    path: '/enrichment/event_enrichments/{id}/associations',
    tags: ['Event Enrichments'],
    summary: 'List Event Enrichment associations',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve all items (Services or Event Orchestrations) associated with an Event Enrichment. If the API key lacks view access to an associated target, that item will not be returned in the results.\n",
    successDescription: 'A list of associations for the Event Enrichment.',
  })
  .input(
    z.object({
      id: z.string(),
      association_type: z.enum(['service', 'event_orchestration']).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnrichmentEventEnrichmentsIdAssociations = os
  .route({
    method: 'POST',
    path: '/enrichment/event_enrichments/{id}/associations',
    tags: ['Event Enrichments'],
    summary: 'Add Event Enrichment associations',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nAdd new associations between an Event Enrichment and Services or Event Orchestrations.\n",
    successStatus: 201,
    successDescription:
      'Associations created successfully, or a multi-status response if some failed.',
  })
  .input(z.object({ id: z.string(), associations: z.array(EventEnrichmentAssociationSchema) }))
  .output(z.object({ status: z.literal('created').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnrichmentEventEnrichmentsIdAssociations = os
  .route({
    method: 'DELETE',
    path: '/enrichment/event_enrichments/{id}/associations',
    tags: ['Event Enrichments'],
    summary: 'Delete Event Enrichment associations',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRemove associations between an Event Enrichment and Services or Event Orchestrations.\n",
    successDescription: 'Associations deleted successfully.',
  })
  .input(z.object({ id: z.string(), associations: z.array(EventEnrichmentAssociationSchema) }))
  .output(z.object({ status: z.literal('ok').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichmentEventEnrichmentsIdRules = os
  .route({
    method: 'GET',
    path: '/enrichment/event_enrichments/{id}/rules',
    tags: ['Event Enrichments'],
    summary: 'Get Event Enrichment rules',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nGet the rules associated with an Event Enrichment.\n",
    successDescription: 'The Event Enrichment rules (orchestration path).',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnrichmentEventEnrichmentsIdRules = os
  .route({
    method: 'PUT',
    path: '/enrichment/event_enrichments/{id}/rules',
    tags: ['Event Enrichments'],
    summary: 'Update Event Enrichment rules',
    description:
      "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nUpdate the enrichment rules for a specific Event Enrichment. Performs a full replacement of the rules set.\n",
    successDescription: 'The updated Event Enrichment rules (orchestration path).',
  })
  .input(z.object({ id: z.string(), orchestration_path: EventEnrichmentOrchestrationPathSchema }))
  .output(z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
