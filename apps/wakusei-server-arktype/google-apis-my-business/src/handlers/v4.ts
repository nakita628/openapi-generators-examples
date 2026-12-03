import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const getV4Accounts = os
  .route({
    method: 'GET',
    path: '/v4/accounts',
    tags: ['accounts'],
    description:
      'Lists all of the accounts for the authenticated user. This includes all accounts that the user owns, as well as any accounts for which the user has management rights.',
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
      'name?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4Accounts = os
  .route({
    method: 'POST',
    path: '/v4/accounts',
    tags: ['accounts'],
    description:
      'Creates an account with the specified name and type under the given parent. - Personal accounts and Organizations cannot be created. - User Groups cannot be created with a Personal account as primary owner. - Location Groups cannot be created with a primary owner of a Personal account if the Personal account is in an Organization. - Location Groups cannot own Location Groups. ',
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
      'primaryOwner?': type('string'),
      'accountName?': type('string').describe(
        'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
      ),
      'accountNumber?': type('string').describe('Account reference number if provisioned.'),
      'name?': type('string').describe('The resource name, in the format `accounts/{account_id}`.'),
      'organizationInfo?': OrganizationInfoSchema,
      'permissionLevel?': type(
        "'PERMISSION_LEVEL_UNSPECIFIED' | 'OWNER_LEVEL' | 'MEMBER_LEVEL'",
      ).describe('Output only. Specifies the PermissionLevel the caller has for this account.'),
      'role?': type(
        "'ACCOUNT_ROLE_UNSPECIFIED' | 'OWNER' | 'CO_OWNER' | 'MANAGER' | 'COMMUNITY_MANAGER'",
      ).describe('Output only. Specifies the AccountRole the caller has for this account.'),
      'state?': AccountStateSchema,
      'type?': type(
        "'ACCOUNT_TYPE_UNSPECIFIED' | 'PERSONAL' | 'LOCATION_GROUP' | 'USER_GROUP' | 'ORGANIZATION'",
      ).describe('Output only. Specifies the AccountType of this account.'),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4Attributes = os
  .route({
    method: 'GET',
    path: '/v4/attributes',
    tags: ['attributes'],
    description:
      'Returns the list of available attributes that would be available for a location with the given primary category and country.',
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
      'categoryId?': type('string'),
      'country?': type('string'),
      'languageCode?': type('string'),
      'name?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListAttributeMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4Categories = os
  .route({
    method: 'GET',
    path: '/v4/categories',
    tags: ['categories'],
    description:
      "Returns a list of business categories. Search will match the category name but not the category ID. *Note:* Search only matches the front of a category name (that is, 'food' may return 'Food Court' but not 'Fast Food Restaurant').",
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'regionCode?': type('string'),
      'searchTerm?': type('string'),
      'view?': type("'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'"),
    }),
  )
  .output(ListBusinessCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4CategoriesBatchGet = os
  .route({
    method: 'GET',
    path: '/v4/categories:batchGet',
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
      'categoryIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'languageCode?': type('string'),
      'regionCode?': type('string'),
      'view?': type("'CATEGORY_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'"),
    }),
  )
  .output(BatchGetBusinessCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ChainsSearch = os
  .route({
    method: 'GET',
    path: '/v4/chains:search',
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
      'chainDisplayName?': type('string'),
      'resultCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SearchChainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4GoogleLocationsSearch = os
  .route({
    method: 'POST',
    path: '/v4/googleLocations:search',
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
      'query?': type('string').describe(
        'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
      ),
      'resultCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      ),
    }),
  )
  .output(SearchGoogleLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4Name = os
  .route({
    method: 'GET',
    path: '/v4/{name}',
    tags: ['chains'],
    description: 'Gets the specified chain. Returns `NOT_FOUND` if the chain does not exist.',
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
  .output(ChainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV4Name = os
  .route({
    method: 'PUT',
    path: '/v4/{name}',
    tags: ['accounts'],
    description:
      'Sets the pubsub notification settings for the account informing Business Profile which topic to send pubsub notifications for: - New reviews for locations administered by the account. - Updated reviews for locations administered by the account. - New `GoogleUpdates` for locations administered by the account. An account will only have one notification settings resource, and only one pubsub topic can be set.',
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
      'notificationTypes?': type(
        "'NOTIFICATION_TYPE_UNSPECIFIED' | 'GOOGLE_UPDATE' | 'NEW_REVIEW' | 'UPDATED_REVIEW' | 'NEW_CUSTOMER_MEDIA' | 'NEW_QUESTION' | 'UPDATED_QUESTION' | 'NEW_ANSWER' | 'UPDATED_ANSWER' | 'UPDATED_LOCATION_STATE'",
      )
        .array()
        .describe(
          'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
        ),
      'topicName?': type('string').describe(
        'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
      ),
    }),
  )
  .output(NotificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV4Name = os
  .route({
    method: 'DELETE',
    path: '/v4/{name}',
    tags: ['accounts'],
    description: 'Deletes a specific question written by the current user.',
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

export const patchV4Name = os
  .route({
    method: 'PATCH',
    path: '/v4/{name}',
    tags: ['accounts'],
    description: 'Updates a specific question written by the current user.',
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
      'author?': AuthorSchema,
      'createTime?': type('string').describe(
        'Output only. The timestamp for when the question was written.',
      ),
      'text?': type('string').describe(
        'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
      ),
      'topAnswers?': type(AnswerSchema)
        .array()
        .describe(
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
        ),
      'totalAnswerCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Output only. The total number of answers posted for this question.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp for when the question was last modified.',
      ),
      'upvoteCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The number of upvotes for the question.',
      ),
    }),
  )
  .output(QuestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameLocalPostsReportInsights = os
  .route({
    method: 'POST',
    path: '/v4/{name}/localPosts:reportInsights',
    tags: ['accounts'],
    description:
      'Returns insights for a set of local posts associated with a single listing. Which metrics and how they are reported are options specified in the request proto. *Note:* Insight reports are limited to 100 `local_post_names` per call.',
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
      'basicRequest?': BasicMetricsRequestSchema,
      'localPostNames?': type('string[]').describe(
        'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
      ),
    }),
  )
  .output(ReportLocalPostInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameLocationsBatchGet = os
  .route({
    method: 'POST',
    path: '/v4/{name}/locations:batchGet',
    tags: ['accounts'],
    description: 'Gets all of the specified locations in the given account.',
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
      'locationNames?': type('string[]').describe(
        'A collection of locations to fetch, specified by their names.',
      ),
    }),
  )
  .output(BatchGetLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameLocationsBatchGetReviews = os
  .route({
    method: 'POST',
    path: '/v4/{name}/locations:batchGetReviews',
    tags: ['accounts'],
    description:
      'Returns the paginated list of reviews for all specified locations. This operation is only valid if the specified locations are verified. *Note:* Reviews are limited to a batch size of 200 `location_names` per call.',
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
      'ignoreRatingOnlyReviews?': type('boolean').describe(
        'Whether to ignore rating-only reviews.',
      ),
      'locationNames?': type('string[]').describe(
        'A collection of locations to fetch reviews for, specified by their names.',
      ),
      'orderBy?': type('string').describe(
        'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
      ),
      'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'How many reviews to fetch per page. The default value is 200.',
      ),
      'pageToken?': type('string').describe('If specified, it fetches the next page of reviews.'),
    }),
  )
  .output(BatchGetReviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameLocationsReportInsights = os
  .route({
    method: 'POST',
    path: '/v4/{name}/locations:reportInsights',
    tags: ['accounts'],
    description:
      'Returns a report containing insights on one or more metrics by location. *Note:* Insight reports are limited to a batch size of 10 `location_names` per call.',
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
      'basicRequest?': BasicMetricsRequestSchema,
      'drivingDirectionsRequest?': DrivingDirectionMetricsRequestSchema,
      'locationNames?': type('string[]').describe(
        'A collection of locations to fetch insights for, specified by their names.',
      ),
    }),
  )
  .output(ReportLocationInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV4NameReply = os
  .route({
    method: 'PUT',
    path: '/v4/{name}/reply',
    tags: ['accounts'],
    description:
      'Updates the reply to the specified review. A reply is created if one does not exist. This operation is only valid if the specified location is verified.',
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
      'comment?': type('string').describe(
        'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The timestamp for when the reply was last modified.',
      ),
    }),
  )
  .output(ReviewReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV4NameReply = os
  .route({
    method: 'DELETE',
    path: '/v4/{name}/reply',
    tags: ['accounts'],
    description:
      'Deletes the response to the specified review. This operation is only valid if the specified location is verified.',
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

export const postV4NameAccept = os
  .route({
    method: 'POST',
    path: '/v4/{name}:accept',
    tags: ['accounts'],
    description: 'Accepts the specified invitation.',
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

export const postV4NameAssociate = os
  .route({
    method: 'POST',
    path: '/v4/{name}:associate',
    tags: ['accounts'],
    description:
      'Associates a location to a place ID. Any previous association is overwritten. This operation is only valid if the location is unverified. The association must be valid, that is, it appears in the list of `FindMatchingLocations`.',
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

export const postV4NameClearAssociation = os
  .route({
    method: 'POST',
    path: '/v4/{name}:clearAssociation',
    tags: ['accounts'],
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

export const postV4NameComplete = os
  .route({
    method: 'POST',
    path: '/v4/{name}:complete',
    tags: ['accounts'],
    description:
      'Completes a `PENDING` verification. It is only necessary for non `AUTO` verification methods. `AUTO` verification request is instantly `VERIFIED` upon creation.',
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
      'pin?': type('string').describe(
        'PIN code received by the merchant to complete the verification.',
      ),
    }),
  )
  .output(CompleteVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameDecline = os
  .route({
    method: 'POST',
    path: '/v4/{name}:decline',
    tags: ['accounts'],
    description: 'Declines the specified invitation.',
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

export const postV4NameFetchVerificationOptions = os
  .route({
    method: 'POST',
    path: '/v4/{name}:fetchVerificationOptions',
    tags: ['accounts'],
    description: 'Reports all eligible verification options for a location in a specific language.',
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
      'context?': ServiceBusinessContextSchema,
      'languageCode?': type('string').describe(
        'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
      ),
    }),
  )
  .output(FetchVerificationOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameFindMatches = os
  .route({
    method: 'POST',
    path: '/v4/{name}:findMatches',
    tags: ['accounts'],
    description:
      'Finds all of the possible locations that are a match to the specified location. This operation is only valid if the location is unverified.',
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
      'languageCode?': type('string').describe(
        'The preferred language for the matching location (in BCP-47 format).',
      ),
      'maxCacheDuration?': type('string').describe(
        'Deprecated. This field is ignored for all requests.',
      ),
      'numResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
      ),
    }),
  )
  .output(FindMatchingLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameGenerateAccountNumber = os
  .route({
    method: 'POST',
    path: '/v4/{name}:generateAccountNumber',
    tags: ['accounts'],
    description:
      'Generates an account number for this account. The account number is not provisioned when an account is created. Use this request to create an account number when it is required.',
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NameGetGoogleUpdated = os
  .route({
    method: 'GET',
    path: '/v4/{name}:getGoogleUpdated',
    tags: ['accounts'],
    description: 'Returns the Google updated Lodging of a specific location.',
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
  .output(GetGoogleUpdatedLodgingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NameGoogleUpdated = os
  .route({
    method: 'GET',
    path: '/v4/{name}:googleUpdated',
    tags: ['accounts'],
    description:
      'Gets the Google-updated version of the specified location. Returns `NOT_FOUND` if the location does not exist.',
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
  .output(GoogleUpdatedLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NameRecommendGoogleLocations = os
  .route({
    method: 'GET',
    path: '/v4/{name}:recommendGoogleLocations',
    tags: ['accounts'],
    description:
      'List all the GoogleLocations that have been recommended to the specified Business Profile account. Recommendations are provided for personal accounts and location groups only, requests for all other account types will result in an error. The recommendations for location groups are based on the locations in that group. The recommendations for personal accounts are based on all of the locations that the user has access to on Business Profile (which includes locations they can access through location groups), and is a superset of all recommendations generated for the user.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListRecommendedGoogleLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameReport = os
  .route({
    method: 'POST',
    path: '/v4/{name}:report',
    tags: ['googleLocations'],
    description: 'Report a GoogleLocation.',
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
      'locationGroupName?': type('string').describe(
        'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
      ),
      'reportReasonBadLocation?': type(
        "'BAD_LOCATION_REASON_UNSPECIFIED' | 'NOT_A_LOCATION' | 'PERMANENTLY_CLOSED' | 'DOES_NOT_EXIST' | 'SPAM' | 'NOT_A_BUSINESS' | 'MOVED' | 'DUPLICATE'",
      ).describe(
        'The reason for which the user is reporting this location when the issue is with the location itself.',
      ),
      'reportReasonBadRecommendation?': type(
        "'BAD_RECOMMENDATION_REASON_UNSPECIFIED' | 'NOT_A_STORE_FRONT' | 'NOT_PART_OF_SUGGESTED_CHAIN' | 'IRRELEVANT'",
      ).describe(
        'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
      ),
      'reportReasonElaboration?': type('string').describe(
        'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
      ),
      'reportReasonLanguageCode?': type('string').describe(
        'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
      ),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameTransfer = os
  .route({
    method: 'POST',
    path: '/v4/{name}:transfer',
    tags: ['accounts'],
    description:
      'Moves a location from an account that the user owns to another account that the same user administers. The user must be an owner of the account the location is currently associated with and must also be at least a manager of the destination account. Returns the Location with its new resource name.',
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
      'toAccount?': type('string').describe(
        'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NameVerify = os
  .route({
    method: 'POST',
    path: '/v4/{name}:verify',
    tags: ['accounts'],
    description: 'Starts the verification process for a location.',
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
      'addressInput?': AddressInputSchema,
      'context?': ServiceBusinessContextSchema,
      'emailInput?': EmailInputSchema,
      'languageCode?': type('string').describe(
        'The BCP 47 language code representing the language that is to be used for the verification process.',
      ),
      'method?': type(
        "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO'",
      ).describe('Verification method.'),
      'phoneInput?': PhoneInputSchema,
    }),
  )
  .output(VerifyLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentAdmins = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/admins',
    tags: ['accounts'],
    description: 'Lists all of the admins for the specified location.',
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
    }),
  )
  .output(ListLocationAdminsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ParentAdmins = os
  .route({
    method: 'POST',
    path: '/v4/{parent}/admins',
    tags: ['accounts'],
    description:
      'Invites the specified user to become an administrator for the specified location. The invitee must accept the invitation in order to be granted access to the location. See AcceptInvitation to programmatically accept an invitation.',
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
      'adminName?': type('string').describe(
        "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
      ),
      'name?': type('string').describe(
        'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
      ),
      'pendingInvitation?': type('boolean').describe(
        'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
      ),
      'role?': type(
        "'ADMIN_ROLE_UNSPECIFIED' | 'OWNER' | 'CO_OWNER' | 'MANAGER' | 'COMMUNITY_MANAGER'",
      ).describe(
        'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
      ),
    }),
  )
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentAnswers = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/answers',
    tags: ['accounts'],
    description: 'Returns the paginated list of answers for a specified question.',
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
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListAnswersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV4ParentAnswersDelete = os
  .route({
    method: 'DELETE',
    path: '/v4/{parent}/answers:delete',
    tags: ['accounts'],
    description: 'Deletes the answer written by the current user to a question.',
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
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ParentAnswersUpsert = os
  .route({
    method: 'POST',
    path: '/v4/{parent}/answers:upsert',
    tags: ['accounts'],
    description:
      'Creates an answer or updates the existing answer written by the user for the specified question. A user can only create one answer per question.',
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
      'answer?': AnswerSchema,
    }),
  )
  .output(AnswerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentInsuranceNetworks = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/insuranceNetworks',
    tags: ['accounts'],
    description: 'Returns a list of all insurance networks supported by Google.',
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
      'languageCode?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListInsuranceNetworksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentInvitations = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/invitations',
    tags: ['accounts'],
    description: 'Lists pending invitations for the specified account.',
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
      'targetType?': type("'ALL' | 'ACCOUNTS_ONLY' | 'LOCATIONS_ONLY'"),
    }),
  )
  .output(ListInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentLocalPosts = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/localPosts',
    tags: ['accounts'],
    description: 'Returns a list of local posts associated with a location.',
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
  .output(ListLocalPostsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ParentLocalPosts = os
  .route({
    method: 'POST',
    path: '/v4/{parent}/localPosts',
    tags: ['accounts'],
    description: 'Creates a new local post associated with the specified location, and returns it.',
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
      'alertType?': type("'ALERT_TYPE_UNSPECIFIED' | 'COVID_19'").describe(
        'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
      ),
      'callToAction?': CallToActionSchema,
      'createTime?': type('string').describe('Output only. Time of the creation of the post.'),
      'event?': LocalPostEventSchema,
      'languageCode?': type('string').describe('The language of the local post.'),
      'media?': type(MediaItemSchema)
        .array()
        .describe(
          'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
        ),
      'name?': type('string').describe(
        'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
      ),
      'offer?': LocalPostOfferSchema,
      'searchUrl?': type('string').describe(
        'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
      ),
      'state?': type(
        "'LOCAL_POST_STATE_UNSPECIFIED' | 'REJECTED' | 'LIVE' | 'PROCESSING'",
      ).describe(
        'Output only. The state of the post, indicating what part of its lifecycle it is in.',
      ),
      'summary?': type('string').describe('Description/body of the local post.'),
      'topicType?': type(
        "'LOCAL_POST_TOPIC_TYPE_UNSPECIFIED' | 'STANDARD' | 'EVENT' | 'OFFER' | 'ALERT'",
      ).describe('Required. The topic type of the post: standard, event, offer, or alert.'),
      'updateTime?': type('string').describe(
        'Output only. Time of the last modification of the post made by the user.',
      ),
    }),
  )
  .output(LocalPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentLocations = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/locations',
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
      'languageCode?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ParentLocations = os
  .route({
    method: 'POST',
    path: '/v4/{parent}/locations',
    tags: ['accounts'],
    description: 'Creates a new location owned by the specified account, and returns it.',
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
      'additionalCategories?': type(CategorySchema)
        .array()
        .describe(
          "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
        ),
      'additionalPhones?': type('string[]').describe(
        'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
      ),
      'address?': PostalAddressSchema,
      'attributes?': type(AttributeSchema).array().describe('Attributes for this location.'),
      'labels?': type('string[]').describe(
        'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
      ),
      'languageCode?': type('string').describe(
        'The language of the location. Set during creation and not updateable.',
      ),
      'latlng?': LatLngSchema,
      'locationKey?': LocationKeySchema,
      'locationName?': type('string').describe(
        'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
      ),
      'locationState?': LocationStateSchema,
      'metadata?': MetadataSchema,
      'moreHours?': type(MoreHoursSchema)
        .array()
        .describe("More hours for a business's different departments or specific customers."),
      'name?': type('string').describe(
        'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
      ),
      'openInfo?': OpenInfoSchema,
      'priceLists?': type(PriceListSchema)
        .array()
        .describe('Price list information for this location.'),
      'primaryCategory?': CategorySchema,
      'primaryPhone?': type('string').describe(
        'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
      ),
      'profile?': ProfileSchema,
      'regularHours?': BusinessHoursSchema,
      'relationshipData?': RelationshipDataSchema,
      'serviceArea?': ServiceAreaBusinessSchema,
      'specialHours?': SpecialHoursSchema,
      'storeCode?': type('string').describe(
        'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
      ),
      'websiteUrl?': type('string').describe(
        'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentMedia = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/media',
    tags: ['accounts'],
    description: 'Returns a list of media items associated with a location.',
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
  .output(ListMediaItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ParentMedia = os
  .route({
    method: 'POST',
    path: '/v4/{parent}/media',
    tags: ['accounts'],
    description: 'Creates a new media item for the location.',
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
      'attribution?': AttributionSchema,
      'createTime?': type('string').describe('Output only. Creation time of this media item.'),
      'dataRef?': MediaItemDataRefSchema,
      'description?': type('string').describe(
        'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
      ),
      'dimensions?': DimensionsSchema,
      'googleUrl?': type('string').describe(
        'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
      ),
      'insights?': MediaInsightsSchema,
      'locationAssociation?': LocationAssociationSchema,
      'mediaFormat?': type("'MEDIA_FORMAT_UNSPECIFIED' | 'PHOTO' | 'VIDEO'").describe(
        'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
      ),
      'name?': type('string').describe(
        'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
      ),
      'sourceUrl?': type('string').describe(
        'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
      ),
      'thumbnailUrl?': type('string').describe(
        'Output only. Where provided, the URL of a thumbnail image for this media item.',
      ),
    }),
  )
  .output(MediaItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentMediaCustomers = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/media/customers',
    tags: ['accounts'],
    description:
      'Returns a list of media items associated with a location that have been contributed by customers.',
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
  .output(ListCustomerMediaItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ParentMediaStartUpload = os
  .route({
    method: 'POST',
    path: '/v4/{parent}/media:startUpload',
    tags: ['accounts'],
    description: 'Generates a `MediaItemDataRef` for media item uploading.',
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
    }),
  )
  .output(MediaItemDataRefSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentQuestions = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/questions',
    tags: ['accounts'],
    description:
      'Returns the paginated list of questions and some of its answers for a specified location.',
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
      'answersPerQuestion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListQuestionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ParentQuestions = os
  .route({
    method: 'POST',
    path: '/v4/{parent}/questions',
    tags: ['accounts'],
    description: 'Adds a question for the specified location.',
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
      'author?': AuthorSchema,
      'createTime?': type('string').describe(
        'Output only. The timestamp for when the question was written.',
      ),
      'name?': type('string').describe(
        'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
      ),
      'text?': type('string').describe(
        'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
      ),
      'topAnswers?': type(AnswerSchema)
        .array()
        .describe(
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
        ),
      'totalAnswerCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Output only. The total number of answers posted for this question.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp for when the question was last modified.',
      ),
      'upvoteCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The number of upvotes for the question.',
      ),
    }),
  )
  .output(QuestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentReviews = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/reviews',
    tags: ['accounts'],
    description:
      'Returns the paginated list of reviews for the specified location. This operation is only valid if the specified location is verified.',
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
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListReviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ParentVerifications = os
  .route({
    method: 'GET',
    path: '/v4/{parent}/verifications',
    tags: ['accounts'],
    description: 'List verifications of a location, ordered by create time.',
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
  .output(ListVerificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
