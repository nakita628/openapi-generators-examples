import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountSchema,
  AccountStateSchema,
  AdWordsLocationExtensionsSchema,
  AddressInputSchema,
  AdminSchema,
  AnswerSchema,
  AttributeSchema,
  AttributionSchema,
  AuthorSchema,
  BasicMetricsRequestSchema,
  BatchGetBusinessCategoriesResponseSchema,
  BatchGetLocationsResponseSchema,
  BatchGetReviewsResponseSchema,
  BusinessHoursSchema,
  CallToActionSchema,
  CategorySchema,
  ChainSchema,
  CompleteVerificationResponseSchema,
  DimensionsSchema,
  DrivingDirectionMetricsRequestSchema,
  EmailInputSchema,
  EmptySchema,
  FetchVerificationOptionsResponseSchema,
  FindMatchingLocationsResponseSchema,
  GetGoogleUpdatedLodgingResponseSchema,
  GoogleUpdatedLocationSchema,
  LatLngSchema,
  ListAccountsResponseSchema,
  ListAnswersResponseSchema,
  ListAttributeMetadataResponseSchema,
  ListBusinessCategoriesResponseSchema,
  ListCustomerMediaItemsResponseSchema,
  ListInsuranceNetworksResponseSchema,
  ListInvitationsResponseSchema,
  ListLocalPostsResponseSchema,
  ListLocationAdminsResponseSchema,
  ListLocationsResponseSchema,
  ListMediaItemsResponseSchema,
  ListQuestionsResponseSchema,
  ListRecommendedGoogleLocationsResponseSchema,
  ListReviewsResponseSchema,
  ListVerificationsResponseSchema,
  LocalPostEventSchema,
  LocalPostOfferSchema,
  LocalPostSchema,
  LocationAssociationSchema,
  LocationKeySchema,
  LocationSchema,
  LocationStateSchema,
  MediaInsightsSchema,
  MediaItemDataRefSchema,
  MediaItemSchema,
  MetadataSchema,
  MoreHoursSchema,
  NotificationsSchema,
  OpenInfoSchema,
  OrganizationInfoSchema,
  PhoneInputSchema,
  PostalAddressSchema,
  PriceListSchema,
  ProfileSchema,
  QuestionSchema,
  RelationshipDataSchema,
  ReportLocalPostInsightsResponseSchema,
  ReportLocationInsightsResponseSchema,
  ReviewReplySchema,
  SearchChainsResponseSchema,
  SearchGoogleLocationsResponseSchema,
  ServiceAreaBusinessSchema,
  ServiceBusinessContextSchema,
  SpecialHoursSchema,
  VerifyLocationResponseSchema,
} from './components'

