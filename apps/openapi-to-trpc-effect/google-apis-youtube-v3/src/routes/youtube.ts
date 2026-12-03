import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AbuseReportSchema,
  AbuseTypeSchema,
  ActivityListResponseSchema,
  CaptionListResponseSchema,
  CaptionSchema,
  CdnSettingsSchema,
  ChannelAuditDetailsSchema,
  ChannelBannerResourceSchema,
  ChannelBrandingSettingsSchema,
  ChannelContentDetailsSchema,
  ChannelContentOwnerDetailsSchema,
  ChannelConversionPingsSchema,
  ChannelListResponseSchema,
  ChannelLocalizationSchema,
  ChannelSchema,
  ChannelSectionContentDetailsSchema,
  ChannelSectionListResponseSchema,
  ChannelSectionLocalizationSchema,
  ChannelSectionSchema,
  ChannelSectionSnippetSchema,
  ChannelSectionTargetingSchema,
  ChannelSnippetSchema,
  ChannelStatisticsSchema,
  ChannelStatusSchema,
  ChannelTopicDetailsSchema,
  CommentListResponseSchema,
  CommentSchema,
  CommentSnippetSchema,
  CommentThreadListResponseSchema,
  CommentThreadRepliesSchema,
  CommentThreadSchema,
  CommentThreadSnippetSchema,
  CuepointSchema,
  EntitySchema,
  I18nLanguageListResponseSchema,
  I18nRegionListResponseSchema,
  LiveBroadcastContentDetailsSchema,
  LiveBroadcastListResponseSchema,
  LiveBroadcastMonetizationDetailsSchema,
  LiveBroadcastSchema,
  LiveBroadcastSnippetSchema,
  LiveBroadcastStatisticsSchema,
  LiveBroadcastStatusSchema,
  LiveChatBanSchema,
  LiveChatBanSnippetSchema,
  LiveChatMessageAuthorDetailsSchema,
  LiveChatMessageListResponseSchema,
  LiveChatMessageSchema,
  LiveChatMessageSnippetSchema,
  LiveChatModeratorListResponseSchema,
  LiveChatModeratorSchema,
  LiveChatModeratorSnippetSchema,
  LiveStreamContentDetailsSchema,
  LiveStreamListResponseSchema,
  LiveStreamSchema,
  LiveStreamSnippetSchema,
  LiveStreamStatusSchema,
  MemberListResponseSchema,
  MembershipsLevelListResponseSchema,
  PlaylistContentDetailsSchema,
  PlaylistImageListResponseSchema,
  PlaylistImageSchema,
  PlaylistImageSnippetSchema,
  PlaylistItemContentDetailsSchema,
  PlaylistItemListResponseSchema,
  PlaylistItemSchema,
  PlaylistItemSnippetSchema,
  PlaylistItemStatusSchema,
  PlaylistListResponseSchema,
  PlaylistLocalizationSchema,
  PlaylistPlayerSchema,
  PlaylistSchema,
  PlaylistSnippetSchema,
  PlaylistStatusSchema,
  RelatedEntitySchema,
  SearchListResponseSchema,
  SubscriptionContentDetailsSchema,
  SubscriptionListResponseSchema,
  SubscriptionSchema,
  SubscriptionSnippetSchema,
  SubscriptionSubscriberSnippetSchema,
  SuperChatEventListResponseSchema,
  TestItemSchema,
  TestItemTestItemSnippetSchema,
  ThirdPartyLinkListResponseSchema,
  ThirdPartyLinkSchema,
  ThirdPartyLinkSnippetSchema,
  ThirdPartyLinkStatusSchema,
  ThumbnailSetResponseSchema,
  VideoAbuseReportReasonListResponseSchema,
  VideoAgeGatingSchema,
  VideoCategoryListResponseSchema,
  VideoContentDetailsSchema,
  VideoFileDetailsSchema,
  VideoGetRatingResponseSchema,
  VideoListResponseSchema,
  VideoLiveStreamingDetailsSchema,
  VideoLocalizationSchema,
  VideoMonetizationDetailsSchema,
  VideoPlayerSchema,
  VideoProcessingDetailsSchema,
  VideoProjectDetailsSchema,
  VideoRecordingDetailsSchema,
  VideoSchema,
  VideoSnippetSchema,
  VideoStatisticsSchema,
  VideoStatusSchema,
  VideoSuggestionsSchema,
  VideoTopicDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const youtubeRouter = t.router({
  postYoutubeV3AbuseReports: t.procedure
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
          part: Schema.Array(Schema.String),
          abuseTypes: Schema.optionalKey(Schema.Array(AbuseTypeSchema)),
          description: Schema.optionalKey(Schema.String),
          relatedEntities: Schema.optionalKey(Schema.Array(RelatedEntitySchema)),
          subject: Schema.optionalKey(EntitySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AbuseReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Activities: t.procedure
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
          part: Schema.Array(Schema.String),
          channelId: Schema.optionalKey(Schema.String),
          home: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          mine: Schema.optionalKey(Schema.Boolean),
          pageToken: Schema.optionalKey(Schema.String),
          publishedAfter: Schema.optionalKey(Schema.String),
          publishedBefore: Schema.optionalKey(Schema.String),
          regionCode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Captions: t.procedure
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
          part: Schema.Array(Schema.String),
          videoId: Schema.String,
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          onBehalfOf: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Captions: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOf: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          sync: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Captions: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOf: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          sync: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Captions: t.procedure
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
          id: Schema.String,
          onBehalfOf: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3CaptionsId: t.procedure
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
          id: Schema.String,
          onBehalfOf: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          tfmt: Schema.optionalKey(Schema.String),
          tlang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ChannelBannersInsert: t.procedure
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
          channelId: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelBannerResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3ChannelSections: t.procedure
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
          part: Schema.Array(Schema.String),
          channelId: Schema.optionalKey(Schema.String),
          hl: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          mine: Schema.optionalKey(Schema.Boolean),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSectionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3ChannelSections: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          contentDetails: Schema.optionalKey(
            ChannelSectionContentDetailsSchema.annotate({
              description:
                'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the channel section.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#channelSection')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
          }),
          localizations: Schema.optionalKey(
            Schema.Record(Schema.String, ChannelSectionLocalizationSchema).annotate({
              description: 'Localizations for different languages',
              jsonSchemaDeprecated: true,
            }),
          ),
          snippet: Schema.optionalKey(
            ChannelSectionSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the channel section, such as its type, style and title.',
            }),
          ),
          targeting: Schema.optionalKey(
            ChannelSectionTargetingSchema.annotate({
              description:
                'The targeting object contains basic targeting settings about the channel section.',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ChannelSections: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          contentDetails: Schema.optionalKey(
            ChannelSectionContentDetailsSchema.annotate({
              description:
                'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the channel section.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#channelSection')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
          }),
          localizations: Schema.optionalKey(
            Schema.Record(Schema.String, ChannelSectionLocalizationSchema).annotate({
              description: 'Localizations for different languages',
              jsonSchemaDeprecated: true,
            }),
          ),
          snippet: Schema.optionalKey(
            ChannelSectionSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the channel section, such as its type, style and title.',
            }),
          ),
          targeting: Schema.optionalKey(
            ChannelSectionTargetingSchema.annotate({
              description:
                'The targeting object contains basic targeting settings about the channel section.',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3ChannelSections: t.procedure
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
          id: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Channels: t.procedure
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
          part: Schema.Array(Schema.String),
          categoryId: Schema.optionalKey(Schema.String),
          forHandle: Schema.optionalKey(Schema.String),
          forUsername: Schema.optionalKey(Schema.String),
          hl: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          managedByMe: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          mine: Schema.optionalKey(Schema.Boolean),
          mySubscribers: Schema.optionalKey(Schema.Boolean),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Channels: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          auditDetails: Schema.optionalKey(
            ChannelAuditDetailsSchema.annotate({
              description:
                'The auditionDetails object encapsulates channel data that is relevant for YouTube Partners during the audition process.',
            }),
          ),
          brandingSettings: Schema.optionalKey(
            ChannelBrandingSettingsSchema.annotate({
              description:
                'The brandingSettings object encapsulates information about the branding of the channel.',
            }),
          ),
          contentDetails: Schema.optionalKey(
            ChannelContentDetailsSchema.annotate({
              description:
                "The contentDetails object encapsulates information about the channel's content.",
            }),
          ),
          contentOwnerDetails: Schema.optionalKey(
            ChannelContentOwnerDetailsSchema.annotate({
              description:
                'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
            }),
          ),
          conversionPings: Schema.optionalKey(
            ChannelConversionPingsSchema.annotate({
              description:
                'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
              jsonSchemaDeprecated: true,
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#channel')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
          }),
          localizations: Schema.optionalKey(
            Schema.Record(Schema.String, ChannelLocalizationSchema).annotate({
              description: 'Localizations for different languages',
            }),
          ),
          snippet: Schema.optionalKey(
            ChannelSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.',
            }),
          ),
          statistics: Schema.optionalKey(
            ChannelStatisticsSchema.annotate({
              description: 'The statistics object encapsulates statistics for the channel.',
            }),
          ),
          status: Schema.optionalKey(
            ChannelStatusSchema.annotate({
              description:
                'The status object encapsulates information about the privacy status of the channel.',
            }),
          ),
          topicDetails: Schema.optionalKey(
            ChannelTopicDetailsSchema.annotate({
              description:
                'The topicDetails object encapsulates information about Freebase topics associated with the channel.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3CommentThreads: t.procedure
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
          part: Schema.Array(Schema.String),
          allThreadsRelatedToChannelId: Schema.optionalKey(Schema.String),
          channelId: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          moderationStatus: Schema.optionalKey(
            Schema.Literals(['published', 'heldForReview', 'likelySpam', 'rejected']),
          ),
          order: Schema.optionalKey(Schema.Literals(['orderUnspecified', 'time', 'relevance'])),
          pageToken: Schema.optionalKey(Schema.String),
          searchTerms: Schema.optionalKey(Schema.String),
          textFormat: Schema.optionalKey(
            Schema.Literals(['textFormatUnspecified', 'html', 'plainText']),
          ),
          videoId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3CommentThreads: t.procedure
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
          part: Schema.optionalKey(Schema.Array(Schema.String)),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the comment thread.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#commentThread')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
          }),
          replies: Schema.optionalKey(
            CommentThreadRepliesSchema.annotate({
              description:
                'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
            }),
          ),
          snippet: Schema.optionalKey(
            CommentThreadSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the comment thread and also the top level comment.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentThreads: t.procedure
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
          part: Schema.Array(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the comment thread.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#commentThread')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
          }),
          replies: Schema.optionalKey(
            CommentThreadRepliesSchema.annotate({
              description:
                'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
            }),
          ),
          snippet: Schema.optionalKey(
            CommentThreadSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the comment thread and also the top level comment.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentThreadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Comments: t.procedure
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
          part: Schema.Array(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          textFormat: Schema.optionalKey(
            Schema.Literals(['textFormatUnspecified', 'html', 'plainText']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Comments: t.procedure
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
          part: Schema.Array(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the comment.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#comment')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
          }),
          snippet: Schema.optionalKey(
            CommentSnippetSchema.annotate({
              description: 'The snippet object contains basic details about the comment.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Comments: t.procedure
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
          part: Schema.Array(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the comment.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#comment')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
          }),
          snippet: Schema.optionalKey(
            CommentSnippetSchema.annotate({
              description: 'The snippet object contains basic details about the comment.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Comments: t.procedure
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
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentsMarkAsSpam: t.procedure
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
          id: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentsSetModerationStatus: t.procedure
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
          id: Schema.Array(Schema.String),
          moderationStatus: Schema.Literals([
            'published',
            'heldForReview',
            'likelySpam',
            'rejected',
          ]),
          banAuthor: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3I18nLanguages: t.procedure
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
          part: Schema.Array(Schema.String),
          hl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(I18nLanguageListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3I18nRegions: t.procedure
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
          part: Schema.Array(Schema.String),
          hl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(I18nRegionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveBroadcasts: t.procedure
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
          part: Schema.Array(Schema.String),
          broadcastStatus: Schema.optionalKey(
            Schema.Literals([
              'broadcastStatusFilterUnspecified',
              'all',
              'active',
              'upcoming',
              'completed',
            ]),
          ),
          broadcastType: Schema.optionalKey(
            Schema.Literals(['broadcastTypeFilterUnspecified', 'all', 'event', 'persistent']),
          ),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          mine: Schema.optionalKey(Schema.Boolean),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveBroadcastListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3LiveBroadcasts: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          contentDetails: Schema.optionalKey(
            LiveBroadcastContentDetailsSchema.annotate({
              description:
                "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube assigns to uniquely identify the broadcast.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#liveBroadcast')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
          }),
          monetizationDetails: Schema.optionalKey(
            LiveBroadcastMonetizationDetailsSchema.annotate({
              description:
                "The monetizationDetails object contains information about the event's monetization details.",
            }),
          ),
          snippet: Schema.optionalKey(
            LiveBroadcastSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
            }),
          ),
          statistics: Schema.optionalKey(
            LiveBroadcastStatisticsSchema.annotate({
              description:
                "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
            }),
          ),
          status: Schema.optionalKey(
            LiveBroadcastStatusSchema.annotate({
              description: "The status object contains information about the event's status.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveBroadcastSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcasts: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          contentDetails: Schema.optionalKey(
            LiveBroadcastContentDetailsSchema.annotate({
              description:
                "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube assigns to uniquely identify the broadcast.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#liveBroadcast')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
          }),
          monetizationDetails: Schema.optionalKey(
            LiveBroadcastMonetizationDetailsSchema.annotate({
              description:
                "The monetizationDetails object contains information about the event's monetization details.",
            }),
          ),
          snippet: Schema.optionalKey(
            LiveBroadcastSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
            }),
          ),
          statistics: Schema.optionalKey(
            LiveBroadcastStatisticsSchema.annotate({
              description:
                "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
            }),
          ),
          status: Schema.optionalKey(
            LiveBroadcastStatusSchema.annotate({
              description: "The status object contains information about the event's status.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveBroadcastSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveBroadcasts: t.procedure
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
          id: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsBind: t.procedure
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
          id: Schema.String,
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          streamId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveBroadcastSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsCuepoint: t.procedure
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
          id: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          part: Schema.optionalKey(Schema.Array(Schema.String)),
          cueType: Schema.optionalKey(Schema.Literals(['cueTypeUnspecified', 'cueTypeAd'])),
          durationSecs: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'The duration of this cuepoint.',
            }),
          ),
          etag: Schema.optionalKey(Schema.String),
          insertionOffsetTimeMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
            }),
          ),
          walltimeMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CuepointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsTransition: t.procedure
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
          broadcastStatus: Schema.Literals(['statusUnspecified', 'testing', 'live', 'complete']),
          id: Schema.String,
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveBroadcastSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatBans: t.procedure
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
          part: Schema.Array(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube assigns to uniquely identify the ban.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#liveChatBan')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
          }),
          snippet: Schema.optionalKey(
            LiveChatBanSnippetSchema.annotate({
              description: 'The `snippet` object contains basic details about the ban.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveChatBanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatBans: t.procedure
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
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveChatMessages: t.procedure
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
          liveChatId: Schema.String,
          part: Schema.Array(Schema.String),
          hl: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(200),
              Schema.isLessThanOrEqualTo(2000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          profileImageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(16),
              Schema.isLessThanOrEqualTo(720),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveChatMessageListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatMessages: t.procedure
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
          part: Schema.Array(Schema.String),
          authorDetails: Schema.optionalKey(
            LiveChatMessageAuthorDetailsSchema.annotate({
              description:
                'The authorDetails object contains basic details about the user that posted this message.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube assigns to uniquely identify the message.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#liveChatMessage')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
          }),
          snippet: Schema.optionalKey(
            LiveChatMessageSnippetSchema.annotate({
              description: 'The snippet object contains basic details about the message.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatMessages: t.procedure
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
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveChatModerators: t.procedure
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
          liveChatId: Schema.String,
          part: Schema.Array(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveChatModeratorListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatModerators: t.procedure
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
          part: Schema.Array(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube assigns to uniquely identify the moderator.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#liveChatModerator')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
          }),
          snippet: Schema.optionalKey(
            LiveChatModeratorSnippetSchema.annotate({
              description: 'The snippet object contains basic details about the moderator.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveChatModeratorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatModerators: t.procedure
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
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveStreams: t.procedure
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
          part: Schema.Array(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          mine: Schema.optionalKey(Schema.Boolean),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveStreamListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3LiveStreams: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          cdn: Schema.optionalKey(
            CdnSettingsSchema.annotate({
              description:
                "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
            }),
          ),
          contentDetails: Schema.optionalKey(
            LiveStreamContentDetailsSchema.annotate({
              description:
                'The content_details object contains information about the stream, including the closed captions ingestion URL.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube assigns to uniquely identify the stream.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#liveStream')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
          }),
          snippet: Schema.optionalKey(
            LiveStreamSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the stream, including its channel, title, and description.',
            }),
          ),
          status: Schema.optionalKey(
            LiveStreamStatusSchema.annotate({
              description: "The status object contains information about live stream's status.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveStreamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveStreams: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          cdn: Schema.optionalKey(
            CdnSettingsSchema.annotate({
              description:
                "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
            }),
          ),
          contentDetails: Schema.optionalKey(
            LiveStreamContentDetailsSchema.annotate({
              description:
                'The content_details object contains information about the stream, including the closed captions ingestion URL.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube assigns to uniquely identify the stream.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#liveStream')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
          }),
          snippet: Schema.optionalKey(
            LiveStreamSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the stream, including its channel, title, and description.',
            }),
          ),
          status: Schema.optionalKey(
            LiveStreamStatusSchema.annotate({
              description: "The status object contains information about live stream's status.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveStreamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveStreams: t.procedure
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
          id: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Members: t.procedure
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
          part: Schema.Array(Schema.String),
          filterByMemberChannelId: Schema.optionalKey(Schema.String),
          hasAccessToLevel: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          mode: Schema.optionalKey(
            Schema.Literals(['listMembersModeUnknown', 'updates', 'all_current']),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3MembershipsLevels: t.procedure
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
          part: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipsLevelListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3PlaylistImages: t.procedure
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
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          part: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistImageListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3PlaylistImages: t.procedure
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
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          part: Schema.optionalKey(Schema.Array(Schema.String)),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifies this resource (playlist id and image type).',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#playlistImage')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
          }),
          snippet: Schema.optionalKey(PlaylistImageSnippetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistImageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3PlaylistImages: t.procedure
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
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          part: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistImageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3PlaylistImages: t.procedure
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
          id: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3PlaylistItems: t.procedure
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
          part: Schema.Array(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          playlistId: Schema.optionalKey(Schema.String),
          videoId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistItemListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3PlaylistItems: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          contentDetails: Schema.optionalKey(
            PlaylistItemContentDetailsSchema.annotate({
              description:
                'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the playlist item.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#playlistItem')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
          }),
          snippet: Schema.optionalKey(
            PlaylistItemSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
            }),
          ),
          status: Schema.optionalKey(
            PlaylistItemStatusSchema.annotate({
              description:
                "The status object contains information about the playlist item's privacy status.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3PlaylistItems: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          contentDetails: Schema.optionalKey(
            PlaylistItemContentDetailsSchema.annotate({
              description:
                'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the playlist item.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#playlistItem')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
          }),
          snippet: Schema.optionalKey(
            PlaylistItemSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
            }),
          ),
          status: Schema.optionalKey(
            PlaylistItemStatusSchema.annotate({
              description:
                "The status object contains information about the playlist item's privacy status.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3PlaylistItems: t.procedure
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
          id: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Playlists: t.procedure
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
          part: Schema.Array(Schema.String),
          channelId: Schema.optionalKey(Schema.String),
          hl: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          mine: Schema.optionalKey(Schema.Boolean),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Playlists: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          contentDetails: Schema.optionalKey(
            PlaylistContentDetailsSchema.annotate({
              description: 'The contentDetails object contains information like video count.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the playlist.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#playlist')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
          }),
          localizations: Schema.optionalKey(
            Schema.Record(Schema.String, PlaylistLocalizationSchema).annotate({
              description: 'Localizations for different languages',
            }),
          ),
          player: Schema.optionalKey(
            PlaylistPlayerSchema.annotate({
              description:
                'The player object contains information that you would use to play the playlist in an embedded player.',
            }),
          ),
          snippet: Schema.optionalKey(
            PlaylistSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the playlist, such as its title and description.',
            }),
          ),
          status: Schema.optionalKey(
            PlaylistStatusSchema.annotate({
              description: 'The status object contains status information for the playlist.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Playlists: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          contentDetails: Schema.optionalKey(
            PlaylistContentDetailsSchema.annotate({
              description: 'The contentDetails object contains information like video count.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the playlist.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#playlist')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
          }),
          localizations: Schema.optionalKey(
            Schema.Record(Schema.String, PlaylistLocalizationSchema).annotate({
              description: 'Localizations for different languages',
            }),
          ),
          player: Schema.optionalKey(
            PlaylistPlayerSchema.annotate({
              description:
                'The player object contains information that you would use to play the playlist in an embedded player.',
            }),
          ),
          snippet: Schema.optionalKey(
            PlaylistSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the playlist, such as its title and description.',
            }),
          ),
          status: Schema.optionalKey(
            PlaylistStatusSchema.annotate({
              description: 'The status object contains status information for the playlist.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Playlists: t.procedure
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
          id: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Search: t.procedure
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
          part: Schema.Array(Schema.String),
          channelId: Schema.optionalKey(Schema.String),
          channelType: Schema.optionalKey(
            Schema.Literals(['channelTypeUnspecified', 'any', 'show']),
          ),
          eventType: Schema.optionalKey(Schema.Literals(['none', 'upcoming', 'live', 'completed'])),
          forContentOwner: Schema.optionalKey(Schema.Boolean),
          forDeveloper: Schema.optionalKey(Schema.Boolean),
          forMine: Schema.optionalKey(Schema.Boolean),
          location: Schema.optionalKey(Schema.String),
          locationRadius: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(
            Schema.Literals([
              'searchSortUnspecified',
              'date',
              'rating',
              'viewCount',
              'relevance',
              'title',
              'videoCount',
            ]),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          publishedAfter: Schema.optionalKey(Schema.String),
          publishedBefore: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          regionCode: Schema.optionalKey(Schema.String),
          relevanceLanguage: Schema.optionalKey(Schema.String),
          safeSearch: Schema.optionalKey(
            Schema.Literals(['safeSearchSettingUnspecified', 'none', 'moderate', 'strict']),
          ),
          topicId: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Array(Schema.String)),
          videoCaption: Schema.optionalKey(
            Schema.Literals(['videoCaptionUnspecified', 'any', 'closedCaption', 'none']),
          ),
          videoCategoryId: Schema.optionalKey(Schema.String),
          videoDefinition: Schema.optionalKey(Schema.Literals(['any', 'standard', 'high'])),
          videoDimension: Schema.optionalKey(Schema.Literals(['any', '2d', '3d'])),
          videoDuration: Schema.optionalKey(
            Schema.Literals(['videoDurationUnspecified', 'any', 'short', 'medium', 'long']),
          ),
          videoEmbeddable: Schema.optionalKey(
            Schema.Literals(['videoEmbeddableUnspecified', 'any', 'true']),
          ),
          videoLicense: Schema.optionalKey(Schema.Literals(['any', 'youtube', 'creativeCommon'])),
          videoPaidProductPlacement: Schema.optionalKey(
            Schema.Literals(['videoPaidProductPlacementUnspecified', 'any', 'true']),
          ),
          videoSyndicated: Schema.optionalKey(
            Schema.Literals(['videoSyndicatedUnspecified', 'any', 'true']),
          ),
          videoType: Schema.optionalKey(
            Schema.Literals(['videoTypeUnspecified', 'any', 'movie', 'episode']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Subscriptions: t.procedure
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
          part: Schema.Array(Schema.String),
          channelId: Schema.optionalKey(Schema.String),
          forChannelId: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          mine: Schema.optionalKey(Schema.Boolean),
          myRecentSubscribers: Schema.optionalKey(Schema.Boolean),
          mySubscribers: Schema.optionalKey(Schema.Boolean),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(
            Schema.Literals([
              'subscriptionOrderUnspecified',
              'relevance',
              'unread',
              'alphabetical',
            ]),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Subscriptions: t.procedure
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
          part: Schema.Array(Schema.String),
          contentDetails: Schema.optionalKey(
            SubscriptionContentDetailsSchema.annotate({
              description:
                'The contentDetails object contains basic statistics about the subscription.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the subscription.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#subscription')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
          }),
          snippet: Schema.optionalKey(
            SubscriptionSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the subscription, including its title and the channel that the user subscribed to.',
            }),
          ),
          subscriberSnippet: Schema.optionalKey(
            SubscriptionSubscriberSnippetSchema.annotate({
              description:
                'The subscriberSnippet object contains basic details about the subscriber.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Subscriptions: t.procedure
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
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3SuperChatEvents: t.procedure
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
          part: Schema.Array(Schema.String),
          hl: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuperChatEventListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Tests: t.procedure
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
          part: Schema.Array(Schema.String),
          externalChannelId: Schema.optionalKey(Schema.String),
          featuredPart: Schema.optionalKey(Schema.Boolean),
          gaia: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          snippet: Schema.optionalKey(TestItemTestItemSnippetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3ThirdPartyLinks: t.procedure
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
          part: Schema.Array(Schema.String),
          externalChannelId: Schema.optionalKey(Schema.String),
          linkingToken: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['linkUnspecified', 'channelToStoreLink'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThirdPartyLinkListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3ThirdPartyLinks: t.procedure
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
          part: Schema.Array(Schema.String),
          externalChannelId: Schema.optionalKey(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#thirdPartyLink')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
          }),
          linkingToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
            }),
          ),
          snippet: Schema.optionalKey(
            ThirdPartyLinkSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the third- party account link.',
            }),
          ),
          status: Schema.optionalKey(
            ThirdPartyLinkStatusSchema.annotate({
              description: 'The status object contains information about the status of the link.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThirdPartyLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ThirdPartyLinks: t.procedure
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
          part: Schema.Array(Schema.String),
          externalChannelId: Schema.optionalKey(Schema.String),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#thirdPartyLink')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
          }),
          linkingToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
            }),
          ),
          snippet: Schema.optionalKey(
            ThirdPartyLinkSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the third- party account link.',
            }),
          ),
          status: Schema.optionalKey(
            ThirdPartyLinkStatusSchema.annotate({
              description: 'The status object contains information about the status of the link.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThirdPartyLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3ThirdPartyLinks: t.procedure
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
          linkingToken: Schema.String,
          type: Schema.Literals(['linkUnspecified', 'channelToStoreLink']),
          externalChannelId: Schema.optionalKey(Schema.String),
          part: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ThumbnailsSet: t.procedure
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
          videoId: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThumbnailSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideoAbuseReportReasons: t.procedure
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
          part: Schema.Array(Schema.String),
          hl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoAbuseReportReasonListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideoCategories: t.procedure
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
          part: Schema.Array(Schema.String),
          hl: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          regionCode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoCategoryListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Videos: t.procedure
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
          part: Schema.Array(Schema.String),
          chart: Schema.optionalKey(Schema.Literals(['chartUnspecified', 'mostPopular'])),
          hl: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          locale: Schema.optionalKey(Schema.String),
          maxHeight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(72),
              Schema.isLessThanOrEqualTo(8192),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          maxWidth: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(72),
              Schema.isLessThanOrEqualTo(8192),
            ),
          ),
          myRating: Schema.optionalKey(Schema.Literals(['none', 'like', 'dislike'])),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          regionCode: Schema.optionalKey(Schema.String),
          videoCategoryId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Videos: t.procedure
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
          part: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          ageGating: Schema.optionalKey(
            VideoAgeGatingSchema.annotate({
              description:
                'Age restriction details related to a video. This data can only be retrieved by the video owner.',
            }),
          ),
          contentDetails: Schema.optionalKey(
            VideoContentDetailsSchema.annotate({
              description:
                'The contentDetails object contains information about the video content, including the length of the video and its aspect ratio.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of this resource.' }),
          ),
          fileDetails: Schema.optionalKey(
            VideoFileDetailsSchema.annotate({
              description:
                "The fileDetails object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the video.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('youtube#video')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
          }),
          liveStreamingDetails: Schema.optionalKey(
            VideoLiveStreamingDetailsSchema.annotate({
              description:
                'The liveStreamingDetails object contains metadata about a live video broadcast. The object will only be present in a video resource if the video is an upcoming, live, or completed live broadcast.',
            }),
          ),
          localizations: Schema.optionalKey(
            Schema.Record(Schema.String, VideoLocalizationSchema).annotate({
              description:
                'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
            }),
          ),
          monetizationDetails: Schema.optionalKey(
            VideoMonetizationDetailsSchema.annotate({
              description:
                'The monetizationDetails object encapsulates information about the monetization status of the video.',
            }),
          ),
          player: Schema.optionalKey(
            VideoPlayerSchema.annotate({
              description:
                'The player object contains information that you would use to play the video in an embedded player.',
            }),
          ),
          processingDetails: Schema.optionalKey(
            VideoProcessingDetailsSchema.annotate({
              description:
                "The processingDetails object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the current processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The processingProgress object is designed to be polled so that the video uploaded can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
            }),
          ),
          projectDetails: Schema.optionalKey(
            VideoProjectDetailsSchema.annotate({
              description:
                'The projectDetails object contains information about the project specific video metadata. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
              jsonSchemaDeprecated: true,
            }),
          ),
          recordingDetails: Schema.optionalKey(
            VideoRecordingDetailsSchema.annotate({
              description:
                'The recordingDetails object encapsulates information about the location, date and address where the video was recorded.',
            }),
          ),
          snippet: Schema.optionalKey(
            VideoSnippetSchema.annotate({
              description:
                'The snippet object contains basic details about the video, such as its title, description, and category.',
            }),
          ),
          statistics: Schema.optionalKey(
            VideoStatisticsSchema.annotate({
              description: 'The statistics object contains statistics about the video.',
            }),
          ),
          status: Schema.optionalKey(
            VideoStatusSchema.annotate({
              description:
                "The status object contains information about the video's uploading, processing, and privacy statuses.",
            }),
          ),
          suggestions: Schema.optionalKey(
            VideoSuggestionsSchema.annotate({
              description:
                'The suggestions object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner.',
            }),
          ),
          topicDetails: Schema.optionalKey(
            VideoTopicDetailsSchema.annotate({
              description:
                'The topicDetails object encapsulates information about Freebase topics associated with the video.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Videos: t.procedure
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
          part: Schema.Array(Schema.String),
          autoLevels: Schema.optionalKey(Schema.Boolean),
          notifySubscribers: Schema.optionalKey(Schema.Boolean),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          onBehalfOfContentOwnerChannel: Schema.optionalKey(Schema.String),
          stabilize: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Videos: t.procedure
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
          id: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideosGetRating: t.procedure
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
          id: Schema.Array(Schema.String),
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoGetRatingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3VideosRate: t.procedure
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
          id: Schema.String,
          rating: Schema.Literals(['none', 'like', 'dislike']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3VideosReportAbuse: t.procedure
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
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
          comments: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional comments regarding the abuse report.',
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({ description: 'The language that the content was viewed in.' }),
          ),
          reasonId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
            }),
          ),
          secondaryReasonId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
            }),
          ),
          videoId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID that YouTube uses to uniquely identify the video.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3WatermarksSet: t.procedure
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
          channelId: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3WatermarksUnset: t.procedure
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
          channelId: Schema.String,
          onBehalfOfContentOwner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
