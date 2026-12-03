import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        part: z.array(z.string()),
        abuseTypes: z.array(AbuseTypeSchema).exactOptional(),
        description: z.string().exactOptional(),
        relatedEntities: z.array(RelatedEntitySchema).exactOptional(),
        subject: EntitySchema.exactOptional(),
      }),
    )
    .output(AbuseReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Activities: t.procedure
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
        part: z.array(z.string()),
        channelId: z.string().exactOptional(),
        home: z.boolean().exactOptional(),
        maxResults: z.int().min(0).max(50).exactOptional(),
        mine: z.boolean().exactOptional(),
        pageToken: z.string().exactOptional(),
        publishedAfter: z.string().exactOptional(),
        publishedBefore: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
      }),
    )
    .output(ActivityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Captions: t.procedure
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
        part: z.array(z.string()),
        videoId: z.string(),
        id: z.array(z.string()).exactOptional(),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .output(CaptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Captions: t.procedure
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
        part: z.array(z.string()),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        sync: z.boolean().exactOptional(),
      }),
    )
    .output(CaptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Captions: t.procedure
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
        part: z.array(z.string()),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        sync: z.boolean().exactOptional(),
      }),
    )
    .output(CaptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Captions: t.procedure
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
        id: z.string(),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3CaptionsId: t.procedure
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
        id: z.string(),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        tfmt: z.string().exactOptional(),
        tlang: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ChannelBannersInsert: t.procedure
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
        channelId: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
      }),
    )
    .output(ChannelBannerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3ChannelSections: t.procedure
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
        part: z.array(z.string()),
        channelId: z.string().exactOptional(),
        hl: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        mine: z.boolean().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .output(ChannelSectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3ChannelSections: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        contentDetails: ChannelSectionContentDetailsSchema.meta({
          description:
            'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The ID that YouTube uses to uniquely identify the channel section.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#channelSection')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
          })
          .exactOptional(),
        localizations: z
          .record(z.string(), ChannelSectionLocalizationSchema)
          .meta({ description: 'Localizations for different languages', deprecated: true })
          .exactOptional(),
        snippet: ChannelSectionSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the channel section, such as its type, style and title.',
        }).exactOptional(),
        targeting: ChannelSectionTargetingSchema.meta({
          description:
            'The targeting object contains basic targeting settings about the channel section.',
          deprecated: true,
        }).exactOptional(),
      }),
    )
    .output(ChannelSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ChannelSections: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        contentDetails: ChannelSectionContentDetailsSchema.meta({
          description:
            'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The ID that YouTube uses to uniquely identify the channel section.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#channelSection')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
          })
          .exactOptional(),
        localizations: z
          .record(z.string(), ChannelSectionLocalizationSchema)
          .meta({ description: 'Localizations for different languages', deprecated: true })
          .exactOptional(),
        snippet: ChannelSectionSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the channel section, such as its type, style and title.',
        }).exactOptional(),
        targeting: ChannelSectionTargetingSchema.meta({
          description:
            'The targeting object contains basic targeting settings about the channel section.',
          deprecated: true,
        }).exactOptional(),
      }),
    )
    .output(ChannelSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3ChannelSections: t.procedure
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Channels: t.procedure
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
        part: z.array(z.string()),
        categoryId: z.string().exactOptional(),
        forHandle: z.string().exactOptional(),
        forUsername: z.string().exactOptional(),
        hl: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        managedByMe: z.boolean().exactOptional(),
        maxResults: z.int().min(0).max(50).exactOptional(),
        mine: z.boolean().exactOptional(),
        mySubscribers: z.boolean().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ChannelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Channels: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        auditDetails: ChannelAuditDetailsSchema.meta({
          description:
            'The auditionDetails object encapsulates channel data that is relevant for YouTube Partners during the audition process.',
        }).exactOptional(),
        brandingSettings: ChannelBrandingSettingsSchema.meta({
          description:
            'The brandingSettings object encapsulates information about the branding of the channel.',
        }).exactOptional(),
        contentDetails: ChannelContentDetailsSchema.meta({
          description:
            "The contentDetails object encapsulates information about the channel's content.",
        }).exactOptional(),
        contentOwnerDetails: ChannelContentOwnerDetailsSchema.meta({
          description:
            'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
        }).exactOptional(),
        conversionPings: ChannelConversionPingsSchema.meta({
          description:
            'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
          deprecated: true,
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#channel')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
          })
          .exactOptional(),
        localizations: z
          .record(z.string(), ChannelLocalizationSchema)
          .meta({ description: 'Localizations for different languages' })
          .exactOptional(),
        snippet: ChannelSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.',
        }).exactOptional(),
        statistics: ChannelStatisticsSchema.meta({
          description: 'The statistics object encapsulates statistics for the channel.',
        }).exactOptional(),
        status: ChannelStatusSchema.meta({
          description:
            'The status object encapsulates information about the privacy status of the channel.',
        }).exactOptional(),
        topicDetails: ChannelTopicDetailsSchema.meta({
          description:
            'The topicDetails object encapsulates information about Freebase topics associated with the channel.',
        }).exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3CommentThreads: t.procedure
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
        part: z.array(z.string()),
        allThreadsRelatedToChannelId: z.string().exactOptional(),
        channelId: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        moderationStatus: z
          .enum(['published', 'heldForReview', 'likelySpam', 'rejected'])
          .exactOptional(),
        order: z.enum(['orderUnspecified', 'time', 'relevance']).exactOptional(),
        pageToken: z.string().exactOptional(),
        searchTerms: z.string().exactOptional(),
        textFormat: z.enum(['textFormatUnspecified', 'html', 'plainText']).exactOptional(),
        videoId: z.string().exactOptional(),
      }),
    )
    .output(CommentThreadListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3CommentThreads: t.procedure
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
        part: z.array(z.string()).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The ID that YouTube uses to uniquely identify the comment thread.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#commentThread')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
          })
          .exactOptional(),
        replies: CommentThreadRepliesSchema.meta({
          description:
            'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
        }).exactOptional(),
        snippet: CommentThreadSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the comment thread and also the top level comment.',
        }).exactOptional(),
      }),
    )
    .output(CommentThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentThreads: t.procedure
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
        part: z.array(z.string()),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The ID that YouTube uses to uniquely identify the comment thread.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#commentThread')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
          })
          .exactOptional(),
        replies: CommentThreadRepliesSchema.meta({
          description:
            'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
        }).exactOptional(),
        snippet: CommentThreadSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the comment thread and also the top level comment.',
        }).exactOptional(),
      }),
    )
    .output(CommentThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Comments: t.procedure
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
        part: z.array(z.string()),
        id: z.array(z.string()).exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        textFormat: z.enum(['textFormatUnspecified', 'html', 'plainText']).exactOptional(),
      }),
    )
    .output(CommentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Comments: t.procedure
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
        part: z.array(z.string()),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the comment.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#comment')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
          })
          .exactOptional(),
        snippet: CommentSnippetSchema.meta({
          description: 'The snippet object contains basic details about the comment.',
        }).exactOptional(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Comments: t.procedure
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
        part: z.array(z.string()),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the comment.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#comment')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
          })
          .exactOptional(),
        snippet: CommentSnippetSchema.meta({
          description: 'The snippet object contains basic details about the comment.',
        }).exactOptional(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Comments: t.procedure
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
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentsMarkAsSpam: t.procedure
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
        id: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentsSetModerationStatus: t.procedure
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
        id: z.array(z.string()),
        moderationStatus: z.enum(['published', 'heldForReview', 'likelySpam', 'rejected']),
        banAuthor: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3I18nLanguages: t.procedure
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
        part: z.array(z.string()),
        hl: z.string().exactOptional(),
      }),
    )
    .output(I18nLanguageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3I18nRegions: t.procedure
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
        part: z.array(z.string()),
        hl: z.string().exactOptional(),
      }),
    )
    .output(I18nRegionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveBroadcasts: t.procedure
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
        part: z.array(z.string()),
        broadcastStatus: z
          .enum(['broadcastStatusFilterUnspecified', 'all', 'active', 'upcoming', 'completed'])
          .exactOptional(),
        broadcastType: z
          .enum(['broadcastTypeFilterUnspecified', 'all', 'event', 'persistent'])
          .exactOptional(),
        id: z.array(z.string()).exactOptional(),
        maxResults: z.int().min(0).max(50).exactOptional(),
        mine: z.boolean().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LiveBroadcastListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3LiveBroadcasts: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        contentDetails: LiveBroadcastContentDetailsSchema.meta({
          description:
            "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube assigns to uniquely identify the broadcast.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#liveBroadcast')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
          })
          .exactOptional(),
        monetizationDetails: LiveBroadcastMonetizationDetailsSchema.meta({
          description:
            "The monetizationDetails object contains information about the event's monetization details.",
        }).exactOptional(),
        snippet: LiveBroadcastSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
        }).exactOptional(),
        statistics: LiveBroadcastStatisticsSchema.meta({
          description:
            "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
        }).exactOptional(),
        status: LiveBroadcastStatusSchema.meta({
          description: "The status object contains information about the event's status.",
        }).exactOptional(),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcasts: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        contentDetails: LiveBroadcastContentDetailsSchema.meta({
          description:
            "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube assigns to uniquely identify the broadcast.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#liveBroadcast')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
          })
          .exactOptional(),
        monetizationDetails: LiveBroadcastMonetizationDetailsSchema.meta({
          description:
            "The monetizationDetails object contains information about the event's monetization details.",
        }).exactOptional(),
        snippet: LiveBroadcastSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
        }).exactOptional(),
        statistics: LiveBroadcastStatisticsSchema.meta({
          description:
            "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
        }).exactOptional(),
        status: LiveBroadcastStatusSchema.meta({
          description: "The status object contains information about the event's status.",
        }).exactOptional(),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveBroadcasts: t.procedure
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsBind: t.procedure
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
        id: z.string(),
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        streamId: z.string().exactOptional(),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsCuepoint: t.procedure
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
        id: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        part: z.array(z.string()).exactOptional(),
        cueType: z.enum(['cueTypeUnspecified', 'cueTypeAd']).exactOptional(),
        durationSecs: z
          .uint32()
          .meta({ description: 'The duration of this cuepoint.' })
          .exactOptional(),
        etag: z.string().exactOptional(),
        insertionOffsetTimeMs: z
          .string()
          .meta({
            description:
              'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
          })
          .exactOptional(),
        walltimeMs: z
          .string()
          .meta({
            description:
              'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
          })
          .exactOptional(),
      }),
    )
    .output(CuepointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsTransition: t.procedure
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
        broadcastStatus: z.enum(['statusUnspecified', 'testing', 'live', 'complete']),
        id: z.string(),
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatBans: t.procedure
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
        part: z.array(z.string()),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube assigns to uniquely identify the ban.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#liveChatBan')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
          })
          .exactOptional(),
        snippet: LiveChatBanSnippetSchema.meta({
          description: 'The `snippet` object contains basic details about the ban.',
        }).exactOptional(),
      }),
    )
    .output(LiveChatBanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatBans: t.procedure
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
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveChatMessages: t.procedure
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
        liveChatId: z.string(),
        part: z.array(z.string()),
        hl: z.string().exactOptional(),
        maxResults: z.int().min(200).max(2000).exactOptional(),
        pageToken: z.string().exactOptional(),
        profileImageSize: z.int().min(16).max(720).exactOptional(),
      }),
    )
    .output(LiveChatMessageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatMessages: t.procedure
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
        part: z.array(z.string()),
        authorDetails: LiveChatMessageAuthorDetailsSchema.meta({
          description:
            'The authorDetails object contains basic details about the user that posted this message.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube assigns to uniquely identify the message.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#liveChatMessage')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
          })
          .exactOptional(),
        snippet: LiveChatMessageSnippetSchema.meta({
          description: 'The snippet object contains basic details about the message.',
        }).exactOptional(),
      }),
    )
    .output(LiveChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatMessages: t.procedure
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
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveChatModerators: t.procedure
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
        liveChatId: z.string(),
        part: z.array(z.string()),
        maxResults: z.int().min(0).max(50).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LiveChatModeratorListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatModerators: t.procedure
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
        part: z.array(z.string()),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube assigns to uniquely identify the moderator.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#liveChatModerator')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
          })
          .exactOptional(),
        snippet: LiveChatModeratorSnippetSchema.meta({
          description: 'The snippet object contains basic details about the moderator.',
        }).exactOptional(),
      }),
    )
    .output(LiveChatModeratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatModerators: t.procedure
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
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveStreams: t.procedure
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
        part: z.array(z.string()),
        id: z.array(z.string()).exactOptional(),
        maxResults: z.int().min(0).max(50).exactOptional(),
        mine: z.boolean().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LiveStreamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3LiveStreams: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        cdn: CdnSettingsSchema.meta({
          description:
            "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
        }).exactOptional(),
        contentDetails: LiveStreamContentDetailsSchema.meta({
          description:
            'The content_details object contains information about the stream, including the closed captions ingestion URL.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube assigns to uniquely identify the stream.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#liveStream')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
          })
          .exactOptional(),
        snippet: LiveStreamSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the stream, including its channel, title, and description.',
        }).exactOptional(),
        status: LiveStreamStatusSchema.meta({
          description: "The status object contains information about live stream's status.",
        }).exactOptional(),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveStreams: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        cdn: CdnSettingsSchema.meta({
          description:
            "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
        }).exactOptional(),
        contentDetails: LiveStreamContentDetailsSchema.meta({
          description:
            'The content_details object contains information about the stream, including the closed captions ingestion URL.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube assigns to uniquely identify the stream.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#liveStream')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
          })
          .exactOptional(),
        snippet: LiveStreamSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the stream, including its channel, title, and description.',
        }).exactOptional(),
        status: LiveStreamStatusSchema.meta({
          description: "The status object contains information about live stream's status.",
        }).exactOptional(),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveStreams: t.procedure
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Members: t.procedure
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
        part: z.array(z.string()),
        filterByMemberChannelId: z.string().exactOptional(),
        hasAccessToLevel: z.string().exactOptional(),
        maxResults: z.int().min(0).max(1000).exactOptional(),
        mode: z.enum(['listMembersModeUnknown', 'updates', 'all_current']).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(MemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3MembershipsLevels: t.procedure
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
        part: z.array(z.string()),
      }),
    )
    .output(MembershipsLevelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3PlaylistImages: t.procedure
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
        maxResults: z.int().min(0).max(50).exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        part: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PlaylistImageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3PlaylistImages: t.procedure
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
        onBehalfOfContentOwner: z.string().exactOptional(),
        part: z.array(z.string()).exactOptional(),
        id: z
          .string()
          .meta({ description: 'Identifies this resource (playlist id and image type).' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#playlistImage')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
          })
          .exactOptional(),
        snippet: PlaylistImageSnippetSchema.exactOptional(),
      }),
    )
    .output(PlaylistImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3PlaylistImages: t.procedure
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
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        part: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PlaylistImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3PlaylistImages: t.procedure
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
        id: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3PlaylistItems: t.procedure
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
        part: z.array(z.string()),
        id: z.array(z.string()).exactOptional(),
        maxResults: z.int().min(0).max(50).exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        playlistId: z.string().exactOptional(),
        videoId: z.string().exactOptional(),
      }),
    )
    .output(PlaylistItemListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3PlaylistItems: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        contentDetails: PlaylistItemContentDetailsSchema.meta({
          description:
            'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the playlist item.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#playlistItem')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
          })
          .exactOptional(),
        snippet: PlaylistItemSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
        }).exactOptional(),
        status: PlaylistItemStatusSchema.meta({
          description:
            "The status object contains information about the playlist item's privacy status.",
        }).exactOptional(),
      }),
    )
    .output(PlaylistItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3PlaylistItems: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        contentDetails: PlaylistItemContentDetailsSchema.meta({
          description:
            'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the playlist item.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#playlistItem')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
          })
          .exactOptional(),
        snippet: PlaylistItemSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
        }).exactOptional(),
        status: PlaylistItemStatusSchema.meta({
          description:
            "The status object contains information about the playlist item's privacy status.",
        }).exactOptional(),
      }),
    )
    .output(PlaylistItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3PlaylistItems: t.procedure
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Playlists: t.procedure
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
        part: z.array(z.string()),
        channelId: z.string().exactOptional(),
        hl: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        maxResults: z.int().min(0).max(50).exactOptional(),
        mine: z.boolean().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(PlaylistListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Playlists: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        contentDetails: PlaylistContentDetailsSchema.meta({
          description: 'The contentDetails object contains information like video count.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the playlist.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#playlist')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
          })
          .exactOptional(),
        localizations: z
          .record(z.string(), PlaylistLocalizationSchema)
          .meta({ description: 'Localizations for different languages' })
          .exactOptional(),
        player: PlaylistPlayerSchema.meta({
          description:
            'The player object contains information that you would use to play the playlist in an embedded player.',
        }).exactOptional(),
        snippet: PlaylistSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the playlist, such as its title and description.',
        }).exactOptional(),
        status: PlaylistStatusSchema.meta({
          description: 'The status object contains status information for the playlist.',
        }).exactOptional(),
      }),
    )
    .output(PlaylistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Playlists: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        contentDetails: PlaylistContentDetailsSchema.meta({
          description: 'The contentDetails object contains information like video count.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the playlist.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#playlist')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
          })
          .exactOptional(),
        localizations: z
          .record(z.string(), PlaylistLocalizationSchema)
          .meta({ description: 'Localizations for different languages' })
          .exactOptional(),
        player: PlaylistPlayerSchema.meta({
          description:
            'The player object contains information that you would use to play the playlist in an embedded player.',
        }).exactOptional(),
        snippet: PlaylistSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the playlist, such as its title and description.',
        }).exactOptional(),
        status: PlaylistStatusSchema.meta({
          description: 'The status object contains status information for the playlist.',
        }).exactOptional(),
      }),
    )
    .output(PlaylistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Playlists: t.procedure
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Search: t.procedure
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
        part: z.array(z.string()),
        channelId: z.string().exactOptional(),
        channelType: z.enum(['channelTypeUnspecified', 'any', 'show']).exactOptional(),
        eventType: z.enum(['none', 'upcoming', 'live', 'completed']).exactOptional(),
        forContentOwner: z.boolean().exactOptional(),
        forDeveloper: z.boolean().exactOptional(),
        forMine: z.boolean().exactOptional(),
        location: z.string().exactOptional(),
        locationRadius: z.string().exactOptional(),
        maxResults: z.int().min(0).max(50).exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        order: z
          .enum([
            'searchSortUnspecified',
            'date',
            'rating',
            'viewCount',
            'relevance',
            'title',
            'videoCount',
          ])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        publishedAfter: z.string().exactOptional(),
        publishedBefore: z.string().exactOptional(),
        q: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
        relevanceLanguage: z.string().exactOptional(),
        safeSearch: z
          .enum(['safeSearchSettingUnspecified', 'none', 'moderate', 'strict'])
          .exactOptional(),
        topicId: z.string().exactOptional(),
        type: z.array(z.string()).exactOptional(),
        videoCaption: z
          .enum(['videoCaptionUnspecified', 'any', 'closedCaption', 'none'])
          .exactOptional(),
        videoCategoryId: z.string().exactOptional(),
        videoDefinition: z.enum(['any', 'standard', 'high']).exactOptional(),
        videoDimension: z.enum(['any', '2d', '3d']).exactOptional(),
        videoDuration: z
          .enum(['videoDurationUnspecified', 'any', 'short', 'medium', 'long'])
          .exactOptional(),
        videoEmbeddable: z.enum(['videoEmbeddableUnspecified', 'any', 'true']).exactOptional(),
        videoLicense: z.enum(['any', 'youtube', 'creativeCommon']).exactOptional(),
        videoPaidProductPlacement: z
          .enum(['videoPaidProductPlacementUnspecified', 'any', 'true'])
          .exactOptional(),
        videoSyndicated: z.enum(['videoSyndicatedUnspecified', 'any', 'true']).exactOptional(),
        videoType: z.enum(['videoTypeUnspecified', 'any', 'movie', 'episode']).exactOptional(),
      }),
    )
    .output(SearchListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Subscriptions: t.procedure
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
        part: z.array(z.string()),
        channelId: z.string().exactOptional(),
        forChannelId: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        maxResults: z.int().min(0).max(50).exactOptional(),
        mine: z.boolean().exactOptional(),
        myRecentSubscribers: z.boolean().exactOptional(),
        mySubscribers: z.boolean().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        order: z
          .enum(['subscriptionOrderUnspecified', 'relevance', 'unread', 'alphabetical'])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Subscriptions: t.procedure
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
        part: z.array(z.string()),
        contentDetails: SubscriptionContentDetailsSchema.meta({
          description:
            'The contentDetails object contains basic statistics about the subscription.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the subscription.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#subscription')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
          })
          .exactOptional(),
        snippet: SubscriptionSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the subscription, including its title and the channel that the user subscribed to.',
        }).exactOptional(),
        subscriberSnippet: SubscriptionSubscriberSnippetSchema.meta({
          description: 'The subscriberSnippet object contains basic details about the subscriber.',
        }).exactOptional(),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Subscriptions: t.procedure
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
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3SuperChatEvents: t.procedure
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
        part: z.array(z.string()),
        hl: z.string().exactOptional(),
        maxResults: z.int().min(1).max(50).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SuperChatEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Tests: t.procedure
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
        part: z.array(z.string()),
        externalChannelId: z.string().exactOptional(),
        featuredPart: z.boolean().exactOptional(),
        gaia: z.string().exactOptional(),
        id: z.string().exactOptional(),
        snippet: TestItemTestItemSnippetSchema.exactOptional(),
      }),
    )
    .output(TestItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3ThirdPartyLinks: t.procedure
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
        part: z.array(z.string()),
        externalChannelId: z.string().exactOptional(),
        linkingToken: z.string().exactOptional(),
        type: z.enum(['linkUnspecified', 'channelToStoreLink']).exactOptional(),
      }),
    )
    .output(ThirdPartyLinkListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3ThirdPartyLinks: t.procedure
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
        part: z.array(z.string()),
        externalChannelId: z.string().exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource' }).exactOptional(),
        kind: z
          .string()
          .default('youtube#thirdPartyLink')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
          })
          .exactOptional(),
        linkingToken: z
          .string()
          .meta({
            description:
              'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
          })
          .exactOptional(),
        snippet: ThirdPartyLinkSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the third- party account link.',
        }).exactOptional(),
        status: ThirdPartyLinkStatusSchema.meta({
          description: 'The status object contains information about the status of the link.',
        }).exactOptional(),
      }),
    )
    .output(ThirdPartyLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ThirdPartyLinks: t.procedure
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
        part: z.array(z.string()),
        externalChannelId: z.string().exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource' }).exactOptional(),
        kind: z
          .string()
          .default('youtube#thirdPartyLink')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
          })
          .exactOptional(),
        linkingToken: z
          .string()
          .meta({
            description:
              'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
          })
          .exactOptional(),
        snippet: ThirdPartyLinkSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the third- party account link.',
        }).exactOptional(),
        status: ThirdPartyLinkStatusSchema.meta({
          description: 'The status object contains information about the status of the link.',
        }).exactOptional(),
      }),
    )
    .output(ThirdPartyLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3ThirdPartyLinks: t.procedure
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
        linkingToken: z.string(),
        type: z.enum(['linkUnspecified', 'channelToStoreLink']),
        externalChannelId: z.string().exactOptional(),
        part: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ThumbnailsSet: t.procedure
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
        videoId: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .output(ThumbnailSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideoAbuseReportReasons: t.procedure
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
        part: z.array(z.string()),
        hl: z.string().exactOptional(),
      }),
    )
    .output(VideoAbuseReportReasonListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideoCategories: t.procedure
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
        part: z.array(z.string()),
        hl: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        regionCode: z.string().exactOptional(),
      }),
    )
    .output(VideoCategoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Videos: t.procedure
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
        part: z.array(z.string()),
        chart: z.enum(['chartUnspecified', 'mostPopular']).exactOptional(),
        hl: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        locale: z.string().exactOptional(),
        maxHeight: z.int().min(72).max(8192).exactOptional(),
        maxResults: z.int().min(1).max(50).exactOptional(),
        maxWidth: z.int().min(72).max(8192).exactOptional(),
        myRating: z.enum(['none', 'like', 'dislike']).exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
        videoCategoryId: z.string().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Videos: t.procedure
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
        part: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
        ageGating: VideoAgeGatingSchema.meta({
          description:
            'Age restriction details related to a video. This data can only be retrieved by the video owner.',
        }).exactOptional(),
        contentDetails: VideoContentDetailsSchema.meta({
          description:
            'The contentDetails object contains information about the video content, including the length of the video and its aspect ratio.',
        }).exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        fileDetails: VideoFileDetailsSchema.meta({
          description:
            "The fileDetails object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner.",
        }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the video.' })
          .exactOptional(),
        kind: z
          .string()
          .default('youtube#video')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
          })
          .exactOptional(),
        liveStreamingDetails: VideoLiveStreamingDetailsSchema.meta({
          description:
            'The liveStreamingDetails object contains metadata about a live video broadcast. The object will only be present in a video resource if the video is an upcoming, live, or completed live broadcast.',
        }).exactOptional(),
        localizations: z
          .record(z.string(), VideoLocalizationSchema)
          .meta({
            description:
              'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
          })
          .exactOptional(),
        monetizationDetails: VideoMonetizationDetailsSchema.meta({
          description:
            'The monetizationDetails object encapsulates information about the monetization status of the video.',
        }).exactOptional(),
        player: VideoPlayerSchema.meta({
          description:
            'The player object contains information that you would use to play the video in an embedded player.',
        }).exactOptional(),
        processingDetails: VideoProcessingDetailsSchema.meta({
          description:
            "The processingDetails object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the current processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The processingProgress object is designed to be polled so that the video uploaded can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
        }).exactOptional(),
        projectDetails: VideoProjectDetailsSchema.meta({
          description:
            'The projectDetails object contains information about the project specific video metadata. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
          deprecated: true,
        }).exactOptional(),
        recordingDetails: VideoRecordingDetailsSchema.meta({
          description:
            'The recordingDetails object encapsulates information about the location, date and address where the video was recorded.',
        }).exactOptional(),
        snippet: VideoSnippetSchema.meta({
          description:
            'The snippet object contains basic details about the video, such as its title, description, and category.',
        }).exactOptional(),
        statistics: VideoStatisticsSchema.meta({
          description: 'The statistics object contains statistics about the video.',
        }).exactOptional(),
        status: VideoStatusSchema.meta({
          description:
            "The status object contains information about the video's uploading, processing, and privacy statuses.",
        }).exactOptional(),
        suggestions: VideoSuggestionsSchema.meta({
          description:
            'The suggestions object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner.',
        }).exactOptional(),
        topicDetails: VideoTopicDetailsSchema.meta({
          description:
            'The topicDetails object encapsulates information about Freebase topics associated with the video.',
        }).exactOptional(),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Videos: t.procedure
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
        part: z.array(z.string()),
        autoLevels: z.boolean().exactOptional(),
        notifySubscribers: z.boolean().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        stabilize: z.boolean().exactOptional(),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Videos: t.procedure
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideosGetRating: t.procedure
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
        id: z.array(z.string()),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .output(VideoGetRatingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3VideosRate: t.procedure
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
        id: z.string(),
        rating: z.enum(['none', 'like', 'dislike']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3VideosReportAbuse: t.procedure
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
        onBehalfOfContentOwner: z.string().exactOptional(),
        comments: z
          .string()
          .meta({ description: 'Additional comments regarding the abuse report.' })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: 'The language that the content was viewed in.' })
          .exactOptional(),
        reasonId: z
          .string()
          .meta({
            description:
              'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
          })
          .exactOptional(),
        secondaryReasonId: z
          .string()
          .meta({
            description:
              'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
          })
          .exactOptional(),
        videoId: z
          .string()
          .meta({ description: 'The ID that YouTube uses to uniquely identify the video.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3WatermarksSet: t.procedure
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
        channelId: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3WatermarksUnset: t.procedure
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
        channelId: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
