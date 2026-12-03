import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Gets the details of a listing.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ListingSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes a listing.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Updates an existing listing.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        bigqueryDataset: v.optional(BigQueryDatasetSourceSchema),
        categories: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
              ]),
            ),
            v.description('Optional. Categories of the listing. Up to two categories are allowed.'),
          ),
        ),
        dataProvider: v.optional(DataProviderSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Short description of the listing. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. Human-readable display name of the listing. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.",
            ),
          ),
        ),
        documentation: v.optional(
          v.pipe(v.string(), v.description('Optional. Documentation describing the listing.')),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Base64 encoded image representing the listing. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the contents of the field are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
            ),
          ),
        ),
        primaryContact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Email or URL of the primary point of contact of the listing. Max Length: 1000 bytes.',
            ),
          ),
        ),
        publisher: v.optional(PublisherSchema),
        requestAccess: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Email or URL of the request access of the listing. Subscribers can use this reference to request access. Max Length: 1000 bytes.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE']),
            v.description('Output only. Current state of the listing.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ListingSchema),
  postV1NameSubscribe: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:subscribe',
      tags: ['projects'],
      description:
        "Subscribes to a listing. Currently, with Analytics Hub, you can create listings that reference only BigQuery datasets. Upon subscription to a listing for a BigQuery dataset, Analytics Hub creates a linked dataset in the subscriber's project.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        destinationDataset: v.optional(DestinationDatasetSchema),
      }),
    )
    .output(SubscribeListingResponseSchema),
  getV1OrganizationDataExchanges: oc
    .route({
      method: 'GET',
      path: '/v1/{organization}/dataExchanges',
      tags: ['organizations'],
      description: 'Lists all data exchanges from projects in a given organization and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        organization: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOrgDataExchangesResponseSchema),
  getV1ParentDataExchanges: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/dataExchanges',
      tags: ['projects'],
      description: 'Lists all data exchanges in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListDataExchangesResponseSchema),
  postV1ParentDataExchanges: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/dataExchanges',
      tags: ['projects'],
      description: 'Creates a new data exchange.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dataExchangeId: v.optional(v.string()),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Description of the data exchange. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Human-readable display name of the data exchange. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and must not start or end with spaces. Default value is an empty string. Max length: 63 bytes.',
            ),
          ),
        ),
        documentation: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Documentation describing the data exchange.'),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Base64 encoded image representing the data exchange. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
            ),
          ),
        ),
        listingCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Number of listings contained in the data exchange.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the data exchange. e.g. `projects/myproject/locations/US/dataExchanges/123`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        primaryContact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Email or URL of the primary point of contact of the data exchange. Max Length: 1000 bytes.',
            ),
          ),
        ),
      }),
    )
    .output(DataExchangeSchema),
  getV1ParentListings: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/listings',
      tags: ['projects'],
      description: 'Lists all listings in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListListingsResponseSchema),
  postV1ParentListings: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/listings',
      tags: ['projects'],
      description: 'Creates a new listing.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        listingId: v.optional(v.string()),
        bigqueryDataset: v.optional(BigQueryDatasetSourceSchema),
        categories: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
              ]),
            ),
            v.description('Optional. Categories of the listing. Up to two categories are allowed.'),
          ),
        ),
        dataProvider: v.optional(DataProviderSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Short description of the listing. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. Human-readable display name of the listing. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.",
            ),
          ),
        ),
        documentation: v.optional(
          v.pipe(v.string(), v.description('Optional. Documentation describing the listing.')),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Base64 encoded image representing the listing. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the contents of the field are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the listing. e.g. `projects/myproject/locations/US/dataExchanges/123/listings/456`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        primaryContact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Email or URL of the primary point of contact of the listing. Max Length: 1000 bytes.',
            ),
          ),
        ),
        publisher: v.optional(PublisherSchema),
        requestAccess: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Email or URL of the request access of the listing. Subscribers can use this reference to request access. Max Length: 1000 bytes.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE']),
            v.description('Output only. Current state of the listing.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ListingSchema),
  postV1ResourceGetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:getIamPolicy',
      tags: ['projects'],
      description: 'Gets the IAM policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        options: v.optional(GetPolicyOptionsSchema),
      }),
    )
    .output(PolicySchema),
  postV1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:setIamPolicy',
      tags: ['projects'],
      description: 'Sets the IAM policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        policy: v.optional(PolicySchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  postV1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:testIamPermissions',
      tags: ['projects'],
      description: 'Returns the permissions that a caller has.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
