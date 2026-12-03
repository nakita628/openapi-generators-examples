import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postYoutubeV3AbuseReports: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/abuseReports',
      tags: ['abuseReports'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        abuseTypes: z.array(AbuseTypeSchema).exactOptional(),
        description: z.string().exactOptional(),
        relatedEntities: z.array(RelatedEntitySchema).exactOptional(),
        subject: EntitySchema.exactOptional(),
      }),
    )
    .output(AbuseReportSchema),
  getYoutubeV3Activities: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/activities',
      tags: ['activities'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        channelId: z.string().exactOptional(),
        home: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        pageToken: z.string().exactOptional(),
        publishedAfter: z.string().exactOptional(),
        publishedBefore: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
      }),
    )
    .output(ActivityListResponseSchema),
  getYoutubeV3Captions: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/captions',
      tags: ['captions'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        videoId: z.string(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .output(CaptionListResponseSchema),
  postYoutubeV3Captions: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/captions',
      tags: ['captions'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        sync: z.stringbool().exactOptional(),
      }),
    )
    .output(CaptionSchema),
  putYoutubeV3Captions: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/captions',
      tags: ['captions'],
      description: 'Updates an existing resource.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        sync: z.stringbool().exactOptional(),
      }),
    )
    .output(CaptionSchema),
  deleteYoutubeV3Captions: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/captions',
      tags: ['captions'],
      description: 'Deletes a resource.',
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
        id: z.string(),
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
  getYoutubeV3CaptionsId: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/captions/{id}',
      tags: ['captions'],
      description: 'Downloads a caption track.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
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
        onBehalfOf: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        tfmt: z.string().exactOptional(),
        tlang: z.string().exactOptional(),
      }),
    ),
  postYoutubeV3ChannelBannersInsert: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/channelBanners/insert',
      tags: ['channelBanners'],
      description: 'Inserts a new resource into this collection.',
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
        channelId: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
      }),
    )
    .output(ChannelBannerResourceSchema),
  getYoutubeV3ChannelSections: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/channelSections',
      tags: ['channelSections'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        channelId: z.string().exactOptional(),
        hl: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .output(ChannelSectionListResponseSchema),
  postYoutubeV3ChannelSections: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/channelSections',
      tags: ['channelSections'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        contentDetails: ChannelSectionContentDetailsSchema.exactOptional(),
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
        snippet: ChannelSectionSnippetSchema.exactOptional(),
        targeting: ChannelSectionTargetingSchema.exactOptional(),
      }),
    )
    .output(ChannelSectionSchema),
  putYoutubeV3ChannelSections: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/channelSections',
      tags: ['channelSections'],
      description: 'Updates an existing resource.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        contentDetails: ChannelSectionContentDetailsSchema.exactOptional(),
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
        snippet: ChannelSectionSnippetSchema.exactOptional(),
        targeting: ChannelSectionTargetingSchema.exactOptional(),
      }),
    )
    .output(ChannelSectionSchema),
  deleteYoutubeV3ChannelSections: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/channelSections',
      tags: ['channelSections'],
      description: 'Deletes a resource.',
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
  getYoutubeV3Channels: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/channels',
      tags: ['channels'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        categoryId: z.string().exactOptional(),
        forHandle: z.string().exactOptional(),
        forUsername: z.string().exactOptional(),
        hl: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managedByMe: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        mySubscribers: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ChannelListResponseSchema),
  putYoutubeV3Channels: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/channels',
      tags: ['channels'],
      description: 'Updates an existing resource.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        auditDetails: ChannelAuditDetailsSchema.exactOptional(),
        brandingSettings: ChannelBrandingSettingsSchema.exactOptional(),
        contentDetails: ChannelContentDetailsSchema.exactOptional(),
        contentOwnerDetails: ChannelContentOwnerDetailsSchema.exactOptional(),
        conversionPings: ChannelConversionPingsSchema.exactOptional(),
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
        snippet: ChannelSnippetSchema.exactOptional(),
        statistics: ChannelStatisticsSchema.exactOptional(),
        status: ChannelStatusSchema.exactOptional(),
        topicDetails: ChannelTopicDetailsSchema.exactOptional(),
      }),
    )
    .output(ChannelSchema),
  getYoutubeV3CommentThreads: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/commentThreads',
      tags: ['commentThreads'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        allThreadsRelatedToChannelId: z.string().exactOptional(),
        channelId: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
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
    .output(CommentThreadListResponseSchema),
  postYoutubeV3CommentThreads: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/commentThreads',
      tags: ['commentThreads'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
        replies: CommentThreadRepliesSchema.exactOptional(),
        snippet: CommentThreadSnippetSchema.exactOptional(),
      }),
    )
    .output(CommentThreadSchema),
  putYoutubeV3CommentThreads: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/commentThreads',
      tags: ['youtube'],
      description: 'Updates an existing resource.',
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
        part: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
        replies: CommentThreadRepliesSchema.exactOptional(),
        snippet: CommentThreadSnippetSchema.exactOptional(),
      }),
    )
    .output(CommentThreadSchema),
  getYoutubeV3Comments: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/comments',
      tags: ['comments'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        textFormat: z.enum(['textFormatUnspecified', 'html', 'plainText']).exactOptional(),
      }),
    )
    .output(CommentListResponseSchema),
  postYoutubeV3Comments: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/comments',
      tags: ['comments'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
        snippet: CommentSnippetSchema.exactOptional(),
      }),
    )
    .output(CommentSchema),
  putYoutubeV3Comments: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/comments',
      tags: ['comments'],
      description: 'Updates an existing resource.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
        snippet: CommentSnippetSchema.exactOptional(),
      }),
    )
    .output(CommentSchema),
  deleteYoutubeV3Comments: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/comments',
      tags: ['comments'],
      description: 'Deletes a resource.',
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
        id: z.string(),
      }),
    ),
  postYoutubeV3CommentsMarkAsSpam: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/comments/markAsSpam',
      tags: ['comments'],
      description:
        "Expresses the caller's opinion that one or more comments should be flagged as spam.",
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
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
  postYoutubeV3CommentsSetModerationStatus: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/comments/setModerationStatus',
      tags: ['comments'],
      description: 'Sets the moderation status of one or more comments.',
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
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        moderationStatus: z.enum(['published', 'heldForReview', 'likelySpam', 'rejected']),
        banAuthor: z.stringbool().exactOptional(),
      }),
    ),
  getYoutubeV3I18nLanguages: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/i18nLanguages',
      tags: ['i18nLanguages'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        hl: z.string().exactOptional(),
      }),
    )
    .output(I18nLanguageListResponseSchema),
  getYoutubeV3I18nRegions: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/i18nRegions',
      tags: ['i18nRegions'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        hl: z.string().exactOptional(),
      }),
    )
    .output(I18nRegionListResponseSchema),
  getYoutubeV3LiveBroadcasts: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/liveBroadcasts',
      tags: ['liveBroadcasts'],
      description: 'Retrieve the list of broadcasts associated with the given channel.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        broadcastStatus: z
          .enum(['broadcastStatusFilterUnspecified', 'all', 'active', 'upcoming', 'completed'])
          .exactOptional(),
        broadcastType: z
          .enum(['broadcastTypeFilterUnspecified', 'all', 'event', 'persistent'])
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LiveBroadcastListResponseSchema),
  postYoutubeV3LiveBroadcasts: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/liveBroadcasts',
      tags: ['liveBroadcasts'],
      description: 'Inserts a new stream for the authenticated user.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        contentDetails: LiveBroadcastContentDetailsSchema.exactOptional(),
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
        monetizationDetails: LiveBroadcastMonetizationDetailsSchema.exactOptional(),
        snippet: LiveBroadcastSnippetSchema.exactOptional(),
        statistics: LiveBroadcastStatisticsSchema.exactOptional(),
        status: LiveBroadcastStatusSchema.exactOptional(),
      }),
    )
    .output(LiveBroadcastSchema),
  putYoutubeV3LiveBroadcasts: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/liveBroadcasts',
      tags: ['liveBroadcasts'],
      description: 'Updates an existing broadcast for the authenticated user.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        contentDetails: LiveBroadcastContentDetailsSchema.exactOptional(),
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
        monetizationDetails: LiveBroadcastMonetizationDetailsSchema.exactOptional(),
        snippet: LiveBroadcastSnippetSchema.exactOptional(),
        statistics: LiveBroadcastStatisticsSchema.exactOptional(),
        status: LiveBroadcastStatusSchema.exactOptional(),
      }),
    )
    .output(LiveBroadcastSchema),
  deleteYoutubeV3LiveBroadcasts: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/liveBroadcasts',
      tags: ['liveBroadcasts'],
      description: 'Delete a given broadcast.',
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
      }),
    ),
  postYoutubeV3LiveBroadcastsBind: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/liveBroadcasts/bind',
      tags: ['liveBroadcasts'],
      description: 'Bind a broadcast to a stream.',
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
        id: z.string(),
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        streamId: z.string().exactOptional(),
      }),
    )
    .output(LiveBroadcastSchema),
  postYoutubeV3LiveBroadcastsCuepoint: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/liveBroadcasts/cuepoint',
      tags: ['liveBroadcasts'],
      description: 'Insert cuepoints in a broadcast',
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
        id: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        part: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .output(CuepointSchema),
  postYoutubeV3LiveBroadcastsTransition: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/liveBroadcasts/transition',
      tags: ['liveBroadcasts'],
      description: 'Transition a broadcast to a given status.',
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
        broadcastStatus: z.enum(['statusUnspecified', 'testing', 'live', 'complete']),
        id: z.string(),
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
      }),
    )
    .output(LiveBroadcastSchema),
  postYoutubeV3LiveChatBans: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/liveChat/bans',
      tags: ['liveChatBans'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
        snippet: LiveChatBanSnippetSchema.exactOptional(),
      }),
    )
    .output(LiveChatBanSchema),
  deleteYoutubeV3LiveChatBans: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/liveChat/bans',
      tags: ['liveChatBans'],
      description: 'Deletes a chat ban.',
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
        id: z.string(),
      }),
    ),
  getYoutubeV3LiveChatMessages: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/liveChat/messages',
      tags: ['liveChatMessages'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        liveChatId: z.string(),
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        hl: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(200).max(2000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        profileImageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(16).max(720),
          )
          .exactOptional(),
      }),
    )
    .output(LiveChatMessageListResponseSchema),
  postYoutubeV3LiveChatMessages: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/liveChat/messages',
      tags: ['liveChatMessages'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        authorDetails: LiveChatMessageAuthorDetailsSchema.exactOptional(),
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
        snippet: LiveChatMessageSnippetSchema.exactOptional(),
      }),
    )
    .output(LiveChatMessageSchema),
  deleteYoutubeV3LiveChatMessages: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/liveChat/messages',
      tags: ['liveChatMessages'],
      description: 'Deletes a chat message.',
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
        id: z.string(),
      }),
    ),
  getYoutubeV3LiveChatModerators: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/liveChat/moderators',
      tags: ['liveChatModerators'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        liveChatId: z.string(),
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LiveChatModeratorListResponseSchema),
  postYoutubeV3LiveChatModerators: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/liveChat/moderators',
      tags: ['liveChatModerators'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
        snippet: LiveChatModeratorSnippetSchema.exactOptional(),
      }),
    )
    .output(LiveChatModeratorSchema),
  deleteYoutubeV3LiveChatModerators: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/liveChat/moderators',
      tags: ['liveChatModerators'],
      description: 'Deletes a chat moderator.',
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
        id: z.string(),
      }),
    ),
  getYoutubeV3LiveStreams: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/liveStreams',
      tags: ['liveStreams'],
      description: 'Retrieve the list of streams associated with the given channel. --',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LiveStreamListResponseSchema),
  postYoutubeV3LiveStreams: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/liveStreams',
      tags: ['liveStreams'],
      description: 'Inserts a new stream for the authenticated user.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        cdn: CdnSettingsSchema.exactOptional(),
        contentDetails: LiveStreamContentDetailsSchema.exactOptional(),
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
        snippet: LiveStreamSnippetSchema.exactOptional(),
        status: LiveStreamStatusSchema.exactOptional(),
      }),
    )
    .output(LiveStreamSchema),
  putYoutubeV3LiveStreams: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/liveStreams',
      tags: ['liveStreams'],
      description: 'Updates an existing stream for the authenticated user.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        cdn: CdnSettingsSchema.exactOptional(),
        contentDetails: LiveStreamContentDetailsSchema.exactOptional(),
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
        snippet: LiveStreamSnippetSchema.exactOptional(),
        status: LiveStreamStatusSchema.exactOptional(),
      }),
    )
    .output(LiveStreamSchema),
  deleteYoutubeV3LiveStreams: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/liveStreams',
      tags: ['liveStreams'],
      description: 'Deletes an existing stream for the authenticated user.',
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
      }),
    ),
  getYoutubeV3Members: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/members',
      tags: ['members'],
      description: 'Retrieves a list of members that match the request criteria for a channel.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        filterByMemberChannelId: z.string().exactOptional(),
        hasAccessToLevel: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        mode: z.enum(['listMembersModeUnknown', 'updates', 'all_current']).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(MemberListResponseSchema),
  getYoutubeV3MembershipsLevels: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/membershipsLevels',
      tags: ['membershipsLevels'],
      description: 'Retrieves a list of all pricing levels offered by a creator to the fans.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    )
    .output(MembershipsLevelListResponseSchema),
  getYoutubeV3PlaylistImages: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/playlistImages',
      tags: ['playlistImages'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        part: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(PlaylistImageListResponseSchema),
  postYoutubeV3PlaylistImages: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/playlistImages',
      tags: ['playlistImages'],
      description: 'Inserts a new resource into this collection.',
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
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        part: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(PlaylistImageSchema),
  putYoutubeV3PlaylistImages: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/playlistImages',
      tags: ['playlistImages'],
      description: 'Updates an existing resource.',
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
        onBehalfOfContentOwner: z.string().exactOptional(),
        part: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .output(PlaylistImageSchema),
  deleteYoutubeV3PlaylistImages: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/playlistImages',
      tags: ['playlistImages'],
      description: 'Deletes a resource.',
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
        id: z.string().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
  getYoutubeV3PlaylistItems: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/playlistItems',
      tags: ['playlistItems'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        playlistId: z.string().exactOptional(),
        videoId: z.string().exactOptional(),
      }),
    )
    .output(PlaylistItemListResponseSchema),
  postYoutubeV3PlaylistItems: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/playlistItems',
      tags: ['playlistItems'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        contentDetails: PlaylistItemContentDetailsSchema.exactOptional(),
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
        snippet: PlaylistItemSnippetSchema.exactOptional(),
        status: PlaylistItemStatusSchema.exactOptional(),
      }),
    )
    .output(PlaylistItemSchema),
  putYoutubeV3PlaylistItems: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/playlistItems',
      tags: ['playlistItems'],
      description: 'Updates an existing resource.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        contentDetails: PlaylistItemContentDetailsSchema.exactOptional(),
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
        snippet: PlaylistItemSnippetSchema.exactOptional(),
        status: PlaylistItemStatusSchema.exactOptional(),
      }),
    )
    .output(PlaylistItemSchema),
  deleteYoutubeV3PlaylistItems: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/playlistItems',
      tags: ['playlistItems'],
      description: 'Deletes a resource.',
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
  getYoutubeV3Playlists: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/playlists',
      tags: ['playlists'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        channelId: z.string().exactOptional(),
        hl: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(PlaylistListResponseSchema),
  postYoutubeV3Playlists: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/playlists',
      tags: ['playlists'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        contentDetails: PlaylistContentDetailsSchema.exactOptional(),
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
        player: PlaylistPlayerSchema.exactOptional(),
        snippet: PlaylistSnippetSchema.exactOptional(),
        status: PlaylistStatusSchema.exactOptional(),
      }),
    )
    .output(PlaylistSchema),
  putYoutubeV3Playlists: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/playlists',
      tags: ['playlists'],
      description: 'Updates an existing resource.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        contentDetails: PlaylistContentDetailsSchema.exactOptional(),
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
        player: PlaylistPlayerSchema.exactOptional(),
        snippet: PlaylistSnippetSchema.exactOptional(),
        status: PlaylistStatusSchema.exactOptional(),
      }),
    )
    .output(PlaylistSchema),
  deleteYoutubeV3Playlists: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/playlists',
      tags: ['playlists'],
      description: 'Deletes a resource.',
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
  getYoutubeV3Search: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/search',
      tags: ['search'],
      description: 'Retrieves a list of search resources',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        channelId: z.string().exactOptional(),
        channelType: z.enum(['channelTypeUnspecified', 'any', 'show']).exactOptional(),
        eventType: z.enum(['none', 'upcoming', 'live', 'completed']).exactOptional(),
        forContentOwner: z.stringbool().exactOptional(),
        forDeveloper: z.stringbool().exactOptional(),
        forMine: z.stringbool().exactOptional(),
        location: z.string().exactOptional(),
        locationRadius: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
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
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .output(SearchListResponseSchema),
  getYoutubeV3Subscriptions: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/subscriptions',
      tags: ['subscriptions'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        channelId: z.string().exactOptional(),
        forChannelId: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50),
          )
          .exactOptional(),
        mine: z.stringbool().exactOptional(),
        myRecentSubscribers: z.stringbool().exactOptional(),
        mySubscribers: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        order: z
          .enum(['subscriptionOrderUnspecified', 'relevance', 'unread', 'alphabetical'])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionListResponseSchema),
  postYoutubeV3Subscriptions: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/subscriptions',
      tags: ['subscriptions'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        contentDetails: SubscriptionContentDetailsSchema.exactOptional(),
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
        snippet: SubscriptionSnippetSchema.exactOptional(),
        subscriberSnippet: SubscriptionSubscriberSnippetSchema.exactOptional(),
      }),
    )
    .output(SubscriptionSchema),
  deleteYoutubeV3Subscriptions: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/subscriptions',
      tags: ['subscriptions'],
      description: 'Deletes a resource.',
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
        id: z.string(),
      }),
    ),
  getYoutubeV3SuperChatEvents: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/superChatEvents',
      tags: ['superChatEvents'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        hl: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SuperChatEventListResponseSchema),
  postYoutubeV3Tests: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/tests',
      tags: ['tests'],
      description: 'POST method.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        externalChannelId: z.string().exactOptional(),
        featuredPart: z.boolean().exactOptional(),
        gaia: z.string().exactOptional(),
        id: z.string().exactOptional(),
        snippet: TestItemTestItemSnippetSchema.exactOptional(),
      }),
    )
    .output(TestItemSchema),
  getYoutubeV3ThirdPartyLinks: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/thirdPartyLinks',
      tags: ['thirdPartyLinks'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        externalChannelId: z.string().exactOptional(),
        linkingToken: z.string().exactOptional(),
        type: z.enum(['linkUnspecified', 'channelToStoreLink']).exactOptional(),
      }),
    )
    .output(ThirdPartyLinkListResponseSchema),
  postYoutubeV3ThirdPartyLinks: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/thirdPartyLinks',
      tags: ['thirdPartyLinks'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
        snippet: ThirdPartyLinkSnippetSchema.exactOptional(),
        status: ThirdPartyLinkStatusSchema.exactOptional(),
      }),
    )
    .output(ThirdPartyLinkSchema),
  putYoutubeV3ThirdPartyLinks: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/thirdPartyLinks',
      tags: ['thirdPartyLinks'],
      description: 'Updates an existing resource.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
        snippet: ThirdPartyLinkSnippetSchema.exactOptional(),
        status: ThirdPartyLinkStatusSchema.exactOptional(),
      }),
    )
    .output(ThirdPartyLinkSchema),
  deleteYoutubeV3ThirdPartyLinks: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/thirdPartyLinks',
      tags: ['thirdPartyLinks'],
      description: 'Deletes a resource.',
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
        linkingToken: z.string(),
        type: z.enum(['linkUnspecified', 'channelToStoreLink']),
        externalChannelId: z.string().exactOptional(),
        part: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  postYoutubeV3ThumbnailsSet: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/thumbnails/set',
      tags: ['thumbnails'],
      description:
        "As this is not an insert in a strict sense (it supports uploading/setting of a thumbnail for multiple videos, which doesn't result in creation of a single resource), I use a custom verb here.",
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
        videoId: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .output(ThumbnailSetResponseSchema),
  getYoutubeV3VideoAbuseReportReasons: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/videoAbuseReportReasons',
      tags: ['videoAbuseReportReasons'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        hl: z.string().exactOptional(),
      }),
    )
    .output(VideoAbuseReportReasonListResponseSchema),
  getYoutubeV3VideoCategories: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/videoCategories',
      tags: ['videoCategories'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        hl: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        regionCode: z.string().exactOptional(),
      }),
    )
    .output(VideoCategoryListResponseSchema),
  getYoutubeV3Videos: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/videos',
      tags: ['videos'],
      description: 'Retrieves a list of resources, possibly filtered.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        chart: z.enum(['chartUnspecified', 'mostPopular']).exactOptional(),
        hl: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        locale: z.string().exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(72).max(8192),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(72).max(8192),
          )
          .exactOptional(),
        myRating: z.enum(['none', 'like', 'dislike']).exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        regionCode: z.string().exactOptional(),
        videoCategoryId: z.string().exactOptional(),
      }),
    )
    .output(VideoListResponseSchema),
  postYoutubeV3Videos: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/videos',
      tags: ['videos'],
      description: 'Inserts a new resource into this collection.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        autoLevels: z.stringbool().exactOptional(),
        notifySubscribers: z.stringbool().exactOptional(),
        onBehalfOfContentOwner: z.string().exactOptional(),
        onBehalfOfContentOwnerChannel: z.string().exactOptional(),
        stabilize: z.stringbool().exactOptional(),
      }),
    )
    .output(VideoSchema),
  putYoutubeV3Videos: oc
    .route({
      method: 'PUT',
      path: '/youtube/v3/videos',
      tags: ['videos'],
      description: 'Updates an existing resource.',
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
        part: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
        ageGating: VideoAgeGatingSchema.exactOptional(),
        contentDetails: VideoContentDetailsSchema.exactOptional(),
        etag: z.string().meta({ description: 'Etag of this resource.' }).exactOptional(),
        fileDetails: VideoFileDetailsSchema.exactOptional(),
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
        liveStreamingDetails: VideoLiveStreamingDetailsSchema.exactOptional(),
        localizations: z
          .record(z.string(), VideoLocalizationSchema)
          .meta({
            description:
              'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
          })
          .exactOptional(),
        monetizationDetails: VideoMonetizationDetailsSchema.exactOptional(),
        player: VideoPlayerSchema.exactOptional(),
        processingDetails: VideoProcessingDetailsSchema.exactOptional(),
        projectDetails: VideoProjectDetailsSchema.exactOptional(),
        recordingDetails: VideoRecordingDetailsSchema.exactOptional(),
        snippet: VideoSnippetSchema.exactOptional(),
        statistics: VideoStatisticsSchema.exactOptional(),
        status: VideoStatusSchema.exactOptional(),
        suggestions: VideoSuggestionsSchema.exactOptional(),
        topicDetails: VideoTopicDetailsSchema.exactOptional(),
      }),
    )
    .output(VideoSchema),
  deleteYoutubeV3Videos: oc
    .route({
      method: 'DELETE',
      path: '/youtube/v3/videos',
      tags: ['videos'],
      description: 'Deletes a resource.',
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
        id: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
  getYoutubeV3VideosGetRating: oc
    .route({
      method: 'GET',
      path: '/youtube/v3/videos/getRating',
      tags: ['videos'],
      description:
        'Retrieves the ratings that the authorized user gave to a list of specified videos.',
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
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    )
    .output(VideoGetRatingResponseSchema),
  postYoutubeV3VideosRate: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/videos/rate',
      tags: ['videos'],
      description: 'Adds a like or dislike rating to a video or removes a rating from a video.',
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
        id: z.string(),
        rating: z.enum(['none', 'like', 'dislike']),
      }),
    ),
  postYoutubeV3VideosReportAbuse: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/videos/reportAbuse',
      tags: ['videos'],
      description: 'Report abuse for a video.',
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
    ),
  postYoutubeV3WatermarksSet: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/watermarks/set',
      tags: ['watermarks'],
      description: 'Allows upload of watermark image and setting it for a channel.',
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
        channelId: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
  postYoutubeV3WatermarksUnset: oc
    .route({
      method: 'POST',
      path: '/youtube/v3/watermarks/unset',
      tags: ['watermarks'],
      description: 'Allows removal of channel watermark.',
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
        channelId: z.string(),
        onBehalfOfContentOwner: z.string().exactOptional(),
      }),
    ),
}
