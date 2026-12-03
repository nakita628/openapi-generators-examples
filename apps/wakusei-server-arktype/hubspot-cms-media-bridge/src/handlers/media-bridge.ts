import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postMediaBridge202609EventsAttentionSpan = os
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
  .output(AttentionSpanEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609EventsMediaPlayed = os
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
  .output(MediaPlayedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609EventsMediaPlayedPercent = os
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
  .output(MediaPlayedPercentageEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdPropertiesObjectType = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'properties?': type('string'),
    }),
  )
  .output(CollectionResponsePropertyNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdPropertiesObjectType = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      'calculationFormula?': type('string').describe(
        "A string representing the formula used to calculate the property's value, applicable for calculated properties.",
      ),
      'currencyPropertyName?': type('string').describe(
        'A string that specifies the name of the property used to determine the currency for currency-type properties.',
      ),
      'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
        "A string indicating the sensitivity level of the data, such as 'PII' (Personally Identifiable Information).",
      ),
      'description?': type('string').describe(
        'A string providing a description of the property, explaining its purpose or usage.',
      ),
      'displayOrder?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'An integer that determines the order in which the property is displayed relative to other properties.',
      ),
      'externalOptions?': type('boolean').describe(
        'A boolean that specifies whether the property options are managed externally.',
      ),
      fieldType: type(
        "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
      ).describe(
        "A string indicating the field type for the property, such as 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', or 'textarea'.",
      ),
      'formField?': type('boolean').describe(
        'A boolean indicating whether the property is available for use in forms.',
      ),
      groupName: type('string').describe(
        'The name of the group to which the property belongs, represented as a string.',
      ),
      'hasUniqueValue?': type('boolean').describe(
        'A boolean indicating whether the property must have a unique value across all records.',
      ),
      'hidden?': type('boolean').describe(
        'A boolean that specifies whether the property is hidden from user interfaces.',
      ),
      label: type('string').describe(
        'A string representing the display label for the property, used in user interfaces.',
      ),
      name: type('string').describe(
        'The unique name of the property. It is a string that identifies the property within the object type.',
      ),
      'numberDisplayHint?': type(
        "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
      ).describe(
        "A string that provides a hint for displaying number properties, such as 'unformatted', 'formatted', 'currency', 'percentage', 'duration', or 'probability'.",
      ),
      'options?': type(OptionInputSchema)
        .array()
        .describe(
          "An array of OptionInput objects, specifying the options available for properties of type 'enumeration'.",
        ),
      'referencedObjectType?': type('string').describe(
        'A string that denotes the object type referenced by the property, if applicable.',
      ),
      'showCurrencySymbol?': type('boolean').describe(
        'A boolean indicating whether to display a currency symbol for currency-type properties.',
      ),
      'textDisplayHint?': type(
        "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
      ).describe(
        "A string that provides a hint for displaying text properties, such as 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', or 'postal_code'.",
      ),
      type: type(
        "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
      ).describe(
        "The data type of the property, which can be one of 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', or 'string'.",
      ),
    }),
  )
  .output(PropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdPropertiesObjectTypeBatchArchive = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      inputs: type(PropertyNameSchema)
        .array()
        .describe(
          'An array of property names to be processed in the batch operation. Each item in the array is expected to be a string representing a property name.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdPropertiesObjectTypeBatchCreate = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      inputs: type(PropertyCreateSchema)
        .array()
        .describe(
          'An array of PropertyCreate objects, each representing a property to be created. This is a required field.',
        ),
    }),
  )
  .output(BatchResponsePropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdPropertiesObjectTypeBatchRead = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      archived: type('boolean').describe(
        'A boolean indicating whether to include archived properties in the batch read. Defaults to false if not specified.',
      ),
      dataSensitivity: type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
        'A string representing the sensitivity level of the data being accessed. This property helps in determining the security measures needed for handling the data.',
      ),
      inputs: type(PropertyNameSchema)
        .array()
        .describe(
          'An array of strings, each representing a property name to be included in the batch read operation.',
        ),
    }),
  )
  .output(BatchResponsePropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdPropertiesObjectTypeGroups = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
    }),
  )
  .output(CollectionResponsePropertyGroupNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdPropertiesObjectTypeGroups = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      'displayOrder?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'An integer representing the order in which the property group should be displayed relative to other groups.',
      ),
      label: type('string').describe(
        'The display label for the property group. This is a string that is shown in the user interface to represent the group.',
      ),
      name: type('string').describe(
        'The unique name of the property group. This is a string that identifies the group within the system.',
      ),
    }),
  )
  .output(PropertyGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      groupName: type('string'),
      objectType: type('string'),
    }),
  )
  .output(PropertyGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      groupName: type('string'),
      objectType: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMediaBridge202609AppIdPropertiesObjectTypeGroupsGroupName = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      groupName: type('string'),
      objectType: type('string'),
      'displayOrder?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('An integer indicating the display order of the property group.'),
      'label?': type('string').describe('A string representing the label of the property group.'),
    }),
  )
  .output(PropertyGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdPropertiesObjectTypePropertyName = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      propertyName: type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'properties?': type('string'),
    }),
  )
  .output(PropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaBridge202609AppIdPropertiesObjectTypePropertyName = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      propertyName: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMediaBridge202609AppIdPropertiesObjectTypePropertyName = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      propertyName: type('string'),
      'calculationFormula?': type('string').describe(
        "A string representing the formula used for calculating the property's value.",
      ),
      'currencyPropertyName?': type('string').describe(
        'A string representing the name of the currency property associated with this property.',
      ),
      'description?': type('string').describe('A string providing a description of the property.'),
      'displayOrder?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('An integer indicating the display order of the property.'),
      'fieldType?': type(
        "'booleancheckbox' | 'calculation_equation' | 'checkbox' | 'date' | 'file' | 'html' | 'number' | 'phonenumber' | 'radio' | 'select' | 'text' | 'textarea'",
      ).describe(
        "A string specifying the field type of the property. Valid values include 'booleancheckbox', 'calculation_equation', 'checkbox', 'date', 'file', 'html', 'number', 'phonenumber', 'radio', 'select', 'text', and 'textarea'.",
      ),
      'formField?': type('boolean').describe(
        'A boolean indicating whether the property is a form field.',
      ),
      'groupName?': type('string').describe(
        'A string representing the name of the group to which the property belongs.',
      ),
      'hasUniqueValue?': type('boolean').describe(
        'A boolean indicating whether the property has a unique value.',
      ),
      'hidden?': type('boolean').describe('A boolean indicating whether the property is hidden.'),
      'label?': type('string').describe(
        'A string representing the display label for the property.',
      ),
      'numberDisplayHint?': type(
        "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
      ).describe(
        "A string providing a hint on how to display numbers. Valid values include 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
      ),
      'options?': type(OptionInputSchema)
        .array()
        .describe(
          'An array of OptionInput objects representing the options available for the property.',
        ),
      'showCurrencySymbol?': type('boolean').describe(
        'A boolean indicating whether to show the currency symbol for the property.',
      ),
      'textDisplayHint?': type(
        "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
      ).describe(
        "A string providing a hint on how to display text. Valid values include 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
      ),
      'type?': type(
        "'bool' | 'date' | 'datetime' | 'enumeration' | 'number' | 'phone_number' | 'string'",
      ).describe(
        "A string indicating the data type of the property. Valid values include 'bool', 'date', 'datetime', 'enumeration', 'number', 'phone_number', and 'string'.",
      ),
    }),
  )
  .output(PropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdSchemas = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CollectionResponseObjectSchemaNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdSchemasObjectType = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
    }),
  )
  .output(ObjectSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMediaBridge202609AppIdSchemasObjectType = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      'allowsSensitiveProperties?': type('boolean').describe(
        'A boolean that specifies if the object type allows properties marked as sensitive.',
      ),
      clearDescription: type('boolean').describe(
        'A boolean indicating whether the description should be cleared or reset.',
      ),
      'description?': type('string').describe(
        'A string providing a description of the object type.',
      ),
      'labels?': ObjectTypeDefinitionLabelsSchema,
      'primaryDisplayProperty?': type('string').describe(
        'A string that identifies the primary property used for displaying the object.',
      ),
      'requiredProperties?': type('string[]').describe(
        'An array of strings indicating which properties are required for the object type.',
      ),
      'restorable?': type('boolean').describe(
        'A boolean indicating whether the object type can be restored after deletion.',
      ),
      'searchableProperties?': type('string[]').describe(
        'An array of strings specifying which properties can be used in search queries.',
      ),
      'secondaryDisplayProperties?': type('string[]').describe(
        'An array of strings that list additional properties used for displaying the object.',
      ),
    }),
  )
  .output(ObjectTypeDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdSchemasObjectTypeAssociations = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objectType: type('string'),
      fromObjectTypeId: type('string').describe(
        'The unique identifier for the object type from which the association originates.',
      ),
      'name?': type('string').describe(
        'The name of the association, used to identify and reference the relationship.',
      ),
      toObjectTypeId: type('string').describe(
        'The unique identifier for the object type to which the association is directed.',
      ),
    }),
  )
  .output(AssociationDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaBridge202609AppIdSchemasObjectTypeAssociationsAssociationId = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      associationId: type('string'),
      objectType: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMediaBridge202609AppIdSettings = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'allowImportOnDisconnect?': type('boolean').describe(
        'A boolean indicating whether import is allowed when the connection is disconnected.',
      ),
      'moduleName?': type('string').describe(
        'The module name associated with the media bridge provider. It is a string value.',
      ),
      'name?': type('string').describe(
        'The name of the media bridge provider. It is a string value.',
      ),
      updatedAt: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
        ),
    }),
  )
  .output(MediaBridgeProviderRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdSettingsEventVisibility = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(EventVisibilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMediaBridge202609AppIdSettingsEventVisibility = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      eventType: type("'ALL' | 'ATTENTION_SPAN' | 'MEDIA_PLAYS' | 'MEDIA_PLAYS_PERCENT'").describe(
        'A string representing the type of event whose visibility settings are being changed.',
      ),
      'showInReporting?': type('boolean').describe(
        'A boolean indicating whether the event should be included in reporting.',
      ),
      'showInTimeline?': type('boolean').describe(
        'A boolean indicating whether the event should be displayed in the timeline.',
      ),
      'showInWorkflows?': type('boolean').describe(
        'A boolean indicating whether the event should be available for use in workflows.',
      ),
      updatedAt: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'A string representing the date and time when the visibility settings were last updated, in ISO 8601 format.',
        ),
    }),
  )
  .output(EventVisibilityChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdSettingsObjectDefinitions = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      mediaTypes: type("'VIDEO' | 'AUDIO' | 'DOCUMENT' | 'OTHER' | 'IMAGE'")
        .array()
        .describe(
          "An array of strings representing the types of media objects that can be created. Valid values include 'VIDEO', 'AUDIO', 'DOCUMENT', 'OTHER', and 'IMAGE'.",
        ),
    }),
  )
  .output(BulkIntegratorObjectCreationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdSettingsObjectDefinitionsMediaType = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      mediaType: type("'AUDIO' | 'DOCUMENT' | 'IMAGE' | 'OTHER' | 'VIDEO'"),
      'includeFullDefinition?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(ObjectDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdSettingsOembedDomains = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'domainPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(OEmbedDomainsCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdSettingsOembedDomains = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      endpoints: EndpointsSchema,
      'portalId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
      ),
    }),
  )
  .output(IntegratorOEmbedDomainModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMediaBridge202609AppIdSettingsOembedDomains = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'domainPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      oEmbedDomainId: type('string'),
    }),
  )
  .output(IntegratorOEmbedDomainModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMediaBridge202609AppIdSettingsOembedDomainsOEmbedDomainId = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      oEmbedDomainId: type('string'),
      endpoints: EndpointsSchema,
      'portalId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'An integer representing the unique identifier of the HubSpot portal where the oEmbed domain is being configured.',
      ),
    }),
  )
  .output(IntegratorOEmbedDomainModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdSettingsRegister = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'allowImportOnDisconnect?': type('boolean').describe(
        'A boolean indicating whether import is allowed when the connection is disconnected.',
      ),
      'moduleName?': type('string').describe(
        'The module name associated with the media bridge provider. It is a string value.',
      ),
      'name?': type('string').describe(
        'The name of the media bridge provider. It is a string value.',
      ),
      updatedAt: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The date and time when the media bridge provider was last updated, in ISO 8601 format.',
        ),
    }),
  )
  .output(MediaBridgeProviderRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMediaBridge202609AppIdSettingsVideoAssociationDefinition = os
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
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(AssociationDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
