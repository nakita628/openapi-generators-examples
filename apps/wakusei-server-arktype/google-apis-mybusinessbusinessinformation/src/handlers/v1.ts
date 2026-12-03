import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdWordsLocationExtensionsSchema,
  AttributeSchema,
  AttributesSchema,
  BatchGetCategoriesResponseSchema,
  BusinessHoursSchema,
  CategoriesSchema,
  EmptySchema,
  LatLngSchema,
  ListAttributeMetadataResponseSchema,
  ListCategoriesResponseSchema,
  ListLocationsResponseSchema,
  LocationSchema,
  MetadataSchema,
  MoreHoursSchema,
  OpenInfoSchema,
  PhoneNumbersSchema,
  PostalAddressSchema,
  ProfileSchema,
  RelationshipDataSchema,
  SearchChainsResponseSchema,
  SearchGoogleLocationsResponseSchema,
  ServiceAreaBusinessSchema,
  ServiceItemSchema,
  SpecialHoursSchema,
} from '../components'

export const getV1Attributes = os
  .route({
    method: 'GET',
    path: '/v1/attributes',
    tags: ['attributes'],
    description:
      'Returns the list of attributes that would be available for a location with the given primary category and country.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'categoryName?': type('string'),
      'languageCode?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'parent?': type('string'),
      'regionCode?': type('string'),
      'showAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListAttributeMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Categories = os
  .route({
    method: 'GET',
    path: '/v1/categories',
    tags: ['categories'],
    description:
      "Returns a list of business categories. Search will match the category name but not the category ID. Search only matches the front of a category name (that is, 'food' may return 'Food Court' but not 'Fast Food Restaurant').",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'languageCode?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'regionCode?': type('string'),
      'view?': type("'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'"),
    }),
  )
  .output(ListCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CategoriesBatchGet = os
  .route({
    method: 'GET',
    path: '/v1/categories:batchGet',
    tags: ['categories'],
    description:
      'Returns a list of business categories for the provided language and GConcept ids.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'languageCode?': type('string'),
      'names?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'regionCode?': type('string'),
      'view?': type("'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'"),
    }),
  )
  .output(BatchGetCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChainsSearch = os
  .route({
    method: 'GET',
    path: '/v1/chains:search',
    tags: ['chains'],
    description: 'Searches the chain based on chain name.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'chainName?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SearchChainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1GoogleLocationsSearch = os
  .route({
    method: 'POST',
    path: '/v1/googleLocations:search',
    tags: ['googleLocations'],
    description: 'Search all of the possible locations that are a match to the specified request.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'location?': LocationSchema,
      'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      ),
      'query?': type('string').describe(
        'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
      ),
    }),
  )
  .output(SearchGoogleLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['locations'],
    description: 'Looks up all the attributes set for a given location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(AttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['locations'],
    description:
      'Deletes a location. If this location cannot be deleted using the API and it is marked so in the `google.mybusiness.businessinformation.v1.LocationState`, use the [Google Business Profile](https://business.google.com/manage/) website.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['locations'],
    description: 'Update attributes for a given location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'attributeMask?': type('string'),
      'attributes?': type(AttributeSchema)
        .array()
        .describe('A collection of attributes that need to be updated.'),
    }),
  )
  .output(AttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameAssociate = os
  .route({
    method: 'POST',
    path: '/v1/{name}:associate',
    tags: ['locations'],
    description:
      'Associates a location to a place ID. Any previous association is overwritten. This operation is only valid if the location is unverified. The association must be valid, that is, it appears in the list of `SearchGoogleLocations`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'placeId?': type('string').describe(
        'The association to establish. If not set, it indicates no match.',
      ),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameClearLocationAssociation = os
  .route({
    method: 'POST',
    path: '/v1/{name}:clearLocationAssociation',
    tags: ['locations'],
    description:
      'Clears an association between a location and its place ID. This operation is only valid if the location is unverified.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameGetGoogleUpdated = os
  .route({
    method: 'GET',
    path: '/v1/{name}:getGoogleUpdated',
    tags: ['locations'],
    description: 'Gets the Google-updated version of the specified location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(AttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentLocations = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/locations',
    tags: ['accounts'],
    description: 'Lists the locations for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentLocations = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/locations',
    tags: ['accounts'],
    description: 'Creates a new Location that will be owned by the logged in user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'adWordsLocationExtensions?': AdWordsLocationExtensionsSchema,
      'categories?': CategoriesSchema,
      'labels?': type('string[]').describe(
        'Optional. A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Must be between 1-255 characters per label.',
      ),
      'languageCode?': type('string').describe(
        'Immutable. The language of the location. Set during creation and not updateable.',
      ),
      'latlng?': LatLngSchema,
      'metadata?': MetadataSchema,
      'moreHours?': type(MoreHoursSchema)
        .array()
        .describe(
          "Optional. More hours for a business's different departments or specific customers.",
        ),
      'name?': type('string').describe(
        'Google identifier for this location in the form: `locations/{location_id}`.',
      ),
      'openInfo?': OpenInfoSchema,
      'phoneNumbers?': PhoneNumbersSchema,
      'profile?': ProfileSchema,
      'regularHours?': BusinessHoursSchema,
      'relationshipData?': RelationshipDataSchema,
      'serviceArea?': ServiceAreaBusinessSchema,
      'serviceItems?': type(ServiceItemSchema)
        .array()
        .describe(
          'Optional. List of services supported by merchants. A service can be haircut, install water heater, etc. Duplicated service items will be removed automatically.',
        ),
      'specialHours?': SpecialHoursSchema,
      'storeCode?': type('string').describe(
        'Optional. External identifier for this location, which must be unique within a given account. This is a means of associating the location with your own records.',
      ),
      'storefrontAddress?': PostalAddressSchema,
      'title?': type('string').describe(
        'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      ),
      'websiteUri?': type('string').describe(
        'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
