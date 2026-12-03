import { oc } from '@orpc/contract'
import * as z from 'zod'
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
        updateMask: z.string().exactOptional(),
        bigqueryDataset: BigQueryDatasetSourceSchema.exactOptional(),
        categories: z
          .array(
            z.enum([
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
          )
          .meta({
            description: 'Optional. Categories of the listing. Up to two categories are allowed.',
          })
          .exactOptional(),
        dataProvider: DataProviderSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional. Short description of the listing. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              "Required. Human-readable display name of the listing. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.",
          })
          .exactOptional(),
        documentation: z
          .string()
          .meta({ description: 'Optional. Documentation describing the listing.' })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              'Optional. Base64 encoded image representing the listing. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the contents of the field are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
          })
          .exactOptional(),
        primaryContact: z
          .string()
          .meta({
            description:
              'Optional. Email or URL of the primary point of contact of the listing. Max Length: 1000 bytes.',
          })
          .exactOptional(),
        publisher: PublisherSchema.exactOptional(),
        requestAccess: z
          .string()
          .meta({
            description:
              'Optional. Email or URL of the request access of the listing. Subscribers can use this reference to request access. Max Length: 1000 bytes.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE'])
          .meta({ description: 'Output only. Current state of the listing.', readOnly: true })
          .exactOptional(),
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
        destinationDataset: DestinationDatasetSchema.exactOptional(),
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
      z.object({
        organization: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
        dataExchangeId: z.string().exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional. Description of the data exchange. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. Human-readable display name of the data exchange. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and must not start or end with spaces. Default value is an empty string. Max length: 63 bytes.',
          })
          .exactOptional(),
        documentation: z
          .string()
          .meta({ description: 'Optional. Documentation describing the data exchange.' })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              'Optional. Base64 encoded image representing the data exchange. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
          })
          .exactOptional(),
        listingCount: z
          .int32()
          .meta({
            description: 'Output only. Number of listings contained in the data exchange.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the data exchange. e.g. `projects/myproject/locations/US/dataExchanges/123`.',
            readOnly: true,
          })
          .exactOptional(),
        primaryContact: z
          .string()
          .meta({
            description:
              'Optional. Email or URL of the primary point of contact of the data exchange. Max Length: 1000 bytes.',
          })
          .exactOptional(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
        listingId: z.string().exactOptional(),
        bigqueryDataset: BigQueryDatasetSourceSchema.exactOptional(),
        categories: z
          .array(
            z.enum([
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
          )
          .meta({
            description: 'Optional. Categories of the listing. Up to two categories are allowed.',
          })
          .exactOptional(),
        dataProvider: DataProviderSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional. Short description of the listing. The description must not contain Unicode non-characters and C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). Default value is an empty string. Max length: 2000 bytes.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              "Required. Human-readable display name of the listing. The display name must contain only Unicode letters, numbers (0-9), underscores (_), dashes (-), spaces ( ), ampersands (&) and can't start or end with spaces. Default value is an empty string. Max length: 63 bytes.",
          })
          .exactOptional(),
        documentation: z
          .string()
          .meta({ description: 'Optional. Documentation describing the listing.' })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              'Optional. Base64 encoded image representing the listing. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the contents of the field are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the listing. e.g. `projects/myproject/locations/US/dataExchanges/123/listings/456`',
            readOnly: true,
          })
          .exactOptional(),
        primaryContact: z
          .string()
          .meta({
            description:
              'Optional. Email or URL of the primary point of contact of the listing. Max Length: 1000 bytes.',
          })
          .exactOptional(),
        publisher: PublisherSchema.exactOptional(),
        requestAccess: z
          .string()
          .meta({
            description:
              'Optional. Email or URL of the request access of the listing. Subscribers can use this reference to request access. Max Length: 1000 bytes.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE'])
          .meta({ description: 'Output only. Current state of the listing.', readOnly: true })
          .exactOptional(),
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
      z.object({
        resource: z.string(),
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
        options: GetPolicyOptionsSchema.exactOptional(),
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
      z.object({
        resource: z.string(),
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
        policy: PolicySchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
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
      z.object({
        resource: z.string(),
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
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
