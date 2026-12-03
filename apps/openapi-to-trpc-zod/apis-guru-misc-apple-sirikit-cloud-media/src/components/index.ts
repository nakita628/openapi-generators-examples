import * as z from 'zod'

export const IntentSchema = z.object({ class: z.string(), identifier: z.string() })

export type IntentSchema = z.infer<typeof IntentSchema>

export const MediaDestinationSchema = z.object({
  mediaDestinationType: z.enum(['library', 'playlist']),
})

export type MediaDestinationSchema = z.infer<typeof MediaDestinationSchema>

export const MediaItemTypeSchema = z.enum([
  'unknown',
  'song',
  'album',
  'artist',
  'genre',
  'playlist',
  'podcastShow',
  'podcastEpisode',
  'podcastPlaylist',
  'musicStation',
  'audioBook',
  'movie',
  'tvShow',
  'tvShowEpisode',
  'musicVideo',
  'podcastStation',
  'radioStation',
  'station',
  'music',
  'algorithmicRadioStation',
  'news',
])

export type MediaItemTypeSchema = z.infer<typeof MediaItemTypeSchema>

export const MediaItemSchema = z.object({
  artist: z.string().max(1000).meta({ readOnly: true }).exactOptional(),
  identifier: z.string().max(250),
  title: z.string().max(1000).meta({ readOnly: true }).exactOptional(),
  type: MediaItemTypeSchema,
})

export type MediaItemSchema = z.infer<typeof MediaItemSchema>

export const MediaReferenceSchema = z.enum(['unknown', 'currentlyPlaying', 'my'])

export type MediaReferenceSchema = z.infer<typeof MediaReferenceSchema>

export const ExplicitDateComponentsSchema = z.object({
  calendarIdentifier: z.string().exactOptional(),
  day: z.int32().exactOptional(),
  era: z.int32().exactOptional(),
  hour: z.int32().exactOptional(),
  minute: z.int32().exactOptional(),
  month: z.int32().exactOptional(),
  nanosecond: z.int32().exactOptional(),
  second: z.int32().exactOptional(),
  timeZone: z.string().exactOptional(),
  year: z.int32().exactOptional(),
})

export type ExplicitDateComponentsSchema = z.infer<typeof ExplicitDateComponentsSchema>

export const DateComponentsSchema = z
  .xor([
    z.string().regex(/[0-9]{4}/),
    z.string().regex(/[0-9]{4}-[0-9]{2}/),
    z.iso.date(),
    z.iso.datetime({ offset: true }),
    ExplicitDateComponentsSchema,
  ])
  .meta({ examples: ['1980'] })

export type DateComponentsSchema = z.infer<typeof DateComponentsSchema>

export const DateComponentsRangeSchema = z.object({
  endDateComponents: DateComponentsSchema.exactOptional(),
  startDateComponents: DateComponentsSchema.exactOptional(),
})

export type DateComponentsRangeSchema = z.infer<typeof DateComponentsRangeSchema>

export const MediaSortOrderSchema = z.enum([
  'unknown',
  'newest',
  'oldest',
  'best',
  'worst',
  'popular',
  'unpopular',
  'trending',
  'recommended',
])

export type MediaSortOrderSchema = z.infer<typeof MediaSortOrderSchema>

export const MediaSearchSchema = z.object({
  albumName: z.string().exactOptional(),
  artistName: z.string().exactOptional(),
  genreNames: z.array(z.string()).exactOptional(),
  mediaIdentifier: z.string().exactOptional(),
  mediaName: z.string().exactOptional(),
  mediaType: MediaItemTypeSchema.exactOptional(),
  moodNames: z.array(z.string()).exactOptional(),
  reference: MediaReferenceSchema.exactOptional(),
  releaseDate: DateComponentsRangeSchema.exactOptional(),
  sortOrder: MediaSortOrderSchema.exactOptional(),
})

export type MediaSearchSchema = z.infer<typeof MediaSearchSchema>

export const AddMediaIntentSchema = IntentSchema

export type AddMediaIntentSchema = z.infer<typeof AddMediaIntentSchema>

export const ServiceDebugReferenceSchema = z.url().max(2000)

export type ServiceDebugReferenceSchema = z.infer<typeof ServiceDebugReferenceSchema>

