import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddCustomFieldSettingRequestSchema,
  CustomFieldTableSettingResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
  RecordItemCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  TableRequestSchema,
  TableResponseSchema,
  TableUpdateRequestSchema,
} from '../components'

export const getTablesTableGidRecords = os
  .route({
    method: 'GET',
    path: '/tables/{table_gid}/records',
    tags: ['Records'],
    summary: 'Get records in a table',
    description:
      '<b>Required scope: </b><code>records:read</code>\n\nReturns the compact records for all records in the given table.',
    successDescription: "Successfully retrieved the requested table's records.",
  })
  .input(
    v.object({
      table_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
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
      ),
      offset: v.optional(v.string()),
      modified_since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      sort_by: v.optional(v.literal('created_at')),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'comment_count',
              'created_at',
              'created_by',
              'created_by.name',
              'custom_fields',
              'custom_fields.asana_created_field',
              'custom_fields.created_by',
              'custom_fields.created_by.name',
              'custom_fields.currency_code',
              'custom_fields.custom_label',
              'custom_fields.custom_label_position',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
              'custom_fields.default_access_level',
              'custom_fields.description',
              'custom_fields.display_value',
              'custom_fields.enabled',
              'custom_fields.enum_options',
              'custom_fields.enum_options.color',
              'custom_fields.enum_options.enabled',
              'custom_fields.enum_options.name',
              'custom_fields.enum_value',
              'custom_fields.enum_value.color',
              'custom_fields.enum_value.enabled',
              'custom_fields.enum_value.name',
              'custom_fields.format',
              'custom_fields.has_notifications_enabled',
              'custom_fields.html_text_value',
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_global_to_workspace',
              'custom_fields.is_lookup_field',
              'custom_fields.is_value_read_only',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.people_value',
              'custom_fields.people_value.name',
              'custom_fields.precision',
              'custom_fields.privacy_setting',
              'custom_fields.reference_value',
              'custom_fields.reference_value.name',
              'custom_fields.representation_type',
              'custom_fields.resource_subtype',
              'custom_fields.text_value',
              'custom_fields.type',
              'default_access_level',
              'deleted_at',
              'is_in_archived_table',
              'modified_at',
              'name',
              'offset',
              'path',
              'permalink_url',
              'table',
              'table.name',
              'uri',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(RecordItemCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTables = os
  .route({
    method: 'POST',
    path: '/tables',
    tags: ['Tables'],
    summary: 'Create a table',
    description:
      '<b>Required scope: </b><code>tables:write</code>\n\nCreates a new table in a workspace.\n\nReturns the full record of the newly created table.',
    successStatus: 201,
    successDescription: 'Successfully created the table.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.display_value',
              'custom_field_settings.custom_field.enabled',
              'custom_field_settings.custom_field.enum_options',
              'custom_field_settings.custom_field.enum_options.color',
              'custom_field_settings.custom_field.enum_options.enabled',
              'custom_field_settings.custom_field.enum_options.name',
              'custom_field_settings.custom_field.enum_value',
              'custom_field_settings.custom_field.enum_value.color',
              'custom_field_settings.custom_field.enum_value.enabled',
              'custom_field_settings.custom_field.enum_value.name',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'default_access_level',
              'modified_at',
              'name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
      data: v.optional(TableRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TableResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesTableGid = os
  .route({
    method: 'GET',
    path: '/tables/{table_gid}',
    tags: ['Tables'],
    summary: 'Get a table',
    description:
      '<b>Required scope: </b><code>tables:read</code>\n\nReturns the complete table record for a single table.',
    successDescription: 'Successfully retrieved the requested table.',
  })
  .input(
    v.object({
      table_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.display_value',
              'custom_field_settings.custom_field.enabled',
              'custom_field_settings.custom_field.enum_options',
              'custom_field_settings.custom_field.enum_options.color',
              'custom_field_settings.custom_field.enum_options.enabled',
              'custom_field_settings.custom_field.enum_options.name',
              'custom_field_settings.custom_field.enum_value',
              'custom_field_settings.custom_field.enum_value.color',
              'custom_field_settings.custom_field.enum_value.enabled',
              'custom_field_settings.custom_field.enum_value.name',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'default_access_level',
              'modified_at',
              'name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TableResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTablesTableGid = os
  .route({
    method: 'PUT',
    path: '/tables/{table_gid}',
    tags: ['Tables'],
    summary: 'Update a table',
    description:
      '<b>Required scope: </b><code>tables:write</code>\n\nA specific, existing table can be updated by making a PUT request on\nthe URL for that table. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated table record.',
    successDescription: 'Successfully updated the table.',
  })
  .input(
    v.object({
      table_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.display_value',
              'custom_field_settings.custom_field.enabled',
              'custom_field_settings.custom_field.enum_options',
              'custom_field_settings.custom_field.enum_options.color',
              'custom_field_settings.custom_field.enum_options.enabled',
              'custom_field_settings.custom_field.enum_options.name',
              'custom_field_settings.custom_field.enum_value',
              'custom_field_settings.custom_field.enum_value.color',
              'custom_field_settings.custom_field.enum_value.enabled',
              'custom_field_settings.custom_field.enum_value.name',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'default_access_level',
              'modified_at',
              'name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
      data: v.optional(TableUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TableResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTablesTableGid = os
  .route({
    method: 'DELETE',
    path: '/tables/{table_gid}',
    tags: ['Tables'],
    summary: 'Delete a table',
    description:
      '<b>Required scope: </b><code>tables:delete</code>\n\nA specific, existing table can be deleted by making a DELETE request\non the URL for that table.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified table.',
  })
  .input(
    v.object({
      table_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTablesTableGidAddCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/tables/{table_gid}/addCustomFieldSetting',
    tags: ['Tables'],
    summary: 'Add a custom field to a table',
    description:
      "<b>Required scope: </b><code>tables:write</code>\n\nCustom fields are associated with tables by way of custom field settings. This method creates a setting for the table.\nUnlike projects and portfolios, tables only support custom fields that are global (published) to the workspace. Reusing a non-global custom field, or creating a new field inline that isn't global, will fail with a `403 Forbidden` error.",
    successDescription: 'Successfully added the custom field to the table.',
  })
  .input(
    v.object({
      table_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'custom_field',
              'custom_field.date_value',
              'custom_field.date_value.date',
              'custom_field.date_value.date_time',
              'custom_field.display_value',
              'custom_field.enabled',
              'custom_field.enum_options',
              'custom_field.enum_options.color',
              'custom_field.enum_options.enabled',
              'custom_field.enum_options.name',
              'custom_field.enum_value',
              'custom_field.enum_value.color',
              'custom_field.enum_value.enabled',
              'custom_field.enum_value.name',
              'custom_field.id_prefix',
              'custom_field.input_restrictions',
              'custom_field.is_formula_field',
              'custom_field.is_lookup_field',
              'custom_field.multi_enum_values',
              'custom_field.multi_enum_values.color',
              'custom_field.multi_enum_values.enabled',
              'custom_field.multi_enum_values.name',
              'custom_field.name',
              'custom_field.number_value',
              'custom_field.representation_type',
              'custom_field.text_value',
              'custom_field.type',
              'is_important',
            ]),
          ),
        ),
      ),
      data: v.optional(AddCustomFieldSettingRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CustomFieldTableSettingResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTablesTableGidRemoveCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/tables/{table_gid}/removeCustomFieldSetting',
    tags: ['Tables'],
    summary: 'Remove a custom field from a table',
    description:
      '<b>Required scope: </b><code>tables:write</code>\n\nRemoves a custom field setting from a table.',
    successDescription: 'Successfully removed the custom field from the table.',
  })
  .input(
    v.object({
      table_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(RemoveCustomFieldSettingRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesTableGidGetCustomFieldSettings = os
  .route({
    method: 'GET',
    path: '/tables/{table_gid}/getCustomFieldSettings',
    tags: ['Tables'],
    summary: "Get a table's custom field settings",
    description:
      "<b>Required scope: </b><code>tables:read</code>\n\nReturns a paginated list of the custom field settings for the given table.\n\nDeprecated in favor of [Get a table's custom field settings](/reference/getcustomfieldsettingsfortable), which is otherwise identical. Kept for existing callers; new integrations should use the other endpoint instead.",
    deprecated: true,
    successDescription: "Successfully retrieved the table's custom field settings.",
  })
  .input(
    v.object({
      table_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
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
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'custom_field',
              'custom_field.date_value',
              'custom_field.date_value.date',
              'custom_field.date_value.date_time',
              'custom_field.display_value',
              'custom_field.enabled',
              'custom_field.enum_options',
              'custom_field.enum_options.color',
              'custom_field.enum_options.enabled',
              'custom_field.enum_options.name',
              'custom_field.enum_value',
              'custom_field.enum_value.color',
              'custom_field.enum_value.enabled',
              'custom_field.enum_value.name',
              'custom_field.id_prefix',
              'custom_field.input_restrictions',
              'custom_field.is_formula_field',
              'custom_field.is_lookup_field',
              'custom_field.multi_enum_values',
              'custom_field.multi_enum_values.color',
              'custom_field.multi_enum_values.enabled',
              'custom_field.multi_enum_values.name',
              'custom_field.name',
              'custom_field.number_value',
              'custom_field.representation_type',
              'custom_field.text_value',
              'custom_field.type',
              'is_important',
              'offset',
              'path',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(CustomFieldTableSettingResponseSchema), next_page: NextPageSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesTableGidCustomFieldSettings = os
  .route({
    method: 'GET',
    path: '/tables/{table_gid}/custom_field_settings',
    tags: ['Tables'],
    summary: "Get a table's custom field settings",
    description:
      '<b>Required scope: </b><code>tables:read</code>\n\nReturns a paginated list of the custom field settings for the given table.',
    successDescription: "Successfully retrieved the table's custom field settings.",
  })
  .input(
    v.object({
      table_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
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
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'custom_field',
              'custom_field.date_value',
              'custom_field.date_value.date',
              'custom_field.date_value.date_time',
              'custom_field.display_value',
              'custom_field.enabled',
              'custom_field.enum_options',
              'custom_field.enum_options.color',
              'custom_field.enum_options.enabled',
              'custom_field.enum_options.name',
              'custom_field.enum_value',
              'custom_field.enum_value.color',
              'custom_field.enum_value.enabled',
              'custom_field.enum_value.name',
              'custom_field.id_prefix',
              'custom_field.input_restrictions',
              'custom_field.is_formula_field',
              'custom_field.is_lookup_field',
              'custom_field.multi_enum_values',
              'custom_field.multi_enum_values.color',
              'custom_field.multi_enum_values.enabled',
              'custom_field.multi_enum_values.name',
              'custom_field.name',
              'custom_field.number_value',
              'custom_field.representation_type',
              'custom_field.text_value',
              'custom_field.type',
              'is_important',
              'offset',
              'path',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(CustomFieldTableSettingResponseSchema), next_page: NextPageSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
