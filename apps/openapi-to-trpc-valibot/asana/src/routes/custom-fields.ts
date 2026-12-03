import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CustomFieldCreateRequestSchema,
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
  EnumOptionSchema,
} from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  postCustomFields: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
              'asana_created_field',
              'created_by',
              'created_by.name',
              'currency_code',
              'custom_label',
              'custom_label_position',
              'date_value',
              'date_value.date',
              'date_value.date_time',
              'default_access_level',
              'description',
              'display_value',
              'enabled',
              'enum_options',
              'enum_options.color',
              'enum_options.enabled',
              'enum_options.name',
              'enum_value',
              'enum_value.color',
              'enum_value.enabled',
              'enum_value.name',
              'format',
              'has_notifications_enabled',
              'html_text_value',
              'id_prefix',
              'input_restrictions',
              'is_formula_field',
              'is_global_to_workspace',
              'is_lookup_field',
              'is_value_read_only',
              'multi_enum_values',
              'multi_enum_values.color',
              'multi_enum_values.enabled',
              'multi_enum_values.name',
              'name',
              'number_value',
              'people_value',
              'people_value.name',
              'precision',
              'privacy_setting',
              'reference_value',
              'reference_value.name',
              'representation_type',
              'resource_subtype',
              'text_value',
              'type',
            ]),
          ),
          data: CustomFieldCreateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: CustomFieldResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsCustomFieldGid: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'asana_created_field',
              'created_by',
              'created_by.name',
              'currency_code',
              'custom_label',
              'custom_label_position',
              'date_value',
              'date_value.date',
              'date_value.date_time',
              'default_access_level',
              'description',
              'display_value',
              'enabled',
              'enum_options',
              'enum_options.color',
              'enum_options.enabled',
              'enum_options.name',
              'enum_value',
              'enum_value.color',
              'enum_value.enabled',
              'enum_value.name',
              'format',
              'has_notifications_enabled',
              'html_text_value',
              'id_prefix',
              'input_restrictions',
              'is_formula_field',
              'is_global_to_workspace',
              'is_lookup_field',
              'is_value_read_only',
              'multi_enum_values',
              'multi_enum_values.color',
              'multi_enum_values.enabled',
              'multi_enum_values.name',
              'name',
              'number_value',
              'people_value',
              'people_value.name',
              'precision',
              'privacy_setting',
              'reference_value',
              'reference_value.name',
              'representation_type',
              'resource_subtype',
              'text_value',
              'type',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CustomFieldResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsCustomFieldGid: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'asana_created_field',
              'created_by',
              'created_by.name',
              'currency_code',
              'custom_label',
              'custom_label_position',
              'date_value',
              'date_value.date',
              'date_value.date_time',
              'default_access_level',
              'description',
              'display_value',
              'enabled',
              'enum_options',
              'enum_options.color',
              'enum_options.enabled',
              'enum_options.name',
              'enum_value',
              'enum_value.color',
              'enum_value.enabled',
              'enum_value.name',
              'format',
              'has_notifications_enabled',
              'html_text_value',
              'id_prefix',
              'input_restrictions',
              'is_formula_field',
              'is_global_to_workspace',
              'is_lookup_field',
              'is_value_read_only',
              'multi_enum_values',
              'multi_enum_values.color',
              'multi_enum_values.enabled',
              'multi_enum_values.name',
              'name',
              'number_value',
              'people_value',
              'people_value.name',
              'precision',
              'privacy_setting',
              'reference_value',
              'reference_value.name',
              'representation_type',
              'resource_subtype',
              'text_value',
              'type',
            ]),
          ),
        ),
        data: v.optional(CustomFieldRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CustomFieldResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsCustomFieldGid: t.procedure
    .input(v.object({ custom_field_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptions: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.picklist(['color', 'enabled', 'name']))),
        data: v.optional(EnumOptionRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EnumOptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptionsInsert: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.picklist(['color', 'enabled', 'name']))),
        data: v.optional(EnumOptionInsertRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EnumOptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
