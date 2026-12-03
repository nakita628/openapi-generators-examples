import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociationDefinitionSchema,
  AttentionSpanEventRequestSchema,
  AttentionSpanEventSchema,
  BatchResponsePropertySchema,
  BulkIntegratorObjectCreationResponseSchema,
  CollectionResponseObjectSchemaNoPagingSchema,
  CollectionResponsePropertyGroupNoPagingSchema,
  CollectionResponsePropertyNoPagingSchema,
  EndpointsSchema,
  EventVisibilityChangeSchema,
  EventVisibilityResponseSchema,
  IntegratorOEmbedDomainModelSchema,
  MediaBridgeProviderRegistrationResponseSchema,
  MediaPlayedEventRequestSchema,
  MediaPlayedEventSchema,
  MediaPlayedPercentageEventRequestSchema,
  MediaPlayedPercentageEventSchema,
  OEmbedDomainsCollectionResponseSchema,
  ObjectDefinitionResponseSchema,
  ObjectSchemaSchema,
  ObjectTypeDefinitionLabelsSchema,
  ObjectTypeDefinitionSchema,
  OptionInputSchema,
  PropertyCreateSchema,
  PropertyGroupSchema,
  PropertyNameSchema,
  PropertySchema,
} from '../components'

const t = initTRPC.create()

