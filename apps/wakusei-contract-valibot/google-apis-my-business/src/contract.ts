import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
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
        filter: v.optional(v.string()),
        name: v.optional(v.string()),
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
      v.object({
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
        primaryOwner: v.optional(v.string()),
        accountName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
            ),
          ),
        ),
        accountNumber: v.optional(
          v.pipe(v.string(), v.description('Account reference number if provisioned.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The resource name, in the format `accounts/{account_id}`.'),
          ),
        ),
        organizationInfo: v.optional(OrganizationInfoSchema),
        permissionLevel: v.optional(
          v.pipe(
            v.picklist(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL']),
            v.description(
              'Output only. Specifies the PermissionLevel the caller has for this account.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist([
              'ACCOUNT_ROLE_UNSPECIFIED',
              'OWNER',
              'CO_OWNER',
              'MANAGER',
              'COMMUNITY_MANAGER',
            ]),
            v.description(
              'Output only. Specifies the AccountRole the caller has for this account.',
            ),
          ),
        ),
        state: v.optional(AccountStateSchema),
        type: v.optional(
          v.pipe(
            v.picklist([
              'ACCOUNT_TYPE_UNSPECIFIED',
              'PERSONAL',
              'LOCATION_GROUP',
              'USER_GROUP',
              'ORGANIZATION',
            ]),
            v.description('Output only. Specifies the AccountType of this account.'),
          ),
        ),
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
      v.object({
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
        categoryId: v.optional(v.string()),
        country: v.optional(v.string()),
        languageCode: v.optional(v.string()),
        name: v.optional(v.string()),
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
      v.object({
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
        languageCode: v.optional(v.string()),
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
        regionCode: v.optional(v.string()),
        searchTerm: v.optional(v.string()),
        view: v.optional(v.picklist(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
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
      v.object({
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
        categoryIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        languageCode: v.optional(v.string()),
        regionCode: v.optional(v.string()),
        view: v.optional(v.picklist(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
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
      v.object({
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
        chainDisplayName: v.optional(v.string()),
        resultCount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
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
        location: v.optional(LocationSchema),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
            ),
          ),
        ),
        resultCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
            ),
          ),
        ),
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
        notificationTypes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description(
              'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
            ),
          ),
        ),
        topicName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
            ),
          ),
        ),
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
  patchV4Name: oc
    .route({
      method: 'PATCH',
      path: '/v4/{name}',
      tags: ['accounts'],
      description: 'Updates a specific question written by the current user.',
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
        author: v.optional(AuthorSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp for when the question was written.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
            ),
          ),
        ),
        topAnswers: v.optional(
          v.pipe(
            v.array(AnswerSchema),
            v.description(
              'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
            ),
          ),
        ),
        totalAnswerCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The total number of answers posted for this question.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp for when the question was last modified.'),
          ),
        ),
        upvoteCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The number of upvotes for the question.'),
          ),
        ),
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
        basicRequest: v.optional(BasicMetricsRequestSchema),
        localPostNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
            ),
          ),
        ),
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
        locationNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A collection of locations to fetch, specified by their names.'),
          ),
        ),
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
        ignoreRatingOnlyReviews: v.optional(
          v.pipe(v.boolean(), v.description('Whether to ignore rating-only reviews.')),
        ),
        locationNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A collection of locations to fetch reviews for, specified by their names.',
            ),
          ),
        ),
        orderBy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('How many reviews to fetch per page. The default value is 200.'),
          ),
        ),
        pageToken: v.optional(
          v.pipe(v.string(), v.description('If specified, it fetches the next page of reviews.')),
        ),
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
        basicRequest: v.optional(BasicMetricsRequestSchema),
        drivingDirectionsRequest: v.optional(DrivingDirectionMetricsRequestSchema),
        locationNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A collection of locations to fetch insights for, specified by their names.',
            ),
          ),
        ),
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
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp for when the reply was last modified.'),
          ),
        ),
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
  postV4NameAccept: oc
    .route({
      method: 'POST',
      path: '/v4/{name}:accept',
      tags: ['accounts'],
      description: 'Accepts the specified invitation.',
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
        placeId: v.optional(
          v.pipe(
            v.string(),
            v.description('The association to establish. If not set, it indicates no match.'),
          ),
        ),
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
        pin: v.optional(
          v.pipe(
            v.string(),
            v.description('PIN code received by the merchant to complete the verification.'),
          ),
        ),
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
        context: v.optional(ServiceBusinessContextSchema),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
            ),
          ),
        ),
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
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The preferred language for the matching location (in BCP-47 format).'),
          ),
        ),
        maxCacheDuration: v.optional(
          v.pipe(v.string(), v.description('Deprecated. This field is ignored for all requests.')),
        ),
        numResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
            ),
          ),
        ),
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
        readMask: v.optional(v.string()),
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
        locationGroupName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
            ),
          ),
        ),
        reportReasonBadLocation: v.optional(
          v.pipe(
            v.picklist([
              'BAD_LOCATION_REASON_UNSPECIFIED',
              'NOT_A_LOCATION',
              'PERMANENTLY_CLOSED',
              'DOES_NOT_EXIST',
              'SPAM',
              'NOT_A_BUSINESS',
              'MOVED',
              'DUPLICATE',
            ]),
            v.description(
              'The reason for which the user is reporting this location when the issue is with the location itself.',
            ),
          ),
        ),
        reportReasonBadRecommendation: v.optional(
          v.pipe(
            v.picklist([
              'BAD_RECOMMENDATION_REASON_UNSPECIFIED',
              'NOT_A_STORE_FRONT',
              'NOT_PART_OF_SUGGESTED_CHAIN',
              'IRRELEVANT',
            ]),
            v.description(
              'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
            ),
          ),
        ),
        reportReasonElaboration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
            ),
          ),
        ),
        reportReasonLanguageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
            ),
          ),
        ),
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
        toAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
            ),
          ),
        ),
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
        addressInput: v.optional(AddressInputSchema),
        context: v.optional(ServiceBusinessContextSchema),
        emailInput: v.optional(EmailInputSchema),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The BCP 47 language code representing the language that is to be used for the verification process.',
            ),
          ),
        ),
        method: v.optional(
          v.pipe(
            v.picklist([
              'VERIFICATION_METHOD_UNSPECIFIED',
              'ADDRESS',
              'EMAIL',
              'PHONE_CALL',
              'SMS',
              'AUTO',
            ]),
            v.description('Verification method.'),
          ),
        ),
        phoneInput: v.optional(PhoneInputSchema),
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
        adminName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
            ),
          ),
        ),
        pendingInvitation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist([
              'ADMIN_ROLE_UNSPECIFIED',
              'OWNER',
              'CO_OWNER',
              'MANAGER',
              'COMMUNITY_MANAGER',
            ]),
            v.description(
              'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
            ),
          ),
        ),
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
        orderBy: v.optional(v.string()),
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
        answer: v.optional(AnswerSchema),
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
        languageCode: v.optional(v.string()),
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
        targetType: v.optional(v.picklist(['ALL', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY'])),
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
        alertType: v.optional(
          v.pipe(
            v.picklist(['ALERT_TYPE_UNSPECIFIED', 'COVID_19']),
            v.description(
              'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
            ),
          ),
        ),
        callToAction: v.optional(CallToActionSchema),
        createTime: v.optional(
          v.pipe(v.string(), v.description('Output only. Time of the creation of the post.')),
        ),
        event: v.optional(LocalPostEventSchema),
        languageCode: v.optional(
          v.pipe(v.string(), v.description('The language of the local post.')),
        ),
        media: v.optional(
          v.pipe(
            v.array(MediaItemSchema),
            v.description(
              'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
            ),
          ),
        ),
        offer: v.optional(LocalPostOfferSchema),
        searchUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['LOCAL_POST_STATE_UNSPECIFIED', 'REJECTED', 'LIVE', 'PROCESSING']),
            v.description(
              'Output only. The state of the post, indicating what part of its lifecycle it is in.',
            ),
          ),
        ),
        summary: v.optional(
          v.pipe(v.string(), v.description('Description/body of the local post.')),
        ),
        topicType: v.optional(
          v.pipe(
            v.picklist([
              'LOCAL_POST_TOPIC_TYPE_UNSPECIFIED',
              'STANDARD',
              'EVENT',
              'OFFER',
              'ALERT',
            ]),
            v.description(
              'Required. The topic type of the post: standard, event, offer, or alert.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time of the last modification of the post made by the user.',
            ),
          ),
        ),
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
        filter: v.optional(v.string()),
        languageCode: v.optional(v.string()),
        orderBy: v.optional(v.string()),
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
        requestId: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        adWordsLocationExtensions: v.optional(AdWordsLocationExtensionsSchema),
        additionalCategories: v.optional(
          v.pipe(
            v.array(CategorySchema),
            v.description(
              "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
            ),
          ),
        ),
        additionalPhones: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
            ),
          ),
        ),
        address: v.optional(PostalAddressSchema),
        attributes: v.optional(
          v.pipe(v.array(AttributeSchema), v.description('Attributes for this location.')),
        ),
        labels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
            ),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The language of the location. Set during creation and not updateable.'),
          ),
        ),
        latlng: v.optional(LatLngSchema),
        locationKey: v.optional(LocationKeySchema),
        locationName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
            ),
          ),
        ),
        locationState: v.optional(LocationStateSchema),
        metadata: v.optional(MetadataSchema),
        moreHours: v.optional(
          v.pipe(
            v.array(MoreHoursSchema),
            v.description(
              "More hours for a business's different departments or specific customers.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
            ),
          ),
        ),
        openInfo: v.optional(OpenInfoSchema),
        priceLists: v.optional(
          v.pipe(
            v.array(PriceListSchema),
            v.description('Price list information for this location.'),
          ),
        ),
        primaryCategory: v.optional(CategorySchema),
        primaryPhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
            ),
          ),
        ),
        profile: v.optional(ProfileSchema),
        regularHours: v.optional(BusinessHoursSchema),
        relationshipData: v.optional(RelationshipDataSchema),
        serviceArea: v.optional(ServiceAreaBusinessSchema),
        specialHours: v.optional(SpecialHoursSchema),
        storeCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
            ),
          ),
        ),
        websiteUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
            ),
          ),
        ),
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
        attribution: v.optional(AttributionSchema),
        createTime: v.optional(
          v.pipe(v.string(), v.description('Output only. Creation time of this media item.')),
        ),
        dataRef: v.optional(MediaItemDataRefSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
            ),
          ),
        ),
        dimensions: v.optional(DimensionsSchema),
        googleUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
            ),
          ),
        ),
        insights: v.optional(MediaInsightsSchema),
        locationAssociation: v.optional(LocationAssociationSchema),
        mediaFormat: v.optional(
          v.pipe(
            v.picklist(['MEDIA_FORMAT_UNSPECIFIED', 'PHOTO', 'VIDEO']),
            v.description(
              'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
            ),
          ),
        ),
        sourceUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
            ),
          ),
        ),
        thumbnailUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Where provided, the URL of a thumbnail image for this media item.',
            ),
          ),
        ),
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
        answersPerQuestion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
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
        author: v.optional(AuthorSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp for when the question was written.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
            ),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
            ),
          ),
        ),
        topAnswers: v.optional(
          v.pipe(
            v.array(AnswerSchema),
            v.description(
              'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
            ),
          ),
        ),
        totalAnswerCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The total number of answers posted for this question.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp for when the question was last modified.'),
          ),
        ),
        upvoteCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The number of upvotes for the question.'),
          ),
        ),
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
        orderBy: v.optional(v.string()),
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
    .output(ListVerificationsResponseSchema),
}
