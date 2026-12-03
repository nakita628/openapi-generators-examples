import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        dataSensitivity: z
          .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
          .default('non_sensitive')
          .meta({ examples: [null] })
          .exactOptional(),
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePropertyNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectType: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        calculationFormula: z
          .string()
          .meta({
            description: 'Represents a formula that is used to compute a calculated property.',
            examples: [null],
          })
          .exactOptional(),
        currencyPropertyName: z
          .string()
          .meta({
            description: 'A string representing the name of the currency property.',
            examples: [null],
          })
          .exactOptional(),
        dataSensitivity: z
          .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
          .meta({
            description:
              'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
            examples: [null],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A description of the property that will be shown as help text in HubSpot.',
            examples: [null],
          })
          .exactOptional(),
        displayOrder: z
          .int32()
          .meta({
            description:
              'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
            examples: [null],
          })
          .exactOptional(),
        externalOptions: z
          .boolean()
          .meta({
            description:
              "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
            examples: [null],
          })
          .exactOptional(),
        fieldType: z
          .enum([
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
          ])
          .meta({ description: 'Controls how the property appears in HubSpot.', examples: [null] }),
        formField: z
          .boolean()
          .meta({
            description: 'Whether or not the property can be used in a HubSpot form.',
            examples: [null],
          })
          .exactOptional(),
        groupName: z
          .string()
          .meta({
            description: 'The name of the property group the property belongs to.',
            examples: [null],
          }),
        hasUniqueValue: z
          .boolean()
          .meta({
            description:
              "Whether or not the property's value must be unique. Once set, this can't be changed.",
            examples: [null],
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({
            description: "If true, the property won't be visible and can't be used in HubSpot.",
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A human-readable property label that will be shown in HubSpot.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'The internal property name, which must be used when referencing the property via the API.',
            examples: [null],
          }),
        numberDisplayHint: z
          .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
          .meta({
            description:
              "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
            examples: [null],
          })
          .exactOptional(),
        options: z
          .array(OptionInputSchema)
          .meta({
            description:
              'A list of valid options for the property. This field is required for enumerated properties.',
            examples: [null],
          })
          .exactOptional(),
        referencedObjectType: z
          .string()
          .meta({
            description:
              "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
            examples: [null],
          })
          .exactOptional(),
        showCurrencySymbol: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether to show the currency symbol for currency fields.',
            examples: [null],
          })
          .exactOptional(),
        textDisplayHint: z
          .enum([
            'domain_name',
            'email',
            'ip_address',
            'multi_line',
            'phone_number',
            'physical_address',
            'postal_code',
            'unformatted_single_line',
          ])
          .meta({
            description:
              "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
            examples: [null],
          })
          .exactOptional(),
        type: z
          .enum(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'])
          .meta({ description: 'The data type of the property.', examples: [null] }),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchArchive: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PropertyNameSchema)
          .meta({
            description:
              'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
            examples: [null],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchCreate: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PropertyCreateSchema)
          .meta({
            description:
              'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchRead: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Specifies whether the property is archived.', examples: [null] }),
        dataSensitivity: z
          .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
          .meta({
            description:
              "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
            examples: [null],
          }),
        inputs: z
          .array(PropertyNameSchema)
          .meta({
            description:
              'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypeGroups: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePropertyGroupNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeGroups: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        displayOrder: z
          .int32()
          .meta({
            description:
              'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A human-readable label that will be shown in HubSpot.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'The internal property group name, which must be used when referencing the property group via the API.',
            examples: [null],
          }),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      z.object({
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PropertyGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      z.object({
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      z.object({
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        displayOrder: z
          .int32()
          .meta({
            description:
              'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A human-readable label that will be shown in HubSpot.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        dataSensitivity: z
          .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
          .default('non_sensitive')
          .meta({ examples: [null] })
          .exactOptional(),
        locale: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
        calculationFormula: z
          .string()
          .meta({
            description: 'Represents a formula that is used to compute a calculated property.',
            examples: [null],
          })
          .exactOptional(),
        currencyPropertyName: z
          .string()
          .meta({
            description:
              'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
            examples: [null],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A description of the property that will be shown as help text in HubSpot.',
            examples: [null],
          })
          .exactOptional(),
        displayOrder: z
          .int32()
          .meta({
            description:
              'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
            examples: [null],
          })
          .exactOptional(),
        fieldType: z
          .enum([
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
          ])
          .meta({ description: 'Controls how the property appears in HubSpot.', examples: [null] })
          .exactOptional(),
        formField: z
          .boolean()
          .meta({
            description: 'Whether or not the property can be used in a HubSpot form.',
            examples: [null],
          })
          .exactOptional(),
        groupName: z
          .string()
          .meta({
            description: 'The name of the property group the property belongs to.',
            examples: [null],
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({
            description: "If true, the property won't be visible and can't be used in HubSpot.",
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A human-readable property label that will be shown in HubSpot.',
            examples: [null],
          })
          .exactOptional(),
        numberDisplayHint: z
          .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
          .meta({
            description:
              "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
            examples: [null],
          })
          .exactOptional(),
        options: z
          .array(OptionInputSchema)
          .meta({ description: 'A list of valid options for the property.', examples: [null] })
          .exactOptional(),
        showCurrencySymbol: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
            examples: [null],
          })
          .exactOptional(),
        textDisplayHint: z
          .enum([
            'domain_name',
            'email',
            'ip_address',
            'multi_line',
            'phone_number',
            'physical_address',
            'postal_code',
            'unformatted_single_line',
          ])
          .meta({
            description:
              "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
            examples: [null],
          })
          .exactOptional(),
        type: z
          .enum(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'])
          .meta({ description: 'The data type of the property.', examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
