import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BatchResponsePropertySchema,
  CollectionResponsePropertyGroupNoPagingSchema,
  CollectionResponsePropertyNoPagingSchema,
  OptionInputSchema,
  PropertyCreateSchema,
  PropertyGroupSchema,
  PropertyNameSchema,
  PropertySchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmProperties202609ObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          dataSensitivity: Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('non_sensitive')))
            .annotate({ jsonSchemaExamples: [null] }),
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePropertyNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          calculationFormula: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Represents a formula that is used to compute a calculated property.',
              jsonSchemaExamples: [null],
            }),
          ),
          currencyPropertyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the name of the currency property.',
              jsonSchemaExamples: [null],
            }),
          ),
          dataSensitivity: Schema.optionalKey(
            Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
              description:
                'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
              jsonSchemaExamples: [null],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A description of the property that will be shown as help text in HubSpot.',
              jsonSchemaExamples: [null],
            }),
          ),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
              jsonSchemaExamples: [null],
            }),
          ),
          externalOptions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
              jsonSchemaExamples: [null],
            }),
          ),
          fieldType: Schema.Literals([
            'booleancheckbox',
            'calculation_equation',
            'checkbox',
            'date',
            'file',
            'html',
            'number',
            'phonenumber',
            'radio',
            'select',
            'text',
            'textarea',
          ]).annotate({
            description: 'Controls how the property appears in HubSpot.',
            jsonSchemaExamples: [null],
          }),
          formField: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the property can be used in a HubSpot form.',
              jsonSchemaExamples: [null],
            }),
          ),
          groupName: Schema.String.annotate({
            description: 'The name of the property group the property belongs to.',
            jsonSchemaExamples: [null],
          }),
          hasUniqueValue: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether or not the property's value must be unique. Once set, this can't be changed.",
              jsonSchemaExamples: [null],
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "If true, the property won't be visible and can't be used in HubSpot.",
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description: 'A human-readable property label that will be shown in HubSpot.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description:
              'The internal property name, which must be used when referencing the property via the API.',
            jsonSchemaExamples: [null],
          }),
          numberDisplayHint: Schema.optionalKey(
            Schema.Literals([
              'currency',
              'duration',
              'formatted',
              'percentage',
              'probability',
              'unformatted',
            ]).annotate({
              description:
                "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
              jsonSchemaExamples: [null],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(OptionInputSchema).annotate({
              description:
                'A list of valid options for the property. This field is required for enumerated properties.',
              jsonSchemaExamples: [null],
            }),
          ),
          referencedObjectType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
              jsonSchemaExamples: [null],
            }),
          ),
          showCurrencySymbol: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether to show the currency symbol for currency fields.',
              jsonSchemaExamples: [null],
            }),
          ),
          textDisplayHint: Schema.optionalKey(
            Schema.Literals([
              'domain_name',
              'email',
              'ip_address',
              'multi_line',
              'phone_number',
              'physical_address',
              'postal_code',
              'unformatted_single_line',
            ]).annotate({
              description:
                "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
              jsonSchemaExamples: [null],
            }),
          ),
          type: Schema.Literals([
            'bool',
            'date',
            'datetime',
            'enumeration',
            'number',
            'phone_number',
            'string',
          ]).annotate({
            description: 'The data type of the property.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PropertyNameSchema).annotate({
            description:
              'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PropertyCreateSchema).annotate({
            description:
              'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.Boolean.annotate({
            description: 'Specifies whether the property is archived.',
            jsonSchemaExamples: [null],
          }),
          dataSensitivity: Schema.Literals([
            'highly_sensitive',
            'non_sensitive',
            'sensitive',
          ]).annotate({
            description:
              "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
            jsonSchemaExamples: [null],
          }),
          inputs: Schema.Array(PropertyNameSchema).annotate({
            description:
              'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePropertyGroupNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description: 'A human-readable label that will be shown in HubSpot.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description:
              'The internal property group name, which must be used when referencing the property group via the API.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A human-readable label that will be shown in HubSpot.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          dataSensitivity: Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('non_sensitive')))
            .annotate({ jsonSchemaExamples: [null] }),
          locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          calculationFormula: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Represents a formula that is used to compute a calculated property.',
              jsonSchemaExamples: [null],
            }),
          ),
          currencyPropertyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
              jsonSchemaExamples: [null],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A description of the property that will be shown as help text in HubSpot.',
              jsonSchemaExamples: [null],
            }),
          ),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
              jsonSchemaExamples: [null],
            }),
          ),
          fieldType: Schema.optionalKey(
            Schema.Literals([
              'booleancheckbox',
              'calculation_equation',
              'checkbox',
              'date',
              'file',
              'html',
              'number',
              'phonenumber',
              'radio',
              'select',
              'text',
              'textarea',
            ]).annotate({
              description: 'Controls how the property appears in HubSpot.',
              jsonSchemaExamples: [null],
            }),
          ),
          formField: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the property can be used in a HubSpot form.',
              jsonSchemaExamples: [null],
            }),
          ),
          groupName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the property group the property belongs to.',
              jsonSchemaExamples: [null],
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "If true, the property won't be visible and can't be used in HubSpot.",
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A human-readable property label that will be shown in HubSpot.',
              jsonSchemaExamples: [null],
            }),
          ),
          numberDisplayHint: Schema.optionalKey(
            Schema.Literals([
              'currency',
              'duration',
              'formatted',
              'percentage',
              'probability',
              'unformatted',
            ]).annotate({
              description:
                "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
              jsonSchemaExamples: [null],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(OptionInputSchema).annotate({
              description: 'A list of valid options for the property.',
              jsonSchemaExamples: [null],
            }),
          ),
          showCurrencySymbol: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
              jsonSchemaExamples: [null],
            }),
          ),
          textDisplayHint: Schema.optionalKey(
            Schema.Literals([
              'domain_name',
              'email',
              'ip_address',
              'multi_line',
              'phone_number',
              'physical_address',
              'postal_code',
              'unformatted_single_line',
            ]).annotate({
              description:
                "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
              jsonSchemaExamples: [null],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'bool',
              'date',
              'datetime',
              'enumeration',
              'number',
              'phone_number',
              'string',
            ]).annotate({
              description: 'The data type of the property.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