export const ExecutionMetricsSchema = z.object({
  completed: z.iso.datetime({ offset: true }).exactOptional(),
  duration: z.float32().exactOptional(),
  received: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ExecutionMetricsSchema = z.infer<typeof ExecutionMetricsSchema>

export const InvocationResponseSchema = z.object({
  debug: ServiceDebugReferenceSchema.exactOptional(),
  method: z.string(),
  metrics: ExecutionMetricsSchema.exactOptional(),
  result: z.object({}).nullable(),
})

export type InvocationResponseSchema = z.infer<typeof InvocationResponseSchema>

export const UserActivitySchema = z
  .object({
    activityType: z
      .string()
      .max(250)
      .meta({ examples: ['com.mediastreamingservice.playmedia'] }),
    persistentIdentifier: z.string().max(250).exactOptional(),
    title: z.string().max(250).exactOptional(),
    userInfo: z.object({}).exactOptional(),
    version: z
      .string()
      .regex(/[0-9]+\.[0-9]+\.[0-9]+/)
      .max(25),
  })
  .nullable()

export type UserActivitySchema = z.infer<typeof UserActivitySchema>

export const IntentResponseSchema = z.object({
  class: z.string(),
  userActivity: UserActivitySchema,
})

export type IntentResponseSchema = z.infer<typeof IntentResponseSchema>

export const AddMediaIntentResponseCodeSchema = z.enum([
  'unspecified',
  'ready',
  'inProgress',
  'success',
  'failure',
  'failureRequiringAppLaunch',
])

export type AddMediaIntentResponseCodeSchema = z.infer<typeof AddMediaIntentResponseCodeSchema>

export const AddMediaIntentResponseSchema = IntentResponseSchema

export type AddMediaIntentResponseSchema = z.infer<typeof AddMediaIntentResponseSchema>

export const AddMediaIntentHandlingConfirmInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingConfirmInvocationResponseSchema = z.infer<
  typeof AddMediaIntentHandlingConfirmInvocationResponseSchema
>

export const AddMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type AddMediaIntentHandlingHandleInvocationResponseSchema = z.infer<
  typeof AddMediaIntentHandlingHandleInvocationResponseSchema
>

export const ConstraintsSchema = z.object({
  allowExplicitContent: z.boolean().default(true).exactOptional(),
  maximumQueueSegmentItemCount: z.uint32().min(50).max(1000).default(1000).exactOptional(),
  updateUserTasteProfile: z.boolean().default(true).exactOptional(),
})

export type ConstraintsSchema = z.infer<typeof ConstraintsSchema>

export const ContentIdentifierSchema = z
  .string()
  .min(1)
  .max(1000)
  .meta({ examples: ['j15f8A3cuU0GG'] })

export type ContentIdentifierSchema = z.infer<typeof ContentIdentifierSchema>

export const QueueIdentifierSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ examples: ['u104823q8201'] })

export type QueueIdentifierSchema = z.infer<typeof QueueIdentifierSchema>

export const PlayerContextSchema = z.object({
  activityIdentifier: z.string().max(250).exactOptional(),
  contentIdentifier: ContentIdentifierSchema.exactOptional(),
  offsetInMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [10942] })
    .exactOptional(),
  playbackSpeed: z.number().default(1).exactOptional(),
  queueIdentifier: QueueIdentifierSchema.exactOptional(),
})

export type PlayerContextSchema = z.infer<typeof PlayerContextSchema>

export const SessionSchema = z.object({
  constraints: ConstraintsSchema,
  deadline: z.iso.datetime({ offset: true }),
  identifier: z.string().min(1).max(128),
  playerContext: PlayerContextSchema.exactOptional(),
  requested: z.iso.datetime({ offset: true }),
  version: z.string().regex(/[0-9]+\.[0-9]+\.[0-9]+/),
})

export type SessionSchema = z.infer<typeof SessionSchema>

export const InvocationSchema = z.object({
  method: z.string(),
  params: z.object({}).nullable(),
  session: SessionSchema.exactOptional(),
})

export type InvocationSchema = z.infer<typeof InvocationSchema>

export const AddMediaIntentHandlingInvocationSchema = InvocationSchema

