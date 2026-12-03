import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        part: v.array(v.string()),
        abuseTypes: v.optional(v.array(AbuseTypeSchema)),
        description: v.optional(v.string()),
        relatedEntities: v.optional(v.array(RelatedEntitySchema)),
        subject: v.optional(EntitySchema),
      }),
    )
    .output(AbuseReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Activities: t.procedure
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
        part: v.array(v.string()),
        channelId: v.optional(v.string()),
        home: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        mine: v.optional(v.boolean()),
        pageToken: v.optional(v.string()),
        publishedAfter: v.optional(v.string()),
        publishedBefore: v.optional(v.string()),
        regionCode: v.optional(v.string()),
      }),
    )
    .output(ActivityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Captions: t.procedure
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
        part: v.array(v.string()),
        videoId: v.string(),
        id: v.optional(v.array(v.string())),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(CaptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Captions: t.procedure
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
        part: v.array(v.string()),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        sync: v.optional(v.boolean()),
      }),
    )
    .output(CaptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Captions: t.procedure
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
        part: v.array(v.string()),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        sync: v.optional(v.boolean()),
      }),
    )
    .output(CaptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Captions: t.procedure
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
        id: v.string(),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3CaptionsId: t.procedure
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
        id: v.string(),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        tfmt: v.optional(v.string()),
        tlang: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ChannelBannersInsert: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          channelId: v.string(),
          onBehalfOfContentOwner: v.string(),
          onBehalfOfContentOwnerChannel: v.string(),
        }),
      ),
    )
    .output(ChannelBannerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3ChannelSections: t.procedure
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
        part: v.array(v.string()),
        channelId: v.optional(v.string()),
        hl: v.optional(v.string()),
        id: v.optional(v.array(v.string())),
        mine: v.optional(v.boolean()),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(ChannelSectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3ChannelSections: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        contentDetails: v.optional(
          v.pipe(
            ChannelSectionContentDetailsSchema,
            v.description(
              'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the channel section.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#channelSection'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), ChannelSectionLocalizationSchema),
            v.description('Localizations for different languages'),
            v.metadata({ deprecated: true }),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            ChannelSectionSnippetSchema,
            v.description(
              'The snippet object contains basic details about the channel section, such as its type, style and title.',
            ),
          ),
        ),
        targeting: v.optional(
          v.pipe(
            ChannelSectionTargetingSchema,
            v.description(
              'The targeting object contains basic targeting settings about the channel section.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(ChannelSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ChannelSections: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        contentDetails: v.optional(
          v.pipe(
            ChannelSectionContentDetailsSchema,
            v.description(
              'The contentDetails object contains details about the channel section content, such as a list of playlists or channels featured in the section.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the channel section.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#channelSection'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), ChannelSectionLocalizationSchema),
            v.description('Localizations for different languages'),
            v.metadata({ deprecated: true }),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            ChannelSectionSnippetSchema,
            v.description(
              'The snippet object contains basic details about the channel section, such as its type, style and title.',
            ),
          ),
        ),
        targeting: v.optional(
          v.pipe(
            ChannelSectionTargetingSchema,
            v.description(
              'The targeting object contains basic targeting settings about the channel section.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(ChannelSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3ChannelSections: t.procedure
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Channels: t.procedure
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
        part: v.array(v.string()),
        categoryId: v.optional(v.string()),
        forHandle: v.optional(v.string()),
        forUsername: v.optional(v.string()),
        hl: v.optional(v.string()),
        id: v.optional(v.array(v.string())),
        managedByMe: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        mine: v.optional(v.boolean()),
        mySubscribers: v.optional(v.boolean()),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ChannelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Channels: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        auditDetails: v.optional(
          v.pipe(
            ChannelAuditDetailsSchema,
            v.description(
              'The auditionDetails object encapsulates channel data that is relevant for YouTube Partners during the audition process.',
            ),
          ),
        ),
        brandingSettings: v.optional(
          v.pipe(
            ChannelBrandingSettingsSchema,
            v.description(
              'The brandingSettings object encapsulates information about the branding of the channel.',
            ),
          ),
        ),
        contentDetails: v.optional(
          v.pipe(
            ChannelContentDetailsSchema,
            v.description(
              "The contentDetails object encapsulates information about the channel's content.",
            ),
          ),
        ),
        contentOwnerDetails: v.optional(
          v.pipe(
            ChannelContentOwnerDetailsSchema,
            v.description(
              'The contentOwnerDetails object encapsulates channel data that is relevant for YouTube Partners linked with the channel.',
            ),
          ),
        ),
        conversionPings: v.optional(
          v.pipe(
            ChannelConversionPingsSchema,
            v.description(
              'The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the channel.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#channel'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), ChannelLocalizationSchema),
            v.description('Localizations for different languages'),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            ChannelSnippetSchema,
            v.description(
              'The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.',
            ),
          ),
        ),
        statistics: v.optional(
          v.pipe(
            ChannelStatisticsSchema,
            v.description('The statistics object encapsulates statistics for the channel.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            ChannelStatusSchema,
            v.description(
              'The status object encapsulates information about the privacy status of the channel.',
            ),
          ),
        ),
        topicDetails: v.optional(
          v.pipe(
            ChannelTopicDetailsSchema,
            v.description(
              'The topicDetails object encapsulates information about Freebase topics associated with the channel.',
            ),
          ),
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3CommentThreads: t.procedure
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
        part: v.array(v.string()),
        allThreadsRelatedToChannelId: v.optional(v.string()),
        channelId: v.optional(v.string()),
        id: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        moderationStatus: v.optional(
          v.picklist(['published', 'heldForReview', 'likelySpam', 'rejected']),
        ),
        order: v.optional(v.picklist(['orderUnspecified', 'time', 'relevance'])),
        pageToken: v.optional(v.string()),
        searchTerms: v.optional(v.string()),
        textFormat: v.optional(v.picklist(['textFormatUnspecified', 'html', 'plainText'])),
        videoId: v.optional(v.string()),
      }),
    )
    .output(CommentThreadListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3CommentThreads: t.procedure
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
        part: v.optional(v.array(v.string())),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the comment thread.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#commentThread'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
          ),
        ),
        replies: v.optional(
          v.pipe(
            CommentThreadRepliesSchema,
            v.description(
              'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            CommentThreadSnippetSchema,
            v.description(
              'The snippet object contains basic details about the comment thread and also the top level comment.',
            ),
          ),
        ),
      }),
    )
    .output(CommentThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentThreads: t.procedure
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
        part: v.array(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the comment thread.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#commentThread'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
          ),
        ),
        replies: v.optional(
          v.pipe(
            CommentThreadRepliesSchema,
            v.description(
              'The replies object contains a limited number of replies (if any) to the top level comment found in the snippet.',
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            CommentThreadSnippetSchema,
            v.description(
              'The snippet object contains basic details about the comment thread and also the top level comment.',
            ),
          ),
        ),
      }),
    )
    .output(CommentThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Comments: t.procedure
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
        part: v.array(v.string()),
        id: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        pageToken: v.optional(v.string()),
        parentId: v.optional(v.string()),
        textFormat: v.optional(v.picklist(['textFormatUnspecified', 'html', 'plainText'])),
      }),
    )
    .output(CommentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Comments: t.procedure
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
        part: v.array(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the comment.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#comment'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            CommentSnippetSchema,
            v.description('The snippet object contains basic details about the comment.'),
          ),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Comments: t.procedure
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
        part: v.array(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the comment.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#comment'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            CommentSnippetSchema,
            v.description('The snippet object contains basic details about the comment.'),
          ),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Comments: t.procedure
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
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentsMarkAsSpam: t.procedure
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
        id: v.array(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3CommentsSetModerationStatus: t.procedure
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
        id: v.array(v.string()),
        moderationStatus: v.picklist(['published', 'heldForReview', 'likelySpam', 'rejected']),
        banAuthor: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3I18nLanguages: t.procedure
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
        part: v.array(v.string()),
        hl: v.optional(v.string()),
      }),
    )
    .output(I18nLanguageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3I18nRegions: t.procedure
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
        part: v.array(v.string()),
        hl: v.optional(v.string()),
      }),
    )
    .output(I18nRegionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveBroadcasts: t.procedure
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
        part: v.array(v.string()),
        broadcastStatus: v.optional(
          v.picklist([
            'broadcastStatusFilterUnspecified',
            'all',
            'active',
            'upcoming',
            'completed',
          ]),
        ),
        broadcastType: v.optional(
          v.picklist(['broadcastTypeFilterUnspecified', 'all', 'event', 'persistent']),
        ),
        id: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        mine: v.optional(v.boolean()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LiveBroadcastListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3LiveBroadcasts: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        contentDetails: v.optional(
          v.pipe(
            LiveBroadcastContentDetailsSchema,
            v.description(
              "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the broadcast.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#liveBroadcast'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
          ),
        ),
        monetizationDetails: v.optional(
          v.pipe(
            LiveBroadcastMonetizationDetailsSchema,
            v.description(
              "The monetizationDetails object contains information about the event's monetization details.",
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            LiveBroadcastSnippetSchema,
            v.description(
              'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
            ),
          ),
        ),
        statistics: v.optional(
          v.pipe(
            LiveBroadcastStatisticsSchema,
            v.description(
              "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            LiveBroadcastStatusSchema,
            v.description("The status object contains information about the event's status."),
          ),
        ),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcasts: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        contentDetails: v.optional(
          v.pipe(
            LiveBroadcastContentDetailsSchema,
            v.description(
              "The contentDetails object contains information about the event's video content, such as whether the content can be shown in an embedded video player or if it will be archived and therefore available for viewing after the event has concluded.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the broadcast.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#liveBroadcast'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
          ),
        ),
        monetizationDetails: v.optional(
          v.pipe(
            LiveBroadcastMonetizationDetailsSchema,
            v.description(
              "The monetizationDetails object contains information about the event's monetization details.",
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            LiveBroadcastSnippetSchema,
            v.description(
              'The snippet object contains basic details about the event, including its title, description, start time, and end time.',
            ),
          ),
        ),
        statistics: v.optional(
          v.pipe(
            LiveBroadcastStatisticsSchema,
            v.description(
              "The statistics object contains info about the event's current stats. These include concurrent viewers and total chat count. Statistics can change (in either direction) during the lifetime of an event. Statistics are only returned while the event is live.",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            LiveBroadcastStatusSchema,
            v.description("The status object contains information about the event's status."),
          ),
        ),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveBroadcasts: t.procedure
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsBind: t.procedure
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
        id: v.string(),
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        streamId: v.optional(v.string()),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsCuepoint: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          id: v.string(),
          onBehalfOfContentOwner: v.string(),
          onBehalfOfContentOwnerChannel: v.string(),
          part: v.array(v.string()),
          cueType: v.picklist(['cueTypeUnspecified', 'cueTypeAd']),
          durationSecs: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description('The duration of this cuepoint.'),
          ),
          etag: v.string(),
          insertionOffsetTimeMs: v.pipe(
            v.string(),
            v.description(
              'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
            ),
          ),
          walltimeMs: v.pipe(
            v.string(),
            v.description(
              'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
            ),
          ),
        }),
      ),
    )
    .output(CuepointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveBroadcastsTransition: t.procedure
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
        broadcastStatus: v.picklist(['statusUnspecified', 'testing', 'live', 'complete']),
        id: v.string(),
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
      }),
    )
    .output(LiveBroadcastSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatBans: t.procedure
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
        part: v.array(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the ban.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#liveChatBan'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            LiveChatBanSnippetSchema,
            v.description('The `snippet` object contains basic details about the ban.'),
          ),
        ),
      }),
    )
    .output(LiveChatBanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatBans: t.procedure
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
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveChatMessages: t.procedure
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
        liveChatId: v.string(),
        part: v.array(v.string()),
        hl: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(2000))),
        pageToken: v.optional(v.string()),
        profileImageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(16), v.maxValue(720)),
        ),
      }),
    )
    .output(LiveChatMessageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatMessages: t.procedure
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
        part: v.array(v.string()),
        authorDetails: v.optional(
          v.pipe(
            LiveChatMessageAuthorDetailsSchema,
            v.description(
              'The authorDetails object contains basic details about the user that posted this message.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the message.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#liveChatMessage'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            LiveChatMessageSnippetSchema,
            v.description('The snippet object contains basic details about the message.'),
          ),
        ),
      }),
    )
    .output(LiveChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatMessages: t.procedure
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
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveChatModerators: t.procedure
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
        liveChatId: v.string(),
        part: v.array(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LiveChatModeratorListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveChatModerators: t.procedure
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
        part: v.array(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the moderator.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#liveChatModerator'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            LiveChatModeratorSnippetSchema,
            v.description('The snippet object contains basic details about the moderator.'),
          ),
        ),
      }),
    )
    .output(LiveChatModeratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveChatModerators: t.procedure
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
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3LiveStreams: t.procedure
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
        part: v.array(v.string()),
        id: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        mine: v.optional(v.boolean()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LiveStreamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3LiveStreams: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        cdn: v.optional(
          v.pipe(
            CdnSettingsSchema,
            v.description(
              "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
            ),
          ),
        ),
        contentDetails: v.optional(
          v.pipe(
            LiveStreamContentDetailsSchema,
            v.description(
              'The content_details object contains information about the stream, including the closed captions ingestion URL.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the stream.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#liveStream'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            LiveStreamSnippetSchema,
            v.description(
              'The snippet object contains basic details about the stream, including its channel, title, and description.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            LiveStreamStatusSchema,
            v.description("The status object contains information about live stream's status."),
          ),
        ),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3LiveStreams: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        cdn: v.optional(
          v.pipe(
            CdnSettingsSchema,
            v.description(
              "The cdn object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
            ),
          ),
        ),
        contentDetails: v.optional(
          v.pipe(
            LiveStreamContentDetailsSchema,
            v.description(
              'The content_details object contains information about the stream, including the closed captions ingestion URL.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the stream.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#liveStream'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            LiveStreamSnippetSchema,
            v.description(
              'The snippet object contains basic details about the stream, including its channel, title, and description.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            LiveStreamStatusSchema,
            v.description("The status object contains information about live stream's status."),
          ),
        ),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3LiveStreams: t.procedure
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Members: t.procedure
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
        part: v.array(v.string()),
        filterByMemberChannelId: v.optional(v.string()),
        hasAccessToLevel: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        mode: v.optional(v.picklist(['listMembersModeUnknown', 'updates', 'all_current'])),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(MemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3MembershipsLevels: t.procedure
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
        part: v.array(v.string()),
      }),
    )
    .output(MembershipsLevelListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3PlaylistImages: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50)),
          onBehalfOfContentOwner: v.string(),
          onBehalfOfContentOwnerChannel: v.string(),
          pageToken: v.string(),
          parent: v.string(),
          part: v.array(v.string()),
        }),
      ),
    )
    .output(PlaylistImageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3PlaylistImages: t.procedure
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
        onBehalfOfContentOwner: v.optional(v.string()),
        part: v.optional(v.array(v.string())),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifies this resource (playlist id and image type).'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#playlistImage'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
          ),
        ),
        snippet: v.optional(PlaylistImageSnippetSchema),
      }),
    )
    .output(PlaylistImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3PlaylistImages: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          onBehalfOfContentOwner: v.string(),
          onBehalfOfContentOwnerChannel: v.string(),
          part: v.array(v.string()),
        }),
      ),
    )
    .output(PlaylistImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3PlaylistImages: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          id: v.string(),
          onBehalfOfContentOwner: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3PlaylistItems: t.procedure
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
        part: v.array(v.string()),
        id: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        playlistId: v.optional(v.string()),
        videoId: v.optional(v.string()),
      }),
    )
    .output(PlaylistItemListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3PlaylistItems: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        contentDetails: v.optional(
          v.pipe(
            PlaylistItemContentDetailsSchema,
            v.description(
              'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the playlist item.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#playlistItem'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            PlaylistItemSnippetSchema,
            v.description(
              'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            PlaylistItemStatusSchema,
            v.description(
              "The status object contains information about the playlist item's privacy status.",
            ),
          ),
        ),
      }),
    )
    .output(PlaylistItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3PlaylistItems: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        contentDetails: v.optional(
          v.pipe(
            PlaylistItemContentDetailsSchema,
            v.description(
              'The contentDetails object is included in the resource if the included item is a YouTube video. The object contains additional information about the video.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the playlist item.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#playlistItem'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            PlaylistItemSnippetSchema,
            v.description(
              'The snippet object contains basic details about the playlist item, such as its title and position in the playlist.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            PlaylistItemStatusSchema,
            v.description(
              "The status object contains information about the playlist item's privacy status.",
            ),
          ),
        ),
      }),
    )
    .output(PlaylistItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3PlaylistItems: t.procedure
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Playlists: t.procedure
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
        part: v.array(v.string()),
        channelId: v.optional(v.string()),
        hl: v.optional(v.string()),
        id: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        mine: v.optional(v.boolean()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(PlaylistListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Playlists: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        contentDetails: v.optional(
          v.pipe(
            PlaylistContentDetailsSchema,
            v.description('The contentDetails object contains information like video count.'),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the playlist.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#playlist'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), PlaylistLocalizationSchema),
            v.description('Localizations for different languages'),
          ),
        ),
        player: v.optional(
          v.pipe(
            PlaylistPlayerSchema,
            v.description(
              'The player object contains information that you would use to play the playlist in an embedded player.',
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            PlaylistSnippetSchema,
            v.description(
              'The snippet object contains basic details about the playlist, such as its title and description.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            PlaylistStatusSchema,
            v.description('The status object contains status information for the playlist.'),
          ),
        ),
      }),
    )
    .output(PlaylistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Playlists: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        contentDetails: v.optional(
          v.pipe(
            PlaylistContentDetailsSchema,
            v.description('The contentDetails object contains information like video count.'),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the playlist.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#playlist'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), PlaylistLocalizationSchema),
            v.description('Localizations for different languages'),
          ),
        ),
        player: v.optional(
          v.pipe(
            PlaylistPlayerSchema,
            v.description(
              'The player object contains information that you would use to play the playlist in an embedded player.',
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            PlaylistSnippetSchema,
            v.description(
              'The snippet object contains basic details about the playlist, such as its title and description.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            PlaylistStatusSchema,
            v.description('The status object contains status information for the playlist.'),
          ),
        ),
      }),
    )
    .output(PlaylistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Playlists: t.procedure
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Search: t.procedure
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
        part: v.array(v.string()),
        channelId: v.optional(v.string()),
        channelType: v.optional(v.picklist(['channelTypeUnspecified', 'any', 'show'])),
        eventType: v.optional(v.picklist(['none', 'upcoming', 'live', 'completed'])),
        forContentOwner: v.optional(v.boolean()),
        forDeveloper: v.optional(v.boolean()),
        forMine: v.optional(v.boolean()),
        location: v.optional(v.string()),
        locationRadius: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        onBehalfOfContentOwner: v.optional(v.string()),
        order: v.optional(
          v.picklist([
            'searchSortUnspecified',
            'date',
            'rating',
            'viewCount',
            'relevance',
            'title',
            'videoCount',
          ]),
        ),
        pageToken: v.optional(v.string()),
        publishedAfter: v.optional(v.string()),
        publishedBefore: v.optional(v.string()),
        q: v.optional(v.string()),
        regionCode: v.optional(v.string()),
        relevanceLanguage: v.optional(v.string()),
        safeSearch: v.optional(
          v.picklist(['safeSearchSettingUnspecified', 'none', 'moderate', 'strict']),
        ),
        topicId: v.optional(v.string()),
        type: v.optional(v.array(v.string())),
        videoCaption: v.optional(
          v.picklist(['videoCaptionUnspecified', 'any', 'closedCaption', 'none']),
        ),
        videoCategoryId: v.optional(v.string()),
        videoDefinition: v.optional(v.picklist(['any', 'standard', 'high'])),
        videoDimension: v.optional(v.picklist(['any', '2d', '3d'])),
        videoDuration: v.optional(
          v.picklist(['videoDurationUnspecified', 'any', 'short', 'medium', 'long']),
        ),
        videoEmbeddable: v.optional(v.picklist(['videoEmbeddableUnspecified', 'any', 'true'])),
        videoLicense: v.optional(v.picklist(['any', 'youtube', 'creativeCommon'])),
        videoPaidProductPlacement: v.optional(
          v.picklist(['videoPaidProductPlacementUnspecified', 'any', 'true']),
        ),
        videoSyndicated: v.optional(v.picklist(['videoSyndicatedUnspecified', 'any', 'true'])),
        videoType: v.optional(v.picklist(['videoTypeUnspecified', 'any', 'movie', 'episode'])),
      }),
    )
    .output(SearchListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Subscriptions: t.procedure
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
        part: v.array(v.string()),
        channelId: v.optional(v.string()),
        forChannelId: v.optional(v.string()),
        id: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50))),
        mine: v.optional(v.boolean()),
        myRecentSubscribers: v.optional(v.boolean()),
        mySubscribers: v.optional(v.boolean()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        order: v.optional(
          v.picklist(['subscriptionOrderUnspecified', 'relevance', 'unread', 'alphabetical']),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(SubscriptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Subscriptions: t.procedure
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
        part: v.array(v.string()),
        contentDetails: v.optional(
          v.pipe(
            SubscriptionContentDetailsSchema,
            v.description(
              'The contentDetails object contains basic statistics about the subscription.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the subscription.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#subscription'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
          ),
        ),
        snippet: v.optional(
          v.pipe(
            SubscriptionSnippetSchema,
            v.description(
              'The snippet object contains basic details about the subscription, including its title and the channel that the user subscribed to.',
            ),
          ),
        ),
        subscriberSnippet: v.optional(
          v.pipe(
            SubscriptionSubscriberSnippetSchema,
            v.description(
              'The subscriberSnippet object contains basic details about the subscriber.',
            ),
          ),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Subscriptions: t.procedure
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
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3SuperChatEvents: t.procedure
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
        part: v.array(v.string()),
        hl: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(SuperChatEventListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Tests: t.procedure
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
        part: v.array(v.string()),
        externalChannelId: v.optional(v.string()),
        featuredPart: v.optional(v.boolean()),
        gaia: v.optional(v.string()),
        id: v.optional(v.string()),
        snippet: v.optional(TestItemTestItemSnippetSchema),
      }),
    )
    .output(TestItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3ThirdPartyLinks: t.procedure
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
        part: v.array(v.string()),
        externalChannelId: v.optional(v.string()),
        linkingToken: v.optional(v.string()),
        type: v.optional(v.picklist(['linkUnspecified', 'channelToStoreLink'])),
      }),
    )
    .output(ThirdPartyLinkListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3ThirdPartyLinks: t.procedure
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
        part: v.array(v.string()),
        externalChannelId: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource'))),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#thirdPartyLink'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
          ),
        ),
        linkingToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            ThirdPartyLinkSnippetSchema,
            v.description(
              'The snippet object contains basic details about the third- party account link.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            ThirdPartyLinkStatusSchema,
            v.description('The status object contains information about the status of the link.'),
          ),
        ),
      }),
    )
    .output(ThirdPartyLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ThirdPartyLinks: t.procedure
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
        part: v.array(v.string()),
        externalChannelId: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource'))),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#thirdPartyLink'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
          ),
        ),
        linkingToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            ThirdPartyLinkSnippetSchema,
            v.description(
              'The snippet object contains basic details about the third- party account link.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            ThirdPartyLinkStatusSchema,
            v.description('The status object contains information about the status of the link.'),
          ),
        ),
      }),
    )
    .output(ThirdPartyLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3ThirdPartyLinks: t.procedure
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
        linkingToken: v.string(),
        type: v.picklist(['linkUnspecified', 'channelToStoreLink']),
        externalChannelId: v.optional(v.string()),
        part: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3ThumbnailsSet: t.procedure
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
        videoId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(ThumbnailSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideoAbuseReportReasons: t.procedure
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
        part: v.array(v.string()),
        hl: v.optional(v.string()),
      }),
    )
    .output(VideoAbuseReportReasonListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideoCategories: t.procedure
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
        part: v.array(v.string()),
        hl: v.optional(v.string()),
        id: v.optional(v.array(v.string())),
        regionCode: v.optional(v.string()),
      }),
    )
    .output(VideoCategoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3Videos: t.procedure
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
        part: v.array(v.string()),
        chart: v.optional(v.picklist(['chartUnspecified', 'mostPopular'])),
        hl: v.optional(v.string()),
        id: v.optional(v.array(v.string())),
        locale: v.optional(v.string()),
        maxHeight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(72), v.maxValue(8192))),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        maxWidth: v.optional(v.pipe(v.number(), v.integer(), v.minValue(72), v.maxValue(8192))),
        myRating: v.optional(v.picklist(['none', 'like', 'dislike'])),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        regionCode: v.optional(v.string()),
        videoCategoryId: v.optional(v.string()),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putYoutubeV3Videos: t.procedure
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
        part: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        ageGating: v.optional(
          v.pipe(
            VideoAgeGatingSchema,
            v.description(
              'Age restriction details related to a video. This data can only be retrieved by the video owner.',
            ),
          ),
        ),
        contentDetails: v.optional(
          v.pipe(
            VideoContentDetailsSchema,
            v.description(
              'The contentDetails object contains information about the video content, including the length of the video and its aspect ratio.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        fileDetails: v.optional(
          v.pipe(
            VideoFileDetailsSchema,
            v.description(
              "The fileDetails object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner.",
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the video.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'youtube#video'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
          ),
        ),
        liveStreamingDetails: v.optional(
          v.pipe(
            VideoLiveStreamingDetailsSchema,
            v.description(
              'The liveStreamingDetails object contains metadata about a live video broadcast. The object will only be present in a video resource if the video is an upcoming, live, or completed live broadcast.',
            ),
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), VideoLocalizationSchema),
            v.description(
              'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
            ),
          ),
        ),
        monetizationDetails: v.optional(
          v.pipe(
            VideoMonetizationDetailsSchema,
            v.description(
              'The monetizationDetails object encapsulates information about the monetization status of the video.',
            ),
          ),
        ),
        player: v.optional(
          v.pipe(
            VideoPlayerSchema,
            v.description(
              'The player object contains information that you would use to play the video in an embedded player.',
            ),
          ),
        ),
        processingDetails: v.optional(
          v.pipe(
            VideoProcessingDetailsSchema,
            v.description(
              "The processingDetails object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the current processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The processingProgress object is designed to be polled so that the video uploaded can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
            ),
          ),
        ),
        projectDetails: v.optional(
          v.pipe(
            VideoProjectDetailsSchema,
            v.description(
              'The projectDetails object contains information about the project specific video metadata. b/157517979: This part was never populated after it was added. However, it sees non-zero traffic because there is generated client code in the wild that refers to it [1]. We keep this field and do NOT remove it because otherwise V3 would return an error when this part gets requested [2]. [1] https://developers.google.com/resources/api-libraries/documentation/youtube/v3/csharp/latest/classGoogle_1_1Apis_1_1YouTube_1_1v3_1_1Data_1_1VideoProjectDetails.html [2] http://google3/video/youtube/src/python/servers/data_api/common.py?l=1565-1569&rcl=344141677',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        recordingDetails: v.optional(
          v.pipe(
            VideoRecordingDetailsSchema,
            v.description(
              'The recordingDetails object encapsulates information about the location, date and address where the video was recorded.',
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            VideoSnippetSchema,
            v.description(
              'The snippet object contains basic details about the video, such as its title, description, and category.',
            ),
          ),
        ),
        statistics: v.optional(
          v.pipe(
            VideoStatisticsSchema,
            v.description('The statistics object contains statistics about the video.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            VideoStatusSchema,
            v.description(
              "The status object contains information about the video's uploading, processing, and privacy statuses.",
            ),
          ),
        ),
        suggestions: v.optional(
          v.pipe(
            VideoSuggestionsSchema,
            v.description(
              'The suggestions object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner.',
            ),
          ),
        ),
        topicDetails: v.optional(
          v.pipe(
            VideoTopicDetailsSchema,
            v.description(
              'The topicDetails object encapsulates information about Freebase topics associated with the video.',
            ),
          ),
        ),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3Videos: t.procedure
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
        part: v.array(v.string()),
        autoLevels: v.optional(v.boolean()),
        notifySubscribers: v.optional(v.boolean()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        stabilize: v.optional(v.boolean()),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteYoutubeV3Videos: t.procedure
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getYoutubeV3VideosGetRating: t.procedure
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
        id: v.array(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(VideoGetRatingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3VideosRate: t.procedure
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
        id: v.string(),
        rating: v.picklist(['none', 'like', 'dislike']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3VideosReportAbuse: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          onBehalfOfContentOwner: v.string(),
          comments: v.pipe(
            v.string(),
            v.description('Additional comments regarding the abuse report.'),
          ),
          language: v.pipe(
            v.string(),
            v.description('The language that the content was viewed in.'),
          ),
          reasonId: v.pipe(
            v.string(),
            v.description(
              'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
            ),
          ),
          secondaryReasonId: v.pipe(
            v.string(),
            v.description(
              'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
            ),
          ),
          videoId: v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the video.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3WatermarksSet: t.procedure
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
        channelId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postYoutubeV3WatermarksUnset: t.procedure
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
        channelId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
