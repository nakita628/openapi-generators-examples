import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CustomFieldCreateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsCustomFieldGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsCustomFieldGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CustomFieldRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CustomFieldResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsCustomFieldGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(Schema.Literals(['color', 'enabled', 'name'])),
          ),
          data: Schema.optionalKey(EnumOptionRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptionsInsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(Schema.Literals(['color', 'enabled', 'name'])),
          ),
          data: Schema.optionalKey(EnumOptionInsertRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EnumOptionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
