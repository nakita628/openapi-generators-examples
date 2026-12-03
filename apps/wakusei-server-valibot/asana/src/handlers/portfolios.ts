import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  DeprecatedPortfolioMembershipCompactSchema,
  EmptyResponseSchema,
  JobCompactSchema,
  NextPageSchema,
  PortfolioAddItemRequestSchema,
  PortfolioCompactSchema,
  PortfolioDuplicateRequestSchema,
  PortfolioItemCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  PortfolioUpdateRequestSchema,
  ProjectPortfolioSettingCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
} from '../components'

export const getPortfoliosPortfolioGidCustomFieldSettings = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}/custom_field_settings',
    tags: ['Custom field settings'],
    summary: "Get a portfolio's custom fields",
    description:
      '<b>Required scope: </b><code>portfolios:read</code>\n\nReturns a list of all of the custom fields settings on a portfolio, in compact form.',
    successDescription: 'Successfully retrieved custom field settings objects for a portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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
              'custom_field.asana_created_field',
              'custom_field.created_by',
              'custom_field.created_by.name',
              'custom_field.currency_code',
              'custom_field.custom_label',
              'custom_field.custom_label_position',
              'custom_field.date_value',
              'custom_field.date_value.date',
              'custom_field.date_value.date_time',
              'custom_field.default_access_level',
              'custom_field.description',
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
              'custom_field.format',
              'custom_field.has_notifications_enabled',
              'custom_field.html_text_value',
              'custom_field.id_prefix',
              'custom_field.input_restrictions',
              'custom_field.is_formula_field',
              'custom_field.is_global_to_workspace',
              'custom_field.is_lookup_field',
              'custom_field.is_value_read_only',
              'custom_field.multi_enum_values',
              'custom_field.multi_enum_values.color',
              'custom_field.multi_enum_values.enabled',
              'custom_field.multi_enum_values.name',
              'custom_field.name',
              'custom_field.number_value',
              'custom_field.people_value',
              'custom_field.people_value.name',
              'custom_field.precision',
              'custom_field.privacy_setting',
              'custom_field.reference_value',
              'custom_field.reference_value.name',
              'custom_field.representation_type',
              'custom_field.resource_subtype',
              'custom_field.text_value',
              'custom_field.type',
              'is_important',
              'offset',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'path',
              'project',
              'project.name',
              'project.resource_subtype',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(CustomFieldSettingResponseSchema), next_page: NextPageSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfoliosPortfolioGidPortfolioMemberships = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}/portfolio_memberships',
    tags: ['Portfolio memberships'],
    summary: 'Get memberships from a portfolio',
    description: 'Returns the compact portfolio membership records for the portfolio.',
    successDescription: "Successfully retrieved the requested portfolio's memberships.",
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      user: v.optional(v.string()),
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
              'access_level',
              'offset',
              'path',
              'portfolio',
              'portfolio.name',
              'portfolio.resource_subtype',
              'uri',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(DeprecatedPortfolioMembershipCompactSchema),
        next_page: NextPageSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfolios = os
  .route({
    method: 'GET',
    path: '/portfolios',
    tags: ['Portfolios'],
    summary: 'Get multiple portfolios',
    description:
      '<b>Required scope: </b><code>portfolios:read</code>\n\nReturns a list of the portfolios in compact representation.\nThe portfolios are filtered based on the following criteria:\n- If the request is made from a regular API user (PAT or OAuth), only portfolios owned by the current API user are returned. If the `owner` parameter is omitted, it defaults to the current API user. If specified, it must identify that user; use `owner=me` to refer to the current API user.\n- If the request is made from a Service Account without the `owner` parameter, then all portfolios across the workspace are returned.\n- If the request is made from a Service Account with the `owner` parameter, then only portfolios owned by the specified user are returned.',
    successDescription: 'Successfully retrieved portfolios.',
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
      workspace: v.string(),
      owner: v.optional(v.string()),
      custom_type: v.optional(v.string()),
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
              'archived',
              'color',
              'created_at',
              'created_by',
              'created_by.name',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.asana_created_field',
              'custom_field_settings.custom_field.created_by',
              'custom_field_settings.custom_field.created_by.name',
              'custom_field_settings.custom_field.currency_code',
              'custom_field_settings.custom_field.custom_label',
              'custom_field_settings.custom_field.custom_label_position',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.default_access_level',
              'custom_field_settings.custom_field.description',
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
              'custom_field_settings.custom_field.format',
              'custom_field_settings.custom_field.has_notifications_enabled',
              'custom_field_settings.custom_field.html_text_value',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_global_to_workspace',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.is_value_read_only',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.people_value',
              'custom_field_settings.custom_field.people_value.name',
              'custom_field_settings.custom_field.precision',
              'custom_field_settings.custom_field.privacy_setting',
              'custom_field_settings.custom_field.reference_value',
              'custom_field_settings.custom_field.reference_value.name',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.resource_subtype',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'custom_field_settings.parent',
              'custom_field_settings.parent.name',
              'custom_field_settings.parent.resource_subtype',
              'custom_field_settings.project',
              'custom_field_settings.project.name',
              'custom_field_settings.project.resource_subtype',
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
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
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'due_on',
              'members',
              'members.name',
              'name',
              'offset',
              'owner',
              'owner.name',
              'path',
              'permalink_url',
              'privacy_setting',
              'project_templates',
              'project_templates.name',
              'public',
              'resource_subtype',
              'start_on',
              'uri',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PortfolioCompactSchema), next_page: NextPageSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolios = os
  .route({
    method: 'POST',
    path: '/portfolios',
    tags: ['Portfolios'],
    summary: 'Create a portfolio',
    description:
      '<b>Required scope: </b><code>portfolios:write</code>\n\nCreates a new portfolio in the given workspace with the supplied name.\n\nNote that portfolios created in the Asana UI may have some state\n(like the “Priority” custom field) which is automatically added\nto the portfolio when it is created. Portfolios created via our\nAPI will *not* be created with the same initial state to allow\nintegrations to create their own starting state on a portfolio.',
    successStatus: 201,
    successDescription: 'Successfully created portfolio.',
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
              'archived',
              'color',
              'created_at',
              'created_by',
              'created_by.name',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.asana_created_field',
              'custom_field_settings.custom_field.created_by',
              'custom_field_settings.custom_field.created_by.name',
              'custom_field_settings.custom_field.currency_code',
              'custom_field_settings.custom_field.custom_label',
              'custom_field_settings.custom_field.custom_label_position',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.default_access_level',
              'custom_field_settings.custom_field.description',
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
              'custom_field_settings.custom_field.format',
              'custom_field_settings.custom_field.has_notifications_enabled',
              'custom_field_settings.custom_field.html_text_value',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_global_to_workspace',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.is_value_read_only',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.people_value',
              'custom_field_settings.custom_field.people_value.name',
              'custom_field_settings.custom_field.precision',
              'custom_field_settings.custom_field.privacy_setting',
              'custom_field_settings.custom_field.reference_value',
              'custom_field_settings.custom_field.reference_value.name',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.resource_subtype',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'custom_field_settings.parent',
              'custom_field_settings.parent.name',
              'custom_field_settings.parent.resource_subtype',
              'custom_field_settings.project',
              'custom_field_settings.project.name',
              'custom_field_settings.project.resource_subtype',
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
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
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'due_on',
              'members',
              'members.name',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'privacy_setting',
              'project_templates',
              'project_templates.name',
              'public',
              'resource_subtype',
              'start_on',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
      data: v.optional(PortfolioRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfoliosPortfolioGid = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}',
    tags: ['Portfolios'],
    summary: 'Get a portfolio',
    description:
      '<b>Required scope: </b><code>portfolios:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nReturns the complete portfolio record for a single portfolio.',
    successDescription: 'Successfully retrieved the requested portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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
              'archived',
              'color',
              'created_at',
              'created_by',
              'created_by.name',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.asana_created_field',
              'custom_field_settings.custom_field.created_by',
              'custom_field_settings.custom_field.created_by.name',
              'custom_field_settings.custom_field.currency_code',
              'custom_field_settings.custom_field.custom_label',
              'custom_field_settings.custom_field.custom_label_position',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.default_access_level',
              'custom_field_settings.custom_field.description',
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
              'custom_field_settings.custom_field.format',
              'custom_field_settings.custom_field.has_notifications_enabled',
              'custom_field_settings.custom_field.html_text_value',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_global_to_workspace',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.is_value_read_only',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.people_value',
              'custom_field_settings.custom_field.people_value.name',
              'custom_field_settings.custom_field.precision',
              'custom_field_settings.custom_field.privacy_setting',
              'custom_field_settings.custom_field.reference_value',
              'custom_field_settings.custom_field.reference_value.name',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.resource_subtype',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'custom_field_settings.parent',
              'custom_field_settings.parent.name',
              'custom_field_settings.parent.resource_subtype',
              'custom_field_settings.project',
              'custom_field_settings.project.name',
              'custom_field_settings.project.resource_subtype',
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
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
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'due_on',
              'members',
              'members.name',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'privacy_setting',
              'project_templates',
              'project_templates.name',
              'public',
              'resource_subtype',
              'start_on',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPortfoliosPortfolioGid = os
  .route({
    method: 'PUT',
    path: '/portfolios/{portfolio_gid}',
    tags: ['Portfolios'],
    summary: 'Update a portfolio',
    description:
      '<b>Required scope: </b><code>portfolios:write</code>\n\nAn existing portfolio can be updated by making a PUT request on the URL for\nthat portfolio. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated portfolio record.',
    successDescription: 'Successfully updated the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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
              'archived',
              'color',
              'created_at',
              'created_by',
              'created_by.name',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.asana_created_field',
              'custom_field_settings.custom_field.created_by',
              'custom_field_settings.custom_field.created_by.name',
              'custom_field_settings.custom_field.currency_code',
              'custom_field_settings.custom_field.custom_label',
              'custom_field_settings.custom_field.custom_label_position',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.default_access_level',
              'custom_field_settings.custom_field.description',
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
              'custom_field_settings.custom_field.format',
              'custom_field_settings.custom_field.has_notifications_enabled',
              'custom_field_settings.custom_field.html_text_value',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_global_to_workspace',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.is_value_read_only',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.people_value',
              'custom_field_settings.custom_field.people_value.name',
              'custom_field_settings.custom_field.precision',
              'custom_field_settings.custom_field.privacy_setting',
              'custom_field_settings.custom_field.reference_value',
              'custom_field_settings.custom_field.reference_value.name',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.resource_subtype',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'custom_field_settings.parent',
              'custom_field_settings.parent.name',
              'custom_field_settings.parent.resource_subtype',
              'custom_field_settings.project',
              'custom_field_settings.project.name',
              'custom_field_settings.project.resource_subtype',
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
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
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'due_on',
              'members',
              'members.name',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'privacy_setting',
              'project_templates',
              'project_templates.name',
              'public',
              'resource_subtype',
              'start_on',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
      data: v.optional(PortfolioUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePortfoliosPortfolioGid = os
  .route({
    method: 'DELETE',
    path: '/portfolios/{portfolio_gid}',
    tags: ['Portfolios'],
    summary: 'Delete a portfolio',
    description:
      'An existing portfolio can be deleted by making a DELETE request on\nthe URL for that portfolio.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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

export const getPortfoliosPortfolioGidItems = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}/items',
    tags: ['Portfolios'],
    summary: 'Get portfolio items',
    description:
      '<b>Required scope: </b><code>portfolios:read</code>\n\nGet a list of the items in compact form in a portfolio.',
    successDescription: "Successfully retrieved the requested portfolio's items.",
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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
          v.array(v.picklist(['offset', 'path', 'uri'])),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(PortfolioItemCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidAddItem = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/addItem',
    tags: ['Portfolios'],
    summary: 'Add a portfolio item',
    description:
      '<b>Required scope: </b><code>portfolios:write</code>\n\nAdd an item to a portfolio.\nReturns an empty data block.',
    successDescription: 'Successfully added the item to the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(PortfolioAddItemRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidRemoveItem = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/removeItem',
    tags: ['Portfolios'],
    summary: 'Remove a portfolio item',
    description:
      '<b>Required scope: </b><code>portfolios:write</code>\n\nRemove an item from a portfolio.\nReturns an empty data block.',
    successDescription: 'Successfully removed the item from the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(PortfolioRemoveItemRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidAddCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/addCustomFieldSetting',
    tags: ['Portfolios'],
    summary: 'Add a custom field to a portfolio',
    description:
      '<b>Required scope: </b><code>portfolios:write</code>\n\nCustom fields are associated with portfolios by way of custom field settings.  This method creates a setting for the portfolio.',
    successDescription: 'Successfully added the custom field to the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(AddCustomFieldSettingRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CustomFieldSettingResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidRemoveCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/removeCustomFieldSetting',
    tags: ['Portfolios'],
    summary: 'Remove a custom field from a portfolio',
    description:
      '<b>Required scope: </b><code>portfolios:write</code>\n\nRemoves a custom field setting from a portfolio.',
    successDescription: 'Successfully removed the custom field from the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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

export const postPortfoliosPortfolioGidAddMembers = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/addMembers',
    tags: ['Portfolios'],
    summary: 'Add users to a portfolio',
    description:
      'Adds the specified list of users as members of the portfolio.\nReturns the updated portfolio record.',
    successDescription: 'Successfully added members to the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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
              'archived',
              'color',
              'created_at',
              'created_by',
              'created_by.name',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.asana_created_field',
              'custom_field_settings.custom_field.created_by',
              'custom_field_settings.custom_field.created_by.name',
              'custom_field_settings.custom_field.currency_code',
              'custom_field_settings.custom_field.custom_label',
              'custom_field_settings.custom_field.custom_label_position',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.default_access_level',
              'custom_field_settings.custom_field.description',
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
              'custom_field_settings.custom_field.format',
              'custom_field_settings.custom_field.has_notifications_enabled',
              'custom_field_settings.custom_field.html_text_value',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_global_to_workspace',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.is_value_read_only',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.people_value',
              'custom_field_settings.custom_field.people_value.name',
              'custom_field_settings.custom_field.precision',
              'custom_field_settings.custom_field.privacy_setting',
              'custom_field_settings.custom_field.reference_value',
              'custom_field_settings.custom_field.reference_value.name',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.resource_subtype',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'custom_field_settings.parent',
              'custom_field_settings.parent.name',
              'custom_field_settings.parent.resource_subtype',
              'custom_field_settings.project',
              'custom_field_settings.project.name',
              'custom_field_settings.project.resource_subtype',
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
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
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'due_on',
              'members',
              'members.name',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'privacy_setting',
              'project_templates',
              'project_templates.name',
              'public',
              'resource_subtype',
              'start_on',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
      data: v.optional(AddMembersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidRemoveMembers = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/removeMembers',
    tags: ['Portfolios'],
    summary: 'Remove users from a portfolio',
    description:
      'Removes the specified list of users from members of the portfolio.\nReturns the updated portfolio record.',
    successDescription: 'Successfully removed the members from the portfolio.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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
              'archived',
              'color',
              'created_at',
              'created_by',
              'created_by.name',
              'current_status_update',
              'current_status_update.resource_subtype',
              'current_status_update.title',
              'custom_field_settings',
              'custom_field_settings.custom_field',
              'custom_field_settings.custom_field.asana_created_field',
              'custom_field_settings.custom_field.created_by',
              'custom_field_settings.custom_field.created_by.name',
              'custom_field_settings.custom_field.currency_code',
              'custom_field_settings.custom_field.custom_label',
              'custom_field_settings.custom_field.custom_label_position',
              'custom_field_settings.custom_field.date_value',
              'custom_field_settings.custom_field.date_value.date',
              'custom_field_settings.custom_field.date_value.date_time',
              'custom_field_settings.custom_field.default_access_level',
              'custom_field_settings.custom_field.description',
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
              'custom_field_settings.custom_field.format',
              'custom_field_settings.custom_field.has_notifications_enabled',
              'custom_field_settings.custom_field.html_text_value',
              'custom_field_settings.custom_field.id_prefix',
              'custom_field_settings.custom_field.input_restrictions',
              'custom_field_settings.custom_field.is_formula_field',
              'custom_field_settings.custom_field.is_global_to_workspace',
              'custom_field_settings.custom_field.is_lookup_field',
              'custom_field_settings.custom_field.is_value_read_only',
              'custom_field_settings.custom_field.multi_enum_values',
              'custom_field_settings.custom_field.multi_enum_values.color',
              'custom_field_settings.custom_field.multi_enum_values.enabled',
              'custom_field_settings.custom_field.multi_enum_values.name',
              'custom_field_settings.custom_field.name',
              'custom_field_settings.custom_field.number_value',
              'custom_field_settings.custom_field.people_value',
              'custom_field_settings.custom_field.people_value.name',
              'custom_field_settings.custom_field.precision',
              'custom_field_settings.custom_field.privacy_setting',
              'custom_field_settings.custom_field.reference_value',
              'custom_field_settings.custom_field.reference_value.name',
              'custom_field_settings.custom_field.representation_type',
              'custom_field_settings.custom_field.resource_subtype',
              'custom_field_settings.custom_field.text_value',
              'custom_field_settings.custom_field.type',
              'custom_field_settings.is_important',
              'custom_field_settings.parent',
              'custom_field_settings.parent.name',
              'custom_field_settings.parent.resource_subtype',
              'custom_field_settings.project',
              'custom_field_settings.project.name',
              'custom_field_settings.project.resource_subtype',
              'custom_fields',
              'custom_fields.date_value',
              'custom_fields.date_value.date',
              'custom_fields.date_value.date_time',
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
              'custom_fields.id_prefix',
              'custom_fields.input_restrictions',
              'custom_fields.is_formula_field',
              'custom_fields.is_lookup_field',
              'custom_fields.multi_enum_values',
              'custom_fields.multi_enum_values.color',
              'custom_fields.multi_enum_values.enabled',
              'custom_fields.multi_enum_values.name',
              'custom_fields.name',
              'custom_fields.number_value',
              'custom_fields.representation_type',
              'custom_fields.text_value',
              'custom_fields.type',
              'custom_type',
              'custom_type.asana_created_type_identifier',
              'custom_type.name',
              'default_access_level',
              'due_on',
              'members',
              'members.name',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'privacy_setting',
              'project_templates',
              'project_templates.name',
              'public',
              'resource_subtype',
              'start_on',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
      data: v.optional(RemoveMembersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: PortfolioResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfoliosPortfolioGidDuplicate = os
  .route({
    method: 'POST',
    path: '/portfolios/{portfolio_gid}/duplicate',
    tags: ['Portfolios'],
    summary: 'Duplicate a portfolio',
    description:
      '<b>Required scope: </b><code>portfolios:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
    successStatus: 201,
    successDescription: 'Successfully created the job to handle duplication.',
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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
              'dates_rollup_progress',
              'dates_rollup_progress.total_tasks',
              'dates_rollup_progress.updated_tasks',
              'new_graph_export',
              'new_graph_export.completed_at',
              'new_graph_export.created_at',
              'new_graph_export.download_url',
              'new_portfolio',
              'new_portfolio.name',
              'new_portfolio.resource_subtype',
              'new_project',
              'new_project.name',
              'new_project.resource_subtype',
              'new_project_template',
              'new_project_template.name',
              'new_resource_export',
              'new_resource_export.completed_at',
              'new_resource_export.created_at',
              'new_resource_export.download_url',
              'new_task',
              'new_task.created_by',
              'new_task.name',
              'new_task.resource_subtype',
              'resource_subtype',
              'status',
            ]),
          ),
        ),
      ),
      data: v.optional(PortfolioDuplicateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: JobCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfoliosPortfolioGidProjectPortfolioSettings = os
  .route({
    method: 'GET',
    path: '/portfolios/{portfolio_gid}/project_portfolio_settings',
    tags: ['Project portfolio settings'],
    summary: 'Get project portfolio settings for a portfolio',
    description:
      '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns a compact representation of all of the project portfolio settings for the given portfolio.',
    successDescription:
      "Successfully retrieved the requested portfolio's project portfolio settings.",
  })
  .input(
    v.object({
      portfolio_gid: v.string(),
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
              'created_at',
              'is_access_control_inherited',
              'offset',
              'path',
              'portfolio',
              'project',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(ProjectPortfolioSettingCompactSchema), next_page: NextPageSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
