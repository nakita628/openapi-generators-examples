import { os } from '@orpc/server'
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
    v.partial(
      v.object({
        integrations: v.pipe(
          v.array(ServiceNowIntegrationSchema),
          v.description('The list of ServiceNow enrichment integrations.'),
        ),
      }),
    ),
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
  .input(v.object({ integration_id: v.string() }))
  .output(v.partial(v.object({ integration: ServiceNowIntegrationSchema })))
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
  .input(v.object({ integration_id: v.string() }))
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
  .input(v.object({ integration_id: v.string(), cmdb_table: ServiceNowTableInputSchema }))
  .output(v.partial(v.object({ cmdb_table: ServiceNowTableSchema })))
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
    v.object({
      integration_id: v.string(),
      table_id: v.string(),
      cmdb_table: ServiceNowTableInputSchema,
    }),
  )
  .output(v.partial(v.object({ cmdb_table: ServiceNowTableSchema })))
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
  .input(v.object({ integration_id: v.string(), table_id: v.string() }))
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
  .input(v.object({ credentials: ServiceNowCredentialsInputSchema }))
  .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema })))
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
  .input(v.object({ credentials_id: v.string() }))
  .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema })))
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
  .input(v.object({ credentials_id: v.string(), credentials: ServiceNowCredentialsSchema }))
  .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema })))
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
  .input(v.object({ credentials_id: v.string() }))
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
    v.partial(
      v.object({
        schemas: v.pipe(
          v.array(EnrichmentSchemaSchema),
          v.description('The list of enrichment schemas.'),
        ),
      }),
    ),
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
    v.object({
      schema_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
          v.description('Cursor for fetching the next page, or `null` if there are no more pages.'),
        ),
      }),
    ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'include[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('privileges')),
        ),
      ),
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
  .input(v.object({ event_enrichment: EventEnrichmentSchema }))
  .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema })))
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
  .input(v.partial(v.object({ default: v.nullable(EventEnrichmentReferenceSchema) })))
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
    v.object({
      id: v.string(),
      'include[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('privileges')),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema })))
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
  .input(v.object({ id: v.string(), event_enrichment: EventEnrichmentSchema }))
  .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema })))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      association_type: v.optional(v.picklist(['service', 'event_orchestration'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ id: v.string(), associations: v.array(EventEnrichmentAssociationSchema) }))
  .output(v.partial(v.object({ status: v.literal('created') })))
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
  .input(v.object({ id: v.string(), associations: v.array(EventEnrichmentAssociationSchema) }))
  .output(v.partial(v.object({ status: v.literal('ok') })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })))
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
  .input(v.object({ id: v.string(), orchestration_path: EventEnrichmentOrchestrationPathSchema }))
  .output(v.partial(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