export type AddMediaIntentHandlingInvocationSchema = z.infer<
  typeof AddMediaIntentHandlingInvocationSchema
>

export const IntentResolutionResultSchema = z.object({
  class: z.string(),
  needsValue: z.object({}).exactOptional(),
  notRequired: z.object({}).exactOptional(),
  unsupported: z.object({}).exactOptional(),
})

export type IntentResolutionResultSchema = z.infer<typeof IntentResolutionResultSchema>

export const AddMediaMediaItemUnsupportedReasonSchema = z.enum([
  'loginRequired',
  'subscriptionRequired',
  'unsupportedMediaType',
  'explicitContentSettings',
  'restrictedContent',
  'regionRestriction',
])

export type AddMediaMediaItemUnsupportedReasonSchema = z.infer<
  typeof AddMediaMediaItemUnsupportedReasonSchema
>

export const AddMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaItemResolutionResultSchema = z.infer<
  typeof AddMediaMediaItemResolutionResultSchema
>

export const AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema = z.infer<
  typeof AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const AddMediaMediaDestinationUnsupportedReasonSchema = z.enum([
  'playlistNameNotFound',
  'playlistNotEditable',
])

export type AddMediaMediaDestinationUnsupportedReasonSchema = z.infer<
  typeof AddMediaMediaDestinationUnsupportedReasonSchema
>

export const AddMediaMediaDestinationResolutionResultSchema = IntentResolutionResultSchema

export type AddMediaMediaDestinationResolutionResultSchema = z.infer<
  typeof AddMediaMediaDestinationResolutionResultSchema
>

export const AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema =
  InvocationResponseSchema

export type AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema = z.infer<
  typeof AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema
>

export const ProtocolExceptionReasonSchema = z.enum([
  'unsupported',
  'unauthorized',
  'unexpected',
  'invalid',
  'unparseable',
  'deprecated',
  'internal',
  'complex',
  'busy',
])

export type ProtocolExceptionReasonSchema = z.infer<typeof ProtocolExceptionReasonSchema>

export const ProtocolExceptionSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  methodIndex: z.uint32().exactOptional(),
  methodName: z.string().exactOptional(),
  reason: ProtocolExceptionReasonSchema,
  retryWithDelay: z.float32().default(-1).exactOptional(),
  trace: z.array(z.string().max(1000)).max(64).exactOptional(),
})

export type ProtocolExceptionSchema = z.infer<typeof ProtocolExceptionSchema>

export const ProtocolExceptionInvocationResponseSchema = InvocationResponseSchema

export type ProtocolExceptionInvocationResponseSchema = z.infer<
  typeof ProtocolExceptionInvocationResponseSchema
>

export const AddMediaIntentHandlingInvocationResponseSchema = z.xor([
  z.intersection(
    AddMediaIntentHandlingResolveMediaItemsInvocationResponseSchema,
    z.object({ method: z.literal('AddMediaIntentHandling.resolveMediaItems') }),
  ),
  z.intersection(
    AddMediaIntentHandlingResolveMediaDestinationInvocationResponseSchema,
    z.object({ method: z.literal('AddMediaIntentHandling.resolveMediaDestination') }),
  ),
  z.intersection(
    AddMediaIntentHandlingConfirmInvocationResponseSchema,
    z.object({ method: z.literal('AddMediaIntentHandling.confirm') }),
  ),
  z.intersection(
    AddMediaIntentHandlingHandleInvocationResponseSchema,
    z.object({ method: z.literal('AddMediaIntentHandling.handle') }),
  ),
  z.intersection(
    ProtocolExceptionInvocationResponseSchema,
    z.object({ method: z.literal('ProtocolException') }),
  ),
])

export type AddMediaIntentHandlingInvocationResponseSchema = z.infer<
  typeof AddMediaIntentHandlingInvocationResponseSchema
>

export const BooleanResolutionResultSchema = IntentResolutionResultSchema

export type BooleanResolutionResultSchema = z.infer<typeof BooleanResolutionResultSchema>

