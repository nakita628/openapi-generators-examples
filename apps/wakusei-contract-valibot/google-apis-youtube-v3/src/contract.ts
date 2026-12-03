import { oc } from '@orpc/contract'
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        abuseTypes: v.optional(v.array(AbuseTypeSchema)),
        description: v.optional(v.string()),
        relatedEntities: v.optional(v.array(RelatedEntitySchema)),
        subject: v.optional(EntitySchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        channelId: v.optional(v.string()),
        home: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pageToken: v.optional(v.string()),
        publishedAfter: v.optional(v.string()),
        publishedBefore: v.optional(v.string()),
        regionCode: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        videoId: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        id: v.string(),
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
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
      v.object({
        id: v.string(),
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
        onBehalfOf: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        tfmt: v.optional(v.string()),
        tlang: v.optional(v.string()),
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
        channelId: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        channelId: v.optional(v.string()),
        hl: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        contentDetails: v.optional(ChannelSectionContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the channel section.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#channelSection'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
            ),
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), ChannelSectionLocalizationSchema),
            v.description('Localizations for different languages'),
            v.metadata({ deprecated: true }),
          ),
        ),
        snippet: v.optional(ChannelSectionSnippetSchema),
        targeting: v.optional(ChannelSectionTargetingSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        contentDetails: v.optional(ChannelSectionContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the channel section.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#channelSection'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
            ),
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), ChannelSectionLocalizationSchema),
            v.description('Localizations for different languages'),
            v.metadata({ deprecated: true }),
          ),
        ),
        snippet: v.optional(ChannelSectionSnippetSchema),
        targeting: v.optional(ChannelSectionTargetingSchema),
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        categoryId: v.optional(v.string()),
        forHandle: v.optional(v.string()),
        forUsername: v.optional(v.string()),
        hl: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        managedByMe: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mySubscribers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        auditDetails: v.optional(ChannelAuditDetailsSchema),
        brandingSettings: v.optional(ChannelBrandingSettingsSchema),
        contentDetails: v.optional(ChannelContentDetailsSchema),
        contentOwnerDetails: v.optional(ChannelContentOwnerDetailsSchema),
        conversionPings: v.optional(ChannelConversionPingsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#channel'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
            ),
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), ChannelLocalizationSchema),
            v.description('Localizations for different languages'),
          ),
        ),
        snippet: v.optional(ChannelSnippetSchema),
        statistics: v.optional(ChannelStatisticsSchema),
        status: v.optional(ChannelStatusSchema),
        topicDetails: v.optional(ChannelTopicDetailsSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        allThreadsRelatedToChannelId: v.optional(v.string()),
        channelId: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the comment thread.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#commentThread'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
            ),
          ),
        ),
        replies: v.optional(CommentThreadRepliesSchema),
        snippet: v.optional(CommentThreadSnippetSchema),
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
        part: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the comment thread.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#commentThread'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
            ),
          ),
        ),
        replies: v.optional(CommentThreadRepliesSchema),
        snippet: v.optional(CommentThreadSnippetSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pageToken: v.optional(v.string()),
        parentId: v.optional(v.string()),
        textFormat: v.optional(v.picklist(['textFormatUnspecified', 'html', 'plainText'])),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the comment.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#comment'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
            ),
          ),
        ),
        snippet: v.optional(CommentSnippetSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the comment.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#comment'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
            ),
          ),
        ),
        snippet: v.optional(CommentSnippetSchema),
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
        id: v.string(),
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
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        moderationStatus: v.picklist(['published', 'heldForReview', 'likelySpam', 'rejected']),
        banAuthor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        hl: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        hl: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        contentDetails: v.optional(LiveBroadcastContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the broadcast.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#liveBroadcast'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
            ),
          ),
        ),
        monetizationDetails: v.optional(LiveBroadcastMonetizationDetailsSchema),
        snippet: v.optional(LiveBroadcastSnippetSchema),
        statistics: v.optional(LiveBroadcastStatisticsSchema),
        status: v.optional(LiveBroadcastStatusSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        contentDetails: v.optional(LiveBroadcastContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the broadcast.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#liveBroadcast'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
            ),
          ),
        ),
        monetizationDetails: v.optional(LiveBroadcastMonetizationDetailsSchema),
        snippet: v.optional(LiveBroadcastSnippetSchema),
        statistics: v.optional(LiveBroadcastStatisticsSchema),
        status: v.optional(LiveBroadcastStatusSchema),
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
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
        id: v.string(),
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        streamId: v.optional(v.string()),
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
        id: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        part: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cueType: v.optional(v.picklist(['cueTypeUnspecified', 'cueTypeAd'])),
        durationSecs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description('The duration of this cuepoint.'),
          ),
        ),
        etag: v.optional(v.string()),
        insertionOffsetTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
            ),
          ),
        ),
        walltimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
            ),
          ),
        ),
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
        broadcastStatus: v.picklist(['statusUnspecified', 'testing', 'live', 'complete']),
        id: v.string(),
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the ban.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#liveChatBan'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
            ),
          ),
        ),
        snippet: v.optional(LiveChatBanSnippetSchema),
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
        id: v.string(),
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
        liveChatId: v.string(),
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        hl: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 200, maximum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(200),
            v.maxValue(2000),
          ),
        ),
        pageToken: v.optional(v.string()),
        profileImageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 16, maximum: 720 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(16),
            v.maxValue(720),
          ),
        ),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        authorDetails: v.optional(LiveChatMessageAuthorDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the message.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#liveChatMessage'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
            ),
          ),
        ),
        snippet: v.optional(LiveChatMessageSnippetSchema),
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
        id: v.string(),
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
        liveChatId: v.string(),
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        pageToken: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the moderator.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#liveChatModerator'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
            ),
          ),
        ),
        snippet: v.optional(LiveChatModeratorSnippetSchema),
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
        id: v.string(),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        cdn: v.optional(CdnSettingsSchema),
        contentDetails: v.optional(LiveStreamContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the stream.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#liveStream'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
            ),
          ),
        ),
        snippet: v.optional(LiveStreamSnippetSchema),
        status: v.optional(LiveStreamStatusSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        cdn: v.optional(CdnSettingsSchema),
        contentDetails: v.optional(LiveStreamContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube assigns to uniquely identify the stream.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#liveStream'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
            ),
          ),
        ),
        snippet: v.optional(LiveStreamSnippetSchema),
        status: v.optional(LiveStreamStatusSchema),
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        filterByMemberChannelId: v.optional(v.string()),
        hasAccessToLevel: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        mode: v.optional(v.picklist(['listMembersModeUnknown', 'updates', 'all_current'])),
        pageToken: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        parent: v.optional(v.string()),
        part: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        part: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
        onBehalfOfContentOwner: v.optional(v.string()),
        part: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifies this resource (playlist id and image type).'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#playlistImage'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
            ),
          ),
        ),
        snippet: v.optional(PlaylistImageSnippetSchema),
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
        id: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        playlistId: v.optional(v.string()),
        videoId: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        contentDetails: v.optional(PlaylistItemContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the playlist item.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#playlistItem'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
            ),
          ),
        ),
        snippet: v.optional(PlaylistItemSnippetSchema),
        status: v.optional(PlaylistItemStatusSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        contentDetails: v.optional(PlaylistItemContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the playlist item.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#playlistItem'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
            ),
          ),
        ),
        snippet: v.optional(PlaylistItemSnippetSchema),
        status: v.optional(PlaylistItemStatusSchema),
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        channelId: v.optional(v.string()),
        hl: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        contentDetails: v.optional(PlaylistContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the playlist.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#playlist'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
            ),
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), PlaylistLocalizationSchema),
            v.description('Localizations for different languages'),
          ),
        ),
        player: v.optional(PlaylistPlayerSchema),
        snippet: v.optional(PlaylistSnippetSchema),
        status: v.optional(PlaylistStatusSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        contentDetails: v.optional(PlaylistContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the playlist.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#playlist'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
            ),
          ),
        ),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), PlaylistLocalizationSchema),
            v.description('Localizations for different languages'),
          ),
        ),
        player: v.optional(PlaylistPlayerSchema),
        snippet: v.optional(PlaylistSnippetSchema),
        status: v.optional(PlaylistStatusSchema),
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        channelId: v.optional(v.string()),
        channelType: v.optional(v.picklist(['channelTypeUnspecified', 'any', 'show'])),
        eventType: v.optional(v.picklist(['none', 'upcoming', 'live', 'completed'])),
        forContentOwner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        forDeveloper: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        forMine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        location: v.optional(v.string()),
        locationRadius: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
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
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        channelId: v.optional(v.string()),
        forChannelId: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(50),
          ),
        ),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        myRecentSubscribers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mySubscribers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        order: v.optional(
          v.picklist(['subscriptionOrderUnspecified', 'relevance', 'unread', 'alphabetical']),
        ),
        pageToken: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        contentDetails: v.optional(SubscriptionContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the subscription.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#subscription'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
            ),
          ),
        ),
        snippet: v.optional(SubscriptionSnippetSchema),
        subscriberSnippet: v.optional(SubscriptionSubscriberSnippetSchema),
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
        id: v.string(),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        hl: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        pageToken: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        externalChannelId: v.optional(v.string()),
        featuredPart: v.optional(v.boolean()),
        gaia: v.optional(v.string()),
        id: v.optional(v.string()),
        snippet: v.optional(TestItemTestItemSnippetSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        externalChannelId: v.optional(v.string()),
        linkingToken: v.optional(v.string()),
        type: v.optional(v.picklist(['linkUnspecified', 'channelToStoreLink'])),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        externalChannelId: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#thirdPartyLink'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
            ),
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
        snippet: v.optional(ThirdPartyLinkSnippetSchema),
        status: v.optional(ThirdPartyLinkStatusSchema),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        externalChannelId: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#thirdPartyLink'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
            ),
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
        snippet: v.optional(ThirdPartyLinkSnippetSchema),
        status: v.optional(ThirdPartyLinkStatusSchema),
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
        linkingToken: v.string(),
        type: v.picklist(['linkUnspecified', 'channelToStoreLink']),
        externalChannelId: v.optional(v.string()),
        part: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
        videoId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        hl: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        hl: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        regionCode: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        chart: v.optional(v.picklist(['chartUnspecified', 'mostPopular'])),
        hl: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        locale: v.optional(v.string()),
        maxHeight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 72, maximum: 8192 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(72),
            v.maxValue(8192),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        maxWidth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 72, maximum: 8192 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(72),
            v.maxValue(8192),
          ),
        ),
        myRating: v.optional(v.picklist(['none', 'like', 'dislike'])),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        regionCode: v.optional(v.string()),
        videoCategoryId: v.optional(v.string()),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        autoLevels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        notifySubscribers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        onBehalfOfContentOwnerChannel: v.optional(v.string()),
        stabilize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        part: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        ageGating: v.optional(VideoAgeGatingSchema),
        contentDetails: v.optional(VideoContentDetailsSchema),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of this resource.'))),
        fileDetails: v.optional(VideoFileDetailsSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the video.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'youtube#video'),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
            ),
          ),
        ),
        liveStreamingDetails: v.optional(VideoLiveStreamingDetailsSchema),
        localizations: v.optional(
          v.pipe(
            v.record(v.string(), VideoLocalizationSchema),
            v.description(
              'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
            ),
          ),
        ),
        monetizationDetails: v.optional(VideoMonetizationDetailsSchema),
        player: v.optional(VideoPlayerSchema),
        processingDetails: v.optional(VideoProcessingDetailsSchema),
        projectDetails: v.optional(VideoProjectDetailsSchema),
        recordingDetails: v.optional(VideoRecordingDetailsSchema),
        snippet: v.optional(VideoSnippetSchema),
        statistics: v.optional(VideoStatisticsSchema),
        status: v.optional(VideoStatusSchema),
        suggestions: v.optional(VideoSuggestionsSchema),
        topicDetails: v.optional(VideoTopicDetailsSchema),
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
        id: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        id: v.string(),
        rating: v.picklist(['none', 'like', 'dislike']),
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
        onBehalfOfContentOwner: v.optional(v.string()),
        comments: v.optional(
          v.pipe(v.string(), v.description('Additional comments regarding the abuse report.')),
        ),
        language: v.optional(
          v.pipe(v.string(), v.description('The language that the content was viewed in.')),
        ),
        reasonId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
            ),
          ),
        ),
        secondaryReasonId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
            ),
          ),
        ),
        videoId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID that YouTube uses to uniquely identify the video.'),
          ),
        ),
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
        channelId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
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
        channelId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    ),
}
