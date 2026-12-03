import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        bigqueryDataset: v.optional(
          v.pipe(
            BigQueryDatasetSourceSchema,
            v.description('Required. Shared dataset i.e. BigQuery dataset source.'),
          ),
        ),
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
        dataProvider: v.optional(
          v.pipe(
            DataProviderSchema,
            v.description('Optional. Details of the data provider who owns the source data.'),
          ),
        ),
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
        publisher: v.optional(
          v.pipe(
            PublisherSchema,
            v.description(
              'Optional. Details of the publisher who owns the listing and who can share the source data.',
            ),
          ),
        ),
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
    .output(ListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSubscribe: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        destinationDataset: v.optional(
          v.pipe(
            DestinationDatasetSchema,
            v.description('BigQuery destination dataset to create for the subscriber.'),
          ),
        ),
      }),
    )
    .output(SubscribeListingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationDataExchanges: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        organization: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOrgDataExchangesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDataExchanges: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListDataExchangesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDataExchanges: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(DataExchangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentListings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentListings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        listingId: v.optional(v.string()),
        bigqueryDataset: v.optional(
          v.pipe(
            BigQueryDatasetSourceSchema,
            v.description('Required. Shared dataset i.e. BigQuery dataset source.'),
          ),
        ),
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
        dataProvider: v.optional(
          v.pipe(
            DataProviderSchema,
            v.description('Optional. Details of the data provider who owns the source data.'),
          ),
        ),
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
        publisher: v.optional(
          v.pipe(
            PublisherSchema,
            v.description(
              'Optional. Details of the publisher who owns the listing and who can share the source data.',
            ),
          ),
        ),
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
    .output(ListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceGetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        options: v.optional(
          v.pipe(
            GetPolicyOptionsSchema,
            v.description(
              'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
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
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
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
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