export const mediaBridgeRouter = t.router({
  postMediaBridge202609EventsAttentionSpan: t.procedure
    .input(AttentionSpanEventRequestSchema)
    .output(AttentionSpanEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609EventsMediaPlayed: t.procedure
    .input(MediaPlayedEventRequestSchema)
    .output(MediaPlayedEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609EventsMediaPlayedPercent: t.procedure
    .input(MediaPlayedPercentageEventRequestSchema)
    .output(MediaPlayedPercentageEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectType: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponsePropertyNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectType: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        calculationFormula: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A string representing the formula used to calculate the property's value, applicable for calculated properties.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        currencyPropertyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string that specifies the name of the property used to determine the currency for currency-type properties.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        dataSensitivity: v.optional(
          v.pipe(
            v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
            v.description(
              "A string indicating the sensitivity level of the data, such as 'PII' (Personally Identifiable Information).",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string providing a description of the property, explaining its purpose or usage.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'An integer that determines the order in which the property is displayed relative to other properties.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        externalOptions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean that specifies whether the property options are managed externally.',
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
          v.description(
            "A string indicating the field type for the property, such as 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', or 'textarea'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        formField: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the property is available for use in forms.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        groupName: v.pipe(
          v.string(),
          v.description(
            'The name of the group to which the property belongs, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
        hasUniqueValue: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the property must have a unique value across all records.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean that specifies whether the property is hidden from user interfaces.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.pipe(
          v.string(),
          v.description(
            'A string representing the display label for the property, used in user interfaces.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique name of the property. It is a string that identifies the property within the object type.',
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
              "A string that provides a hint for displaying number properties, such as 'unformatted', 'formatted', 'currency', 'percentage', 'duration', or 'probability'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.array(OptionInputSchema),
            v.description(
              "An array of OptionInput objects, specifying the options available for properties of type 'enumeration'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        referencedObjectType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string that denotes the object type referenced by the property, if applicable.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        showCurrencySymbol: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether to display a currency symbol for currency-type properties.',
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
              "A string that provides a hint for displaying text properties, such as 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', or 'postal_code'.",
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
          v.description(
            "The data type of the property, which can be one of 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', or 'string'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchArchive: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(PropertyNameSchema),
          v.description(
            'An array of property names to be processed in the batch operation. Each item in the array is expected to be a string representing a property name.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchCreate: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        inputs: v.pipe(
          v.array(PropertyCreateSchema),
          v.description(
            'An array of PropertyCreate objects, each representing a property to be created. This is a required field.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchRead: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether to include archived properties in the batch read. Defaults to false if not specified.',
          ),
          v.metadata({ examples: [null] }),
        ),
        dataSensitivity: v.pipe(
          v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
          v.description(
            'A string representing the sensitivity level of the data being accessed. This property helps in determining the security measures needed for handling the data.',
          ),
          v.metadata({ examples: [null] }),
        ),
        inputs: v.pipe(
          v.array(PropertyNameSchema),
          v.description(
            'An array of strings, each representing a property name to be included in the batch read operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroups: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(CollectionResponsePropertyGroupNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeGroups: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'An integer representing the order in which the property group should be displayed relative to other groups.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.pipe(
          v.string(),
          v.description(
            'The display label for the property group. This is a string that is shown in the user interface to represent the group.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The unique name of the property group. This is a string that identifies the group within the system.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PropertyGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        groupName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('An integer indicating the display order of the property group.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the label of the property group.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        calculationFormula: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A string representing the formula used for calculating the property's value.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        currencyPropertyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the name of the currency property associated with this property.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing a description of the property.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        displayOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('An integer indicating the display order of the property.'),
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
            v.description(
              "A string specifying the field type of the property. Valid values include 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', and 'textarea'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        formField: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean indicating whether the property is a form field.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        groupName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the name of the group to which the property belongs.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        hasUniqueValue: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean indicating whether the property has a unique value.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean indicating whether the property is hidden.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the display label for the property.'),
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
              "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.array(OptionInputSchema),
            v.description(
              'An array of OptionInput objects representing the options available for the property.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        showCurrencySymbol: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether to show the currency symbol for the property.',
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
              "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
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
            v.description(
              "A string indicating the data type of the property. Valid values include 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', and 'string'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSchemas: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .output(CollectionResponseObjectSchemaNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSchemasObjectType: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(ObjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSchemasObjectType: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        allowsSensitiveProperties: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean that specifies if the object type allows properties marked as sensitive.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        clearDescription: v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the description should be cleared or reset.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing a description of the object type.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        labels: v.optional(ObjectTypeDefinitionLabelsSchema),
        primaryDisplayProperty: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string that identifies the primary property used for displaying the object.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        requiredProperties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of strings indicating which properties are required for the object type.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        restorable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the object type can be restored after deletion.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        searchableProperties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of strings specifying which properties can be used in search queries.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        secondaryDisplayProperties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of strings that list additional properties used for displaying the object.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ObjectTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSchemasObjectTypeAssociations: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        fromObjectTypeId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the object type from which the association originates.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the association, used to identify and reference the relationship.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        toObjectTypeId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the object type to which the association is directed.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        associationId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMediaBridge202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        allowImportOnDisconnect: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether import is allowed when the connection is disconnected.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        moduleName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The module name associated with the media bridge provider. It is a string value.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the media bridge provider. It is a string value.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAt: v.pipe(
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
          v.description(
            'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(MediaBridgeProviderRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsEventVisibility: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(EventVisibilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSettingsEventVisibility: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        eventType: v.pipe(
          v.picklist(['ALL', 'ATTENTION_SPAN', 'MEDIA_PLAYS', 'MEDIA_PLAYS_PERCENT']),
          v.description(
            'A string representing the type of event whose visibility settings are being changed.',
          ),
          v.metadata({ examples: [null] }),
        ),
        showInReporting: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the event should be included in reporting.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        showInTimeline: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the event should be displayed in the timeline.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        showInWorkflows: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the event should be available for use in workflows.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAt: v.pipe(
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
          v.description(
            'A string representing the date and time when the visibility settings were last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(EventVisibilityChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsObjectDefinitions: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        mediaTypes: v.pipe(
          v.array(
            v.pipe(
              v.picklist(['VIDEO', 'AUDIO', 'DOCUMENT', 'OTHER', 'IMAGE']),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            "An array of strings representing the types of media objects that can be created. Valid values include 'VIDEO', 'AUDIO', 'DOCUMENT', 'OTHER', and 'IMAGE'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BulkIntegratorObjectCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsObjectDefinitionsMediaType: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        mediaType: v.pipe(
          v.picklist(['AUDIO', 'DOCUMENT', 'IMAGE', 'OTHER', 'VIDEO']),
          v.metadata({ examples: [null] }),
        ),
        includeFullDefinition: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(ObjectDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        domainPortalId: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            -1,
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(OEmbedDomainsCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        endpoints: EndpointsSchema,
        portalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        domainPortalId: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            -1,
          ),
          v.metadata({ examples: [null] }),
        ),
        id: v.optional(
          v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        oEmbedDomainId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        oEmbedDomainId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        endpoints: EndpointsSchema,
        portalId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsRegister: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        allowImportOnDisconnect: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether import is allowed when the connection is disconnected.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        moduleName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The module name associated with the media bridge provider. It is a string value.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the media bridge provider. It is a string value.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        updatedAt: v.pipe(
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
          v.description(
            'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(MediaBridgeProviderRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsVideoAssociationDefinition: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