export const ContentAttributesSchema = z.object({
  albumName: z
    .string()
    .max(250)
    .meta({ examples: ['Blood On the Tracks'] })
    .exactOptional(),
  artistName: z
    .string()
    .max(1000)
    .meta({ examples: ['Bob Dylan'] })
    .exactOptional(),
  artwork: z.object({ url: z.string().max(2000).exactOptional() }).exactOptional(),
  composerName: z
    .string()
    .max(250)
    .meta({ examples: ['B. Dylan'] })
    .exactOptional(),
  durationInMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  genreNames: z.array(z.string().max(250)).max(30).exactOptional(),
  name: z
    .string()
    .max(250)
    .meta({ examples: ['Tangled Up In Blue'] })
    .exactOptional(),
  trackNumber: z
    .uint32()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type ContentAttributesSchema = z.infer<typeof ContentAttributesSchema>

export const ContentSchema = z.object({
  attributes: ContentAttributesSchema.exactOptional(),
  control: z
    .string()
    .default('default')
    .meta({ examples: ['song'] })
    .exactOptional(),
  identifier: ContentIdentifierSchema,
  isLive: z.boolean().exactOptional(),
  playIndex: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .exactOptional(),
  url: z.string().max(2000).exactOptional(),
})

export type ContentSchema = z.infer<typeof ContentSchema>

export const ExtensionEndpointConfigSchema = z.object({
  hdr: z.object({}).exactOptional(),
  url: z.string().min(0).max(2000).exactOptional(),
})

export type ExtensionEndpointConfigSchema = z.infer<typeof ExtensionEndpointConfigSchema>

export const ExtensionConfigSchema = z.object({
  hdr: z
    .object({})
    .meta({ examples: [{ 'x-client-type': 'headless', 'x-service-affinity': 'cluster1' }] })
    .exactOptional(),
  intent: z.object({
    addMedia: ExtensionEndpointConfigSchema.exactOptional(),
    hdr: z
      .object({})
      .meta({ examples: [{ 'x-service-affinity': 'intent2' }] })
      .exactOptional(),
    playMedia: ExtensionEndpointConfigSchema,
    updateMediaAffinity: ExtensionEndpointConfigSchema.exactOptional(),
  }),
  media: z.object({
    queues: z
      .object({
        hdr: z
          .object({})
          .meta({ examples: [{ 'x-content-min-ttl': 1200, 'x-media-catalog-region': 'en_US' }] })
          .exactOptional(),
        playMedia: z
          .object({
            hdr: z
              .object({})
              .meta({ examples: [{ 'x-headless-client': true }] })
              .exactOptional(),
            url: z.string().min(1).max(4000).default('/queues/playMedia').exactOptional(),
          })
          .exactOptional(),
        updateActivity: z
          .object({
            hdr: z.object({}).exactOptional(),
            url: z.string().min(1).max(4000).default('/queues/updateActivity').exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  url: z
    .string()
    .min(1)
    .max(2000)
    .meta({ examples: ['/v2'] })
    .exactOptional(),
  version: z
    .string()
    .regex(/([0-9]+[.]){2}[0-9]+/)
    .meta({ examples: ['1.0.0'] }),
})

export type ExtensionConfigSchema = z.infer<typeof ExtensionConfigSchema>

export const ExtensionConfigTagSchema = z
  .string()
  .regex(/["][ -~]{1000}["]/)
  .max(1002)

export type ExtensionConfigTagSchema = z.infer<typeof ExtensionConfigTagSchema>

export const MediaAffinityTypeSchema = z.enum(['unknown', 'like', 'dislike'])

export type MediaAffinityTypeSchema = z.infer<typeof MediaAffinityTypeSchema>

export const MediaAffinityTypeResolutionResultSchema = IntentResolutionResultSchema

export type MediaAffinityTypeResolutionResultSchema = z.infer<
  typeof MediaAffinityTypeResolutionResultSchema
>

export const MediaDestinationLibrarySchema = MediaDestinationSchema

export type MediaDestinationLibrarySchema = z.infer<typeof MediaDestinationLibrarySchema>

export const MediaDestinationPlaylistSchema = MediaDestinationSchema

export type MediaDestinationPlaylistSchema = z.infer<typeof MediaDestinationPlaylistSchema>

export const PlayMediaControlActivitySchema = z.object({
  playElapsed: z.uint32().min(5).exactOptional(),
  playElapsedInterval: z.uint32().min(5).exactOptional(),
  playPaused: z.uint32().min(5).max(60).default(5).exactOptional(),
})

export type PlayMediaControlActivitySchema = z.infer<typeof PlayMediaControlActivitySchema>

export const PlayMediaControlCommandSetSchema = z.object({
  bookmarkTrack: z.boolean().exactOptional(),
  dislikeTrack: z.boolean().exactOptional(),
  likeTrack: z.boolean().exactOptional(),
  nextTrack: z.boolean().exactOptional(),
  preferSkipBackward: z.boolean().exactOptional(),
  preferSkipForward: z.boolean().exactOptional(),
  previousTrack: z.boolean().exactOptional(),
  seekToPlaybackPosition: z.boolean().exactOptional(),
  skipBackward: z.boolean().exactOptional(),
  skipForward: z.boolean().exactOptional(),
})

export type PlayMediaControlCommandSetSchema = z.infer<typeof PlayMediaControlCommandSetSchema>

export const PlayMediaControlSchemeSchema = z.enum([
  'custom',
  'onDemand',
  'internetRadio',
  'liveStreaming',
  'audioBook',
  'podcast',
  'advertisement',
])

export type PlayMediaControlSchemeSchema = z.infer<typeof PlayMediaControlSchemeSchema>

export const PlayMediaControlSchema = z.object({
  activity: PlayMediaControlActivitySchema.exactOptional(),
  commands: PlayMediaControlCommandSetSchema.exactOptional(),
  scheme: PlayMediaControlSchemeSchema,
})

export type PlayMediaControlSchema = z.infer<typeof PlayMediaControlSchema>

export const PlaybackQueueLocationSchema = z.enum(['unknown', 'now', 'next', 'later'])

export type PlaybackQueueLocationSchema = z.infer<typeof PlaybackQueueLocationSchema>

export const PlaybackRepeatModeSchema = z.enum(['unknown', 'none', 'all', 'one'])

export type PlaybackRepeatModeSchema = z.infer<typeof PlaybackRepeatModeSchema>

export const PlayMediaIntentSchema = IntentSchema

export type PlayMediaIntentSchema = z.infer<typeof PlayMediaIntentSchema>

export const PlayMediaIntentResponseCodeSchema = z.enum([
  'unspecified',
  'success',
  'failure',
  'failureRequiringAppLaunch',
  'failureUnknownMediaType',
  'failureNoUnplayedContent',
  'failureRestrictedContent',
])

export type PlayMediaIntentResponseCodeSchema = z.infer<typeof PlayMediaIntentResponseCodeSchema>

export const PlayMediaIntentResponseSchema = IntentResponseSchema

export type PlayMediaIntentResponseSchema = z.infer<typeof PlayMediaIntentResponseSchema>

export const PlayMediaIntentHandlingHandleInvocationResponseSchema = InvocationResponseSchema

export type PlayMediaIntentHandlingHandleInvocationResponseSchema = z.infer<
  typeof PlayMediaIntentHandlingHandleInvocationResponseSchema
>

export const PlayMediaIntentHandlingInvocationSchema = InvocationSchema

export type PlayMediaIntentHandlingInvocationSchema = z.infer<
  typeof PlayMediaIntentHandlingInvocationSchema
>

export const PlayMediaMediaItemUnsupportedReasonSchema = z.enum([
  'loginRequired',
  'subscriptionRequired',
  'unsupportedMediaType',
  'explicitContentSettings',
  'restrictedContent',
  'regionRestriction',
])

export type PlayMediaMediaItemUnsupportedReasonSchema = z.infer<
  typeof PlayMediaMediaItemUnsupportedReasonSchema
>

export const PlayMediaMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type PlayMediaMediaItemResolutionResultSchema = z.infer<
  typeof PlayMediaMediaItemResolutionResultSchema
>

export const PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema = z.infer<
  typeof PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema = z.infer<
  typeof PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema
>

export const PlaybackQueueLocationResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackQueueLocationResolutionResultSchema = z.infer<
  typeof PlaybackQueueLocationResolutionResultSchema
>

export const PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema = z.infer<
  typeof PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema
>

export const PlaybackRepeatModeResolutionResultSchema = IntentResolutionResultSchema

export type PlaybackRepeatModeResolutionResultSchema = z.infer<
  typeof PlaybackRepeatModeResolutionResultSchema
>

export const PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema = z.infer<
  typeof PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema
>

export const PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema =
  InvocationResponseSchema

export type PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema = z.infer<
  typeof PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema
>

export const PlayMediaIntentHandlingInvocationResponseSchema = z.xor([
  z.intersection(
    PlayMediaIntentHandlingResolveMediaItemsInvocationResponseSchema,
    z.object({ method: z.literal('PlayMediaIntentHandling.resolveMediaItems') }),
  ),
  z.intersection(
    PlayMediaIntentHandlingResolvePlayShuffledInvocationResponseSchema,
    z.object({ method: z.literal('PlayMediaIntentHandling.resolvePlayShuffled') }),
  ),
  z.intersection(
    PlayMediaIntentHandlingResolvePlaybackQueueLocationInvocationResponseSchema,
    z.object({ method: z.literal('PlayMediaIntentHandling.resolvePlaybackQueueLocation') }),
  ),
  z.intersection(
    PlayMediaIntentHandlingResolvePlaybackRepeatModeInvocationResponseSchema,
    z.object({ method: z.literal('PlayMediaIntentHandling.resolvePlaybackRepeatMode') }),
  ),
  z.intersection(
    PlayMediaIntentHandlingResolveResumePlaybackInvocationResponseSchema,
    z.object({ method: z.literal('PlayMediaIntentHandling.resolveResumePlayback') }),
  ),
  z.intersection(
    PlayMediaIntentHandlingHandleInvocationResponseSchema,
    z.object({ method: z.literal('PlayMediaIntentHandling.handle') }),
  ),
  z.intersection(
    ProtocolExceptionInvocationResponseSchema,
    z.object({ method: z.literal('ProtocolException') }),
  ),
])

export type PlayMediaIntentHandlingInvocationResponseSchema = z.infer<
  typeof PlayMediaIntentHandlingInvocationResponseSchema
>

export const PlayMediaRequestSchema = z.object({
  constraints: ConstraintsSchema,
  userActivity: UserActivitySchema,
  version: z.string().regex(/[0-9]+\.[0-9]+\.[0-9]+/),
})

export type PlayMediaRequestSchema = z.infer<typeof PlayMediaRequestSchema>

export const QueueControlMappingSchema = z
  .looseObject({ default: PlayMediaControlSchema })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['default'].includes(key) || PlayMediaControlSchema.safeParse(value).success,
    ),
  )

export type QueueControlMappingSchema = z.infer<typeof QueueControlMappingSchema>

export const QueueInsertPointerSchema = z.object({
  afterIdentifier: ContentIdentifierSchema.exactOptional(),
  replace: z.boolean().default(false).exactOptional(),
})

export type QueueInsertPointerSchema = z.infer<typeof QueueInsertPointerSchema>

export const QueuePlayPointerSchema = z
  .object({
    contentIdentifier: ContentIdentifierSchema.exactOptional(),
    offsetInMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [10942] })
      .exactOptional(),
  })
  .nullable()

export type QueuePlayPointerSchema = z.infer<typeof QueuePlayPointerSchema>

export const QueueSchema = z.object({
  content: z.array(ContentSchema).max(1000),
  contentItemsCount: z.uint32().nullable().exactOptional(),
  controls: QueueControlMappingSchema.exactOptional(),
  identifier: QueueIdentifierSchema,
  insertPointer: QueueInsertPointerSchema.exactOptional(),
  nextContentUrl: z.string().min(1).max(2000).nullable().exactOptional(),
  playPointer: QueuePlayPointerSchema.exactOptional(),
  prerollSeconds: z.number().exactOptional(),
  previousContentUrl: z.string().min(1).max(2000).nullable().exactOptional(),
  skipsRemaining: z.uint32().nullable().exactOptional(),
  version: z
    .string()
    .regex(/[0-9]+\.[0-9]+\.[0-9]+/)
    .max(25),
})

export type QueueSchema = z.infer<typeof QueueSchema>

export const QueueActivityReportEventSchema = z.enum([
  'local.playing.elapsed',
  'local.playing.paused',
  'local.playing.continued',
  'local.playing.scrub',
  'local.playing.fastForward',
  'local.playing.fastRewind',
  'local.playing.transitioned.naturally',
  'local.playing.transitioned.skip_next',
  'local.playing.transitioned.skip_previous',
  'local.playing.transitioned.queue_replaced',
  'local.stopped.naturally',
  'local.stopped.skip_past_end',
  'local.command.like',
  'local.command.dislike',
  'local.command.bookmark',
])

export type QueueActivityReportEventSchema = z.infer<typeof QueueActivityReportEventSchema>

export const UpdateActivityRequestSchema = z.object({
  constraints: ConstraintsSchema.exactOptional(),
  nowPlaying: PlayerContextSchema.exactOptional(),
  previouslyPlaying: PlayerContextSchema.exactOptional(),
  report: QueueActivityReportEventSchema,
  timestamp: z.iso.datetime({ offset: true }),
  userActivity: UserActivitySchema,
  version: z.string().regex(/[0-9]+\.[0-9]+\.[0-9]+/),
})

export type UpdateActivityRequestSchema = z.infer<typeof UpdateActivityRequestSchema>

export const UpdateActivityResponseSchema = z.object({
  queue: QueueSchema.exactOptional(),
  userActivity: UserActivitySchema.exactOptional(),
})

export type UpdateActivityResponseSchema = z.infer<typeof UpdateActivityResponseSchema>

export const UpdateMediaAffinityIntentSchema = IntentSchema

export type UpdateMediaAffinityIntentSchema = z.infer<typeof UpdateMediaAffinityIntentSchema>

export const UpdateMediaAffinityIntentResponseCodeSchema = z.enum([
  'unspecified',
  'inProgress',
  'success',
  'failure',
  'failureRequiringAppLaunch',
])

export type UpdateMediaAffinityIntentResponseCodeSchema = z.infer<
  typeof UpdateMediaAffinityIntentResponseCodeSchema
>

export const UpdateMediaAffinityIntentResponseSchema = IntentResponseSchema

export type UpdateMediaAffinityIntentResponseSchema = z.infer<
  typeof UpdateMediaAffinityIntentResponseSchema
>

export const UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema = z.infer<
  typeof UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingInvocationSchema = InvocationSchema

export type UpdateMediaAffinityIntentHandlingInvocationSchema = z.infer<
  typeof UpdateMediaAffinityIntentHandlingInvocationSchema
>

export const UpdateMediaAffinityMediaItemUnsupportedReasonSchema = z.enum([
  'loginRequired',
  'subscriptionRequired',
  'unsupportedMediaType',
  'explicitContentSettings',
])

export type UpdateMediaAffinityMediaItemUnsupportedReasonSchema = z.infer<
  typeof UpdateMediaAffinityMediaItemUnsupportedReasonSchema
>

export const UpdateMediaAffinityMediaItemResolutionResultSchema = IntentResolutionResultSchema

export type UpdateMediaAffinityMediaItemResolutionResultSchema = z.infer<
  typeof UpdateMediaAffinityMediaItemResolutionResultSchema
>

export const UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema = z.infer<
  typeof UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema =
  InvocationResponseSchema

export type UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema = z.infer<
  typeof UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema
>

export const UpdateMediaAffinityIntentHandlingInvocationResponseSchema = z.xor([
  z.intersection(
    UpdateMediaAffinityIntentHandlingResolveMediaItemsInvocationResponseSchema,
    z.object({ method: z.literal('UpdateMediaAffinityIntentHandling.resolveMediaItems') }),
  ),
  z.intersection(
    UpdateMediaAffinityIntentHandlingResolveAffinityTypeInvocationResponseSchema,
    z.object({ method: z.literal('UpdateMediaAffinityIntentHandling.resolveAffinityType') }),
  ),
  z.intersection(
    UpdateMediaAffinityIntentHandlingHandleInvocationResponseSchema,
    z.object({ method: z.literal('UpdateMediaAffinityIntentHandling.handle') }),
  ),
  z.intersection(
    ProtocolExceptionInvocationResponseSchema,
    z.object({ method: z.literal('ProtocolException') }),
  ),
])

export type UpdateMediaAffinityIntentHandlingInvocationResponseSchema = z.infer<
  typeof UpdateMediaAffinityIntentHandlingInvocationResponseSchema
>
