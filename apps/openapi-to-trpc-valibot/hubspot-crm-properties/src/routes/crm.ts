import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        dataSensitivity: v.pipe(
          v.optional(
            v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
            'non_sensitive',
          ),
          v.metadata({ examples: [null] }),
        ),
        locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponsePropertyNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectType: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        calculationFormula: v.optional(
          v.pipe(
            v.string(),
            v.description('Represents a formula that is used to compute a calculated property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        currencyPropertyName: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the name of the currency property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        dataSensitivity: v.optional(
          v.pipe(
            v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
            v.description(
              'Indicates the sensitivity level of the property, with options: highly_sensitive, non_sensitive, or sensitive.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the property that will be shown as help text in HubSpot.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property to be displayed after any positive values.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        externalOptions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Applicable only for 'enumeration' type properties.  Should be set to true in conjunction with a 'referencedObjectType' of 'OWNER'.  Otherwise false.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        fieldType: v.pipe(
          v.picklist([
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
          ]),
          v.description('Controls how the property appears in HubSpot.'),
          v.metadata({ examples: [null] }),
        ),
        formField: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the property can be used in a HubSpot form.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        groupName: v.pipe(
          v.string(),
          v.description('The name of the property group the property belongs to.'),
          v.metadata({ examples: [null] }),
        ),
        hasUniqueValue: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether or not the property's value must be unique. Once set, this can't be changed.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description("If true, the property won't be visible and can't be used in HubSpot."),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.pipe(
          v.string(),
          v.description('A human-readable property label that will be shown in HubSpot.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The internal property name, which must be used when referencing the property via the API.',
          ),
          v.metadata({ examples: [null] }),
        ),
        numberDisplayHint: v.optional(
          v.pipe(
            v.picklist([
              'currency',
              'duration',
              'formatted',
              'percentage',
              'probability',
              'unformatted',
            ]),
            v.description(
              "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', 'probability'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.array(OptionInputSchema),
            v.description(
              'A list of valid options for the property. This field is required for enumerated properties.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        referencedObjectType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Should be set to 'OWNER' when 'externalOptions' is true, which causes the property to dynamically pull option values from the current HubSpot users.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        showCurrencySymbol: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether to show the currency symbol for currency fields.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        textDisplayHint: v.optional(
          v.pipe(
            v.picklist([
              'domain_name',
              'email',
              'ip_address',
              'multi_line',
              'phone_number',
              'physical_address',
              'postal_code',
              'unformatted_single_line',
            ]),
            v.description(
              "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', 'postal_code'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        type: v.pipe(
          v.picklist([
            'bool',
            'date',
            'datetime',
            'enumeration',
            'number',
            'phone_number',
            'string',
          ]),
          v.description('The data type of the property.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchArchive: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(PropertyNameSchema),
          v.description(
            'An array of property names to be processed in the batch operation. Each item in the array is a reference to a PropertyName object.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchCreate: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(PropertyCreateSchema),
          v.description(
            'An array of PropertyCreate objects, each representing a property to be created. This field is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeBatchRead: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.pipe(
          v.boolean(),
          v.description('Specifies whether the property is archived.'),
          v.metadata({ examples: [null] }),
        ),
        dataSensitivity: v.pipe(
          v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
          v.description(
            "Indicates the sensitivity level of the data, such as 'non_sensitive', 'sensitive', or 'highly_sensitive'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        inputs: v.pipe(
          v.array(PropertyNameSchema),
          v.description(
            'An array of property names to be included in the batch read operation. Each item in the array is a reference to a PropertyName object.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypeGroups: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponsePropertyGroupNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmProperties202609ObjectTypeGroups: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.pipe(
          v.string(),
          v.description('A human-readable label that will be shown in HubSpot.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The internal property group name, which must be used when referencing the property group via the API.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      v.object({
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PropertyGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      v.object({
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmProperties202609ObjectTypeGroupsGroupName: t.procedure
    .input(
      v.object({
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Property groups are displayed in order starting with the lowest positive integer value. Values of -1 will cause the property group to be displayed after any positive values.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description('A human-readable label that will be shown in HubSpot.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        dataSensitivity: v.pipe(
          v.optional(
            v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
            'non_sensitive',
          ),
          v.metadata({ examples: [null] }),
        ),
        locale: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmProperties202609ObjectTypePropertyName: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        calculationFormula: v.optional(
          v.pipe(
            v.string(),
            v.description('Represents a formula that is used to compute a calculated property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        currencyPropertyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string specifying the name of the property that holds the currency information, applicable when showCurrencySymbol is true.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the property that will be shown as help text in HubSpot.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Properties are displayed in order starting with the lowest positive integer value. Values of -1 will cause the Property to be displayed after any positive values.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        fieldType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Controls how the property appears in HubSpot.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        formField: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the property can be used in a HubSpot form.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        groupName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the property group the property belongs to.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description("If true, the property won't be visible and can't be used in HubSpot."),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description('A human-readable property label that will be shown in HubSpot.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        numberDisplayHint: v.optional(
          v.pipe(
            v.picklist([
              'currency',
              'duration',
              'formatted',
              'percentage',
              'probability',
              'unformatted',
            ]),
            v.description(
              "A string providing a hint for displaying number values. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.array(OptionInputSchema),
            v.description('A list of valid options for the property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        showCurrencySymbol: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether to display a currency symbol for number fields formatted as currency.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        textDisplayHint: v.optional(
          v.pipe(
            v.picklist([
              'domain_name',
              'email',
              'ip_address',
              'multi_line',
              'phone_number',
              'physical_address',
              'postal_code',
              'unformatted_single_line',
            ]),
            v.description(
              "A string providing a hint for displaying text values. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'bool',
              'date',
              'datetime',
              'enumeration',
              'number',
              'phone_number',
              'string',
            ]),
            v.description('The data type of the property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
