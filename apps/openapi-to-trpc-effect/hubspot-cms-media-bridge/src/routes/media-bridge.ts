import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(AttentionSpanEventRequestSchema))
    .output(Schema.toStandardSchemaV1(AttentionSpanEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609EventsMediaPlayed: t.procedure
    .input(Schema.toStandardSchemaV1(MediaPlayedEventRequestSchema))
    .output(Schema.toStandardSchemaV1(MediaPlayedEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609EventsMediaPlayedPercent: t.procedure
    .input(Schema.toStandardSchemaV1(MediaPlayedPercentageEventRequestSchema))
    .output(Schema.toStandardSchemaV1(MediaPlayedPercentageEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePropertyNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          calculationFormula: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A string representing the formula used to calculate the property's value, applicable for calculated properties.",
              jsonSchemaExamples: [null],
            }),
          ),
          currencyPropertyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string that specifies the name of the property used to determine the currency for currency-type properties.',
              jsonSchemaExamples: [null],
            }),
          ),
          dataSensitivity: Schema.optionalKey(
            Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
              description:
                "A string indicating the sensitivity level of the data, such as 'PII' (Personally Identifiable Information).",
              jsonSchemaExamples: [null],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string providing a description of the property, explaining its purpose or usage.',
              jsonSchemaExamples: [null],
            }),
          ),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'An integer that determines the order in which the property is displayed relative to other properties.',
              jsonSchemaExamples: [null],
            }),
          ),
          externalOptions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean that specifies whether the property options are managed externally.',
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
            description:
              "A string indicating the field type for the property, such as 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', or 'textarea'.",
            jsonSchemaExamples: [null],
          }),
          formField: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the property is available for use in forms.',
              jsonSchemaExamples: [null],
            }),
          ),
          groupName: Schema.String.annotate({
            description:
              'The name of the group to which the property belongs, represented as a string.',
            jsonSchemaExamples: [null],
          }),
          hasUniqueValue: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the property must have a unique value across all records.',
              jsonSchemaExamples: [null],
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean that specifies whether the property is hidden from user interfaces.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description:
              'A string representing the display label for the property, used in user interfaces.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description:
              'The unique name of the property. It is a string that identifies the property within the object type.',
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
                "A string that provides a hint for displaying number properties, such as 'unformatted', 'formatted', 'currency', 'percentage', 'duration', or 'probability'.",
              jsonSchemaExamples: [null],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(OptionInputSchema).annotate({
              description:
                "An array of OptionInput objects, specifying the options available for properties of type 'enumeration'.",
              jsonSchemaExamples: [null],
            }),
          ),
          referencedObjectType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string that denotes the object type referenced by the property, if applicable.',
              jsonSchemaExamples: [null],
            }),
          ),
          showCurrencySymbol: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether to display a currency symbol for currency-type properties.',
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
                "A string that provides a hint for displaying text properties, such as 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', or 'postal_code'.",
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
            description:
              "The data type of the property, which can be one of 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', or 'string'.",
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PropertyNameSchema).annotate({
            description:
              'An array of property names to be processed in the batch operation. Each item in the array is expected to be a string representing a property name.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PropertyCreateSchema).annotate({
            description:
              'An array of PropertyCreate objects, each representing a property to be created. This is a required field.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.annotate({
            description:
              'A boolean indicating whether to include archived properties in the batch read. Defaults to false if not specified.',
            jsonSchemaExamples: [null],
          }),
          dataSensitivity: Schema.Literals([
            'highly_sensitive',
            'non_sensitive',
            'sensitive',
          ]).annotate({
            description:
              'A string representing the sensitivity level of the data being accessed. This property helps in determining the security measures needed for handling the data.',
            jsonSchemaExamples: [null],
          }),
          inputs: Schema.Array(PropertyNameSchema).annotate({
            description:
              'An array of strings, each representing a property name to be included in the batch read operation.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePropertyGroupNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdPropertiesObjectTypeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'An integer representing the order in which the property group should be displayed relative to other groups.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.String.annotate({
            description:
              'The display label for the property group. This is a string that is shown in the user interface to represent the group.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.String.annotate({
            description:
              'The unique name of the property group. This is a string that identifies the group within the system.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          groupName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'An integer indicating the display order of the property group.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the label of the property group.',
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
  getMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdPropertiesObjectTypePropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          calculationFormula: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A string representing the formula used for calculating the property's value.",
              jsonSchemaExamples: [null],
            }),
          ),
          currencyPropertyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing the name of the currency property associated with this property.',
              jsonSchemaExamples: [null],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing a description of the property.',
              jsonSchemaExamples: [null],
            }),
          ),
          displayOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'An integer indicating the display order of the property.',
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
              description:
                "A string specifying the field type of the property. Valid values include 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', and 'textarea'.",
              jsonSchemaExamples: [null],
            }),
          ),
          formField: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean indicating whether the property is a form field.',
              jsonSchemaExamples: [null],
            }),
          ),
          groupName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing the name of the group to which the property belongs.',
              jsonSchemaExamples: [null],
            }),
          ),
          hasUniqueValue: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean indicating whether the property has a unique value.',
              jsonSchemaExamples: [null],
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean indicating whether the property is hidden.',
              jsonSchemaExamples: [null],
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the display label for the property.',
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
                "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
              jsonSchemaExamples: [null],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Array(OptionInputSchema).annotate({
              description:
                'An array of OptionInput objects representing the options available for the property.',
              jsonSchemaExamples: [null],
            }),
          ),
          showCurrencySymbol: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether to show the currency symbol for the property.',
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
                "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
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
              description:
                "A string indicating the data type of the property. Valid values include 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', and 'string'.",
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
  getMediaBridge202609AppIdSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseObjectSchemaNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSchemasObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSchemasObjectType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          allowsSensitiveProperties: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean that specifies if the object type allows properties marked as sensitive.',
              jsonSchemaExamples: [null],
            }),
          ),
          clearDescription: Schema.Boolean.annotate({
            description: 'A boolean indicating whether the description should be cleared or reset.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing a description of the object type.',
              jsonSchemaExamples: [null],
            }),
          ),
          labels: Schema.optionalKey(ObjectTypeDefinitionLabelsSchema),
          primaryDisplayProperty: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string that identifies the primary property used for displaying the object.',
              jsonSchemaExamples: [null],
            }),
          ),
          requiredProperties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of strings indicating which properties are required for the object type.',
              jsonSchemaExamples: [null],
            }),
          ),
          restorable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the object type can be restored after deletion.',
              jsonSchemaExamples: [null],
            }),
          ),
          searchableProperties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of strings specifying which properties can be used in search queries.',
              jsonSchemaExamples: [null],
            }),
          ),
          secondaryDisplayProperties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of strings that list additional properties used for displaying the object.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTypeDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSchemasObjectTypeAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          fromObjectTypeId: Schema.String.annotate({
            description:
              'The unique identifier for the object type from which the association originates.',
            jsonSchemaExamples: [null],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the association, used to identify and reference the relationship.',
              jsonSchemaExamples: [null],
            }),
          ),
          toObjectTypeId: Schema.String.annotate({
            description:
              'The unique identifier for the object type to which the association is directed.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          associationId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMediaBridge202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          allowImportOnDisconnect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether import is allowed when the connection is disconnected.',
              jsonSchemaExamples: [null],
            }),
          ),
          moduleName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The module name associated with the media bridge provider. It is a string value.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the media bridge provider. It is a string value.',
              jsonSchemaExamples: [null],
            }),
          ),
          updatedAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
              jsonSchemaExamples: [null],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaBridgeProviderRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsEventVisibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventVisibilityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSettingsEventVisibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          eventType: Schema.Literals([
            'ALL',
            'ATTENTION_SPAN',
            'MEDIA_PLAYS',
            'MEDIA_PLAYS_PERCENT',
          ]).annotate({
            description:
              'A string representing the type of event whose visibility settings are being changed.',
            jsonSchemaExamples: [null],
          }),
          showInReporting: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the event should be included in reporting.',
              jsonSchemaExamples: [null],
            }),
          ),
          showInTimeline: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the event should be displayed in the timeline.',
              jsonSchemaExamples: [null],
            }),
          ),
          showInWorkflows: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the event should be available for use in workflows.',
              jsonSchemaExamples: [null],
            }),
          ),
          updatedAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'A string representing the date and time when the visibility settings were last updated, in ISO 8601 format.',
              jsonSchemaExamples: [null],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventVisibilityChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsObjectDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          mediaTypes: Schema.Array(
            Schema.Literals(['VIDEO', 'AUDIO', 'DOCUMENT', 'OTHER', 'IMAGE']).annotate({
              jsonSchemaExamples: [null],
            }),
          ).annotate({
            description:
              "An array of strings representing the types of media objects that can be created. Valid values include 'VIDEO', 'AUDIO', 'DOCUMENT', 'OTHER', and 'IMAGE'.",
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkIntegratorObjectCreationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsObjectDefinitionsMediaType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          mediaType: Schema.Literals(['AUDIO', 'DOCUMENT', 'IMAGE', 'OTHER', 'VIDEO']).annotate({
            jsonSchemaExamples: [null],
          }),
          includeFullDefinition: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          domainPortalId: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OEmbedDomainsCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          endpoints: EndpointsSchema,
          portalId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegratorOEmbedDomainModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaBridge202609AppIdSettingsOembedDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          domainPortalId: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
            .annotate({ jsonSchemaExamples: [null] }),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          oEmbedDomainId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegratorOEmbedDomainModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          oEmbedDomainId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          endpoints: EndpointsSchema,
          portalId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegratorOEmbedDomainModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          allowImportOnDisconnect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether import is allowed when the connection is disconnected.',
              jsonSchemaExamples: [null],
            }),
          ),
          moduleName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The module name associated with the media bridge provider. It is a string value.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the media bridge provider. It is a string value.',
              jsonSchemaExamples: [null],
            }),
          ),
          updatedAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
              jsonSchemaExamples: [null],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaBridgeProviderRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaBridge202609AppIdSettingsVideoAssociationDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociationDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
