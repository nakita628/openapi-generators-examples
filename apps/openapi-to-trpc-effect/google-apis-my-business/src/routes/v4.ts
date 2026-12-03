import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const v4Router = t.router({
  getV4Accounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Accounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          primaryOwner: Schema.optionalKey(Schema.String),
          accountName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the account. *Note:* For an account with AccountType `PERSONAL`, this is the first and last name of the user account.',
            }),
          ),
          accountNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Account reference number if provisioned.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The resource name, in the format `accounts/{account_id}`.',
            }),
          ),
          organizationInfo: Schema.optionalKey(
            OrganizationInfoSchema.annotate({
              description:
                'Additional info for an organization. This is populated only for an organization account.',
            }),
          ),
          permissionLevel: Schema.optionalKey(
            Schema.Literals([
              'PERMISSION_LEVEL_UNSPECIFIED',
              'OWNER_LEVEL',
              'MEMBER_LEVEL',
            ]).annotate({
              description:
                'Output only. Specifies the PermissionLevel the caller has for this account.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Literals([
              'ACCOUNT_ROLE_UNSPECIFIED',
              'OWNER',
              'CO_OWNER',
              'MANAGER',
              'COMMUNITY_MANAGER',
            ]).annotate({
              description:
                'Output only. Specifies the AccountRole the caller has for this account.',
            }),
          ),
          state: Schema.optionalKey(
            AccountStateSchema.annotate({
              description: 'Output only. Indicates the AccountState of this account.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'ACCOUNT_TYPE_UNSPECIFIED',
              'PERSONAL',
              'LOCATION_GROUP',
              'USER_GROUP',
              'ORGANIZATION',
            ]).annotate({ description: 'Output only. Specifies the AccountType of this account.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Attributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAttributeMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Categories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          regionCode: Schema.optionalKey(Schema.String),
          searchTerm: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literals(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBusinessCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4CategoriesBatchGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          categoryIds: Schema.optionalKey(Schema.Array(Schema.String)),
          languageCode: Schema.optionalKey(Schema.String),
          regionCode: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literals(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetBusinessCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ChainsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          chainDisplayName: Schema.optionalKey(Schema.String),
          resultCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchChainsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4GoogleLocationsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(
            LocationSchema.annotate({
              description:
                'Location to search for. If provided, will find locations which match the provided location details.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text query to search for. The search results from a query string will be less accurate than if providing an exact location, but can provide more inexact matches.',
            }),
          ),
          resultCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchGoogleLocationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          notificationTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              description:
                'The types of notifications that will be sent to the Cloud Pub/Sub topic. At least one must be specified. To stop receiving notifications entirely, use DeleteNotifications.',
            }),
          ),
          topicName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Google Cloud Pub/Sub topic that will receive notifications when locations managed by this account are updated. If unset, no notifications will be posted. The account mybusiness-api-pubsub@system.gserviceaccount.com must have at least Publish permissions on the Cloud Pub/Sub topic.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV4Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(
            AuthorSchema.annotate({ description: 'Output only. The author of the question.' }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp for when the question was written.',
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
            }),
          ),
          topAnswers: Schema.optionalKey(
            Schema.Array(AnswerSchema).annotate({
              description:
                'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
            }),
          ),
          totalAnswerCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. The total number of answers posted for this question.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp for when the question was last modified.',
            }),
          ),
          upvoteCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. The number of upvotes for the question.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuestionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocalPostsReportInsights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          basicRequest: Schema.optionalKey(
            BasicMetricsRequestSchema.annotate({
              description:
                'A request to include basic metric insights in the report. This request applies to all posts requested.',
            }),
          ),
          localPostNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportLocalPostInsightsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsBatchGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          locationNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A collection of locations to fetch, specified by their names.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetLocationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsBatchGetReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          ignoreRatingOnlyReviews: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to ignore rating-only reviews.' }),
          ),
          locationNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A collection of locations to fetch reviews for, specified by their names.',
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Specifies the field to sort reviews by. If unspecified, the order of reviews returned will default to `update_time desc`. Valid orders to sort by are `rating`, `rating desc` and `update_time desc`. `rating` will return reviews in ascending order. `update_time`(i.e. ascending order) is not supported.',
            }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'How many reviews to fetch per page. The default value is 200.',
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If specified, it fetches the next page of reviews.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetReviewsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsReportInsights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          basicRequest: Schema.optionalKey(
            BasicMetricsRequestSchema.annotate({
              description: 'A request to include basic metric insights in the report.',
            }),
          ),
          drivingDirectionsRequest: Schema.optionalKey(
            DrivingDirectionMetricsRequestSchema.annotate({
              description:
                'A request to include insights about driving-direction requests in the report.',
            }),
          ),
          locationNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A collection of locations to fetch insights for, specified by their names.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportLocationInsightsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NameReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The body of the reply as plain text with markups. The maximum length is 4096 bytes.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp for when the reply was last modified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReviewReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NameReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameAssociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          placeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The association to establish. If not set, it indicates no match.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameClearAssociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          pin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'PIN code received by the merchant to complete the verification.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompleteVerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameFetchVerificationOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          context: Schema.optionalKey(
            ServiceBusinessContextSchema.annotate({
              description:
                'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FetchVerificationOptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameFindMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The preferred language for the matching location (in BCP-47 format).',
            }),
          ),
          maxCacheDuration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Deprecated. This field is ignored for all requests.',
            }),
          ),
          numResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of matches to return. The default value is 3, with a maximum of 10. Note that latency may increase if more are requested. There is no pagination.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FindMatchingLocationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameGenerateAccountNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameGetGoogleUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          readMask: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGoogleUpdatedLodgingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameGoogleUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleUpdatedLocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameRecommendGoogleLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRecommendedGoogleLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          locationGroupName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The resource name of the location group that this Google Location is being reported for, in the format `accounts/{account_id}`.',
            }),
          ),
          reportReasonBadLocation: Schema.optionalKey(
            Schema.Literals([
              'BAD_LOCATION_REASON_UNSPECIFIED',
              'NOT_A_LOCATION',
              'PERMANENTLY_CLOSED',
              'DOES_NOT_EXIST',
              'SPAM',
              'NOT_A_BUSINESS',
              'MOVED',
              'DUPLICATE',
            ]).annotate({
              description:
                'The reason for which the user is reporting this location when the issue is with the location itself.',
            }),
          ),
          reportReasonBadRecommendation: Schema.optionalKey(
            Schema.Literals([
              'BAD_RECOMMENDATION_REASON_UNSPECIFIED',
              'NOT_A_STORE_FRONT',
              'NOT_PART_OF_SUGGESTED_CHAIN',
              'IRRELEVANT',
            ]).annotate({
              description:
                'The reason for which the user is reporting this location when the issue is with the recommendation. This report is useful if the location has been recommended to the Business Profile account.',
            }),
          ),
          reportReasonElaboration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A text entry for elaborating on the reason for which the user is reporting this location. The maximum length is 512 characters.',
            }),
          ),
          reportReasonLanguageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The BCP 47 code of language used in `report_reason_elaboration`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          toAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          addressInput: Schema.optionalKey(
            AddressInputSchema.annotate({ description: 'The input for ADDRESS method.' }),
          ),
          context: Schema.optionalKey(
            ServiceBusinessContextSchema.annotate({
              description:
                'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to FetchVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
            }),
          ),
          emailInput: Schema.optionalKey(
            EmailInputSchema.annotate({ description: 'The input for EMAIL method.' }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BCP 47 language code representing the language that is to be used for the verification process.',
            }),
          ),
          method: Schema.optionalKey(
            Schema.Literals([
              'VERIFICATION_METHOD_UNSPECIFIED',
              'ADDRESS',
              'EMAIL',
              'PHONE_CALL',
              'SMS',
              'AUTO',
            ]).annotate({ description: 'Verification method.' }),
          ),
          phoneInput: Schema.optionalKey(
            PhoneInputSchema.annotate({ description: 'The input for PHONE_CALL/SMS method' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLocationAdminsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          adminName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `accounts/{account_id}/locations/{location_id}/admins/{admin_id}`',
            }),
          ),
          pendingInvitation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Literals([
              'ADMIN_ROLE_UNSPECIFIED',
              'OWNER',
              'CO_OWNER',
              'MANAGER',
              'COMMUNITY_MANAGER',
            ]).annotate({
              description:
                'Specifies the AdminRole that this admin uses with the specified Account or Location resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentAnswers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnswersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ParentAnswersDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentAnswersUpsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          answer: Schema.optionalKey(AnswerSchema.annotate({ description: 'The new answer.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnswerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentInsuranceNetworks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          languageCode: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInsuranceNetworksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          targetType: Schema.optionalKey(
            Schema.Literals(['ALL', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentLocalPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLocalPostsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentLocalPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          alertType: Schema.optionalKey(
            Schema.Literals(['ALERT_TYPE_UNSPECIFIED', 'COVID_19']).annotate({
              description:
                'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
            }),
          ),
          callToAction: Schema.optionalKey(
            CallToActionSchema.annotate({
              description:
                'The URL that users are sent to when clicking through the promotion. Ignored for topic type `OFFER`.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Time of the creation of the post.',
            }),
          ),
          event: Schema.optionalKey(
            LocalPostEventSchema.annotate({
              description: 'Event information. Required for topic types `EVENT` and `OFFER`.',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The language of the local post.' }),
          ),
          media: Schema.optionalKey(
            Schema.Array(MediaItemSchema).annotate({
              description:
                'The media associated with the post. source_url is the only supported data field for a LocalPost MediaItem.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Google identifier for this local post in the form: `accounts/{account_id}/locations/{location_id}/localPosts/{local_post_id}`',
            }),
          ),
          offer: Schema.optionalKey(
            LocalPostOfferSchema.annotate({
              description:
                'Additional data for offer posts. This should only be set when the topic_type is OFFER.',
            }),
          ),
          searchUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The link to the local post in Google search. This link can be used to share the post via social media, email, text, etc.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'LOCAL_POST_STATE_UNSPECIFIED',
              'REJECTED',
              'LIVE',
              'PROCESSING',
            ]).annotate({
              description:
                'Output only. The state of the post, indicating what part of its lifecycle it is in.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description/body of the local post.' }),
          ),
          topicType: Schema.optionalKey(
            Schema.Literals([
              'LOCAL_POST_TOPIC_TYPE_UNSPECIFIED',
              'STANDARD',
              'EVENT',
              'OFFER',
              'ALERT',
            ]).annotate({
              description:
                'Required. The topic type of the post: standard, event, offer, or alert.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Time of the last modification of the post made by the user.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocalPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          adWordsLocationExtensions: Schema.optionalKey(
            AdWordsLocationExtensionsSchema.annotate({
              description: 'Additional information that is surfaced in AdWords.',
            }),
          ),
          additionalCategories: Schema.optionalKey(
            Schema.Array(CategorySchema).annotate({
              description:
                "Additional categories to describe your business. Categories help your customers find accurate, specific results for services they're interested in. To keep your business information accurate and live, make sure that you use as few categories as possible to describe your overall core business. Choose categories that are as specific as possible, but representative of your main business.",
            }),
          ),
          additionalPhones: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number.',
            }),
          ),
          address: Schema.optionalKey(
            PostalAddressSchema.annotate({
              description:
                'A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
            }),
          ),
          attributes: Schema.optionalKey(
            Schema.Array(AttributeSchema).annotate({
              description: 'Attributes for this location.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A collection of free-form strings to allow you to tag your business. These labels are NOT user facing; only you can see them. Limited to 255 characters (per label).',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The language of the location. Set during creation and not updateable.',
            }),
          ),
          latlng: Schema.optionalKey(
            LatLngSchema.annotate({
              description:
                'User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Business Profile website. This field cannot be updated.',
            }),
          ),
          locationKey: Schema.optionalKey(
            LocationKeySchema.annotate({
              description:
                'A collection of keys that link this business to other Google properties, such as a Google+ page and Google Maps Places.',
            }),
          ),
          locationName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
            }),
          ),
          locationState: Schema.optionalKey(
            LocationStateSchema.annotate({
              description:
                'Output only. A set of booleans that reflects the [state of a location.](https://support.google.com/business/answer/3480862)',
            }),
          ),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({
              description: 'Output Only. Additional non-user-editable information.',
            }),
          ),
          moreHours: Schema.optionalKey(
            Schema.Array(MoreHoursSchema).annotate({
              description:
                "More hours for a business's different departments or specific customers.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Google identifier for this location in the form: `accounts/{account_id}/locations/{location_id}` In the context of matches, this field will not be populated.',
            }),
          ),
          openInfo: Schema.optionalKey(
            OpenInfoSchema.annotate({
              description:
                'A flag that indicates whether the location is currently open for business.',
            }),
          ),
          priceLists: Schema.optionalKey(
            Schema.Array(PriceListSchema).annotate({
              description: 'Price list information for this location.',
            }),
          ),
          primaryCategory: Schema.optionalKey(
            CategorySchema.annotate({
              description:
                'Category that best describes the core business this location engages in.',
            }),
          ),
          primaryPhone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
            }),
          ),
          profile: Schema.optionalKey(
            ProfileSchema.annotate({
              description:
                'Describes your business in your own voice and shares with users the unique story of your business and offerings.',
            }),
          ),
          regularHours: Schema.optionalKey(
            BusinessHoursSchema.annotate({ description: 'Operating hours for the business.' }),
          ),
          relationshipData: Schema.optionalKey(
            RelationshipDataSchema.annotate({
              description: 'All locations and chain related to this one.',
            }),
          ),
          serviceArea: Schema.optionalKey(
            ServiceAreaBusinessSchema.annotate({
              description:
                "Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
            }),
          ),
          specialHours: Schema.optionalKey(
            SpecialHoursSchema.annotate({
              description:
                'Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours.',
            }),
          ),
          storeCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'External identifier for this location, which must be unique inside a given account. This is a means of associating the location with your own records.',
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A URL for this business. If possible, use a URL that represents this individual business location instead of a generic website/URL that represents all locations, or the brand.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMediaItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          attribution: Schema.optionalKey(
            AttributionSchema.annotate({
              description:
                'Output only. Attribution information for customer media items. You must display this attribution as provided to your users and must not delete or alter the attribution.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Creation time of this media item.',
            }),
          ),
          dataRef: Schema.optionalKey(
            MediaItemDataRefSchema.annotate({
              description:
                'Input only. A reference to media item binary data as obtained by the `StartUploadMediaItemData` method. When creating a media item, either sourceUrl or dataRef must be set.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
            }),
          ),
          dimensions: Schema.optionalKey(
            DimensionsSchema.annotate({
              description: 'Output only. The dimensions (width and height) in pixels.',
            }),
          ),
          googleUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
            }),
          ),
          insights: Schema.optionalKey(
            MediaInsightsSchema.annotate({
              description: 'Output only. Statistics for this media item.',
            }),
          ),
          locationAssociation: Schema.optionalKey(
            LocationAssociationSchema.annotate({
              description:
                'Required when calling `CreatePhoto`. Describes how this media item is connected to its location. Must be either a category (for example, EXTERIOR) or the ID of a price list item. This is required when adding new media to a location with `CreateMediaItem`. For other types of media, for example, photos on local posts, this will not be present.',
            }),
          ),
          mediaFormat: Schema.optionalKey(
            Schema.Literals(['MEDIA_FORMAT_UNSPECIFIED', 'PHOTO', 'VIDEO']).annotate({
              description:
                'The format of this media item. Must be set when the media item is created, and is read-only on all other requests. Cannot be updated.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The resource name for this media item. `accounts/{account_id}/locations/{location_id}/media/{media_key}`',
            }),
          ),
          sourceUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A publicly accessible URL where the media item can be retrieved from. When creating one of this or data_ref must be set to specify the source of the media item. If `source_url` was used when creating a media item, it will be populated with that source URL when the media item is retrieved. This field cannot be updated.',
            }),
          ),
          thumbnailUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Where provided, the URL of a thumbnail image for this media item.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentMediaCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCustomerMediaItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentMediaStartUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaItemDataRefSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          answersPerQuestion: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListQuestionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          author: Schema.optionalKey(
            AuthorSchema.annotate({ description: 'Output only. The author of the question.' }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp for when the question was written.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The unique name for the question. accounts/*/locations/*/questions/*',
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
            }),
          ),
          topAnswers: Schema.optionalKey(
            Schema.Array(AnswerSchema).annotate({
              description:
                'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
            }),
          ),
          totalAnswerCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. The total number of answers posted for this question.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp for when the question was last modified.',
            }),
          ),
          upvoteCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. The number of upvotes for the question.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuestionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListReviewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentVerifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVerificationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
