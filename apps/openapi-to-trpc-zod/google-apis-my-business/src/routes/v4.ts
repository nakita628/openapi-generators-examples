import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4Accounts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Accounts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
        organizationInfo: OrganizationInfoSchema.meta({
          description:
            'Additional info for an organization. This is populated only for an organization account.',
        }).exactOptional(),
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
        state: AccountStateSchema.meta({
          description: 'Output only. Indicates the AccountState of this account.',
        }).exactOptional(),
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
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Attributes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        country: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        name: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAttributeMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Categories: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
        searchTerm: z.string().exactOptional(),
        view: z.enum(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(ListBusinessCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4CategoriesBatchGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        categoryIds: z.array(z.string()).exactOptional(),
        languageCode: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
        view: z.enum(['CATEGORY_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(BatchGetBusinessCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ChainsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        chainDisplayName: z.string().exactOptional(),
        resultCount: z.int().exactOptional(),
      }),
    )
    .output(SearchChainsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4GoogleLocationsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: LocationSchema.meta({
          description:
            'Location to search for. If provided, will find locations which match the provided location details.',
        }).exactOptional(),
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
    .output(SearchGoogleLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(ChainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(NotificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV4Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        author: AuthorSchema.meta({
          description: 'Output only. The author of the question.',
        }).exactOptional(),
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
    .output(QuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocalPostsReportInsights: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        basicRequest: BasicMetricsRequestSchema.meta({
          description:
            'A request to include basic metric insights in the report. This request applies to all posts requested.',
        }).exactOptional(),
        localPostNames: z
          .array(z.string())
          .meta({
            description:
              'Required. The list of posts for which to fetch insights data. All posts have to belong to the location whose name is specified in the `name` field.',
          })
          .exactOptional(),
      }),
    )
    .output(ReportLocalPostInsightsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsBatchGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        locationNames: z
          .array(z.string())
          .meta({ description: 'A collection of locations to fetch, specified by their names.' })
          .exactOptional(),
      }),
    )
    .output(BatchGetLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsBatchGetReviews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(BatchGetReviewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameLocationsReportInsights: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        basicRequest: BasicMetricsRequestSchema.meta({
          description: 'A request to include basic metric insights in the report.',
        }).exactOptional(),
        drivingDirectionsRequest: DrivingDirectionMetricsRequestSchema.meta({
          description:
            'A request to include insights about driving-direction requests in the report.',
        }).exactOptional(),
        locationNames: z
          .array(z.string())
          .meta({
            description:
              'A collection of locations to fetch insights for, specified by their names.',
          })
          .exactOptional(),
      }),
    )
    .output(ReportLocationInsightsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NameReply: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(ReviewReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NameReply: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameAccept: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameAssociate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        placeId: z
          .string()
          .meta({ description: 'The association to establish. If not set, it indicates no match.' })
          .exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameClearAssociation: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameComplete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        pin: z
          .string()
          .meta({ description: 'PIN code received by the merchant to complete the verification.' })
          .exactOptional(),
      }),
    )
    .output(CompleteVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameDecline: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameFetchVerificationOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        context: ServiceBusinessContextSchema.meta({
          description:
            'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. INVALID_ARGUMENT will be thrown if it is set for other business types of locations.',
        }).exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
          })
          .exactOptional(),
      }),
    )
    .output(FetchVerificationOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameFindMatches: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(FindMatchingLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameGenerateAccountNumber: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameGetGoogleUpdated: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GetGoogleUpdatedLodgingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameGoogleUpdated: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleUpdatedLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NameRecommendGoogleLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecommendedGoogleLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameReport: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameTransfer: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        toAccount: z
          .string()
          .meta({
            description:
              'Name of the account resource to transfer the location to (for example, "accounts/8675309").',
          })
          .exactOptional(),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NameVerify: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        addressInput: AddressInputSchema.meta({
          description: 'The input for ADDRESS method.',
        }).exactOptional(),
        context: ServiceBusinessContextSchema.meta({
          description:
            'Extra context information for the verification of service businesses. Required for the locations whose business type is CUSTOMER_LOCATION_ONLY. For ADDRESS verification, the address will be used to send out postcard. For other methods, it should be the same as the one that is passed to FetchVerificationOptions. INVALID_ARGUMENT will be thrown if it is set for other types of business locations.',
        }).exactOptional(),
        emailInput: EmailInputSchema.meta({
          description: 'The input for EMAIL method.',
        }).exactOptional(),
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
        phoneInput: PhoneInputSchema.meta({
          description: 'The input for PHONE_CALL/SMS method',
        }).exactOptional(),
      }),
    )
    .output(VerifyLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentAdmins: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ListLocationAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentAdmins: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentAnswers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAnswersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ParentAnswersDelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentAnswersUpsert: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        answer: AnswerSchema.meta({ description: 'The new answer.' }).exactOptional(),
      }),
    )
    .output(AnswerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentInsuranceNetworks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        languageCode: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListInsuranceNetworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentInvitations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        targetType: z.enum(['ALL', 'ACCOUNTS_ONLY', 'LOCATIONS_ONLY']).exactOptional(),
      }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentLocalPosts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocalPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentLocalPosts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        alertType: z
          .enum(['ALERT_TYPE_UNSPECIFIED', 'COVID_19'])
          .meta({
            description:
              'The type of alert the post is created for. This field is only applicable for posts of topic_type Alert, and behaves as a sub-type of Alerts.',
          })
          .exactOptional(),
        callToAction: CallToActionSchema.meta({
          description:
            'The URL that users are sent to when clicking through the promotion. Ignored for topic type `OFFER`.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Time of the creation of the post.' })
          .exactOptional(),
        event: LocalPostEventSchema.meta({
          description: 'Event information. Required for topic types `EVENT` and `OFFER`.',
        }).exactOptional(),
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
        offer: LocalPostOfferSchema.meta({
          description:
            'Additional data for offer posts. This should only be set when the topic_type is OFFER.',
        }).exactOptional(),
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
    .output(LocalPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        requestId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        adWordsLocationExtensions: AdWordsLocationExtensionsSchema.meta({
          description: 'Additional information that is surfaced in AdWords.',
        }).exactOptional(),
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
        address: PostalAddressSchema.meta({
          description:
            'A precise, accurate address to describe your business location. PO boxes or mailboxes located at remote locations are not acceptable. At this time, you can specify a maximum of five `address_lines` values in the address.',
        }).exactOptional(),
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
        latlng: LatLngSchema.meta({
          description:
            'User-provided latitude and longitude. When creating a location, this field is ignored if the provided address geocodes successfully. This field is only returned on get requests if the user-provided `latlng` value was accepted during create, or the `latlng` value was updated through the Business Profile website. This field cannot be updated.',
        }).exactOptional(),
        locationKey: LocationKeySchema.meta({
          description:
            'A collection of keys that link this business to other Google properties, such as a Google+ page and Google Maps Places.',
        }).exactOptional(),
        locationName: z
          .string()
          .meta({
            description:
              'Location name should reflect your business\'s real-world name, as used consistently on your storefront, website, and stationery, and as known to customers. Any additional information, when relevant, can be included in other fields of the resource (for example, `Address`, `Categories`). Don\'t add unnecessary information to your name (for example, prefer "Google" over "Google Inc. - Mountain View Corporate Headquarters"). Don\'t include marketing taglines, store codes, special characters, hours or closed/open status, phone numbers, website URLs, service/product information, location/address or directions, or containment information (for example, "Chase ATM in Duane Reade").',
          })
          .exactOptional(),
        locationState: LocationStateSchema.meta({
          description:
            'Output only. A set of booleans that reflects the [state of a location.](https://support.google.com/business/answer/3480862)',
        }).exactOptional(),
        metadata: MetadataSchema.meta({
          description: 'Output Only. Additional non-user-editable information.',
        }).exactOptional(),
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
        openInfo: OpenInfoSchema.meta({
          description: 'A flag that indicates whether the location is currently open for business.',
        }).exactOptional(),
        priceLists: z
          .array(PriceListSchema)
          .meta({ description: 'Price list information for this location.' })
          .exactOptional(),
        primaryCategory: CategorySchema.meta({
          description: 'Category that best describes the core business this location engages in.',
        }).exactOptional(),
        primaryPhone: z
          .string()
          .meta({
            description:
              'A phone number that connects to your individual business location as directly as possible. Use a local phone number instead of a central, call center helpline number whenever possible.',
          })
          .exactOptional(),
        profile: ProfileSchema.meta({
          description:
            'Describes your business in your own voice and shares with users the unique story of your business and offerings.',
        }).exactOptional(),
        regularHours: BusinessHoursSchema.meta({
          description: 'Operating hours for the business.',
        }).exactOptional(),
        relationshipData: RelationshipDataSchema.meta({
          description: 'All locations and chain related to this one.',
        }).exactOptional(),
        serviceArea: ServiceAreaBusinessSchema.meta({
          description:
            "Service area businesses provide their service at the customer's location. If this business is a service area business, this field describes the area(s) serviced by the business.",
        }).exactOptional(),
        specialHours: SpecialHoursSchema.meta({
          description:
            'Special hours for the business. This typically includes holiday hours, and other times outside of regular operating hours. These override regular business hours.',
        }).exactOptional(),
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
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentMedia: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListMediaItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentMedia: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        attribution: AttributionSchema.meta({
          description:
            'Output only. Attribution information for customer media items. You must display this attribution as provided to your users and must not delete or alter the attribution.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Creation time of this media item.' })
          .exactOptional(),
        dataRef: MediaItemDataRefSchema.meta({
          description:
            'Input only. A reference to media item binary data as obtained by the `StartUploadMediaItemData` method. When creating a media item, either sourceUrl or dataRef must be set.',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description for this media item. Descriptions cannot be modified through the Google My Business API, but can be set when creating a new media item that is not a cover photo.',
          })
          .exactOptional(),
        dimensions: DimensionsSchema.meta({
          description: 'Output only. The dimensions (width and height) in pixels.',
        }).exactOptional(),
        googleUrl: z
          .string()
          .meta({
            description:
              'Output only. Google-hosted URL for this media item. This URL is not static since it may change over time. For video this will be a preview image with an overlaid play icon.',
          })
          .exactOptional(),
        insights: MediaInsightsSchema.meta({
          description: 'Output only. Statistics for this media item.',
        }).exactOptional(),
        locationAssociation: LocationAssociationSchema.meta({
          description:
            'Required when calling `CreatePhoto`. Describes how this media item is connected to its location. Must be either a category (for example, EXTERIOR) or the ID of a price list item. This is required when adding new media to a location with `CreateMediaItem`. For other types of media, for example, photos on local posts, this will not be present.',
        }).exactOptional(),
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
    .output(MediaItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentMediaCustomers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCustomerMediaItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentMediaStartUpload: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(MediaItemDataRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentQuestions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        answersPerQuestion: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListQuestionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ParentQuestions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        author: AuthorSchema.meta({
          description: 'Output only. The author of the question.',
        }).exactOptional(),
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
    .output(QuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentReviews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListReviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ParentVerifications: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListVerificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
