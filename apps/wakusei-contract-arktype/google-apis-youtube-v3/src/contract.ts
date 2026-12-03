import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'abuseTypes?': type(AbuseTypeSchema).array(),
        'description?': type('string'),
        'relatedEntities?': type(RelatedEntitySchema).array(),
        'subject?': EntitySchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'channelId?': type('string'),
        'home?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageToken?': type('string'),
        'publishedAfter?': type('string'),
        'publishedBefore?': type('string'),
        'regionCode?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        videoId: type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOf?': type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOf?': type('string'),
        'onBehalfOfContentOwner?': type('string'),
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOf?': type('string'),
        'onBehalfOfContentOwner?': type('string'),
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        id: type('string'),
        'onBehalfOf?': type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
      type({
        id: type('string'),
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
        'onBehalfOf?': type('string'),
        'onBehalfOfContentOwner?': type('string'),
        'tfmt?': type('string'),
        'tlang?': type('string'),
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
        'channelId?': type('string'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'channelId?': type('string'),
        'hl?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'contentDetails?': ChannelSectionContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the channel section.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
        ),
        'localizations?': type({ '[string]': ChannelSectionLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'snippet?': ChannelSectionSnippetSchema,
        'targeting?': ChannelSectionTargetingSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'contentDetails?': ChannelSectionContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the channel section.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channelSection".',
        ),
        'localizations?': type({ '[string]': ChannelSectionLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'snippet?': ChannelSectionSnippetSchema,
        'targeting?': ChannelSectionTargetingSchema,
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
        id: type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'categoryId?': type('string'),
        'forHandle?': type('string'),
        'forUsername?': type('string'),
        'hl?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managedByMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mySubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': type('string'),
        'pageToken?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'auditDetails?': ChannelAuditDetailsSchema,
        'brandingSettings?': ChannelBrandingSettingsSchema,
        'contentDetails?': ChannelContentDetailsSchema,
        'contentOwnerDetails?': ChannelContentOwnerDetailsSchema,
        'conversionPings?': ChannelConversionPingsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the channel.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
        ),
        'localizations?': type({ '[string]': ChannelLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'snippet?': ChannelSnippetSchema,
        'statistics?': ChannelStatisticsSchema,
        'status?': ChannelStatusSchema,
        'topicDetails?': ChannelTopicDetailsSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'allThreadsRelatedToChannelId?': type('string'),
        'channelId?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'moderationStatus?': type("'published' | 'heldForReview' | 'likelySpam' | 'rejected'"),
        'order?': type("'orderUnspecified' | 'time' | 'relevance'"),
        'pageToken?': type('string'),
        'searchTerms?': type('string'),
        'textFormat?': type("'textFormatUnspecified' | 'html' | 'plainText'"),
        'videoId?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the comment thread.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
        ),
        'replies?': CommentThreadRepliesSchema,
        'snippet?': CommentThreadSnippetSchema,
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
        'part?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the comment thread.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#commentThread".',
        ),
        'replies?': CommentThreadRepliesSchema,
        'snippet?': CommentThreadSnippetSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'pageToken?': type('string'),
        'parentId?': type('string'),
        'textFormat?': type("'textFormatUnspecified' | 'html' | 'plainText'"),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the comment.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
        ),
        'snippet?': CommentSnippetSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the comment.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#comment".',
        ),
        'snippet?': CommentSnippetSchema,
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
        id: type('string'),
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
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        moderationStatus: type("'published' | 'heldForReview' | 'likelySpam' | 'rejected'"),
        'banAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hl?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hl?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'broadcastStatus?': type(
          "'broadcastStatusFilterUnspecified' | 'all' | 'active' | 'upcoming' | 'completed'",
        ),
        'broadcastType?': type("'broadcastTypeFilterUnspecified' | 'all' | 'event' | 'persistent'"),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'pageToken?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'contentDetails?': LiveBroadcastContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the broadcast.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
        ),
        'monetizationDetails?': LiveBroadcastMonetizationDetailsSchema,
        'snippet?': LiveBroadcastSnippetSchema,
        'statistics?': LiveBroadcastStatisticsSchema,
        'status?': LiveBroadcastStatusSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'contentDetails?': LiveBroadcastContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the broadcast.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveBroadcast".',
        ),
        'monetizationDetails?': LiveBroadcastMonetizationDetailsSchema,
        'snippet?': LiveBroadcastSnippetSchema,
        'statistics?': LiveBroadcastStatisticsSchema,
        'status?': LiveBroadcastStatusSchema,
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
        id: type('string'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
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
        id: type('string'),
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'streamId?': type('string'),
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
        'id?': type('string'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'part?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cueType?': type("'cueTypeUnspecified' | 'cueTypeAd'"),
        'durationSecs?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The duration of this cuepoint.',
        ),
        'etag?': type('string'),
        'insertionOffsetTimeMs?': type('string').describe(
          'The time when the cuepoint should be inserted by offset to the broadcast actual start time.',
        ),
        'walltimeMs?': type('string').describe(
          'The wall clock time at which the cuepoint should be inserted. Only one of insertion_offset_time_ms and walltime_ms may be set at a time.',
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
        broadcastStatus: type("'statusUnspecified' | 'testing' | 'live' | 'complete'"),
        id: type('string'),
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe('The ID that YouTube assigns to uniquely identify the ban.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string `"youtube#liveChatBan"`.',
        ),
        'snippet?': LiveChatBanSnippetSchema,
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
        id: type('string'),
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
        liveChatId: type('string'),
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hl?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 200 & number.integer <= 2000'),
        'pageToken?': type('string'),
        'profileImageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 16 & number.integer <= 720'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'authorDetails?': LiveChatMessageAuthorDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the message.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatMessage".',
        ),
        'snippet?': LiveChatMessageSnippetSchema,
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
        id: type('string'),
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
        liveChatId: type('string'),
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'pageToken?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the moderator.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveChatModerator".',
        ),
        'snippet?': LiveChatModeratorSnippetSchema,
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
        id: type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'pageToken?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'cdn?': CdnSettingsSchema,
        'contentDetails?': LiveStreamContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the stream.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
        ),
        'snippet?': LiveStreamSnippetSchema,
        'status?': LiveStreamStatusSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'cdn?': CdnSettingsSchema,
        'contentDetails?': LiveStreamContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube assigns to uniquely identify the stream.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#liveStream".',
        ),
        'snippet?': LiveStreamSnippetSchema,
        'status?': LiveStreamStatusSchema,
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
        id: type('string'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filterByMemberChannelId?': type('string'),
        'hasAccessToLevel?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'mode?': type("'listMembersModeUnknown' | 'updates' | 'all_current'"),
        'pageToken?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'pageToken?': type('string'),
        'parent?': type('string'),
        'part?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'part?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'onBehalfOfContentOwner?': type('string'),
        'part?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'id?': type('string').describe('Identifies this resource (playlist id and image type).'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistImages".',
        ),
        'snippet?': PlaylistImageSnippetSchema,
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
        'id?': type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'onBehalfOfContentOwner?': type('string'),
        'pageToken?': type('string'),
        'playlistId?': type('string'),
        'videoId?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'contentDetails?': PlaylistItemContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the playlist item.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
        ),
        'snippet?': PlaylistItemSnippetSchema,
        'status?': PlaylistItemStatusSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'contentDetails?': PlaylistItemContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the playlist item.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlistItem".',
        ),
        'snippet?': PlaylistItemSnippetSchema,
        'status?': PlaylistItemStatusSchema,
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
        id: type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'channelId?': type('string'),
        'hl?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'pageToken?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'contentDetails?': PlaylistContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the playlist.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
        ),
        'localizations?': type({ '[string]': PlaylistLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'player?': PlaylistPlayerSchema,
        'snippet?': PlaylistSnippetSchema,
        'status?': PlaylistStatusSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'contentDetails?': PlaylistContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the playlist.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#playlist".',
        ),
        'localizations?': type({ '[string]': PlaylistLocalizationSchema }).describe(
          'Localizations for different languages',
        ),
        'player?': PlaylistPlayerSchema,
        'snippet?': PlaylistSnippetSchema,
        'status?': PlaylistStatusSchema,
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
        id: type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'channelId?': type('string'),
        'channelType?': type("'channelTypeUnspecified' | 'any' | 'show'"),
        'eventType?': type("'none' | 'upcoming' | 'live' | 'completed'"),
        'forContentOwner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'forDeveloper?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'forMine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'location?': type('string'),
        'locationRadius?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'onBehalfOfContentOwner?': type('string'),
        'order?': type(
          "'searchSortUnspecified' | 'date' | 'rating' | 'viewCount' | 'relevance' | 'title' | 'videoCount'",
        ),
        'pageToken?': type('string'),
        'publishedAfter?': type('string'),
        'publishedBefore?': type('string'),
        'q?': type('string'),
        'regionCode?': type('string'),
        'relevanceLanguage?': type('string'),
        'safeSearch?': type("'safeSearchSettingUnspecified' | 'none' | 'moderate' | 'strict'"),
        'topicId?': type('string'),
        'type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'videoCaption?': type("'videoCaptionUnspecified' | 'any' | 'closedCaption' | 'none'"),
        'videoCategoryId?': type('string'),
        'videoDefinition?': type("'any' | 'standard' | 'high'"),
        'videoDimension?': type("'any' | '2d' | '3d'"),
        'videoDuration?': type("'videoDurationUnspecified' | 'any' | 'short' | 'medium' | 'long'"),
        'videoEmbeddable?': type("'videoEmbeddableUnspecified' | 'any' | 'true'"),
        'videoLicense?': type("'any' | 'youtube' | 'creativeCommon'"),
        'videoPaidProductPlacement?': type(
          "'videoPaidProductPlacementUnspecified' | 'any' | 'true'",
        ),
        'videoSyndicated?': type("'videoSyndicatedUnspecified' | 'any' | 'true'"),
        'videoType?': type("'videoTypeUnspecified' | 'any' | 'movie' | 'episode'"),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'channelId?': type('string'),
        'forChannelId?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50'),
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'myRecentSubscribers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'mySubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'order?': type("'subscriptionOrderUnspecified' | 'relevance' | 'unread' | 'alphabetical'"),
        'pageToken?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'contentDetails?': SubscriptionContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'id?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the subscription.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#subscription".',
        ),
        'snippet?': SubscriptionSnippetSchema,
        'subscriberSnippet?': SubscriptionSubscriberSnippetSchema,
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
        id: type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hl?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'pageToken?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'externalChannelId?': type('string'),
        'featuredPart?': type('boolean'),
        'gaia?': type('string'),
        'id?': type('string'),
        'snippet?': TestItemTestItemSnippetSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'externalChannelId?': type('string'),
        'linkingToken?': type('string'),
        'type?': type("'linkUnspecified' | 'channelToStoreLink'"),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'externalChannelId?': type('string'),
        'etag?': type('string').describe('Etag of this resource'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
        ),
        'linkingToken?': type('string').describe(
          'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
        ),
        'snippet?': ThirdPartyLinkSnippetSchema,
        'status?': ThirdPartyLinkStatusSchema,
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'externalChannelId?': type('string'),
        'etag?': type('string').describe('Etag of this resource'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#thirdPartyLink".',
        ),
        'linkingToken?': type('string').describe(
          'The linking_token identifies a YouTube account and channel with which the third party account is linked.',
        ),
        'snippet?': ThirdPartyLinkSnippetSchema,
        'status?': ThirdPartyLinkStatusSchema,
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
        linkingToken: type('string'),
        type: type("'linkUnspecified' | 'channelToStoreLink'"),
        'externalChannelId?': type('string'),
        'part?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        videoId: type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hl?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hl?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'regionCode?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'chart?': type("'chartUnspecified' | 'mostPopular'"),
        'hl?': type('string'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': type('string'),
        'maxHeight?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 72 & number.integer <= 8192'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'maxWidth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 72 & number.integer <= 8192'),
        'myRating?': type("'none' | 'like' | 'dislike'"),
        'onBehalfOfContentOwner?': type('string'),
        'pageToken?': type('string'),
        'regionCode?': type('string'),
        'videoCategoryId?': type('string'),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'autoLevels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'notifySubscribers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onBehalfOfContentOwner?': type('string'),
        'onBehalfOfContentOwnerChannel?': type('string'),
        'stabilize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        part: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
        'ageGating?': VideoAgeGatingSchema,
        'contentDetails?': VideoContentDetailsSchema,
        'etag?': type('string').describe('Etag of this resource.'),
        'fileDetails?': VideoFileDetailsSchema,
        'id?': type('string').describe('The ID that YouTube uses to uniquely identify the video.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "youtube#video".',
        ),
        'liveStreamingDetails?': VideoLiveStreamingDetailsSchema,
        'localizations?': type({ '[string]': VideoLocalizationSchema }).describe(
          'The localizations object contains localized versions of the basic details about the video, such as its title and description.',
        ),
        'monetizationDetails?': VideoMonetizationDetailsSchema,
        'player?': VideoPlayerSchema,
        'processingDetails?': VideoProcessingDetailsSchema,
        'projectDetails?': VideoProjectDetailsSchema,
        'recordingDetails?': VideoRecordingDetailsSchema,
        'snippet?': VideoSnippetSchema,
        'statistics?': VideoStatisticsSchema,
        'status?': VideoStatusSchema,
        'suggestions?': VideoSuggestionsSchema,
        'topicDetails?': VideoTopicDetailsSchema,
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
        id: type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onBehalfOfContentOwner?': type('string'),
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
        id: type('string'),
        rating: type("'none' | 'like' | 'dislike'"),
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
        'onBehalfOfContentOwner?': type('string'),
        'comments?': type('string').describe('Additional comments regarding the abuse report.'),
        'language?': type('string').describe('The language that the content was viewed in.'),
        'reasonId?': type('string').describe(
          'The high-level, or primary, reason that the content is abusive. The value is an abuse report reason ID.',
        ),
        'secondaryReasonId?': type('string').describe(
          'The specific, or secondary, reason that this content is abusive (if available). The value is an abuse report reason ID that is a valid secondary reason for the primary reason.',
        ),
        'videoId?': type('string').describe(
          'The ID that YouTube uses to uniquely identify the video.',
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
        channelId: type('string'),
        'onBehalfOfContentOwner?': type('string'),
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
        channelId: type('string'),
        'onBehalfOfContentOwner?': type('string'),
      }),
    ),
}