export const contract = {
  getV4Accounts: oc
    .route({
      method: 'GET',
      path: '/v4/accounts',
      tags: ['accounts'],
      description:
        'Lists all of the accounts for the authenticated user. This includes all accounts that the user owns, as well as any accounts for which the user has management rights.',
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
        name: z.string().exactOptional(),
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
    .output(ListAccountsResponseSchema),
  postV4Accounts: oc
    .route({
      method: 'POST',
      path: '/v4/accounts',
      tags: ['accounts'],
      description:
        'Creates an account with the specified name and type under the given parent. - Personal accounts and Organizations cannot be created. - User Groups cannot be created with a Personal account as primary owner. - Location Groups cannot be created with a primary owner of a Personal account if the Personal account is in an Organization. - Location Groups cannot own Location Groups. ',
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
        primaryOwner: z.string().exactOptional(),
        accountName: z
          .string()
          .meta({
            description:
              'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
          })
          .exactOptional(),
        accountNumber: z
          .string()
          .meta({ description: 'Account reference number if provisioned.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The resource name, in the format `accounts/{account_id}`.' })
          .exactOptional(),
        organizationInfo: OrganizationInfoSchema.exactOptional(),
        permissionLevel: z
          .enum(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL'])
          .meta({
            description:
              'Output only. Specifies the PermissionLevel the caller has for this account.',
          })
          .exactOptional(),
        role: z
          .enum(['ACCOUNT_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER'])
          .meta({
            description: 'Output only. Specifies the AccountRole the caller has for this account.',
          })
          .exactOptional(),
        state: AccountStateSchema.exactOptional(),
        type: z
          .enum([
            'ACCOUNT_TYPE_UNSPECIFIED',
            'PERSONAL',
            'LOCATION_GROUP',
            'USER_GROUP',
            'ORGANIZATION',
          ])
          .meta({ description: 'Output only. Specifies the AccountType of this account.' })
          .exactOptional(),
      }),
    )
    .output(AccountSchema),
  getV4Attributes: oc
    .route({
      method: 'GET',
      path: '/v4/attributes',
      tags: ['attributes'],
      description:
        'Returns the list of available attributes that would be available for a location with the given primary category and country.',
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
        categoryId: z.string().exactOptional(),
        country: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        name: z.string().exactOptional(),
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
    .output(ListAttributeMetadataResponseSchema),
  getV4Categories: oc
    .route({
      method: 'GET',
      path: '/v4/categories',
      tags: ['categories'],
      description:
        "Returns a list of business categories. Search will match the category name but not the category ID. *Note:* Search only matches the front of a category name (that is, 'food' may return 'Food Court' but not 'Fast Food Restaurant').",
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
        searchTerm: z.string().exactOptional(),
        view: z.enum(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(ListBusinessCategoriesResponseSchema),
  getV4CategoriesBatchGet: oc
    .route({
      method: 'GET',
      path: '/v4/categories:batchGet',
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
        categoryIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        languageCode: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
        view: z.enum(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(BatchGetBusinessCategoriesResponseSchema),
  getV4ChainsSearch: oc
    .route({
      method: 'GET',
      path: '/v4/chains:search',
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
        chainDisplayName: z.string().exactOptional(),
        resultCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(SearchChainsResponseSchema),
  postV4GoogleLocationsSearch: oc
    .route({
      method: 'POST',
      path: '/v4/googleLocations:search',
      tags: ['googleLocations'],
      description:
        'Search all of the possible locations that are a match to the specified request.',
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
        query: z
          .string()
          .meta({
            description:
              'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
          })
          .exactOptional(),
        resultCount: z
          .int32()
          .meta({
            description:
              'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchGoogleLocationsResponseSchema),
  getV4Name: oc
    .route({
      method: 'GET',
      path: '/v4/{name}',
      tags: ['chains'],
      description: 'Gets the specified chain. Returns `NOT_FOUND` if the chain does not exist.',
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
    .output(ChainSchema),
  putV4Name: oc
    .route({
      method: 'PUT',
      path: '/v4/{name}',
      tags: ['accounts'],
      description:
        'Sets the pubsub notification settings for the account informing Business Profile which topic to send pubsub notifications for: - New reviews for locations administered by the account. - Updated reviews for locations administered by the account. - New `GoogleUpdates` for locations administered by the account. An account will only have one notification settings resource, and only one pubsub topic can be set.',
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
        notificationTypes: z
          .array(
            z.enum([
              'NOTIFICATION_TYPE_UNSPECIFIED',
              'GOOGLE_UPDATE',
              'NEW_REVIEW',
              'UPDATED_REVIEW',
              'NEW_CUSTOMER_MEDIA',
              'NEW_QUESTION',
              'UPDATED_QUESTION',
              'NEW_ANSWER',
              'UPDATED_ANSWER',
              'UPDATED_LOCATION_STATE',
            ]),
          )
          .meta({
            description:
              'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
          })
          .exactOptional(),
        topicName: z
          .string()
          .meta({
            description:
              'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
          })
          .exactOptional(),
      }),
    )
    .output(NotificationsSchema),
  deleteV4Name: oc
    .route({
      method: 'DELETE',
      path: '/v4/{name}',
      tags: ['accounts'],
      description: 'Deletes a specific question written by the current user.',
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
  patchV4Name: oc
    .route({
      method: 'PATCH',
      path: '/v4/{name}',
      tags: ['accounts'],
      description: 'Updates a specific question written by the current user.',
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
        author: AuthorSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The timestamp for when the question was written.' })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
          })
          .exactOptional(),
        topAnswers: z
          .array(AnswerSchema)
          .meta({
            description:
              'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
          })
          .exactOptional(),
        totalAnswerCount: z
          .int32()
          .meta({
            description: 'Output only. The total number of answers posted for this question.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp for when the question was last modified.',
          })
          .exactOptional(),
        upvoteCount: z
          .int32()
          .meta({ description: 'Output only. The number of upvotes for the question.' })
          .exactOptional(),
      }),
    )
    .output(QuestionSchema),
  postV4NameLocalPostsReportInsights: oc
    .route({
      method: 'POST',
      path: '/v4/{name}/localPosts:reportInsights',
      tags: ['accounts'],
      description:
        'Returns insights for a set of local posts associated with a single listing. Which metrics and how they are reported are options specified in the request proto. *Note:* Insight reports are limited to 100 `local_post_names` per call.',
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
        basicRequest: BasicMetricsRequestSchema.exactOptional(),
        localPostNames: z
          .array(z.string())
          .meta({
            description:
              'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
          })
          .exactOptional(),
      }),
    )
    .output(ReportLocalPostInsightsResponseSchema),
  postV4NameLocationsBatchGet: oc
    .route({
      method: 'POST',
      path: '/v4/{name}/locations:batchGet',
      tags: ['accounts'],
      description: 'Gets all of the specified locations in the given account.',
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
        locationNames: z
          .array(z.string())
          .meta({ description: 'A collection of locations to fetch, specified by their names.' })
          .exactOptional(),
      }),
    )
    .output(BatchGetLocationsResponseSchema),
  postV4NameLocationsBatchGetReviews: oc
    .route({
      method: 'POST',
      path: '/v4/{name}/locations:batchGetReviews',
      tags: ['accounts'],
      description:
        'Returns the paginated list of reviews for all specified locations. This operation is only valid if the specified locations are verified. *Note:* Reviews are limited to a batch size of 200 `location_names` per call.',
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
        ignoreRatingOnlyReviews: z
          .boolean()
          .meta({ description: 'Whether to ignore rating-only reviews.' })
          .exactOptional(),
        locationNames: z
          .array(z.string())
          .meta({
            description:
              'A collection of locations to fetch reviews for, specified by their names.',
          })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({
            description:
              'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
          })
          .exactOptional(),
        pageSize: z
          .int32()
          .meta({ description: 'How many reviews to fetch per page. The default value is 200.' })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ description: 'If specified, it fetches the next page of reviews.' })
          .exactOptional(),
      }),
    )
    .output(BatchGetReviewsResponseSchema),
  postV4NameLocationsReportInsights: oc
    .route({
      method: 'POST',
      path: '/v4/{name}/locations:reportInsights',
      tags: ['accounts'],
      description:
        'Returns a report containing insights on one or more metrics by location. *Note:* Insight reports are limited to a batch size of 10 `location_names` per call.',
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
        basicRequest: BasicMetricsRequestSchema.exactOptional(),
        drivingDirectionsRequest: DrivingDirectionMetricsRequestSchema.exactOptional(),
        locationNames: z
          .array(z.string())
          .meta({
            description:
              'A collection of locations to fetch insights for, specified by their names.',
          })
          .exactOptional(),
      }),
    )
    .output(ReportLocationInsightsResponseSchema),
  putV4NameReply: oc
    .route({
      method: 'PUT',
      path: '/v4/{name}/reply',
      tags: ['accounts'],
      description:
        'Updates the reply to the specified review. A reply is created if one does not exist. This operation is only valid if the specified location is verified.',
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
        comment: z
          .string()
          .meta({
            description:
              'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The timestamp for when the reply was last modified.' })
          .exactOptional(),
      }),
    )
    .output(ReviewReplySchema),
  deleteV4NameReply: oc
    .route({
      method: 'DELETE',
      path: '/v4/{name}/reply',
      tags: ['accounts'],
      description:
        'Deletes the response to the specified review. This operation is only valid if the specified location is verified.',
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
  postV4NameAccept: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:accept',
      tags: ['accounts'],
      description: 'Accepts the specified invitation.',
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
  postV4NameAssociate: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:associate',
      tags: ['accounts'],
      description:
        'Associates a location to a place ID. Any previous association is overwritten. This operation is only valid if the location is unverified. The association must be valid, that is, it appears in the list of `FindMatchingLocations`.',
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
    .output(EmptySchema),
  postV4NameClearAssociation: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:clearAssociation',
      tags: ['accounts'],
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
    .output(EmptySchema),
  postV4NameComplete: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:complete',
      tags: ['accounts'],
      description:
        'Completes a `PENDING` verification. It is only necessary for non `AUTO` verification methods. `AUTO` verification request is instantly `VERIFIED` upon creation.',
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
        pin: z
          .string()
          .meta({ description: 'PIN code received by the merchant to complete the verification.' })
          .exactOptional(),
      }),
    )
    .output(CompleteVerificationResponseSchema),
  postV4NameDecline: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:decline',
      tags: ['accounts'],
      description: 'Declines the specified invitation.',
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
  postV4NameFetchVerificationOptions: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:fetchVerificationOptions',
      tags: ['accounts'],
      description:
        'Reports all eligible verification options for a location in a specific language.',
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
        context: ServiceBusinessContextSchema.exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
          })
          .exactOptional(),
      }),
    )
    .output(FetchVerificationOptionsResponseSchema),
  postV4NameFindMatches: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:findMatches',
      tags: ['accounts'],
      description:
        'Finds all of the possible locations that are a match to the specified location. This operation is only valid if the location is unverified.',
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
        languageCode: z
          .string()
          .meta({
            description: 'The preferred language for the matching location (in BCP-47 format).',
          })
          .exactOptional(),
        maxCacheDuration: z
          .string()
          .meta({ description: 'Deprecated. This field is ignored for all requests.' })
          .exactOptional(),
        numResults: z
          .int32()
          .meta({
            description:
              'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
          })
          .exactOptional(),
      }),
    )
    .output(FindMatchingLocationsResponseSchema),
  postV4NameGenerateAccountNumber: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:generateAccountNumber',
      tags: ['accounts'],
      description:
        'Generates an account number for this account. The account number is not provisioned when an account is created. Use this request to create an account number when it is required.',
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
    .output(AccountSchema),
  getV4NameGetGoogleUpdated: oc
    .route({
      method: 'GET',
      path: '/v4/{name}:getGoogleUpdated',
      tags: ['accounts'],
      description: 'Returns the Google updated Lodging of a specific location.',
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
    .output(GetGoogleUpdatedLodgingResponseSchema),
  getV4NameGoogleUpdated: oc
    .route({
      method: 'GET',
      path: '/v4/{name}:googleUpdated',
      tags: ['accounts'],
      description:
        'Gets the Google-updated version of the specified location. Returns `NOT_FOUND` if the location does not exist.',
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
    .output(GoogleUpdatedLocationSchema),
  getV4NameRecommendGoogleLocations: oc
    .route({
      method: 'GET',
      path: '/v4/{name}:recommendGoogleLocations',
      tags: ['accounts'],
      description:
        'List all the GoogleLocations that have been recommended to the specified Business Profile account. Recommendations are provided for personal accounts and location groups only, requests for all other account types will result in an error. The recommendations for location groups are based on the locations in that group. The recommendations for personal accounts are based on all of the locations that the user has access to on Business Profile (which includes locations they can access through location groups), and is a superset of all recommendations generated for the user.',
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
    .output(ListRecommendedGoogleLocationsResponseSchema),
  postV4NameReport: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:report',
      tags: ['googleLocations'],
      description: 'Report a GoogleLocation.',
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
        locationGroupName: z
          .string()
          .meta({
            description:
              'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
          })
          .exactOptional(),
        reportReasonBadLocation: z
          .enum([
            'BAD_LOCATION_REASON_UNSPECIFIED',
            'NOT_A_LOCATION',
            'PERMANENTLY_CLOSED',
            'DOES_NOT_EXIST',
            'SPAM',
            'NOT_A_BUSINESS',
            'MOVED',
            'DUPLICATE',
          ])
          .meta({
            description:
              'The reason for which the user is reporting this location when the issue is with the location itself.',
          })
          .exactOptional(),
        reportReasonBadRecommendation: z
          .enum([
            'BAD_RECOMMENDATION_REASON_UNSPECIFIED',
            'NOT_A_STORE_FRONT',
            'NOT_PART_OF_SUGGESTED_CHAIN',
            'IRRELEVANT',
          ])
          .meta({
            description:
              'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
          })
          .exactOptional(),
        reportReasonElaboration: z
          .string()
          .meta({
            description:
              'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
          })
          .exactOptional(),
        reportReasonLanguageCode: z
          .string()
          .meta({
            description:
              'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
          })
          .exactOptional(),
      }),
    )
    .output(EmptySchema),
  postV4NameTransfer: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:transfer',
      tags: ['accounts'],
      description:
        'Moves a location from an account that the user owns to another account that the same user administers. The user must be an owner of the account the location is currently associated with and must also be at least a manager of the destination account. Returns the Location with its new resource name.',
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
        toAccount: z
          .string()
          .meta({
            description:
              'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
          })
          .exactOptional(),
      }),
    )
    .output(LocationSchema),
  postV4NameVerify: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:verify',
      tags: ['accounts'],
      description: 'Starts the verification process for a location.',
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
        addressInput: AddressInputSchema.exactOptional(),
        context: ServiceBusinessContextSchema.exactOptional(),
        emailInput: EmailInputSchema.exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The BCP 47 language code representing the language that is to be used for the verification process.',
          })
          .exactOptional(),
        method: z
          .enum([
            'VERIFICATION_METHOD_UNSPECIFIED',
            'ADDRESS',
            'EMAIL',
            'PHONE_CALL',
            'SMS',
            'AUTO',
          ])
          .meta({ description: 'Verification method.' })
          .exactOptional(),
        phoneInput: PhoneInputSchema.exactOptional(),
      }),
    )
    .output(VerifyLocationResponseSchema),
  getV4ParentAdmins: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/admins',
      tags: ['accounts'],
      description: 'Lists all of the admins for the specified location.',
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
      }),
    )
    .output(ListLocationAdminsResponseSchema),
  postV4ParentAdmins: oc
    .route({
      method: 'POST',
      path: '/v4/{parent}/admins',
      tags: ['accounts'],
      description:
        'Invites the specified user to become an administrator for the specified location. The invitee must accept the invitation in order to be granted access to the location. See AcceptInvitation to programmatically accept an invitation.',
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
        adminName: z
          .string()
          .meta({
            description:
              "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
          })
          .exactOptional(),
        pendingInvitation: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
          })
          .exactOptional(),
        role: z
          .enum(['ADMIN_ROLE_UNSPECIFIED', 'OWNER', 'CO_OWNER', 'MANAGER', 'COMMUNITY_MANAGER'])
          .meta({
            description:
              'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
          })
          .exactOptional(),
      }),
    )
    .output(AdminSchema),
  getV4ParentAnswers: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/answers',
      tags: ['accounts'],
      description: 'Returns the paginated list of answers for a specified question.',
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
        orderBy: z.string().exactOptional(),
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
    .output(ListAnswersResponseSchema),
  deleteV4ParentAnswersDelete: oc
    .route({
      method: 'DELETE',
      path: '/v4/{parent}/answers:delete',
      tags: ['accounts'],
      description: 'Deletes the answer written by the current user to a question.',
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
      }),
    )
    .output(EmptySchema),
  postV4ParentAnswersUpsert: oc
    .route({
      method: 'POST',
      path: '/v4/{parent}/answers:upsert',
      tags: ['accounts'],
      description:
        'Creates an answer or updates the existing answer written by the user for the specified question. A user can only create one answer per question.',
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
        answer: AnswerSchema.exactOptional(),
      }),
    )
    .output(AnswerSchema),
  getV4ParentInsuranceNetworks: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/insuranceNetworks',
      tags: ['accounts'],
      description: 'Returns a list of all insurance networks supported by Google.',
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
        languageCode: z.string().exactOptional(),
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
    .output(ListInsuranceNetworksResponseSchema),
  getV4ParentInvitations: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/invitations',
      tags: ['accounts'],
      description: 'Lists pending invitations for the specified account.',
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
        targetType: z.enum(['ALL', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY']).exactOptional(),
      }),
    )
    .output(ListInvitationsResponseSchema),
  getV4ParentLocalPosts: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/localPosts',
      tags: ['accounts'],
      description: 'Returns a list of local posts associated with a location.',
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
    .output(ListLocalPostsResponseSchema),
  postV4ParentLocalPosts: oc
    .route({
      method: 'POST',
      path: '/v4/{parent}/localPosts',
      tags: ['accounts'],
      description:
        'Creates a new local post associated with the specified location, and returns it.',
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
        alertType: z
          .enum(['ALERT_TYPE_UNSPECIFIED', 'COVID_19'])
          .meta({
            description:
              'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
          })
          .exactOptional(),
        callToAction: CallToActionSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Time of the creation of the post.' })
          .exactOptional(),
        event: LocalPostEventSchema.exactOptional(),
        languageCode: z
          .string()
          .meta({ description: 'The language of the local post.' })
          .exactOptional(),
        media: z
          .array(MediaItemSchema)
          .meta({
            description:
              'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
          })
          .exactOptional(),
        offer: LocalPostOfferSchema.exactOptional(),
        searchUrl: z
          .string()
          .meta({
            description:
              'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
          })
          .exactOptional(),
        state: z
          .enum(['LOCAL_POST_STATE_UNSPECIFIED', 'REJECTED', 'LIVE', 'PROCESSING'])
          .meta({
            description:
              'Output only. The state of the post, indicating what part of its lifecycle it is in.',
          })
          .exactOptional(),
        summary: z
          .string()
          .meta({ description: 'Description/body of the local post.' })
          .exactOptional(),
        topicType: z
          .enum(['LOCAL_POST_TOPIC_TYPE_UNSPECIFIED', 'STANDARD', 'EVENT', 'OFFER', 'ALERT'])
          .meta({
            description: 'Required. The topic type of the post: standard, event, offer, or alert.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time of the last modification of the post made by the user.',
          })
          .exactOptional(),
      }),
    )
    .output(LocalPostSchema),
  getV4ParentLocations: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/locations',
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
        languageCode: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
    .output(ListLocationsResponseSchema),
  postV4ParentLocations: oc
    .route({
      method: 'POST',
      path: '/v4/{parent}/locations',
      tags: ['accounts'],
      description: 'Creates a new location owned by the specified account, and returns it.',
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
        additionalCategories: z
          .array(CategorySchema)
          .meta({
            description:
              "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
          })
          .exactOptional(),
        additionalPhones: z
          .array(z.string())
          .meta({
            description:
              'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
          })
          .exactOptional(),
        address: PostalAddressSchema.exactOptional(),
        attributes: z
          .array(AttributeSchema)
          .meta({ description: 'Attributes for this location.' })
          .exactOptional(),
        labels: z
          .array(z.string())
          .meta({
            description:
              'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
          })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description: 'The language of the location. Set during creation and not updateable.',
          })
          .exactOptional(),
        latlng: LatLngSchema.exactOptional(),
        locationKey: LocationKeySchema.exactOptional(),
        locationName: z
          .string()
          .meta({
            description:
              'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
          })
          .exactOptional(),
        locationState: LocationStateSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        moreHours: z
          .array(MoreHoursSchema)
          .meta({
            description: "More hours for a business's different departments or specific customers.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
          })
          .exactOptional(),
        openInfo: OpenInfoSchema.exactOptional(),
        priceLists: z
          .array(PriceListSchema)
          .meta({ description: 'Price list information for this location.' })
          .exactOptional(),
        primaryCategory: CategorySchema.exactOptional(),
        primaryPhone: z
          .string()
          .meta({
            description:
              'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
          })
          .exactOptional(),
        profile: ProfileSchema.exactOptional(),
        regularHours: BusinessHoursSchema.exactOptional(),
        relationshipData: RelationshipDataSchema.exactOptional(),
        serviceArea: ServiceAreaBusinessSchema.exactOptional(),
        specialHours: SpecialHoursSchema.exactOptional(),
        storeCode: z
          .string()
          .meta({
            description:
              'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
          })
          .exactOptional(),
        websiteUrl: z
          .string()
          .meta({
            description:
              'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
          })
          .exactOptional(),
      }),
    )
    .output(LocationSchema),
  getV4ParentMedia: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/media',
      tags: ['accounts'],
      description: 'Returns a list of media items associated with a location.',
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
    .output(ListMediaItemsResponseSchema),
  postV4ParentMedia: oc
    .route({
      method: 'POST',
      path: '/v4/{parent}/media',
      tags: ['accounts'],
      description: 'Creates a new media item for the location.',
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
        attribution: AttributionSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Creation time of this media item.' })
          .exactOptional(),
        dataRef: MediaItemDataRefSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
          })
          .exactOptional(),
        dimensions: DimensionsSchema.exactOptional(),
        googleUrl: z
          .string()
          .meta({
            description:
              'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
          })
          .exactOptional(),
        insights: MediaInsightsSchema.exactOptional(),
        locationAssociation: LocationAssociationSchema.exactOptional(),
        mediaFormat: z
          .enum(['MEDIA_FORMAT_UNSPECIFIED', 'PHOTO', 'VIDEO'])
          .meta({
            description:
              'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
          })
          .exactOptional(),
        sourceUrl: z
          .string()
          .meta({
            description:
              'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
          })
          .exactOptional(),
        thumbnailUrl: z
          .string()
          .meta({
            description:
              'Output only. Where provided, the URL of a thumbnail image for this media item.',
          })
          .exactOptional(),
      }),
    )
    .output(MediaItemSchema),
  getV4ParentMediaCustomers: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/media/customers',
      tags: ['accounts'],
      description:
        'Returns a list of media items associated with a location that have been contributed by customers.',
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
    .output(ListCustomerMediaItemsResponseSchema),
  postV4ParentMediaStartUpload: oc
    .route({
      method: 'POST',
      path: '/v4/{parent}/media:startUpload',
      tags: ['accounts'],
      description: 'Generates a `MediaItemDataRef` for media item uploading.',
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
      }),
    )
    .output(MediaItemDataRefSchema),
  getV4ParentQuestions: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/questions',
      tags: ['accounts'],
      description:
        'Returns the paginated list of questions and some of its answers for a specified location.',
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
        answersPerQuestion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
    .output(ListQuestionsResponseSchema),
  postV4ParentQuestions: oc
    .route({
      method: 'POST',
      path: '/v4/{parent}/questions',
      tags: ['accounts'],
      description: 'Adds a question for the specified location.',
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
        author: AuthorSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The timestamp for when the question was written.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
          })
          .exactOptional(),
        topAnswers: z
          .array(AnswerSchema)
          .meta({
            description:
              'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
          })
          .exactOptional(),
        totalAnswerCount: z
          .int32()
          .meta({
            description: 'Output only. The total number of answers posted for this question.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp for when the question was last modified.',
          })
          .exactOptional(),
        upvoteCount: z
          .int32()
          .meta({ description: 'Output only. The number of upvotes for the question.' })
          .exactOptional(),
      }),
    )
    .output(QuestionSchema),
  getV4ParentReviews: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/reviews',
      tags: ['accounts'],
      description:
        'Returns the paginated list of reviews for the specified location. This operation is only valid if the specified location is verified.',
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
        orderBy: z.string().exactOptional(),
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
    .output(ListReviewsResponseSchema),
  getV4ParentVerifications: oc
    .route({
      method: 'GET',
      path: '/v4/{parent}/verifications',
      tags: ['accounts'],
      description: 'List verifications of a location, ordered by create time.',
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
    .output(ListVerificationsResponseSchema),
}
