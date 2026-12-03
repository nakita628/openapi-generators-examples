import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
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
  postMediaBridge202609AppIdPropertiesObjectType: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        calculationFormula: z
          .string()
          .meta({
            description:
              "A string representing the formula used to calculate the property's value, applicable for calculated properties.",
            examples: [null],
          })
          .exactOptional(),
        currencyPropertyName: z
          .string()
          .meta({
            description:
              'A string that specifies the name of the property used to determine the currency for currency-type properties.',
            examples: [null],
          })
          .exactOptional(),
        dataSensitivity: z
          .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
          .meta({
            description:
              "A string indicating the sensitivity level of the data, such as 'PII' (Personally Identifiable Information).",
            examples: [null],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A string providing a description of the property, explaining its purpose or usage.',
            examples: [null],
          })
          .exactOptional(),
        displayOrder: z
          .int32()
          .meta({
            description:
              'An integer that determines the order in which the property is displayed relative to other properties.',
            examples: [null],
          })
          .exactOptional(),
        externalOptions: z
          .boolean()
          .meta({
            description:
              'A boolean that specifies whether the property options are managed externally.',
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
          .meta({
            description:
              "A string indicating the field type for the property, such as 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', or 'textarea'.",
            examples: [null],
          }),
        formField: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the property is available for use in forms.',
            examples: [null],
          })
          .exactOptional(),
        groupName: z
          .string()
          .meta({
            description:
              'The name of the group to which the property belongs, represented as a string.',
            examples: [null],
          }),
        hasUniqueValue: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether the property must have a unique value across all records.',
            examples: [null],
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({
            description:
              'A boolean that specifies whether the property is hidden from user interfaces.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'A string representing the display label for the property, used in user interfaces.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'The unique name of the property. It is a string that identifies the property within the object type.',
            examples: [null],
          }),
        numberDisplayHint: z
          .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
          .meta({
            description:
              "A string that provides a hint for displaying number properties, such as 'unformatted', 'formatted', 'currency', 'percentage', 'duration', or 'probability'.",
            examples: [null],
          })
          .exactOptional(),
        options: z
          .array(OptionInputSchema)
          .meta({
            description:
              "An array of OptionInput objects, specifying the options available for properties of type 'enumeration'.",
            examples: [null],
          })
          .exactOptional(),
        referencedObjectType: z
          .string()
          .meta({
            description:
              'A string that denotes the object type referenced by the property, if applicable.',
            examples: [null],
          })
          .exactOptional(),
        showCurrencySymbol: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether to display a currency symbol for currency-type properties.',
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
              "A string that provides a hint for displaying text properties, such as 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', or 'postal_code'.",
            examples: [null],
          })
          .exactOptional(),
        type: z
          .enum(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'])
          .meta({
            description:
              "The data type of the property, which can be one of 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', or 'string'.",
            examples: [null],
          }),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchArchive: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PropertyNameSchema)
          .meta({
            description:
              'An array of property names to be processed in the batch operation. Each item in the array is expected to be a string representing a property name.',
            examples: [null],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchCreate: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PropertyCreateSchema)
          .meta({
            description:
              'An array of PropertyCreate objects, each representing a property to be created. This is a required field.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchRead: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether to include archived properties in the batch read. Defaults to false if not specified.',
            examples: [null],
          }),
        dataSensitivity: z
          .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
          .meta({
            description:
              'A string representing the sensitivity level of the data being accessed. This property helps in determining the security measures needed for handling the data.',
            examples: [null],
          }),
        inputs: z
          .array(PropertyNameSchema)
          .meta({
            description:
              'An array of strings, each representing a property name to be included in the batch read operation.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroups: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePropertyGroupNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeGroups: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        displayOrder: z
          .int32()
          .meta({
            description:
              'An integer representing the order in which the property group should be displayed relative to other groups.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'The display label for the property group. This is a string that is shown in the user interface to represent the group.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'The unique name of the property group. This is a string that identifies the group within the system.',
            examples: [null],
          }),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PropertyGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        displayOrder: z
          .int32()
          .meta({
            description: 'An integer indicating the display order of the property group.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A string representing the label of the property group.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PropertyGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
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
  deleteMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
        calculationFormula: z
          .string()
          .meta({
            description:
              "A string representing the formula used for calculating the property's value.",
            examples: [null],
          })
          .exactOptional(),
        currencyPropertyName: z
          .string()
          .meta({
            description:
              'A string representing the name of the currency property associated with this property.',
            examples: [null],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A string providing a description of the property.',
            examples: [null],
          })
          .exactOptional(),
        displayOrder: z
          .int32()
          .meta({
            description: 'An integer indicating the display order of the property.',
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
          .meta({
            description:
              "A string specifying the field type of the property. Valid values include 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', and 'textarea'.",
            examples: [null],
          })
          .exactOptional(),
        formField: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the property is a form field.',
            examples: [null],
          })
          .exactOptional(),
        groupName: z
          .string()
          .meta({
            description:
              'A string representing the name of the group to which the property belongs.',
            examples: [null],
          })
          .exactOptional(),
        hasUniqueValue: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the property has a unique value.',
            examples: [null],
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the property is hidden.',
            examples: [null],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'A string representing the display label for the property.',
            examples: [null],
          })
          .exactOptional(),
        numberDisplayHint: z
          .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
          .meta({
            description:
              "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
            examples: [null],
          })
          .exactOptional(),
        options: z
          .array(OptionInputSchema)
          .meta({
            description:
              'An array of OptionInput objects representing the options available for the property.',
            examples: [null],
          })
          .exactOptional(),
        showCurrencySymbol: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether to show the currency symbol for the property.',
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
              "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
            examples: [null],
          })
          .exactOptional(),
        type: z
          .enum(['bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', 'string'])
          .meta({
            description:
              "A string indicating the data type of the property. Valid values include 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', and 'string'.",
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSchemas: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseObjectSchemaNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSchemasObjectType: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(ObjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSchemasObjectType: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        allowsSensitiveProperties: z
          .boolean()
          .meta({
            description:
              'A boolean that specifies if the object type allows properties marked as sensitive.',
            examples: [null],
          })
          .exactOptional(),
        clearDescription: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the description should be cleared or reset.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({
            description: 'A string providing a description of the object type.',
            examples: [null],
          })
          .exactOptional(),
        labels: ObjectTypeDefinitionLabelsSchema.exactOptional(),
        primaryDisplayProperty: z
          .string()
          .meta({
            description:
              'A string that identifies the primary property used for displaying the object.',
            examples: [null],
          })
          .exactOptional(),
        requiredProperties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings indicating which properties are required for the object type.',
            examples: [null],
          })
          .exactOptional(),
        restorable: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether the object type can be restored after deletion.',
            examples: [null],
          })
          .exactOptional(),
        searchableProperties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings specifying which properties can be used in search queries.',
            examples: [null],
          })
          .exactOptional(),
        secondaryDisplayProperties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings that list additional properties used for displaying the object.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(ObjectTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSchemasObjectTypeAssociations: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        fromObjectTypeId: z
          .string()
          .meta({
            description:
              'The unique identifier for the object type from which the association originates.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description:
              'The name of the association, used to identify and reference the relationship.',
            examples: [null],
          })
          .exactOptional(),
        toObjectTypeId: z
          .string()
          .meta({
            description:
              'The unique identifier for the object type to which the association is directed.',
            examples: [null],
          }),
      }),
    )
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        associationId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMediaBridge202609AppIdSettings: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        allowImportOnDisconnect: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether import is allowed when the connection is disconnected.',
            examples: [null],
          })
          .exactOptional(),
        moduleName: z
          .string()
          .meta({
            description:
              'The module name associated with the media bridge provider. It is a string value.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the media bridge provider. It is a string value.',
            examples: [null],
          })
          .exactOptional(),
        updatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
            examples: [null],
          }),
      }),
    )
    .output(MediaBridgeProviderRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsEventVisibility: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(EventVisibilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSettingsEventVisibility: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        eventType: z
          .enum(['ALL', 'ATTENTION_SPAN', 'MEDIA_PLAYS', 'MEDIA_PLAYS_PERCENT'])
          .meta({
            description:
              'A string representing the type of event whose visibility settings are being changed.',
            examples: [null],
          }),
        showInReporting: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the event should be included in reporting.',
            examples: [null],
          })
          .exactOptional(),
        showInTimeline: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether the event should be displayed in the timeline.',
            examples: [null],
          })
          .exactOptional(),
        showInWorkflows: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether the event should be available for use in workflows.',
            examples: [null],
          })
          .exactOptional(),
        updatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A string representing the date and time when the visibility settings were last updated, in ISO 8601 format.',
            examples: [null],
          }),
      }),
    )
    .output(EventVisibilityChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsObjectDefinitions: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        mediaTypes: z
          .array(
            z.enum(['VIDEO', 'AUDIO', 'DOCUMENT', 'OTHER', 'IMAGE']).meta({ examples: [null] }),
          )
          .meta({
            description:
              "An array of strings representing the types of media objects that can be created. Valid values include 'VIDEO', 'AUDIO', 'DOCUMENT', 'OTHER', and 'IMAGE'.",
            examples: [null],
          }),
      }),
    )
    .output(BulkIntegratorObjectCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsObjectDefinitionsMediaType: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        mediaType: z
          .enum(['AUDIO', 'DOCUMENT', 'IMAGE', 'OTHER', 'VIDEO'])
          .meta({ examples: [null] }),
        includeFullDefinition: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ObjectDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        domainPortalId: z
          .int32()
          .default(-1)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(OEmbedDomainsCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        endpoints: EndpointsSchema,
        portalId: z
          .int32()
          .meta({
            description:
              'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        domainPortalId: z
          .int32()
          .default(-1)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        oEmbedDomainId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        oEmbedDomainId: z.string().meta({ examples: [null] }),
        endpoints: EndpointsSchema,
        portalId: z
          .int32()
          .meta({
            description:
              'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsRegister: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        allowImportOnDisconnect: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether import is allowed when the connection is disconnected.',
            examples: [null],
          })
          .exactOptional(),
        moduleName: z
          .string()
          .meta({
            description:
              'The module name associated with the media bridge provider. It is a string value.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the media bridge provider. It is a string value.',
            examples: [null],
          })
          .exactOptional(),
        updatedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
            examples: [null],
          }),
      }),
    )
    .output(MediaBridgeProviderRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsVideoAssociationDefinition: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
