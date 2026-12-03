import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      categoryName: z.string().exactOptional(),
      languageCode: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      parent: z.string().exactOptional(),
      regionCode: z.string().exactOptional(),
      showAll: z.stringbool().exactOptional(),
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      languageCode: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      regionCode: z.string().exactOptional(),
      view: z.enum(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      languageCode: z.string().exactOptional(),
      names: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      regionCode: z.string().exactOptional(),
      view: z.enum(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      chainName: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      location: LocationSchema.exactOptional(),
      pageSize: z
        .int32()
        .meta({
          description:
            'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
        })
        .exactOptional(),
      query: z
        .string()
        .meta({
          description:
            'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
        })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      attributeMask: z.string().exactOptional(),
      attributes: z
        .array(AttributeSchema)
        .meta({ description: 'A collection of attributes that need to be updated.' })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      placeId: z
        .string()
        .meta({ description: 'The association to establish. If not set, it indicates no match.' })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      readMask: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      readMask: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      requestId: z.string().exactOptional(),
      validateOnly: z.stringbool().exactOptional(),
      adWordsLocationExtensions: AdWordsLocationExtensionsSchema.exactOptional(),
      categories: CategoriesSchema.exactOptional(),
      labels: z
        .array(z.string())
        .meta({
          description:
            'Optional. A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Must be between 1-255 characters per label.',
        })
        .exactOptional(),
      languageCode: z
        .string()
        .meta({
          description:
            'Immutable. The language of the location. Set during creation and not updateable.',
        })
        .exactOptional(),
      latlng: LatLngSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      moreHours: z
        .array(MoreHoursSchema)
        .meta({
          description:
            "Optional. More hours for a business's different departments or specific customers.",
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Google identifier for this location in the form: `locations/{location_id}`.',
        })
        .exactOptional(),
      openInfo: OpenInfoSchema.exactOptional(),
      phoneNumbers: PhoneNumbersSchema.exactOptional(),
      profile: ProfileSchema.exactOptional(),
      regularHours: BusinessHoursSchema.exactOptional(),
      relationshipData: RelationshipDataSchema.exactOptional(),
      serviceArea: ServiceAreaBusinessSchema.exactOptional(),
      serviceItems: z
        .array(ServiceItemSchema)
        .meta({
          description:
            'Optional. List of services supported by merchants. A service can be haircut, install water heater, etc. Duplicated service items will be removed automatically.',
        })
        .exactOptional(),
      specialHours: SpecialHoursSchema.exactOptional(),
      storeCode: z
        .string()
        .meta({
          description:
            'Optional. External identifier for this location, which must be unique within a given account. This is a means of associating the location with your own records.',
        })
        .exactOptional(),
      storefrontAddress: PostalAddressSchema.exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'Required. Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
        })
        .exactOptional(),
      websiteUri: z
        .string()
        .meta({
          description:
            'Optional. A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
        })
        .exactOptional(),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
