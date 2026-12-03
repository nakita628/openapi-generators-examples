import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postMediaBridge202609EventsAttentionSpan: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/events/attention-span',
      tags: ['Advanced'],
      summary: 'Create Event',
      description:
        'Create a new attention span event in the MediaBridgeService. This endpoint is used to record attention span events, which can be useful for tracking user engagement with media content. The request must include a valid JSON body conforming to the AttentionSpanEventRequest schema.',
      successDescription: 'successful operation',
    })
    .input(AttentionSpanEventRequestSchema)
    .output(AttentionSpanEventSchema),
  postMediaBridge202609EventsMediaPlayed: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/events/media-played',
      tags: ['Advanced'],
      summary: 'Create',
      description:
        'Create a media played event in the HubSpot account. This endpoint is used to log when media content has been played, which can be useful for tracking user engagement with media resources.',
      successDescription: 'successful operation',
    })
    .input(MediaPlayedEventRequestSchema)
    .output(MediaPlayedEventSchema),
  postMediaBridge202609EventsMediaPlayedPercent: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/events/media-played-percent',
      tags: ['Advanced'],
      summary: 'Record Media Played Percentage',
      description:
        'This endpoint allows you to record the percentage of media that has been played. It is useful for tracking user engagement with media content, such as videos or audio files, by capturing the extent to which the media has been consumed. This data can be used for analytics and improving content delivery strategies.',
      successDescription: 'successful operation',
    })
    .input(MediaPlayedPercentageEventRequestSchema)
    .output(MediaPlayedPercentageEventSchema),
  getMediaBridge202609AppIdPropertiesObjectType: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}',
      tags: ['Basic'],
      summary: 'Retrieve properties',
      description:
        'Retrieve properties for a specified object type within a given app. This endpoint allows you to filter properties based on whether they are archived and to specify which properties to include in the response. It is useful for accessing and managing the properties associated with different object types in your application.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePropertyNoPagingSchema),
  postMediaBridge202609AppIdPropertiesObjectType: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}',
      tags: ['Basic'],
      summary: 'Create property',
      description:
        'Create a new property for a specified object type within a given app in the MediaBridge service. This endpoint allows you to define new properties that can be used to store additional information related to the object type. The request must include the necessary property details in the request body.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PropertySchema),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchArchive: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/archive',
      tags: ['Batch'],
      summary: 'Batch archive properties',
      description:
        'Archive multiple properties for a specified object type within a given app. This endpoint is useful for managing large sets of properties that are no longer needed or should be hidden from active use. It requires specifying the app ID and object type in the path parameters.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        inputs: z
          .array(PropertyNameSchema)
          .meta({
            description:
              'An array of property names to be processed in the batch operation. Each item in the array is expected to be a string representing a property name.',
            examples: [null],
          }),
      }),
    ),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchCreate: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/create',
      tags: ['Batch'],
      summary: 'Batch create properties',
      description:
        'Create multiple properties in a batch for a specified object type within a given app. This endpoint is useful for efficiently setting up multiple properties at once, reducing the need for multiple individual API calls.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(BatchResponsePropertySchema),
  postMediaBridge202609AppIdPropertiesObjectTypeBatchRead: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/batch/read',
      tags: ['Batch'],
      summary: 'Batch read properties',
      description:
        'Retrieve a batch of properties for a specified object type within a given app. This endpoint is useful for fetching multiple properties efficiently in a single request, especially when dealing with large datasets or when specific properties are needed for processing.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(BatchResponsePropertySchema),
  getMediaBridge202609AppIdPropertiesObjectTypeGroups: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/groups',
      tags: ['Basic'],
      summary: 'List groups',
      description:
        'Retrieve a list of property groups for a specified object type within a given app. This endpoint is useful for obtaining organizational information about properties associated with different object types in your application.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePropertyGroupNoPagingSchema),
  postMediaBridge202609AppIdPropertiesObjectTypeGroups: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/groups',
      tags: ['Basic'],
      summary: 'Create Group',
      description:
        'Create a new property group for a specified object type within a given app. This endpoint allows you to organize properties into groups, making it easier to manage and categorize them within your application.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PropertyGroupSchema),
  getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/groups/{groupName}',
      tags: ['Basic'],
      summary: 'Retrieve group',
      description:
        'Retrieve a specific property group for a given object type within an app. This endpoint is useful for accessing detailed information about how properties are grouped under a specific group name for a particular object type in your application.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PropertyGroupSchema),
  deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: oc
    .route({
      method: 'DELETE',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/groups/{groupName}',
      tags: ['Basic'],
      summary: 'Delete group',
      description:
        "Delete a specific property group for a given object type within an app. This operation is useful for removing unnecessary or obsolete property groups, helping to maintain a clean and organized structure within your app's properties.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        groupName: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
  patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName: oc
    .route({
      method: 'PATCH',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/groups/{groupName}',
      tags: ['Basic'],
      summary: 'Update group',
      description:
        'Update the properties of a specific group within a specified object type for a given app. This operation allows you to modify the details of a property group, such as its label or display order, within the context of the MediaBridge service.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PropertyGroupSchema),
  getMediaBridge202609AppIdPropertiesObjectTypePropertyName: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/{propertyName}',
      tags: ['Basic'],
      summary: 'Retrieve property',
      description:
        'Retrieve a specific property for a given object type within a specified app. This endpoint allows you to access details about a property, including its configuration and settings, for a particular object type identified by the property name. This can be useful for understanding property configurations or for integration purposes.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PropertySchema),
  deleteMediaBridge202609AppIdPropertiesObjectTypePropertyName: oc
    .route({
      method: 'DELETE',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/{propertyName}',
      tags: ['Basic'],
      summary: 'Delete property',
      description:
        'Delete a specific property from a given object type within an app. This operation is useful for removing properties that are no longer needed or were created in error. The endpoint requires specifying the app ID, object type, and property name to identify the property to be deleted.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    ),
  patchMediaBridge202609AppIdPropertiesObjectTypePropertyName: oc
    .route({
      method: 'PATCH',
      path: '/media-bridge/2026-09/{appId}/properties/{objectType}/{propertyName}',
      tags: ['Basic'],
      summary: 'Update property',
      description:
        "Update an existing property for a specified object type within a given app. This operation allows you to modify the details of a property, such as its label, type, or description, to better fit your application's requirements.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(PropertySchema),
  getMediaBridge202609AppIdSchemas: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/schemas',
      tags: ['Basic'],
      summary: 'Retrieve schemas',
      description:
        'Retrieve the schemas associated with a specific app in the HubSpot account. This endpoint allows you to fetch schema details, which can be useful for understanding the data structure and properties associated with the app. You can optionally filter the results to include only archived schemas.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseObjectSchemaNoPagingSchema),
  getMediaBridge202609AppIdSchemasObjectType: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/schemas/{objectType}',
      tags: ['Basic'],
      summary: 'Retrieve schema',
      description:
        'Retrieve the schema for a specific object type within a given app in your HubSpot account. This endpoint is useful for understanding the structure and properties of a particular object type, which can assist in data integration and management tasks.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    )
    .output(ObjectSchemaSchema),
  patchMediaBridge202609AppIdSchemasObjectType: oc
    .route({
      method: 'PATCH',
      path: '/media-bridge/2026-09/{appId}/schemas/{objectType}',
      tags: ['Basic'],
      summary: 'Update schema',
      description:
        'Update the schema for a specific object type within a given app. This operation allows you to modify the existing schema details, which can be useful for adapting to changes in data structure requirements or business logic.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(ObjectTypeDefinitionSchema),
  postMediaBridge202609AppIdSchemasObjectTypeAssociations: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/schemas/{objectType}/associations',
      tags: ['Advanced'],
      summary: 'Create associations',
      description:
        'Create new associations for a specified object type within a given app. This endpoint allows you to define relationships between different object types, enhancing data connectivity and integration within your HubSpot account.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(AssociationDefinitionSchema),
  deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationId: oc
    .route({
      method: 'DELETE',
      path: '/media-bridge/2026-09/{appId}/schemas/{objectType}/associations/{associationId}',
      tags: ['Basic'],
      summary: 'Delete association',
      description:
        'Remove an existing association between schemas for a specified app in the MediaBridge service. This operation is useful when you need to disassociate entities that are no longer related or to clean up outdated associations.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        associationId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
  putMediaBridge202609AppIdSettings: oc
    .route({
      method: 'PUT',
      path: '/media-bridge/2026-09/{appId}/settings',
      tags: ['Basic'],
      summary: 'Update settings',
      description:
        'Update the settings for a specific app in the MediaBridgeService. This endpoint allows you to modify the configuration settings associated with the specified appId. It is useful for updating app-specific settings to ensure they align with your current requirements.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(MediaBridgeProviderRegistrationResponseSchema),
  getMediaBridge202609AppIdSettingsEventVisibility: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/settings/event-visibility',
      tags: ['Basic'],
      summary: 'Retrieve settings',
      description:
        'Retrieve the event visibility settings for a specific app in the MediaBridge service. This endpoint provides information on how events are visible within the specified application context.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    )
    .output(EventVisibilityResponseSchema),
  patchMediaBridge202609AppIdSettingsEventVisibility: oc
    .route({
      method: 'PATCH',
      path: '/media-bridge/2026-09/{appId}/settings/event-visibility',
      tags: ['Basic'],
      summary: 'Update settings',
      description:
        "Update the event visibility settings for a specific app in the MediaBridgeService. This operation allows you to modify how events are displayed or managed for the specified app. It is useful for configuring event visibility preferences based on your application's requirements.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(EventVisibilityChangeSchema),
  postMediaBridge202609AppIdSettingsObjectDefinitions: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/settings/object-definitions',
      tags: ['Advanced'],
      summary: 'Create Object Definitions',
      description:
        'Create new object definitions for a specific app in the HubSpot Media Bridge. This endpoint is used to define new objects that can be utilized within the app, allowing for customization and integration of media-related functionalities.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(BulkIntegratorObjectCreationResponseSchema),
  getMediaBridge202609AppIdSettingsObjectDefinitionsMediaType: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/settings/object-definitions/{mediaType}',
      tags: ['Basic'],
      summary: 'Retrieve object definitions',
      description:
        'Retrieve the object definitions for a specified media type within an app. This endpoint allows you to access the settings related to the object definitions of various media types such as VIDEO, AUDIO, DOCUMENT, OTHER, and IMAGE. It is useful for understanding the structure and properties associated with different media types in your application.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        mediaType: z
          .enum(['AUDIO', 'DOCUMENT', 'IMAGE', 'OTHER', 'VIDEO'])
          .meta({ examples: [null] }),
        includeFullDefinition: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ObjectDefinitionResponseSchema),
  getMediaBridge202609AppIdSettingsOembedDomains: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/settings/oembed-domains',
      tags: ['Basic'],
      summary: 'List OEmbed Domains',
      description:
        'Retrieve the list of OEmbed domains associated with a specific app in your HubSpot account. This endpoint is useful for managing and verifying the domains that are allowed to embed media content. It provides a way to ensure that only trusted domains are used for embedding media.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        domainPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(OEmbedDomainsCollectionResponseSchema),
  postMediaBridge202609AppIdSettingsOembedDomains: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/settings/oembed-domains',
      tags: ['Basic'],
      summary: 'Create',
      description:
        'Create a new oEmbed domain setting for a specific app in your HubSpot account. This endpoint allows you to define domains that can be used for oEmbed purposes, facilitating the integration of media content from external sources.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(IntegratorOEmbedDomainModelSchema),
  deleteMediaBridge202609AppIdSettingsOembedDomains: oc
    .route({
      method: 'DELETE',
      path: '/media-bridge/2026-09/{appId}/settings/oembed-domains',
      tags: ['Basic'],
      summary: 'Delete domains',
      description:
        "Delete oEmbed domains associated with a specific app in HubSpot. This operation allows you to manage and remove domains that are no longer needed for embedding media content within the app's settings.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        domainPortalId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
  getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: oc
    .route({
      method: 'GET',
      path: '/media-bridge/2026-09/{appId}/settings/oembed-domains/{oEmbedDomainId}',
      tags: ['Basic'],
      summary: 'Retrieve domain',
      description:
        'Retrieve details of a specific oEmbed domain for a given app. This endpoint is useful for fetching configuration or settings related to oEmbed domains associated with a particular application.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        oEmbedDomainId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(IntegratorOEmbedDomainModelSchema),
  patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId: oc
    .route({
      method: 'PATCH',
      path: '/media-bridge/2026-09/{appId}/settings/oembed-domains/{oEmbedDomainId}',
      tags: ['Basic'],
      summary: 'Update oEmbed domain',
      description:
        'Update the settings for a specific oEmbed domain associated with a given app. This endpoint allows you to modify the configuration of an oEmbed domain, which can be useful for managing how media content is embedded across different domains.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(IntegratorOEmbedDomainModelSchema),
  postMediaBridge202609AppIdSettingsRegister: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/settings/register',
      tags: ['Advanced'],
      summary: 'Register Settings',
      description:
        'Register settings for a specific app in the MediaBridge service. This endpoint is deprecated and should be used with caution. It allows for the registration of settings associated with the specified app ID.',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
    .output(MediaBridgeProviderRegistrationResponseSchema),
  postMediaBridge202609AppIdSettingsVideoAssociationDefinition: oc
    .route({
      method: 'POST',
      path: '/media-bridge/2026-09/{appId}/settings/video-association-definition',
      tags: ['Advanced'],
      summary: 'Define Video Association',
      description:
        'Create a video association definition for a specific application in the HubSpot Media Bridge. This endpoint is used to define how videos are associated with other objects within the specified app. It is particularly useful for applications that need to manage video content and its relationships programmatically.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    )
    .output(AssociationDefinitionSchema),
}
