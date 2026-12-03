import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BigQueryDatasetSourceSchema,
  DataExchangeSchema,
  DataProviderSchema,
  DestinationDatasetSchema,
  EmptySchema,
  GetPolicyOptionsSchema,
  ListDataExchangesResponseSchema,
  ListListingsResponseSchema,
  ListOrgDataExchangesResponseSchema,
  ListingSchema,
  PolicySchema,
  PublisherSchema,
  SubscribeListingResponseSchema,
  TestIamPermissionsResponseSchema,
} from '../components'

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Gets the details of a listing.',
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
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Deletes a listing.',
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
    tags: ['projects'],
    description: 'Updates an existing listing.',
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
      'updateMask?': type('string'),
      'bigqueryDataset?': BigQueryDatasetSourceSchema,
      'categories?': type(
        type.enumerated(
          'CATEGORY_UNSPECIFIED',
          'CATEGORY_OTHERS',
          'CATEGORY_ADVERTISING_AND_MARKETING',
          'CATEGORY_COMMERCE',
          'CATEGORY_CLIMATE_AND_ENVIRONMENT',
          'CATEGORY_DEMOGRAPHICS',
          'CATEGORY_ECONOMICS',
          'CATEGORY_EDUCATION',
          'CATEGORY_ENERGY',
          'CATEGORY_FINANCIAL',
          'CATEGORY_GAMING',
          'CATEGORY_GEOSPATIAL',
          'CATEGORY_HEALTHCARE_AND_LIFE_SCIENCE',
          'CATEGORY_MEDIA',
          'CATEGORY_PUBLIC_SECTOR',
          'CATEGORY_RETAIL',
          'CATEGORY_SPORTS',
          'CATEGORY_SCIENCE_AND_RESEARCH',
          'CATEGORY_TRANSPORTATION_AND_LOGISTICS',
          'CATEGORY_TRAVEL_AND_TOURISM',
        ),
      )
        .array()
        .describe('Optional. Categories of the listing. Up to two categories are allowed.'),
      'dataProvider?': DataProviderSchema,
      'description?': type('string').describe(
        'Optional. Short description of the listing. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
      ),
      'displayName?': type('string').describe(
        "Required. Human-readable display name of the listing. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.",
      ),
      'documentation?': type('string').describe('Optional. Documentation describing the listing.'),
      'icon?': type('string').describe(
        'Optional. Base64 encoded image representing the listing. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the contents of the field are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
      ),
      'primaryContact?': type('string').describe(
        'Optional. Email or URL of the primary point of contact of the listing. Max Length: 1000 bytes.',
      ),
      'publisher?': PublisherSchema,
      'requestAccess?': type('string').describe(
        'Optional. Email or URL of the request access of the listing. Subscribers can use this reference to request access. Max Length: 1000 bytes.',
      ),
      'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE'").describe(
        'Output only. Current state of the listing.',
      ),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameSubscribe = os
  .route({
    method: 'POST',
    path: '/v1/{name}:subscribe',
    tags: ['projects'],
    description:
      "Subscribes to a listing. Currently, with Analytics Hub, you can create listings that reference only BigQuery datasets. Upon subscription to a listing for a BigQuery dataset, Analytics Hub creates a linked dataset in the subscriber's project.",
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
      'destinationDataset?': DestinationDatasetSchema,
    }),
  )
  .output(SubscribeListingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationDataExchanges = os
  .route({
    method: 'GET',
    path: '/v1/{organization}/dataExchanges',
    tags: ['organizations'],
    description: 'Lists all data exchanges from projects in a given organization and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      organization: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListOrgDataExchangesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentDataExchanges = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/dataExchanges',
    tags: ['projects'],
    description: 'Lists all data exchanges in a given project and location.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListDataExchangesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDataExchanges = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/dataExchanges',
    tags: ['projects'],
    description: 'Creates a new data exchange.',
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
      'dataExchangeId?': type('string'),
      'description?': type('string').describe(
        'Optional. Description of the data exchange. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
      ),
      'displayName?': type('string').describe(
        'Required. Human-readable display name of the data exchange. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and must not start or end with spaces. Default value is an empty string. Max length: 63 bytes.',
      ),
      'documentation?': type('string').describe(
        'Optional. Documentation describing the data exchange.',
      ),
      'icon?': type('string').describe(
        'Optional. Base64 encoded image representing the data exchange. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
      ),
      'listingCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Output only. Number of listings contained in the data exchange.'),
      'name?': type('string').describe(
        'Output only. The resource name of the data exchange. e.g. `projects/myproject/locations/US/dataExchanges/123`.',
      ),
      'primaryContact?': type('string').describe(
        'Optional. Email or URL of the primary point of contact of the data exchange. Max Length: 1000 bytes.',
      ),
    }),
  )
  .output(DataExchangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentListings = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/listings',
    tags: ['projects'],
    description: 'Lists all listings in a given project and location.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListListingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentListings = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/listings',
    tags: ['projects'],
    description: 'Creates a new listing.',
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
      'listingId?': type('string'),
      'bigqueryDataset?': BigQueryDatasetSourceSchema,
      'categories?': type(
        type.enumerated(
          'CATEGORY_UNSPECIFIED',
          'CATEGORY_OTHERS',
          'CATEGORY_ADVERTISING_AND_MARKETING',
          'CATEGORY_COMMERCE',
          'CATEGORY_CLIMATE_AND_ENVIRONMENT',
          'CATEGORY_DEMOGRAPHICS',
          'CATEGORY_ECONOMICS',
          'CATEGORY_EDUCATION',
          'CATEGORY_ENERGY',
          'CATEGORY_FINANCIAL',
          'CATEGORY_GAMING',
          'CATEGORY_GEOSPATIAL',
          'CATEGORY_HEALTHCARE_AND_LIFE_SCIENCE',
          'CATEGORY_MEDIA',
          'CATEGORY_PUBLIC_SECTOR',
          'CATEGORY_RETAIL',
          'CATEGORY_SPORTS',
          'CATEGORY_SCIENCE_AND_RESEARCH',
          'CATEGORY_TRANSPORTATION_AND_LOGISTICS',
          'CATEGORY_TRAVEL_AND_TOURISM',
        ),
      )
        .array()
        .describe('Optional. Categories of the listing. Up to two categories are allowed.'),
      'dataProvider?': DataProviderSchema,
      'description?': type('string').describe(
        'Optional. Short description of the listing. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
      ),
      'displayName?': type('string').describe(
        "Required. Human-readable display name of the listing. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.",
      ),
      'documentation?': type('string').describe('Optional. Documentation describing the listing.'),
      'icon?': type('string').describe(
        'Optional. Base64 encoded image representing the listing. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the contents of the field are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
      ),
      'name?': type('string').describe(
        'Output only. The resource name of the listing. e.g. `projects/myproject/locations/US/dataExchanges/123/listings/456`',
      ),
      'primaryContact?': type('string').describe(
        'Optional. Email or URL of the primary point of contact of the listing. Max Length: 1000 bytes.',
      ),
      'publisher?': PublisherSchema,
      'requestAccess?': type('string').describe(
        'Optional. Email or URL of the request access of the listing. Subscribers can use this reference to request access. Max Length: 1000 bytes.',
      ),
      'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE'").describe(
        'Output only. Current state of the listing.',
      ),
    }),
  )
  .output(ListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceGetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:getIamPolicy',
    tags: ['projects'],
    description: 'Gets the IAM policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'options?': GetPolicyOptionsSchema,
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:setIamPolicy',
    tags: ['projects'],
    description: 'Sets the IAM policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'policy?': PolicySchema,
      'updateMask?': type('string').describe(
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      ),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:testIamPermissions',
    tags: ['projects'],
    description: 'Returns the permissions that a caller has.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
