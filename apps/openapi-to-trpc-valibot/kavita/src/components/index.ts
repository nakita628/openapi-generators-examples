import * as v from 'valibot'

export const ALMediaTitleSchema = v.partial(
  v.strictObject({
    englishTitle: v.nullable(v.string()),
    romajiTitle: v.nullable(v.string()),
    nativeTitle: v.nullable(v.string()),
    preferredTitle: v.nullable(v.string()),
  }),
)

export type ALMediaTitleSchema = v.InferOutput<typeof ALMediaTitleSchema>

export const MessageEventPrioritySchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Silent\n- `1` — Activity\n- `2` — Info\n- `3` — Action\n- `4` — Error',
  ),
)

export type MessageEventPrioritySchema = v.InferOutput<typeof MessageEventPrioritySchema>

export const SignalRMessageDtoSchema = v.strictObject({
  body: v.optional(v.any()),
  name: v.nullable(v.string()),
  title: v.optional(v.nullable(v.string())),
  subTitle: v.optional(v.nullable(v.string())),
  eventType: v.optional(v.nullable(v.string())),
  progress: v.optional(v.nullable(v.string())),
  eventTimeUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  priority: v.optional(MessageEventPrioritySchema),
  code: v.optional(v.nullable(v.string())),
  correlationId: v.optional(v.nullable(v.string())),
})

export type SignalRMessageDtoSchema = v.InferOutput<typeof SignalRMessageDtoSchema>

export const ScheduledScanDtoSchema = v.strictObject({
  jobId: v.nullable(v.string()),
  libraryId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  seriesId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  runAtUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ScheduledScanDtoSchema = v.InferOutput<typeof ScheduledScanDtoSchema>

export const ScheduledFolderScanDtoSchema = v.strictObject({
  libraryId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  fromFolderWatcher: v.optional(v.boolean()),
  runAtUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  folders: v.nullable(v.array(v.string())),
  folderCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type ScheduledFolderScanDtoSchema = v.InferOutput<typeof ScheduledFolderScanDtoSchema>

export const UpcomingTaskDtoSchema = v.strictObject({
  taskId: v.nullable(v.string()),
  cron: v.nullable(v.string()),
  nextRunUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type UpcomingTaskDtoSchema = v.InferOutput<typeof UpcomingTaskDtoSchema>

export const MediaErrorReasonSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
  ]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Parse Failed (ParseFailed)\n- `2` — No Series Name (NoSeriesName)\n- `3` — Unreadable Archive (UnreadableArchive)\n- `5` — Corrupt Epub (CorruptEpub)\n- `6` — No Pages (NoPages)\n- `7` — Cover Failed (CoverFailed)\n- `8` — Word Count Failed (WordCountFailed)\n- `9` — I/O Error (IoError)\n- `10` — Metadata Unreadable (MetadataUnreadable)\n- `11` — Epub Not Strict (EpubNotStrict)\n- `12` — Ambiguous Series (AmbiguousSeries)\n- `13` — Kepub Conversion Failed (KepubConversionFailed)',
  ),
)

export type MediaErrorReasonSchema = v.InferOutput<typeof MediaErrorReasonSchema>

export const ScanIssueSummaryItemDtoSchema = v.partial(
  v.strictObject({
    filePath: v.nullable(v.string()),
    reason: MediaErrorReasonSchema,
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesName: v.nullable(v.string()),
  }),
)

export type ScanIssueSummaryItemDtoSchema = v.InferOutput<typeof ScanIssueSummaryItemDtoSchema>

export const LibraryScanEndedEventBodyDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryName: v.nullable(v.string()),
    seriesAdded: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesRemoved: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesFailed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chaptersAdded: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chaptersUpdated: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    chaptersRemoved: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    problemFiles: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    newProblemFiles: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    recentProblemFiles: v.nullable(v.array(ScanIssueSummaryItemDtoSchema)),
    endsJob: v.boolean(),
  }),
)

export type LibraryScanEndedEventBodyDtoSchema = v.InferOutput<
  typeof LibraryScanEndedEventBodyDtoSchema
>

export const RecentJobDtoSchema = v.strictObject({
  correlationId: v.nullable(v.string()),
  startedUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  endedUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  steps: v.optional(v.nullable(v.array(SignalRMessageDtoSchema))),
  completed: v.optional(v.boolean()),
  scanSummaries: v.optional(v.nullable(v.array(LibraryScanEndedEventBodyDtoSchema))),
})

export type RecentJobDtoSchema = v.InferOutput<typeof RecentJobDtoSchema>

export const ActivitySnapshotDtoSchema = v.partial(
  v.strictObject({
    bootId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    startedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    running: v.nullable(v.array(SignalRMessageDtoSchema)),
    scheduled: v.nullable(v.array(ScheduledScanDtoSchema)),
    scheduledTotal: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    scheduledFolderScans: v.nullable(v.array(ScheduledFolderScanDtoSchema)),
    upcoming: v.nullable(v.array(UpcomingTaskDtoSchema)),
    recentJobs: v.nullable(v.array(RecentJobDtoSchema)),
    recentEntries: v.nullable(v.array(SignalRMessageDtoSchema)),
  }),
)

export type ActivitySnapshotDtoSchema = v.InferOutput<typeof ActivitySnapshotDtoSchema>

export const AgeRatingSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(-1),
  ]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Rating Pending (RatingPending)\n- `2` — Early Childhood (EarlyChildhood)\n- `3` — Everyone\n- `4` — G\n- `5` — Everyone 10+ (Everyone10Plus)\n- `6` — PG\n- `7` — Kids to Adults (KidsToAdults)\n- `8` — Teen\n- `9` — MA15+ (Mature15Plus)\n- `10` — Mature 17+ (Mature17Plus)\n- `11` — M (Mature)\n- `12` — R18+ (R18Plus)\n- `13` — Adults Only 18+ (AdultsOnly)\n- `14` — X18+ (X18Plus)\n- `-1` — Not Applicable (NotApplicable)',
  ),
)

export type AgeRatingSchema = v.InferOutput<typeof AgeRatingSchema>

export const AgeRatingDtoSchema = v.strictObject({
  value: v.optional(AgeRatingSchema),
  title: v.nullable(v.string()),
})

export type AgeRatingDtoSchema = v.InferOutput<typeof AgeRatingDtoSchema>

export const AgeRestrictionDtoSchema = v.strictObject({
  ageRating: AgeRatingSchema,
  includeUnknowns: v.boolean(),
})

export type AgeRestrictionDtoSchema = v.InferOutput<typeof AgeRestrictionDtoSchema>

export const AnnotationDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  xPath: v.nullable(v.string()),
  endingXPath: v.optional(v.nullable(v.string())),
  selectedText: v.optional(v.nullable(v.string())),
  comment: v.optional(v.nullable(v.string())),
  commentHtml: v.optional(v.nullable(v.string())),
  commentPlainText: v.optional(v.nullable(v.string())),
  chapterTitle: v.optional(v.nullable(v.string())),
  context: v.optional(v.nullable(v.string())),
  highlightCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  containsSpoiler: v.optional(v.boolean()),
  pageNumber: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  selectedSlotIndex: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  likes: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  seriesName: v.optional(v.nullable(v.string())),
  libraryName: v.optional(v.nullable(v.string())),
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ownerUserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ownerUsername: v.optional(v.nullable(v.string())),
  ageRating: v.optional(AgeRatingSchema),
  createdUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastModifiedUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AnnotationDtoSchema = v.InferOutput<typeof AnnotationDtoSchema>

export const FilterComparisonSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
    v.literal(16),
    v.literal(17),
  ]),
  v.description(
    'Members:\n- `0` — Equal\n- `1` — GreaterThan\n- `2` — GreaterThanEqual\n- `3` — LessThan\n- `4` — LessThanEqual\n- `5` — Contains\n- `6` — MustContains\n- `7` — Matches\n- `8` — NotContains\n- `9` — NotEqual\n- `10` — BeginsWith\n- `11` — EndsWith\n- `12` — IsBefore\n- `13` — IsAfter\n- `14` — IsInLast\n- `15` — IsNotInLast\n- `16` — IsEmpty\n- `17` — IsNotEmpty',
  ),
)

export type FilterComparisonSchema = v.InferOutput<typeof FilterComparisonSchema>

export const AnnotationFilterFieldSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
  ]),
  v.description(
    'Members:\n- `1` — Owner\n- `2` — Library\n- `3` — Spoiler\n- `4` — HighlightSlot\n- `5` — Selection\n- `6` — Comment\n- `7` — Series\n- `8` — Likes\n- `9` — LikedBy',
  ),
)

export type AnnotationFilterFieldSchema = v.InferOutput<typeof AnnotationFilterFieldSchema>

export const AnnotationFilterStatementDtoSchema = v.partial(
  v.strictObject({
    comparison: FilterComparisonSchema,
    field: AnnotationFilterFieldSchema,
    value: v.nullable(v.string()),
  }),
)

export type AnnotationFilterStatementDtoSchema = v.InferOutput<
  typeof AnnotationFilterStatementDtoSchema
>

export const FilterCombinationSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Or\n- `1` — And'),
)

export type FilterCombinationSchema = v.InferOutput<typeof FilterCombinationSchema>

export const AnnotationSortFieldSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('Members:\n- `1` — Owner\n- `2` — Created\n- `3` — LastModified\n- `4` — Color'),
)

export type AnnotationSortFieldSchema = v.InferOutput<typeof AnnotationSortFieldSchema>

export const AnnotationSortOptionDtoSchema = v.partial(
  v.strictObject({ sortField: AnnotationSortFieldSchema, isAscending: v.boolean() }),
)

export type AnnotationSortOptionDtoSchema = v.InferOutput<typeof AnnotationSortOptionDtoSchema>

export const FilterEntityTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — Series\n- `1` — Reading List (ReadingList)\n- `2` — Person\n- `3` — Annotation',
  ),
)

export type FilterEntityTypeSchema = v.InferOutput<typeof FilterEntityTypeSchema>

export const AnnotationFilterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    statements: v.nullable(v.array(AnnotationFilterStatementDtoSchema)),
    combination: FilterCombinationSchema,
    sortOptions: AnnotationSortOptionDtoSchema,
    entityType: FilterEntityTypeSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AnnotationFilterDtoSchema = v.InferOutput<typeof AnnotationFilterDtoSchema>

export const KavitaPlusApiNameSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
  ]),
  v.description(
    'Members:\n- `1` — CoverRequests\n- `2` — MetadataSync\n- `3` — SeriesMatched\n- `4` — Scrobbles\n- `5` — MalStackImport\n- `6` — WantToRead\n- `7` — Recommendations\n- `8` — Reviews',
  ),
)

export type KavitaPlusApiNameSchema = v.InferOutput<typeof KavitaPlusApiNameSchema>

export const DailyBucketDtoSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DailyBucketDtoSchema = v.InferOutput<typeof DailyBucketDtoSchema>

export const ApiUsageDtoSchema = v.partial(
  v.strictObject({
    apiName: KavitaPlusApiNameSchema,
    lifetimeCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    last30DaysCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dailyBuckets: v.nullable(v.array(DailyBucketDtoSchema)),
  }),
)

export type ApiUsageDtoSchema = v.InferOutput<typeof ApiUsageDtoSchema>

export const ScrobbleProviderSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(5), v.literal(6)]),
  v.description(
    'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
  ),
)

export type ScrobbleProviderSchema = v.InferOutput<typeof ScrobbleProviderSchema>

export const AppUserCollectionDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    summary: v.nullable(v.string()),
    promoted: v.boolean(),
    ageRating: AgeRatingSchema,
    itemCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    owner: v.nullable(v.string()),
    lastSyncUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    source: ScrobbleProviderSchema,
    sourceUrl: v.nullable(v.string()),
    totalSourceCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    missingSeriesFromSource: v.nullable(v.string()),
    hasCoverImage: v.boolean(),
    coverImageLocked: v.boolean(),
  }),
)

export type AppUserCollectionDtoSchema = v.InferOutput<typeof AppUserCollectionDtoSchema>

export const AppUserKoboSyncPreferencesSchema = v.partial(
  v.strictObject({
    syncItemLimit: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(25),
      v.maxValue(100),
    ),
    forwardToKoboStore: v.boolean(),
    librarySyncEnabled: v.boolean(),
    syncLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    readingListSyncEnabled: v.boolean(),
    syncReadingLists: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    collectionSyncEnabled: v.boolean(),
    syncCollections: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    managedCollection: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    hasManagedCollection: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type AppUserKoboSyncPreferencesSchema = v.InferOutput<
  typeof AppUserKoboSyncPreferencesSchema
>

export const AppUserOpdsPreferencesSchema = v.partial(
  v.strictObject({ embedProgressIndicator: v.boolean(), includeContinueFrom: v.boolean() }),
)

export type AppUserOpdsPreferencesSchema = v.InferOutput<typeof AppUserOpdsPreferencesSchema>

export const AppUserSocialPreferencesSchema = v.partial(
  v.strictObject({
    shareReviews: v.boolean(),
    shareAnnotations: v.boolean(),
    viewOtherAnnotations: v.boolean(),
    socialLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    socialMaxAgeRating: AgeRatingSchema,
    socialIncludeUnknowns: v.boolean(),
    shareProfile: v.boolean(),
  }),
)

export type AppUserSocialPreferencesSchema = v.InferOutput<typeof AppUserSocialPreferencesSchema>

export const AuditLogMatchExternalIdsParamsDtoSchema = v.partial(
  v.strictObject({
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mangaBakaId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mangaBakaEditionId: v.nullable(v.string()),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AuditLogMatchExternalIdsParamsDtoSchema = v.InferOutput<
  typeof AuditLogMatchExternalIdsParamsDtoSchema
>

export const AuditStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Success\n- `1` — Failure\n- `2` — Info'),
)

export type AuditStatusSchema = v.InferOutput<typeof AuditStatusSchema>

export const AuditSubjectTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Series\n- `1` — Person\n- `2` — Collection\n- `3` — Chapter\n- `4` — Global\n- `5` — Volume',
  ),
)

export type AuditSubjectTypeSchema = v.InferOutput<typeof AuditSubjectTypeSchema>

export const AuthKeyProviderSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — User\n- `1` — System'),
)

export type AuthKeyProviderSchema = v.InferOutput<typeof AuthKeyProviderSchema>

export const AuthKeyDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  key: v.nullable(v.string()),
  name: v.nullable(v.string()),
  createdAtUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expiresAtUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  lastAccessedAtUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  provider: v.optional(AuthKeyProviderSchema),
})

export type AuthKeyDtoSchema = v.InferOutput<typeof AuthKeyDtoSchema>

export const AuthKeyExpiresAtDtoSchema = v.strictObject({
  expiresAt: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AuthKeyExpiresAtDtoSchema = v.InferOutput<typeof AuthKeyExpiresAtDtoSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — JWT\n- `2` — AuthKey\n- `3` — OIDC\n- `4` — KoboDevice',
  ),
)

export type AuthenticationTypeSchema = v.InferOutput<typeof AuthenticationTypeSchema>

export const AuthorChapterDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
  }),
)

export type AuthorChapterDtoSchema = v.InferOutput<typeof AuthorChapterDtoSchema>

export const AuthorityValidationDtoSchema = v.partial(
  v.strictObject({ authority: v.nullable(v.string()) }),
)

export type AuthorityValidationDtoSchema = v.InferOutput<typeof AuthorityValidationDtoSchema>

export const AuthorityValidationResultSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Success\n- `1` — InvalidAuthority\n- `2` — Failure\n- `3` — NotApplicable\n- `4` — MissingHttps',
  ),
)

export type AuthorityValidationResultSchema = v.InferOutput<typeof AuthorityValidationResultSchema>

type BookChapterItemType = {
  title?: (string | null) | undefined
  part?: (string | null) | undefined
  page?: number | undefined
  children?: (BookChapterItemType[] | null) | undefined
}

export const BookChapterItemSchema: v.GenericSchema<BookChapterItemType> = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    part: v.nullable(v.string()),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    children: v.nullable(v.array(v.lazy(() => BookChapterItemSchema))),
  }),
)

export type BookChapterItemSchema = v.InferOutput<typeof BookChapterItemSchema>

export const MangaFormatSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Image\n- `1` — Archive\n- `2` — Unknown\n- `3` — EPUB (Epub)\n- `4` — PDF (Pdf)',
  ),
)

export type MangaFormatSchema = v.InferOutput<typeof MangaFormatSchema>

export const PublicationStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Ongoing (OnGoing)\n- `1` — Hiatus\n- `2` — Completed\n- `3` — Cancelled\n- `4` — Ended',
  ),
)

export type PublicationStatusSchema = v.InferOutput<typeof PublicationStatusSchema>

export const BookInfoDtoSchema = v.partial(
  v.strictObject({
    bookTitle: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesFormat: MangaFormatSchema,
    seriesName: v.nullable(v.string()),
    chapterNumber: v.nullable(v.string()),
    volumeNumber: v.nullable(v.string()),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    chapterTitle: v.nullable(v.string()),
    seriesPublicationStatus: PublicationStatusSchema,
  }),
)

export type BookInfoDtoSchema = v.InferOutput<typeof BookInfoDtoSchema>

export const BookPageLayoutModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description(
    'Members:\n- `0` — Default\n- `1` — 1 Column (Column1)\n- `2` — 2 Column (Column2)',
  ),
)

export type BookPageLayoutModeSchema = v.InferOutput<typeof BookPageLayoutModeSchema>

export const MetadataProviderSchema = v.pipe(
  v.union([v.literal(2), v.literal(3), v.literal(4)]),
  v.description('Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup'),
)

export type MetadataProviderSchema = v.InferOutput<typeof MetadataProviderSchema>

export const SeriesDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    originalName: v.nullable(v.string()),
    localizedName: v.nullable(v.string()),
    sortName: v.nullable(v.string()),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    coverImageLocked: v.boolean(),
    lastChapterAdded: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastChapterAddedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userRating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    hasUserRated: v.boolean(),
    totalReads: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latestReadDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    format: MangaFormatSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    sortNameLocked: v.boolean(),
    localizedNameLocked: v.boolean(),
    nameLocked: v.boolean(),
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryName: v.nullable(v.string()),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    folderPath: v.nullable(v.string()),
    lowestFolderPath: v.nullable(v.string()),
    lastFolderScanned: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hasCoverImage: v.boolean(),
    dontMatch: v.boolean(),
    isBlacklisted: v.boolean(),
    isStandAlone: v.boolean(),
    metadataProviderOverride: MetadataProviderSchema,
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mangaBakaEditionId: v.nullable(v.string()),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesDtoSchema = v.InferOutput<typeof SeriesDtoSchema>

export const BookmarkDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  imageOffset: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  xPath: v.optional(v.nullable(v.string())),
  series: v.optional(SeriesDtoSchema),
  chapterTitle: v.optional(v.nullable(v.string())),
})

export type BookmarkDtoSchema = v.InferOutput<typeof BookmarkDtoSchema>

export const LibraryTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
  ),
)

export type LibraryTypeSchema = v.InferOutput<typeof LibraryTypeSchema>

export const FileDimensionDtoSchema = v.partial(
  v.strictObject({
    width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fileName: v.nullable(v.string()),
    isWide: v.boolean(),
  }),
)

export type FileDimensionDtoSchema = v.InferOutput<typeof FileDimensionDtoSchema>

export const BookmarkInfoDtoSchema = v.partial(
  v.strictObject({
    seriesName: v.nullable(v.string()),
    seriesFormat: MangaFormatSchema,
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryType: LibraryTypeSchema,
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageDimensions: v.nullable(v.array(FileDimensionDtoSchema)),
    doublePairs: v.nullable(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    ),
  }),
)

export type BookmarkInfoDtoSchema = v.InferOutput<typeof BookmarkInfoDtoSchema>

export const BookmarkSearchResultDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    localizedSeriesName: v.nullable(v.string()),
  }),
)

export type BookmarkSearchResultDtoSchema = v.InferOutput<typeof BookmarkSearchResultDtoSchema>

export const BreakPointSchema = v.pipe(
  v.union([v.literal(0), v.literal(768), v.literal(1280), v.literal(1440)]),
  v.description('Members:\n- `0` — Never\n- `768` — Mobile\n- `1280` — Tablet\n- `1440` — Desktop'),
)

export type BreakPointSchema = v.InferOutput<typeof BreakPointSchema>

export const BrowseGenreDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
  seriesCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  chapterCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type BrowseGenreDtoSchema = v.InferOutput<typeof BrowseGenreDtoSchema>

export const PersonRoleSchema = v.pipe(
  v.union([
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
  ]),
  v.description(
    'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
  ),
)

export type PersonRoleSchema = v.InferOutput<typeof PersonRoleSchema>

export const BrowsePersonDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  hasCoverImage: v.optional(v.boolean()),
  coverImageLocked: v.optional(v.boolean()),
  aliases: v.optional(v.nullable(v.array(v.string()))),
  description: v.optional(v.nullable(v.string())),
  asin: v.optional(v.nullable(v.string())),
  aniListId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  malId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hardcoverId: v.optional(v.nullable(v.string())),
  webLinks: v.optional(v.nullable(v.array(v.string()))),
  roles: v.optional(v.nullable(v.array(PersonRoleSchema))),
  seriesCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  chapterCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type BrowsePersonDtoSchema = v.InferOutput<typeof BrowsePersonDtoSchema>

export const BrowseTagDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
  seriesCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  chapterCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type BrowseTagDtoSchema = v.InferOutput<typeof BrowseTagDtoSchema>

export const BulkActionDtoSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    force: v.nullable(v.boolean()),
  }),
)

export type BulkActionDtoSchema = v.InferOutput<typeof BulkActionDtoSchema>

export const BulkChapterSizeRequestSchema = v.partial(
  v.strictObject({
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkChapterSizeRequestSchema = v.InferOutput<typeof BulkChapterSizeRequestSchema>

export const BulkReadingListSizeRequestSchema = v.partial(
  v.strictObject({
    readingListIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkReadingListSizeRequestSchema = v.InferOutput<
  typeof BulkReadingListSizeRequestSchema
>

export const BulkRemoveBookmarkForSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkRemoveBookmarkForSeriesDtoSchema = v.InferOutput<
  typeof BulkRemoveBookmarkForSeriesDtoSchema
>

export const BulkSeriesSizeRequestSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkSeriesSizeRequestSchema = v.InferOutput<typeof BulkSeriesSizeRequestSchema>

export const BulkSetSeriesProfilesSchema = v.partial(
  v.strictObject({
    profileIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkSetSeriesProfilesSchema = v.InferOutput<typeof BulkSetSeriesProfilesSchema>

export const BulkUpdateSideNavStreamVisibilityDtoSchema = v.strictObject({
  ids: v.nullable(
    v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  visibility: v.boolean(),
})

export type BulkUpdateSideNavStreamVisibilityDtoSchema = v.InferOutput<
  typeof BulkUpdateSideNavStreamVisibilityDtoSchema
>

export const BulkVolumeSizeRequestSchema = v.partial(
  v.strictObject({
    volumeIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type BulkVolumeSizeRequestSchema = v.InferOutput<typeof BulkVolumeSizeRequestSchema>

export const CancelKavitaPlusLicenseDtoSchema = v.strictObject({
  email: v.nullable(v.string()),
  comment: v.optional(v.nullable(v.string())),
})

export type CancelKavitaPlusLicenseDtoSchema = v.InferOutput<
  typeof CancelKavitaPlusLicenseDtoSchema
>

export const CblImportReasonSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
  ]),
  v.description(
    'Members:\n- `0` — Chapter missing (ChapterMissing)\n- `1` — Volume missing (VolumeMissing)\n- `2` — Series missing (SeriesMissing)\n- `3` — Name Conflict (NameConflict)\n- `4` — All Series Missing (AllSeriesMissing)\n- `5` — Empty File (EmptyFile)\n- `6` — Series Collision (SeriesCollision)\n- `7` — All Chapters Missing (AllChapterMissing)\n- `8` — Success\n- `9` — Invalid File (InvalidFile)',
  ),
)

export type CblImportReasonSchema = v.InferOutput<typeof CblImportReasonSchema>

export const CblMatchTierSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(-1),
  ]),
  v.description(
    'Members:\n- `0` — RemapRule\n- `1` — ExternalId\n- `2` — ExactName\n- `3` — ComicVineNaming\n- `4` — ArticleStripped\n- `5` — ReprintStripped\n- `6` — AlternateSeries\n- `7` — UserDecision\n- `-1` — Unmatched',
  ),
)

export type CblMatchTierSchema = v.InferOutput<typeof CblMatchTierSchema>

export const CblSeriesCandidateSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
  }),
)

export type CblSeriesCandidateSchema = v.InferOutput<typeof CblSeriesCandidateSchema>

export const CblBookResultSchema = v.partial(
  v.strictObject({
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    series: v.nullable(v.string()),
    volume: v.nullable(v.string()),
    number: v.nullable(v.string()),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListName: v.nullable(v.string()),
    reason: CblImportReasonSchema,
    matchTier: CblMatchTierSchema,
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterTitle: v.nullable(v.string()),
    matchedSeriesName: v.nullable(v.string()),
    libraryType: LibraryTypeSchema,
    chapterNumber: v.nullable(v.string()),
    candidates: v.nullable(v.array(CblSeriesCandidateSchema)),
  }),
)

export type CblBookResultSchema = v.InferOutput<typeof CblBookResultSchema>

export const CblItemDecisionSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CblItemDecisionSchema = v.InferOutput<typeof CblItemDecisionSchema>

export const CblImportDecisionsSchema = v.partial(
  v.strictObject({
    itemResolutions: v.nullable(v.record(v.string(), CblItemDecisionSchema)),
    saveAsRemapRules: v.boolean(),
  }),
)

export type CblImportDecisionsSchema = v.InferOutput<typeof CblImportDecisionsSchema>

export const ReadingListProviderSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — File (None)\n- `1` — File\n- `2` — Url'),
)

export type ReadingListProviderSchema = v.InferOutput<typeof ReadingListProviderSchema>

export const CblFinalizeRequestDtoSchema = v.partial(
  v.strictObject({
    fileName: v.nullable(v.string()),
    decisions: CblImportDecisionsSchema,
    provider: ReadingListProviderSchema,
    repoPath: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
    sha: v.nullable(v.string()),
    promote: v.boolean(),
  }),
)

export type CblFinalizeRequestDtoSchema = v.InferOutput<typeof CblFinalizeRequestDtoSchema>

export const CblImportResultSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Fail\n- `1` — Partial\n- `2` — Success'),
)

export type CblImportResultSchema = v.InferOutput<typeof CblImportResultSchema>

export const CblImportSummaryDtoSchema = v.partial(
  v.strictObject({
    cblName: v.nullable(v.string()),
    fileName: v.nullable(v.string()),
    results: v.nullable(v.array(CblBookResultSchema)),
    success: CblImportResultSchema,
    successfulInserts: v.nullable(v.array(CblBookResultSchema)),
    isUpdate: v.boolean(),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CblImportSummaryDtoSchema = v.InferOutput<typeof CblImportSummaryDtoSchema>

export const CblReValidateRequestDtoSchema = v.partial(
  v.strictObject({ fileName: v.nullable(v.string()) }),
)

export type CblReValidateRequestDtoSchema = v.InferOutput<typeof CblReValidateRequestDtoSchema>

export const CblRemapRuleKindSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Series\n- `1` — Volume\n- `2` — Chapter'),
)

export type CblRemapRuleKindSchema = v.InferOutput<typeof CblRemapRuleKindSchema>

export const CblRepoItemDtoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    path: v.nullable(v.string()),
    isDirectory: v.boolean(),
    sha: v.nullable(v.string()),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    downloadUrl: v.nullable(v.string()),
    existingReadingListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    alreadySynced: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type CblRepoItemDtoSchema = v.InferOutput<typeof CblRepoItemDtoSchema>

export const GithubRateLimitDtoSchema = v.partial(
  v.strictObject({
    remaining: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    limit: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    resetsAtUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isLow: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isExhausted: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type GithubRateLimitDtoSchema = v.InferOutput<typeof GithubRateLimitDtoSchema>

export const CblRepoBrowseResultDtoSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(CblRepoItemDtoSchema)),
    rateLimit: GithubRateLimitDtoSchema,
    fromCache: v.boolean(),
  }),
)

export type CblRepoBrowseResultDtoSchema = v.InferOutput<typeof CblRepoBrowseResultDtoSchema>

export const CblRepoImportRequestDtoSchema = v.partial(
  v.strictObject({ items: v.nullable(v.array(CblRepoItemDtoSchema)) }),
)

export type CblRepoImportRequestDtoSchema = v.InferOutput<typeof CblRepoImportRequestDtoSchema>

export const CblSavedFileDtoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    fileName: v.nullable(v.string()),
    provider: ReadingListProviderSchema,
    repoPath: v.nullable(v.string()),
    downloadUrl: v.nullable(v.string()),
    sha: v.nullable(v.string()),
  }),
)

export type CblSavedFileDtoSchema = v.InferOutput<typeof CblSavedFileDtoSchema>

export const ChangeEmailOnLicenseDtoSchema = v.strictObject({
  oldEmail: v.nullable(v.string()),
  newEmail: v.nullable(v.string()),
})

export type ChangeEmailOnLicenseDtoSchema = v.InferOutput<typeof ChangeEmailOnLicenseDtoSchema>

export const RatingAuthoritySchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — User\n- `1` — Critic'),
)

export type RatingAuthoritySchema = v.InferOutput<typeof RatingAuthoritySchema>

export const UserReviewDtoSchema = v.partial(
  v.strictObject({
    tagline: v.nullable(v.string()),
    body: v.nullable(v.string()),
    bodyJustText: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalVotes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    rawBody: v.nullable(v.string()),
    score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    siteUrl: v.nullable(v.string()),
    isExternal: v.boolean(),
    provider: ScrobbleProviderSchema,
    authority: RatingAuthoritySchema,
  }),
)

export type UserReviewDtoSchema = v.InferOutput<typeof UserReviewDtoSchema>

export const RatingDtoSchema = v.partial(
  v.strictObject({
    averageScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    provider: ScrobbleProviderSchema,
    authority: RatingAuthoritySchema,
    providerUrl: v.nullable(v.string()),
  }),
)

export type RatingDtoSchema = v.InferOutput<typeof RatingDtoSchema>

export const ChapterDetailPlusDtoSchema = v.partial(
  v.strictObject({
    rating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    hasBeenRated: v.boolean(),
    reviews: v.nullable(v.array(UserReviewDtoSchema)),
    ratings: v.nullable(v.array(RatingDtoSchema)),
  }),
)

export type ChapterDetailPlusDtoSchema = v.InferOutput<typeof ChapterDetailPlusDtoSchema>

export const MangaFileDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filePath: v.nullable(v.string()),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    format: MangaFormatSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    extension: v.nullable(v.string()),
    koreaderHash: v.nullable(v.string()),
  }),
)

export type MangaFileDtoSchema = v.InferOutput<typeof MangaFileDtoSchema>

export const PersonDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  hasCoverImage: v.optional(v.boolean()),
  coverImageLocked: v.optional(v.boolean()),
  aliases: v.optional(v.nullable(v.array(v.string()))),
  description: v.optional(v.nullable(v.string())),
  asin: v.optional(v.nullable(v.string())),
  aniListId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  malId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hardcoverId: v.optional(v.nullable(v.string())),
  webLinks: v.optional(v.nullable(v.array(v.string()))),
  roles: v.optional(v.nullable(v.array(PersonRoleSchema))),
})

export type PersonDtoSchema = v.InferOutput<typeof PersonDtoSchema>

export const GenreTagDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
})

export type GenreTagDtoSchema = v.InferOutput<typeof GenreTagDtoSchema>

export const TagDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
})

export type TagDtoSchema = v.InferOutput<typeof TagDtoSchema>

export const ChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    range: v.nullable(v.string()),
    number: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    title: v.nullable(v.string()),
    files: v.nullable(v.array(MangaFileDtoSchema)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalReads: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastReadingProgressUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastReadingProgress: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    coverImageLocked: v.boolean(),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    titleName: v.nullable(v.string()),
    summary: v.nullable(v.string()),
    ageRating: AgeRatingSchema,
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    volumeTitle: v.nullable(v.string()),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    webLinks: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    publicationStatus: PublicationStatusSchema,
    language: v.nullable(v.string()),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    ageRatingLocked: v.boolean(),
    publicationStatusLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    releaseDateLocked: v.boolean(),
    titleNameLocked: v.boolean(),
    sortOrderLocked: v.boolean(),
    hasCoverImage: v.boolean(),
    format: MangaFormatSchema,
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ChapterDtoSchema = v.InferOutput<typeof ChapterDtoSchema>

export const ChapterInfoDtoSchema = v.partial(
  v.strictObject({
    chapterNumber: v.nullable(v.string()),
    volumeNumber: v.nullable(v.string()),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    seriesFormat: MangaFormatSchema,
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryType: LibraryTypeSchema,
    chapterTitle: v.nullable(v.string()),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fileName: v.nullable(v.string()),
    isSpecial: v.boolean(),
    subtitle: v.nullable(v.string()),
    title: v.nullable(v.string()),
    seriesTotalPages: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    seriesTotalPagesRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    seriesPublicationStatus: PublicationStatusSchema,
    pageDimensions: v.nullable(v.array(FileDimensionDtoSchema)),
    doublePairs: v.nullable(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    ),
  }),
)

export type ChapterInfoDtoSchema = v.InferOutput<typeof ChapterInfoDtoSchema>

export const ChapterRestoreInfoDtoSchema = v.partial(
  v.strictObject({
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesTitle: v.nullable(v.string()),
    title: v.nullable(v.string()),
    removedAtUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ChapterRestoreInfoDtoSchema = v.InferOutput<typeof ChapterRestoreInfoDtoSchema>

export const CharacterRoleSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Main\n- `1` — Supporting\n- `2` — Background'),
)

export type CharacterRoleSchema = v.InferOutput<typeof CharacterRoleSchema>

export const CheckForFilesInFolderRootsDtoSchema = v.partial(
  v.strictObject({ roots: v.nullable(v.array(v.string())) }),
)

export type CheckForFilesInFolderRootsDtoSchema = v.InferOutput<
  typeof CheckForFilesInFolderRootsDtoSchema
>

export const ClientDeviceTypeSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
  ]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Web Browser (WebBrowser)\n- `2` — Web App (WebApp)\n- `3` — KOReader (KoReader)\n- `4` — Panels\n- `5` — Librera\n- `6` — OPDS Client (OpdsClient)\n- `7` — Kobo',
  ),
)

export type ClientDeviceTypeSchema = v.InferOutput<typeof ClientDeviceTypeSchema>

export const ClientDevicePlatformSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Windows\n- `2` — macOS (MacOs)\n- `3` — IOs (Ios)\n- `4` — Linux\n- `5` — Android',
  ),
)

export type ClientDevicePlatformSchema = v.InferOutput<typeof ClientDevicePlatformSchema>

export const ClientInfoDtoSchema = v.partial(
  v.strictObject({
    userAgent: v.nullable(v.string()),
    ipAddress: v.nullable(v.string()),
    authType: AuthenticationTypeSchema,
    clientType: ClientDeviceTypeSchema,
    appVersion: v.nullable(v.string()),
    browser: v.nullable(v.string()),
    browserVersion: v.nullable(v.string()),
    platform: ClientDevicePlatformSchema,
    deviceType: v.nullable(v.string()),
    screenWidth: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    screenHeight: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    orientation: v.nullable(v.string()),
  }),
)

export type ClientInfoDtoSchema = v.InferOutput<typeof ClientInfoDtoSchema>

export const ClientDeviceDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    friendlyName: v.nullable(v.string()),
    uiFingerprint: v.nullable(v.string()),
    currentClientInfo: ClientInfoDtoSchema,
    firstSeenUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastSeenUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ownerUsername: v.nullable(v.string()),
    ownerUserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ClientDeviceDtoSchema = v.InferOutput<typeof ClientDeviceDtoSchema>

export const ClientDeviceTypeStatCountSchema = v.partial(
  v.strictObject({
    value: ClientDeviceTypeSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ClientDeviceTypeStatCountSchema = v.InferOutput<typeof ClientDeviceTypeStatCountSchema>

export const CollectionTagBulkAddDtoSchema = v.partial(
  v.strictObject({
    collectionTagId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    collectionTagTitle: v.nullable(v.string()),
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type CollectionTagBulkAddDtoSchema = v.InferOutput<typeof CollectionTagBulkAddDtoSchema>

export const ColorScapeDtoSchema = v.partial(
  v.strictObject({ primary: v.nullable(v.string()), secondary: v.nullable(v.string()) }),
)

export type ColorScapeDtoSchema = v.InferOutput<typeof ColorScapeDtoSchema>

export const ConfirmEmailDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  token: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(256)),
  username: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ConfirmEmailDtoSchema = v.InferOutput<typeof ConfirmEmailDtoSchema>

export const ConfirmEmailUpdateDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  token: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ConfirmEmailUpdateDtoSchema = v.InferOutput<typeof ConfirmEmailUpdateDtoSchema>

export const ConfirmMigrationEmailDtoSchema = v.partial(
  v.strictObject({ email: v.nullable(v.string()), token: v.nullable(v.string()) }),
)

export type ConfirmMigrationEmailDtoSchema = v.InferOutput<typeof ConfirmMigrationEmailDtoSchema>

export const ConfirmPasswordResetDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  token: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(256)),
})

export type ConfirmPasswordResetDtoSchema = v.InferOutput<typeof ConfirmPasswordResetDtoSchema>

export const ConflictResolutionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Manual\n- `1` — Keep\n- `2` — Replace'),
)

export type ConflictResolutionSchema = v.InferOutput<typeof ConflictResolutionSchema>

export const CopySettingsFromLibraryDtoSchema = v.partial(
  v.strictObject({
    sourceLibraryId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    targetLibraryIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    includeType: v.boolean(),
  }),
)

export type CopySettingsFromLibraryDtoSchema = v.InferOutput<
  typeof CopySettingsFromLibraryDtoSchema
>

export const CoverImageSizeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('Members:\n- `1` — Default\n- `2` — Medium\n- `3` — Large\n- `4` — XLarge'),
)

export type CoverImageSizeSchema = v.InferOutput<typeof CoverImageSizeSchema>

export const EmailDevicePlatformSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `0` — Custom\n- `1` — PocketBook\n- `2` — Kindle\n- `3` — Kobo'),
)

export type EmailDevicePlatformSchema = v.InferOutput<typeof EmailDevicePlatformSchema>

export const CreateEmailDeviceDtoSchema = v.strictObject({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  platform: EmailDevicePlatformSchema,
  emailAddress: v.pipe(v.string(), v.minCodePoints(1)),
})

export type CreateEmailDeviceDtoSchema = v.InferOutput<typeof CreateEmailDeviceDtoSchema>

export const CreatePersonalToCDtoSchema = v.strictObject({
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  title: v.nullable(v.string()),
  bookScrollId: v.optional(v.nullable(v.string())),
  selectedText: v.optional(v.nullable(v.string())),
})

export type CreatePersonalToCDtoSchema = v.InferOutput<typeof CreatePersonalToCDtoSchema>

export const CreateReadingListDtoSchema = v.partial(
  v.strictObject({ title: v.nullable(v.string()) }),
)

export type CreateReadingListDtoSchema = v.InferOutput<typeof CreateReadingListDtoSchema>

export const CreateRemapRuleDtoSchema = v.partial(
  v.strictObject({
    cblSeriesName: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cblVolume: v.nullable(v.string()),
    cblNumber: v.nullable(v.string()),
    volumeId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type CreateRemapRuleDtoSchema = v.InferOutput<typeof CreateRemapRuleDtoSchema>

export const DashboardStreamTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `1` — OnDeck\n- `2` — RecentlyUpdated\n- `3` — NewlyAdded\n- `4` — SmartFilter',
  ),
)

export type DashboardStreamTypeSchema = v.InferOutput<typeof DashboardStreamTypeSchema>

export const DashboardStreamDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  isProvided: v.optional(v.boolean()),
  order: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  smartFilterEncoded: v.optional(v.nullable(v.string())),
  smartFilterId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  streamType: v.optional(DashboardStreamTypeSchema),
  visible: v.optional(v.boolean()),
  entityType: v.optional(FilterEntityTypeSchema),
})

export type DashboardStreamDtoSchema = v.InferOutput<typeof DashboardStreamDtoSchema>

export const DateTimeStatCountWithFormatSchema = v.partial(
  v.strictObject({
    value: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    format: MangaFormatSchema,
  }),
)

export type DateTimeStatCountWithFormatSchema = v.InferOutput<
  typeof DateTimeStatCountWithFormatSchema
>

export const DayOfWeekSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
  ]),
  v.description(
    'Members:\n- `0` — Sunday\n- `1` — Monday\n- `2` — Tuesday\n- `3` — Wednesday\n- `4` — Thursday\n- `5` — Friday\n- `6` — Saturday',
  ),
)

export type DayOfWeekSchema = v.InferOutput<typeof DayOfWeekSchema>

export const DayOfWeekStatCountSchema = v.partial(
  v.strictObject({
    value: DayOfWeekSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DayOfWeekStatCountSchema = v.InferOutput<typeof DayOfWeekStatCountSchema>

export const DecodeFilterDtoSchema = v.partial(
  v.strictObject({ encodedFilter: v.nullable(v.string()) }),
)

export type DecodeFilterDtoSchema = v.InferOutput<typeof DecodeFilterDtoSchema>

export const DeleteChaptersDtoSchema = v.partial(
  v.strictObject({
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type DeleteChaptersDtoSchema = v.InferOutput<typeof DeleteChaptersDtoSchema>

export const DeleteCollectionsDtoSchema = v.strictObject({
  collectionIds: v.array(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type DeleteCollectionsDtoSchema = v.InferOutput<typeof DeleteCollectionsDtoSchema>

export const DeleteReadingListsDtoSchema = v.strictObject({
  readingListIds: v.array(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type DeleteReadingListsDtoSchema = v.InferOutput<typeof DeleteReadingListsDtoSchema>

export const DeleteSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type DeleteSeriesDtoSchema = v.InferOutput<typeof DeleteSeriesDtoSchema>

export const DeviceClientBreakdownDtoSchema = v.partial(
  v.strictObject({
    records: v.nullable(v.array(ClientDeviceTypeStatCountSchema)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DeviceClientBreakdownDtoSchema = v.InferOutput<typeof DeviceClientBreakdownDtoSchema>

export const DirectoryDtoSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), fullPath: v.nullable(v.string()) }),
)

export type DirectoryDtoSchema = v.InferOutput<typeof DirectoryDtoSchema>

export const DownloadBookmarkDtoSchema = v.strictObject({ bookmarks: v.array(BookmarkDtoSchema) })

export type DownloadBookmarkDtoSchema = v.InferOutput<typeof DownloadBookmarkDtoSchema>

export const DownloadableSiteThemeDtoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    cssUrl: v.nullable(v.string()),
    cssFile: v.nullable(v.string()),
    previewUrls: v.nullable(v.array(v.string())),
    alreadyDownloaded: v.boolean(),
    sha: v.nullable(v.string()),
    path: v.nullable(v.string()),
    author: v.nullable(v.string()),
    lastCompatibleVersion: v.nullable(v.string()),
    isCompatible: v.boolean(),
    description: v.nullable(v.string()),
  }),
)

export type DownloadableSiteThemeDtoSchema = v.InferOutput<typeof DownloadableSiteThemeDtoSchema>

export const EditionEntryTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Chapter\n- `1` — Volume\n- `2` — Other'),
)

export type EditionEntryTypeSchema = v.InferOutput<typeof EditionEntryTypeSchema>

export const EmailDeviceDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    emailAddress: v.nullable(v.string()),
    platform: EmailDevicePlatformSchema,
  }),
)

export type EmailDeviceDtoSchema = v.InferOutput<typeof EmailDeviceDtoSchema>

export const EmailHistoryDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sent: v.boolean(),
    sendDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    emailTemplate: v.nullable(v.string()),
    errorMessage: v.nullable(v.string()),
    toUserName: v.nullable(v.string()),
  }),
)

export type EmailHistoryDtoSchema = v.InferOutput<typeof EmailHistoryDtoSchema>

export const EmailTestResultDtoSchema = v.partial(
  v.strictObject({
    successful: v.boolean(),
    errorMessage: v.nullable(v.string()),
    emailAddress: v.nullable(v.string()),
  }),
)

export type EmailTestResultDtoSchema = v.InferOutput<typeof EmailTestResultDtoSchema>

export const EncodeFormatSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `0` — PNG\n- `1` — WebP (WEBP)\n- `2` — AVIF\n- `3` — JPEG'),
)

export type EncodeFormatSchema = v.InferOutput<typeof EncodeFormatSchema>

export const FontProviderSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('Members:\n- `1` — System\n- `2` — User'),
)

export type FontProviderSchema = v.InferOutput<typeof FontProviderSchema>

export const EpubFontDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    family: v.nullable(v.string()),
    name: v.nullable(v.string()),
    provider: FontProviderSchema,
    fileName: v.nullable(v.string()),
    style: v.nullable(v.string()),
    weight: v.nullable(v.string()),
  }),
)

export type EpubFontDtoSchema = v.InferOutput<typeof EpubFontDtoSchema>

export const ExternalChapterDtoSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    issueNumber: v.nullable(v.string()),
    criticRating: v.nullable(v.number()),
    userRating: v.nullable(v.number()),
    summary: v.nullable(v.string()),
    writers: v.nullable(v.array(v.string())),
    artists: v.nullable(v.array(v.string())),
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    publisher: v.nullable(v.string()),
    coverImageUrl: v.nullable(v.string()),
    issueUrl: v.nullable(v.string()),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangaBakaWorkId: v.nullable(v.string()),
    criticReviews: v.nullable(v.array(UserReviewDtoSchema)),
    userReviews: v.nullable(v.array(UserReviewDtoSchema)),
  }),
)

export type ExternalChapterDtoSchema = v.InferOutput<typeof ExternalChapterDtoSchema>

export const ExternalCoverImageTypeSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
  ]),
  v.description(
    'Members:\n- `0` — Series\n- `1` — Volume\n- `2` — VolumeBack\n- `3` — Chapter\n- `4` — Issue\n- `5` — Banner\n- `6` — Season\n- `7` — Audiobook\n- `8` — Other',
  ),
)

export type ExternalCoverImageTypeSchema = v.InferOutput<typeof ExternalCoverImageTypeSchema>

export const ExternalCoverResponseDtoSchema = v.strictObject({
  url: v.nullable(v.string()),
  type: v.optional(ExternalCoverImageTypeSchema),
  number: v.optional(
    v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  ),
  language: v.optional(v.nullable(v.string())),
})

export type ExternalCoverResponseDtoSchema = v.InferOutput<typeof ExternalCoverResponseDtoSchema>

export const ExternalEditionDtoSchema = v.strictObject({
  id: v.nullable(v.string()),
  title: v.nullable(v.string()),
  format: v.nullable(v.string()),
  language: v.optional(v.nullable(v.string())),
  publisher: v.optional(v.nullable(v.string())),
  type: v.optional(EditionEntryTypeSchema),
  mainCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  totalCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type ExternalEditionDtoSchema = v.InferOutput<typeof ExternalEditionDtoSchema>

export const PlusMediaFormatSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `1` — Manga\n- `2` — Comic\n- `3` — LightNovel\n- `4` — Book\n- `5` — Unknown',
  ),
)

export type PlusMediaFormatSchema = v.InferOutput<typeof PlusMediaFormatSchema>

export const ExternalMetadataIdsDtoSchema = v.partial(
  v.strictObject({
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangabakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangaBakaEditionId: v.nullable(v.string()),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    isStandAlone: v.boolean(),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesName: v.nullable(v.string()),
    localizedSeriesName: v.nullable(v.string()),
    plusMediaFormat: PlusMediaFormatSchema,
  }),
)

export type ExternalMetadataIdsDtoSchema = v.InferOutput<typeof ExternalMetadataIdsDtoSchema>

export const LocalizedTitleDtoSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    isPrimary: v.boolean(),
    isOfficial: v.boolean(),
  }),
)

export type LocalizedTitleDtoSchema = v.InferOutput<typeof LocalizedTitleDtoSchema>

export const SeriesStaffDtoSchema = v.strictObject({
  name: v.nullable(v.string()),
  firstName: v.optional(v.nullable(v.string())),
  lastName: v.optional(v.nullable(v.string())),
  url: v.nullable(v.string()),
  role: v.nullable(v.string()),
  imageUrl: v.optional(v.nullable(v.string())),
  gender: v.optional(v.nullable(v.string())),
  description: v.optional(v.nullable(v.string())),
})

export type SeriesStaffDtoSchema = v.InferOutput<typeof SeriesStaffDtoSchema>

export const TagWeightSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `1` — Core\n- `2` — Defining\n- `3` — Recurrent\n- `4` — Incidental\n- `5` — Unweighted',
  ),
)

export type TagWeightSchema = v.InferOutput<typeof TagWeightSchema>

export const MetadataTagDtoSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    description: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    rank: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ readOnly: true }),
    ),
    isGeneralSpoiler: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isMediaSpoiler: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isAdult: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    tagWeight: TagWeightSchema,
  }),
)

export type MetadataTagDtoSchema = v.InferOutput<typeof MetadataTagDtoSchema>

export const RelationKindSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(16),
  ]),
  v.description(
    'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
  ),
)

export type RelationKindSchema = v.InferOutput<typeof RelationKindSchema>

export const SeriesCharacterSchema = v.strictObject({
  name: v.optional(v.nullable(v.string())),
  description: v.nullable(v.string()),
  url: v.nullable(v.string()),
  imageUrl: v.optional(v.nullable(v.string())),
  role: v.optional(CharacterRoleSchema),
})

export type SeriesCharacterSchema = v.InferOutput<typeof SeriesCharacterSchema>

type ExternalSeriesDetailDtoType = {
  name?: (string | null) | undefined
  titles?: v.InferOutput<typeof ALMediaTitleSchema> | undefined
  localizedTitles?:
    | ({ [key: string]: v.InferOutput<typeof LocalizedTitleDtoSchema>[] } | null)
    | undefined
  aniListId?: (number | null) | undefined
  malId?: (number | null) | undefined
  cbrId?: (number | null) | undefined
  hardcoverId?: (number | null) | undefined
  isStandAlone?: boolean | undefined
  mangabakaId?: (number | null) | undefined
  synonyms?: (string[] | null) | undefined
  plusMediaFormat?: v.InferOutput<typeof PlusMediaFormatSchema> | undefined
  siteUrl?: (string | null) | undefined
  coverUrl?: (string | null) | undefined
  genres?: (string[] | null) | undefined
  staff?: (v.InferOutput<typeof SeriesStaffDtoSchema>[] | null) | undefined
  tags?: (v.InferOutput<typeof MetadataTagDtoSchema>[] | null) | undefined
  summary?: (string | null) | undefined
  ageRating?: v.InferOutput<typeof AgeRatingSchema> | undefined
  ageRatingRaw?: (string | null) | undefined
  provider?: v.InferOutput<typeof ScrobbleProviderSchema> | undefined
  startDate?: (string | null) | undefined
  endDate?: (string | null) | undefined
  averageScore?: number | undefined
  chapters?: number | undefined
  volumes?: number | undefined
  relations?: (v.InferOutput<typeof SeriesRelationshipSchema>[] | null) | undefined
  characters?: (v.InferOutput<typeof SeriesCharacterSchema>[] | null) | undefined
  ratings?: (v.InferOutput<typeof RatingDtoSchema>[] | null) | undefined
  publisher?: (string | null) | undefined
  chapterDtos?: (v.InferOutput<typeof ExternalChapterDtoSchema>[] | null) | undefined
  editions?: (v.InferOutput<typeof ExternalEditionDtoSchema>[] | null) | undefined
}

export const ExternalSeriesDetailDtoSchema: v.GenericSchema<ExternalSeriesDetailDtoType> =
  v.partial(
    v.strictObject({
      name: v.nullable(v.string()),
      titles: ALMediaTitleSchema,
      localizedTitles: v.nullable(v.record(v.string(), v.array(LocalizedTitleDtoSchema))),
      aniListId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      malId: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      cbrId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      hardcoverId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      isStandAlone: v.boolean(),
      mangabakaId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      synonyms: v.nullable(v.array(v.string())),
      plusMediaFormat: PlusMediaFormatSchema,
      siteUrl: v.nullable(v.string()),
      coverUrl: v.nullable(v.string()),
      genres: v.nullable(v.array(v.string())),
      staff: v.nullable(v.array(SeriesStaffDtoSchema)),
      tags: v.nullable(v.array(MetadataTagDtoSchema)),
      summary: v.nullable(v.string()),
      ageRating: AgeRatingSchema,
      ageRatingRaw: v.nullable(v.string()),
      provider: ScrobbleProviderSchema,
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      averageScore: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      chapters: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      volumes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      relations: v.nullable(v.array(v.lazy(() => SeriesRelationshipSchema))),
      characters: v.nullable(v.array(SeriesCharacterSchema)),
      ratings: v.nullable(v.array(RatingDtoSchema)),
      publisher: v.nullable(v.string()),
      chapterDtos: v.nullable(v.array(ExternalChapterDtoSchema)),
      editions: v.nullable(v.array(ExternalEditionDtoSchema)),
    }),
  )

export type ExternalSeriesDetailDtoSchema = v.InferOutput<typeof ExternalSeriesDetailDtoSchema>

type SeriesRelationshipType = {
  aniListId?: number | undefined
  malId?: (number | null) | undefined
  mangabakaId?: (number | null) | undefined
  seriesName?: v.InferOutput<typeof ALMediaTitleSchema> | undefined
  relation?: v.InferOutput<typeof RelationKindSchema> | undefined
  provider?: v.InferOutput<typeof ScrobbleProviderSchema> | undefined
  format?: v.InferOutput<typeof PlusMediaFormatSchema> | undefined
  series?: v.InferOutput<typeof ExternalSeriesDetailDtoSchema> | undefined
  metadataProvider?: v.InferOutput<typeof MetadataProviderSchema> | undefined
}

export const SeriesRelationshipSchema: v.GenericSchema<SeriesRelationshipType> = v.partial(
  v.strictObject({
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangabakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesName: ALMediaTitleSchema,
    relation: RelationKindSchema,
    provider: ScrobbleProviderSchema,
    format: PlusMediaFormatSchema,
    series: v.lazy(() => ExternalSeriesDetailDtoSchema),
    metadataProvider: MetadataProviderSchema,
  }),
)

export type SeriesRelationshipSchema = v.InferOutput<typeof SeriesRelationshipSchema>

export const RecommendationSourceSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `1` — Similar\n- `2` — UserBased\n- `3` — Personalized'),
)

export type RecommendationSourceSchema = v.InferOutput<typeof RecommendationSourceSchema>

export const ExternalSeriesDtoSchema = v.strictObject({
  name: v.nullable(v.string()),
  coverUrl: v.nullable(v.string()),
  url: v.nullable(v.string()),
  summary: v.optional(v.nullable(v.string())),
  aniListId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  mangaBakaId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  malId: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  hardcoverId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  provider: v.optional(ScrobbleProviderSchema),
  metadataProvider: v.optional(MetadataProviderSchema),
  recommendationSource: v.optional(RecommendationSourceSchema),
  ageRating: v.optional(AgeRatingSchema),
})

export type ExternalSeriesDtoSchema = v.InferOutput<typeof ExternalSeriesDtoSchema>

export const ExternalSeriesMatchDtoSchema = v.partial(
  v.strictObject({
    series: ExternalSeriesDetailDtoSchema,
    matchRating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type ExternalSeriesMatchDtoSchema = v.InferOutput<typeof ExternalSeriesMatchDtoSchema>

export const ExternalSourceDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.nullable(v.string()),
  host: v.nullable(v.string()),
  apiKey: v.nullable(v.string()),
})

export type ExternalSourceDtoSchema = v.InferOutput<typeof ExternalSourceDtoSchema>

export const MetadataFieldTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Genre\n- `1` — Tag'),
)

export type MetadataFieldTypeSchema = v.InferOutput<typeof MetadataFieldTypeSchema>

export const MetadataFieldMappingDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sourceType: MetadataFieldTypeSchema,
    destinationType: MetadataFieldTypeSchema,
    sourceValue: v.nullable(v.string()),
    destinationValue: v.nullable(v.string()),
    excludeFromSource: v.boolean(),
  }),
)

export type MetadataFieldMappingDtoSchema = v.InferOutput<typeof MetadataFieldMappingDtoSchema>

export const FieldMappingsDtoSchema = v.partial(
  v.strictObject({
    blacklist: v.nullable(v.array(v.string())),
    whitelist: v.nullable(v.array(v.string())),
    ageRatingMappings: v.nullable(v.record(v.string(), AgeRatingSchema)),
    fieldMappings: v.nullable(v.array(MetadataFieldMappingDtoSchema)),
  }),
)

export type FieldMappingsDtoSchema = v.InferOutput<typeof FieldMappingsDtoSchema>

export const SeriesNameLanguageDtoSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), localizedName: v.nullable(v.string()) }),
)

export type SeriesNameLanguageDtoSchema = v.InferOutput<typeof SeriesNameLanguageDtoSchema>

export const MetadataSettingFieldSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(20),
    v.literal(21),
    v.literal(22),
    v.literal(23),
    v.literal(24),
    v.literal(25),
    v.literal(40),
  ]),
  v.description(
    'Members:\n- `1` — Summary\n- `2` — PublicationStatus\n- `3` — StartDate\n- `4` — Genres\n- `5` — Tags\n- `6` — LocalizedName\n- `7` — Covers\n- `8` — AgeRating\n- `9` — People\n- `10` — Name\n- `11` — SortName\n- `20` — ChapterTitle\n- `21` — ChapterSummary\n- `22` — ChapterReleaseDate\n- `23` — ChapterPublisher\n- `24` — ChapterCovers\n- `25` — ChapterAgeRating\n- `40` — VolumeCovers',
  ),
)

export type MetadataSettingFieldSchema = v.InferOutput<typeof MetadataSettingFieldSchema>

export const MetadataSettingsDtoSchema = v.partial(
  v.strictObject({
    blacklist: v.nullable(v.array(v.string())),
    whitelist: v.nullable(v.array(v.string())),
    ageRatingMappings: v.nullable(v.record(v.string(), AgeRatingSchema)),
    fieldMappings: v.nullable(v.array(MetadataFieldMappingDtoSchema)),
    enabled: v.boolean(),
    enableExtendedMetadataProcessing: v.boolean(),
    enableSummary: v.boolean(),
    enablePublicationStatus: v.boolean(),
    enableAgeRating: v.boolean(),
    enableRelationships: v.boolean(),
    enablePeople: v.boolean(),
    enableStartDate: v.boolean(),
    enableLocalizedName: v.boolean(),
    enableName: v.boolean(),
    enableCoverImage: v.boolean(),
    enableChapterSummary: v.boolean(),
    enableChapterReleaseDate: v.boolean(),
    enableChapterTitle: v.boolean(),
    enableChapterPublisher: v.boolean(),
    enableChapterCoverImage: v.boolean(),
    enableVolumeCoverImage: v.boolean(),
    enableGenres: v.boolean(),
    enableTags: v.boolean(),
    firstLastPeopleNaming: v.boolean(),
    externalAgeRatingMappings: v.nullable(v.record(v.string(), AgeRatingSchema)),
    globalLanguageTitleSettings: SeriesNameLanguageDtoSchema,
    libraryLanguageTitleOverrides: v.nullable(v.record(v.string(), SeriesNameLanguageDtoSchema)),
    overrides: v.nullable(v.array(MetadataSettingFieldSchema)),
    personRoles: v.nullable(v.array(PersonRoleSchema)),
    filterAboveWeight: TagWeightSchema,
  }),
)

export type MetadataSettingsDtoSchema = v.InferOutput<typeof MetadataSettingsDtoSchema>

export const FieldMappingsImportResultDtoSchema = v.partial(
  v.strictObject({
    success: v.boolean(),
    resultingMetadataSettings: MetadataSettingsDtoSchema,
    ageRatingConflicts: v.nullable(v.array(v.string())),
  }),
)

export type FieldMappingsImportResultDtoSchema = v.InferOutput<
  typeof FieldMappingsImportResultDtoSchema
>

export const FileExtensionDtoSchema = v.partial(
  v.strictObject({
    extension: v.nullable(v.string()),
    format: MangaFormatSchema,
    totalSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalFiles: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type FileExtensionDtoSchema = v.InferOutput<typeof FileExtensionDtoSchema>

export const FileExtensionBreakdownDtoSchema = v.partial(
  v.strictObject({
    totalFileSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    fileBreakdown: v.nullable(v.array(FileExtensionDtoSchema)),
  }),
)

export type FileExtensionBreakdownDtoSchema = v.InferOutput<typeof FileExtensionBreakdownDtoSchema>

export const FileTypeGroupSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('Members:\n- `1` — Archive\n- `2` — EPub (Epub)\n- `3` — Pdf\n- `4` — Images'),
)

export type FileTypeGroupSchema = v.InferOutput<typeof FileTypeGroupSchema>

export const FolderWatchFallbackReasonSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Errors\n- `1` — MissedChange'),
)

export type FolderWatchFallbackReasonSchema = v.InferOutput<typeof FolderWatchFallbackReasonSchema>

export const FolderWatchMethodSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Off\n- `1` — File Watcher (FileWatcher)\n- `2` — Polling\n- `3` — Trial\n- `4` — Failed',
  ),
)

export type FolderWatchMethodSchema = v.InferOutput<typeof FolderWatchMethodSchema>

export const FolderWatchModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — Off\n- `1` — Automatic\n- `2` — File Watcher (FileWatcher)\n- `3` — Polling',
  ),
)

export type FolderWatchModeSchema = v.InferOutput<typeof FolderWatchModeSchema>

export const FolderWatchStatusDtoSchema = v.partial(
  v.strictObject({
    mode: FolderWatchModeSchema,
    method: FolderWatchMethodSchema,
    reason: FolderWatchFallbackReasonSchema,
    folder: v.nullable(v.string()),
    successes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    successesNeeded: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    needsLibraryScan: v.boolean(),
    enableFolderWatching: v.boolean(),
  }),
)

export type FolderWatchStatusDtoSchema = v.InferOutput<typeof FolderWatchStatusDtoSchema>

export const FontDeleteResultDtoSchema = v.partial(
  v.strictObject({ deleted: v.boolean(), inUse: v.boolean() }),
)

export type FontDeleteResultDtoSchema = v.InferOutput<typeof FontDeleteResultDtoSchema>

export const GenreTagDtoStatCountSchema = v.partial(
  v.strictObject({
    value: GenreTagDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type GenreTagDtoStatCountSchema = v.InferOutput<typeof GenreTagDtoStatCountSchema>

export const GroupedSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesName: v.nullable(v.string()),
    localizedSeriesName: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryType: LibraryTypeSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    format: MangaFormatSchema,
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type GroupedSeriesDtoSchema = v.InferOutput<typeof GroupedSeriesDtoSchema>

export const RgbaColorSchema = v.partial(
  v.strictObject({
    r: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    g: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    b: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    a: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  }),
)

export type RgbaColorSchema = v.InferOutput<typeof RgbaColorSchema>

export const HighlightSlotSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    slotNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    color: RgbaColorSchema,
  }),
)

export type HighlightSlotSchema = v.InferOutput<typeof HighlightSlotSchema>

export const HourEstimateRangeDtoSchema = v.partial(
  v.strictObject({
    minHours: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maxHours: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    avgHours: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    pageCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type HourEstimateRangeDtoSchema = v.InferOutput<typeof HourEstimateRangeDtoSchema>

export const IFilterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    combination: FilterCombinationSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    entityType: FilterEntityTypeSchema,
  }),
)

export type IFilterDtoSchema = v.InferOutput<typeof IFilterDtoSchema>

export const IdentityProviderSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Kavita\n- `1` — OpenID Connect (OpenIdConnect)'),
)

export type IdentityProviderSchema = v.InferOutput<typeof IdentityProviderSchema>

export const ImportModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Replace\n- `1` — Merge'),
)

export type ImportModeSchema = v.InferOutput<typeof ImportModeSchema>

export const ImportSettingsDtoSchema = v.partial(
  v.strictObject({
    importMode: ImportModeSchema,
    resolution: ConflictResolutionSchema,
    whitelist: v.boolean(),
    blacklist: v.boolean(),
    ageRatings: v.boolean(),
    fieldMappings: v.boolean(),
    ageRatingConflictResolutions: v.nullable(v.record(v.string(), ConflictResolutionSchema)),
  }),
)

export type ImportSettingsDtoSchema = v.InferOutput<typeof ImportSettingsDtoSchema>

export const ImportFieldMappingsDtoSchema = v.partial(
  v.strictObject({ settings: ImportSettingsDtoSchema, data: FieldMappingsDtoSchema }),
)

export type ImportFieldMappingsDtoSchema = v.InferOutput<typeof ImportFieldMappingsDtoSchema>

export const Int32StatCountSchema = v.partial(
  v.strictObject({
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type Int32StatCountSchema = v.InferOutput<typeof Int32StatCountSchema>

export const InviteUserDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.minCodePoints(1)),
  roles: v.optional(v.nullable(v.array(v.string()))),
  libraries: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  ageRestriction: v.optional(AgeRestrictionDtoSchema),
})

export type InviteUserDtoSchema = v.InferOutput<typeof InviteUserDtoSchema>

export const InviteUserResponseSchema = v.partial(
  v.strictObject({
    emailLink: v.nullable(v.string()),
    emailSent: v.boolean(),
    invalidEmail: v.boolean(),
  }),
)

export type InviteUserResponseSchema = v.InferOutput<typeof InviteUserResponseSchema>

export const JobDtoSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    title: v.nullable(v.string()),
    createdAtUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastExecutionUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    cron: v.nullable(v.string()),
  }),
)

export type JobDtoSchema = v.InferOutput<typeof JobDtoSchema>

export const JumpKeyDtoSchema = v.partial(
  v.strictObject({
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    key: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type JumpKeyDtoSchema = v.InferOutput<typeof JumpKeyDtoSchema>

export const KavitaLocaleSchema = v.partial(
  v.strictObject({
    fileName: v.nullable(v.string()),
    renderName: v.nullable(v.string()),
    translationCompletion: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    isRtL: v.boolean(),
    hash: v.nullable(v.string()),
  }),
)

export type KavitaLocaleSchema = v.InferOutput<typeof KavitaLocaleSchema>

export const KavitaPlusAuditCategorySchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Match\n- `1` — Metadata\n- `2` — Scrobble\n- `3` — Sync\n- `4` — System',
  ),
)

export type KavitaPlusAuditCategorySchema = v.InferOutput<typeof KavitaPlusAuditCategorySchema>

export const KavitaPlusEventTypeSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(10),
    v.literal(11),
    v.literal(13),
    v.literal(20),
    v.literal(21),
    v.literal(22),
    v.literal(30),
    v.literal(31),
    v.literal(40),
    v.literal(41),
    v.literal(50),
    v.literal(51),
    v.literal(52),
    v.literal(53),
    v.literal(54),
    v.literal(55),
    v.literal(56),
    v.literal(57),
    v.literal(60),
    v.literal(61),
    v.literal(62),
    v.literal(80),
    v.literal(81),
  ]),
  v.description(
    'Members:\n- `0` — SeriesMatched\n- `1` — SeriesMatchFailed\n- `2` — SeriesBlacklisted\n- `3` — SeriesMatchFixed\n- `4` — SeriesDontMatchSet\n- `5` — SeriesMetadataProviderOverrideSet\n- `10` — MetadataFetched\n- `11` — MetadataUpdated\n- `13` — CoverUpdated\n- `20` — ChapterMetadataUpdated\n- `21` — ChapterCoverUpdated\n- `22` — VolumeCoverUpdated\n- `30` — PersonCoverUpdated\n- `31` — PersonAliasAdded\n- `40` — CollectionSynced\n- `41` — CollectionItemAdded\n- `50` — ScrobbleEventCreated\n- `51` — ScrobbleEventUpdated\n- `52` — ScrobbleEventSent\n- `53` — ScrobbleEventFailed\n- `54` — ScrobbleRateLimitHit\n- `55` — ScrobbleEventSkipped\n- `56` — ScrobbleHoldRemoved\n- `57` — ScrobbleHoldAdded\n- `60` — SyncStarted\n- `61` — SyncCompleted\n- `62` — SyncFailed\n- `80` — SystemTokenRefresh\n- `81` — SystemProviderInfoSync',
  ),
)

export type KavitaPlusEventTypeSchema = v.InferOutput<typeof KavitaPlusEventTypeSchema>

export const MetadataFieldChangeKindSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
  ]),
  v.description(
    'Members:\n- `1` — Relationships\n- `2` — Characters\n- `3` — Artists\n- `4` — Writers\n- `5` — Tags\n- `6` — Genres\n- `7` — PublicationStatus\n- `8` — AgeRating\n- `9` — ExternalIds\n- `10` — Summary\n- `11` — Title\n- `12` — ReleaseDate\n- `13` — ReleaseYear\n- `14` — LocalizedName\n- `15` — Name',
  ),
)

export type MetadataFieldChangeKindSchema = v.InferOutput<typeof MetadataFieldChangeKindSchema>

export const MetadataFieldChangeDtoSchema = v.partial(
  v.strictObject({
    field: MetadataFieldChangeKindSchema,
    from: v.any(),
    to: v.any(),
    note: v.nullable(v.string()),
  }),
)

export type MetadataFieldChangeDtoSchema = v.InferOutput<typeof MetadataFieldChangeDtoSchema>

export const ScrobbleEventTypeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Chapter Read (ChapterRead)\n- `1` — Add to Want to Read (AddWantToRead)\n- `2` — Remove from Want to Read (RemoveWantToRead)\n- `3` — Score Updated (ScoreUpdated)\n- `4` — Review Added/Updated (Review)\n- `5` — Read status Updated (ReadStatusUpdate)',
  ),
)

export type ScrobbleEventTypeSchema = v.InferOutput<typeof ScrobbleEventTypeSchema>

export const ScrobbleReadStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `0` — Ignore\n- `1` — Want to Read (WantToRead)\n- `2` — Read\n- `3` — Un read (UnRead)\n- `4` — Dropped\n- `5` — On hold (OnHold)',
  ),
)

export type ScrobbleReadStatusSchema = v.InferOutput<typeof ScrobbleReadStatusSchema>

export const KavitaPlusScrobbleDetailsDtoSchema = v.partial(
  v.strictObject({
    scrobbleEventType: ScrobbleEventTypeSchema,
    chapterNumber: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    volumeNumber: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    percentRead: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    rating: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    reviewBody: v.nullable(v.string()),
    readStatus: ScrobbleReadStatusSchema,
    provider: ScrobbleProviderSchema,
    libraryType: LibraryTypeSchema,
  }),
)

export type KavitaPlusScrobbleDetailsDtoSchema = v.InferOutput<
  typeof KavitaPlusScrobbleDetailsDtoSchema
>

export const KavitaPlusAuditMatchDetailsDtoSchema = v.partial(
  v.strictObject({
    matchedName: v.nullable(v.string()),
    before: AuditLogMatchExternalIdsParamsDtoSchema,
    after: AuditLogMatchExternalIdsParamsDtoSchema,
    reason: v.nullable(v.string()),
    dontMatch: v.nullable(v.boolean()),
    previousProvider: MetadataProviderSchema,
    newProvider: MetadataProviderSchema,
    isProviderOverride: v.nullable(v.boolean()),
  }),
)

export type KavitaPlusAuditMatchDetailsDtoSchema = v.InferOutput<
  typeof KavitaPlusAuditMatchDetailsDtoSchema
>

export const KavitaPlusAuditSyncDetailsDtoSchema = v.partial(
  v.strictObject({
    collectionName: v.nullable(v.string()),
    stackId: v.nullable(v.string()),
    itemCount: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    missingCount: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    collectionUrl: v.nullable(v.string()),
    seriesName: v.nullable(v.string()),
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    userName: v.nullable(v.string()),
    hasMal: v.nullable(v.boolean()),
    hasAniList: v.nullable(v.boolean()),
    seriesMatched: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type KavitaPlusAuditSyncDetailsDtoSchema = v.InferOutput<
  typeof KavitaPlusAuditSyncDetailsDtoSchema
>

export const MetadataFetchTriggerSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Unknown\n- `1` — Series Added (SeriesAdded)\n- `2` — On Demand (OnDemand)\n- `3` — Manual Match (ManualMatch)\n- `4` — Scheduled Refresh (ScheduledRefresh)',
  ),
)

export type MetadataFetchTriggerSchema = v.InferOutput<typeof MetadataFetchTriggerSchema>

export const KavitaPlusAuditMetadataExtrasDtoSchema = v.partial(
  v.strictObject({
    coverUrl: v.nullable(v.string()),
    issueNumber: v.nullable(v.string()),
    volumeNumber: v.nullable(v.string()),
    personName: v.nullable(v.string()),
    aliasAdded: v.nullable(v.string()),
    fetchTrigger: MetadataFetchTriggerSchema,
  }),
)

export type KavitaPlusAuditMetadataExtrasDtoSchema = v.InferOutput<
  typeof KavitaPlusAuditMetadataExtrasDtoSchema
>

export const KavitaPlusUserInfoSchema = v.strictObject({ username: v.nullable(v.string()) })

export type KavitaPlusUserInfoSchema = v.InferOutput<typeof KavitaPlusUserInfoSchema>

export const KavitaPlusAuditSystemDetailsDtoSchema = v.partial(
  v.strictObject({
    provider: ScrobbleProviderSchema,
    validUntilUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userInfo: KavitaPlusUserInfoSchema,
  }),
)

export type KavitaPlusAuditSystemDetailsDtoSchema = v.InferOutput<
  typeof KavitaPlusAuditSystemDetailsDtoSchema
>

export const KavitaPlusAuditEntryDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    category: KavitaPlusAuditCategorySchema,
    eventType: KavitaPlusEventTypeSchema,
    status: AuditStatusSchema,
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    libraryId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesName: v.nullable(v.string()),
    subjectType: AuditSubjectTypeSchema,
    subjectId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    userId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    username: v.nullable(v.string()),
    diff: v.nullable(v.array(MetadataFieldChangeDtoSchema)),
    errorMessage: v.nullable(v.string()),
    scrobbleErrorId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    scrobbleDetails: KavitaPlusScrobbleDetailsDtoSchema,
    matchDetails: KavitaPlusAuditMatchDetailsDtoSchema,
    syncDetails: KavitaPlusAuditSyncDetailsDtoSchema,
    metadataExtras: KavitaPlusAuditMetadataExtrasDtoSchema,
    systemDetails: KavitaPlusAuditSystemDetailsDtoSchema,
    canRetry: v.boolean(),
  }),
)

export type KavitaPlusAuditEntryDtoSchema = v.InferOutput<typeof KavitaPlusAuditEntryDtoSchema>

export const KavitaPlusAuditFilterDtoSchema = v.partial(
  v.strictObject({
    category: KavitaPlusAuditCategorySchema,
    status: AuditStatusSchema,
    subjectType: AuditSubjectTypeSchema,
    provider: ScrobbleProviderSchema,
    userId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    fromUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    toUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    search: v.nullable(v.string()),
  }),
)

export type KavitaPlusAuditFilterDtoSchema = v.InferOutput<typeof KavitaPlusAuditFilterDtoSchema>

export const KavitaPlusAuditSeriesInfoDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    isMatched: v.boolean(),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metronId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    isStandAlone: v.boolean(),
    metadataProvider: MetadataProviderSchema,
    nextRefreshUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastRefreshedUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    recentEvents: v.nullable(v.array(KavitaPlusAuditEntryDtoSchema)),
  }),
)

export type KavitaPlusAuditSeriesInfoDtoSchema = v.InferOutput<
  typeof KavitaPlusAuditSeriesInfoDtoSchema
>

export const KavitaPlusAuditStatsDtoSchema = v.partial(
  v.strictObject({
    events24H: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    failures24H: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    unresolvedMatchFailures: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    matchedSeriesCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalEligibleSeriesCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    staleMatchesCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    blacklistedSeriesCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    scrobbleQueueCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type KavitaPlusAuditStatsDtoSchema = v.InferOutput<typeof KavitaPlusAuditStatsDtoSchema>

export const KavitaPlusBillingIntervalSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `0` — Day\n- `1` — Week\n- `2` — Month\n- `3` — Year'),
)

export type KavitaPlusBillingIntervalSchema = v.InferOutput<typeof KavitaPlusBillingIntervalSchema>

export const KavitaPlusLicenseUsageDtoSchema = v.partial(
  v.strictObject({
    generatedAtUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    stats: v.nullable(v.array(ApiUsageDtoSchema)),
  }),
)

export type KavitaPlusLicenseUsageDtoSchema = v.InferOutput<typeof KavitaPlusLicenseUsageDtoSchema>

export const KavitaPlusMyAuditStatsDtoSchema = v.partial(
  v.strictObject({
    events24H: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    failures24H: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    scrobbleQueueCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type KavitaPlusMyAuditStatsDtoSchema = v.InferOutput<typeof KavitaPlusMyAuditStatsDtoSchema>

export const KavitaPlusProductInfoDtoSchema = v.partial(
  v.strictObject({
    productName: v.nullable(v.string()),
    priceAmount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    priceCurrency: v.nullable(v.string()),
    billingInterval: KavitaPlusBillingIntervalSchema,
  }),
)

export type KavitaPlusProductInfoDtoSchema = v.InferOutput<typeof KavitaPlusProductInfoDtoSchema>

export const KavitaPlusProviderHealthIncidentTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('Members:\n- `1` — Degraded\n- `2` — Down'),
)

export type KavitaPlusProviderHealthIncidentTypeSchema = v.InferOutput<
  typeof KavitaPlusProviderHealthIncidentTypeSchema
>

export const KavitaPlusProviderHealthStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `0` — Unknown\n- `1` — Operational\n- `2` — Degraded\n- `3` — Down'),
)

export type KavitaPlusProviderHealthStatusSchema = v.InferOutput<
  typeof KavitaPlusProviderHealthStatusSchema
>

export const KavitaPlusProviderIncidentDtoSchema = v.partial(
  v.strictObject({
    startedAtUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endedAtUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    type: KavitaPlusProviderHealthIncidentTypeSchema,
  }),
)

export type KavitaPlusProviderIncidentDtoSchema = v.InferOutput<
  typeof KavitaPlusProviderIncidentDtoSchema
>

export const KavitaPlusProviderHealthSnapshotDtoSchema = v.partial(
  v.strictObject({
    provider: ScrobbleProviderSchema,
    avgLatencyMs: v.number(),
    status: KavitaPlusProviderHealthStatusSchema,
    lastIncident: KavitaPlusProviderIncidentDtoSchema,
  }),
)

export type KavitaPlusProviderHealthSnapshotDtoSchema = v.InferOutput<
  typeof KavitaPlusProviderHealthSnapshotDtoSchema
>

export const KavitaPlusRegistrationErrorCodeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — None\n- `1` — Registration Failed (RegistrationFailed)\n- `2` — Already Registered (AlreadyRegistered)\n- `3` — Subscription Inactive (SubscriptionInactive)\n- `4` — Internal Error (InternalError)',
  ),
)

export type KavitaPlusRegistrationErrorCodeSchema = v.InferOutput<
  typeof KavitaPlusRegistrationErrorCodeSchema
>

export const KavitaPlusRegisterResultDtoSchema = v.partial(
  v.strictObject({
    success: v.boolean(),
    isSubscriptionActive: v.boolean(),
    errorCode: KavitaPlusRegistrationErrorCodeSchema,
  }),
)

export type KavitaPlusRegisterResultDtoSchema = v.InferOutput<
  typeof KavitaPlusRegisterResultDtoSchema
>

export const KavitaPlusSubscriptionStateSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Active\n- `1` — Cancelled\n- `2` — Paused\n- `3` — Cancelling\n- `4` — Expired',
  ),
)

export type KavitaPlusSubscriptionStateSchema = v.InferOutput<
  typeof KavitaPlusSubscriptionStateSchema
>

export const KepubifyCheckStatusSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Checking\n- `1` — Supported\n- `2` — NotSupported'),
)

export type KepubifyCheckStatusSchema = v.InferOutput<typeof KepubifyCheckStatusSchema>

export const KepubifyOffReasonSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — Disabled\n- `1` — FileMissing\n- `2` — HashMismatch\n- `3` — VersionCheckFailed',
  ),
)

export type KepubifyOffReasonSchema = v.InferOutput<typeof KepubifyOffReasonSchema>

export const KepubifySourceSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Shipped\n- `1` — Custom'),
)

export type KepubifySourceSchema = v.InferOutput<typeof KepubifySourceSchema>

export const KepubifyStatusDtoSchema = v.partial(
  v.strictObject({
    status: KepubifyCheckStatusSchema,
    source: KepubifySourceSchema,
    path: v.nullable(v.string()),
    reason: KepubifyOffReasonSchema,
  }),
)

export type KepubifyStatusDtoSchema = v.InferOutput<typeof KepubifyStatusDtoSchema>

export const KeyBindSchema = v.strictObject({
  key: v.nullable(v.string()),
  control: v.optional(v.boolean()),
  shift: v.optional(v.boolean()),
  meta: v.optional(v.boolean()),
  alt: v.optional(v.boolean()),
  controllerSequence: v.optional(v.nullable(v.array(v.string()))),
})

export type KeyBindSchema = v.InferOutput<typeof KeyBindSchema>

export const KoboSyncPointDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    deviceId: v.nullable(v.string()),
    removedChapterCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    lastSync: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type KoboSyncPointDtoSchema = v.InferOutput<typeof KoboSyncPointDtoSchema>

export const KoreaderBookDtoSchema = v.partial(
  v.strictObject({
    document: v.nullable(v.string()),
    device_id: v.nullable(v.string()),
    device: v.nullable(v.string()),
    percentage: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    progress: v.nullable(v.string()),
    timestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type KoreaderBookDtoSchema = v.InferOutput<typeof KoreaderBookDtoSchema>

export const KoreaderProgressUpdateDtoSchema = v.partial(
  v.strictObject({
    document: v.nullable(v.string()),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type KoreaderProgressUpdateDtoSchema = v.InferOutput<typeof KoreaderProgressUpdateDtoSchema>

export const LanguageDtoSchema = v.strictObject({
  isoCode: v.nullable(v.string()),
  title: v.nullable(v.string()),
})

export type LanguageDtoSchema = v.InferOutput<typeof LanguageDtoSchema>

export const LayoutModeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `1` — Single\n- `2` — Double\n- `3` — Double (manga) (DoubleReversed)',
  ),
)

export type LayoutModeSchema = v.InferOutput<typeof LayoutModeSchema>

export const LibraryDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    type: LibraryTypeSchema,
    lastScanned: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    folderWatchMode: FolderWatchModeSchema,
    includeInDashboard: v.boolean(),
    includeInRecommended: v.boolean(),
    manageCollections: v.boolean(),
    manageReadingLists: v.boolean(),
    includeInSearch: v.boolean(),
    allowScrobbling: v.boolean(),
    folders: v.nullable(v.array(v.string())),
    collapseSeriesRelationships: v.boolean(),
    libraryFileTypes: v.nullable(v.array(FileTypeGroupSchema)),
    excludePatterns: v.nullable(v.array(v.string())),
    allowMetadataMatching: v.boolean(),
    enableMetadata: v.boolean(),
    removePrefixForSortName: v.boolean(),
    inheritWebLinksFromFirstChapter: v.boolean(),
    defaultLanguage: v.nullable(v.string()),
    metadataProvider: MetadataProviderSchema,
    hasCoverImage: v.boolean(),
  }),
)

export type LibraryDtoSchema = v.InferOutput<typeof LibraryDtoSchema>

export const LibraryDtoStatCountSchema = v.partial(
  v.strictObject({
    value: LibraryDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type LibraryDtoStatCountSchema = v.InferOutput<typeof LibraryDtoStatCountSchema>

export const LicenseInfoDtoSchema = v.partial(
  v.strictObject({
    state: KavitaPlusSubscriptionStateSchema,
    isActive: v.boolean(),
    isCancelled: v.boolean(),
    expirationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    nextChargeDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subscribedSince: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    productName: v.nullable(v.string()),
    priceAmount: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    priceCurrency: v.nullable(v.string()),
    billingInterval: KavitaPlusBillingIntervalSchema,
    hasActiveDiscount: v.boolean(),
    isValidVersion: v.boolean(),
    registeredEmail: v.nullable(v.string()),
    totalMonthsSubbed: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    hasLicense: v.boolean(),
    installId: v.nullable(v.string()),
    pastDue: v.boolean(),
    discordId: v.nullable(v.string()),
    discordUsername: v.nullable(v.string()),
    hasDiscordSet: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type LicenseInfoDtoSchema = v.InferOutput<typeof LicenseInfoDtoSchema>

export const LoginDtoSchema = v.partial(
  v.strictObject({
    username: v.nullable(v.string()),
    password: v.nullable(v.string()),
    apiKey: v.nullable(v.string()),
  }),
)

export type LoginDtoSchema = v.InferOutput<typeof LoginDtoSchema>

export const MalStackDtoSchema = v.strictObject({
  title: v.nullable(v.string()),
  stackId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  url: v.nullable(v.string()),
  author: v.nullable(v.string()),
  seriesCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  restackCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  existingId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type MalStackDtoSchema = v.InferOutput<typeof MalStackDtoSchema>

export const MatchStateOptionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — All\n- `1` — Matched\n- `2` — NotMatched\n- `3` — Error\n- `4` — DontMatch',
  ),
)

export type MatchStateOptionSchema = v.InferOutput<typeof MatchStateOptionSchema>

export const ManageMatchFilterDtoSchema = v.partial(
  v.strictObject({
    matchStateOption: MatchStateOptionSchema,
    libraryType: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    searchTerm: v.nullable(v.string()),
  }),
)

export type ManageMatchFilterDtoSchema = v.InferOutput<typeof ManageMatchFilterDtoSchema>

export const ManageMatchSeriesDtoSchema = v.partial(
  v.strictObject({
    series: SeriesDtoSchema,
    isMatched: v.boolean(),
    validUntilUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ManageMatchSeriesDtoSchema = v.InferOutput<typeof ManageMatchSeriesDtoSchema>

export const MangaFormatStatCountSchema = v.partial(
  v.strictObject({
    value: MangaFormatSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type MangaFormatStatCountSchema = v.InferOutput<typeof MangaFormatStatCountSchema>

export const MarkChapterReadDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkChapterReadDtoSchema = v.InferOutput<typeof MarkChapterReadDtoSchema>

export const MarkMultipleSeriesAsReadDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkMultipleSeriesAsReadDtoSchema = v.InferOutput<
  typeof MarkMultipleSeriesAsReadDtoSchema
>

export const MarkReadDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkReadDtoSchema = v.InferOutput<typeof MarkReadDtoSchema>

export const MarkVolumeReadDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkVolumeReadDtoSchema = v.InferOutput<typeof MarkVolumeReadDtoSchema>

export const MarkVolumesReadDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    generateReadingSession: v.boolean(),
  }),
)

export type MarkVolumesReadDtoSchema = v.InferOutput<typeof MarkVolumesReadDtoSchema>

export const MatchSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    query: v.nullable(v.string()),
    isStandAlone: v.boolean(),
    provider: MetadataProviderSchema,
  }),
)

export type MatchSeriesDtoSchema = v.InferOutput<typeof MatchSeriesDtoSchema>

export const MatchSeriesInfoDtoSchema = v.partial(
  v.strictObject({
    hasMatch: v.boolean(),
    isLegacy: v.boolean(),
    plusMediaFormat: PlusMediaFormatSchema,
    libraryType: LibraryTypeSchema,
    metadataProvider: MetadataProviderSchema,
    seriesFormat: MangaFormatSchema,
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mangaBakaEditionId: v.nullable(v.string()),
    isStandalone: v.boolean(),
  }),
)

export type MatchSeriesInfoDtoSchema = v.InferOutput<typeof MatchSeriesInfoDtoSchema>

export const MatchSeriesResultDtoSchema = v.partial(
  v.strictObject({
    provider: MetadataProviderSchema,
    matches: v.nullable(v.array(ExternalSeriesMatchDtoSchema)),
  }),
)

export type MatchSeriesResultDtoSchema = v.InferOutput<typeof MatchSeriesResultDtoSchema>

export const MatchedExternalSeriesCountDtoSchema = v.partial(
  v.strictObject({
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    dontMatchCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    notMatchedCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    erroredCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MatchedExternalSeriesCountDtoSchema = v.InferOutput<
  typeof MatchedExternalSeriesCountDtoSchema
>

export const MediaErrorProducerSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — BookService\n- `1` — ArchiveService\n- `2` — Scanner\n- `3` — Kepubify',
  ),
)

export type MediaErrorProducerSchema = v.InferOutput<typeof MediaErrorProducerSchema>

export const MediaErrorDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  extension: v.nullable(v.string()),
  filePath: v.nullable(v.string()),
  details: v.optional(v.nullable(v.string())),
  producer: v.optional(MediaErrorProducerSchema),
  reason: v.optional(MediaErrorReasonSchema),
  seriesId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  seriesName: v.optional(v.nullable(v.string())),
  libraryId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  libraryName: v.optional(v.nullable(v.string())),
  isDismissed: v.optional(v.boolean()),
  lastSeenUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type MediaErrorDtoSchema = v.InferOutput<typeof MediaErrorDtoSchema>

export const MemberDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    email: v.nullable(v.string()),
    isPending: v.boolean(),
    ageRestriction: AgeRestrictionDtoSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastActive: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastActiveUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    libraries: v.nullable(v.array(LibraryDtoSchema)),
    roles: v.nullable(v.array(v.string())),
    identityProvider: IdentityProviderSchema,
  }),
)

export type MemberDtoSchema = v.InferOutput<typeof MemberDtoSchema>

export const MemberInfoDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type MemberInfoDtoSchema = v.InferOutput<typeof MemberInfoDtoSchema>

export const MostReadAuthorsDtoSchema = v.partial(
  v.strictObject({
    authorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorName: v.nullable(v.string()),
    totalChaptersRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    chapters: v.nullable(v.array(AuthorChapterDtoSchema)),
  }),
)

export type MostReadAuthorsDtoSchema = v.InferOutput<typeof MostReadAuthorsDtoSchema>

export const NextExpectedChapterDtoSchema = v.partial(
  v.strictObject({
    chapterNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    volumeNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    expectedDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    title: v.nullable(v.string()),
  }),
)

export type NextExpectedChapterDtoSchema = v.InferOutput<typeof NextExpectedChapterDtoSchema>

export const OAuthUpstreamSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
  ),
)

export type OAuthUpstreamSchema = v.InferOutput<typeof OAuthUpstreamSchema>

export const OidcConfigDtoSchema = v.partial(
  v.strictObject({
    autoLogin: v.boolean(),
    disablePasswordAuthentication: v.boolean(),
    providerName: v.nullable(v.string()),
    authority: v.nullable(v.string()),
    clientId: v.nullable(v.string()),
    secret: v.nullable(v.string()),
    provisionAccounts: v.boolean(),
    requireVerifiedEmail: v.boolean(),
    syncUserSettings: v.boolean(),
    rolesPrefix: v.nullable(v.string()),
    rolesClaim: v.nullable(v.string()),
    customScopes: v.nullable(v.array(v.string())),
    defaultRoles: v.nullable(v.array(v.string())),
    defaultLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    defaultAgeRestriction: AgeRatingSchema,
    defaultIncludeUnknowns: v.boolean(),
    enabled: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type OidcConfigDtoSchema = v.InferOutput<typeof OidcConfigDtoSchema>

export const OidcPublicConfigDtoSchema = v.partial(
  v.strictObject({
    autoLogin: v.boolean(),
    disablePasswordAuthentication: v.boolean(),
    providerName: v.nullable(v.string()),
    enabled: v.boolean(),
  }),
)

export type OidcPublicConfigDtoSchema = v.InferOutput<typeof OidcPublicConfigDtoSchema>

export const PageLayoutModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Cards\n- `1` — List'),
)

export type PageLayoutModeSchema = v.InferOutput<typeof PageLayoutModeSchema>

export const PageSplitOptionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — SplitLeftToRight\n- `1` — SplitRightToLeft\n- `2` — NoSplit\n- `3` — FitSplit',
  ),
)

export type PageSplitOptionSchema = v.InferOutput<typeof PageSplitOptionSchema>

export const ParseBulkRequestDtoSchema = v.partial(
  v.strictObject({ names: v.nullable(v.array(v.string())), libraryType: LibraryTypeSchema }),
)

export type ParseBulkRequestDtoSchema = v.InferOutput<typeof ParseBulkRequestDtoSchema>

export const ParseResultDtoSchema = v.partial(
  v.strictObject({
    seriesName: v.nullable(v.string()),
    seriesYear: v.nullable(v.string()),
    minChapterNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxChapterNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    minVolumeNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxVolumeNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type ParseResultDtoSchema = v.InferOutput<typeof ParseResultDtoSchema>

export const ParseBulkResponseDtoSchema = v.partial(
  v.strictObject({
    results: v.nullable(v.record(v.string(), ParseResultDtoSchema)),
    errors: v.nullable(v.record(v.string(), v.nullable(v.string()))),
    errorCounts: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ParseBulkResponseDtoSchema = v.InferOutput<typeof ParseBulkResponseDtoSchema>

export const PdfRenderResolutionSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `1` — Default\n- `2` — High\n- `3` — Ultra'),
)

export type PdfRenderResolutionSchema = v.InferOutput<typeof PdfRenderResolutionSchema>

export const PdfScrollModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(3)]),
  v.description('Members:\n- `0` — Vertical\n- `1` — Horizontal\n- `3` — Page'),
)

export type PdfScrollModeSchema = v.InferOutput<typeof PdfScrollModeSchema>

export const PdfSpreadModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — None\n- `1` — Odd\n- `2` — Even'),
)

export type PdfSpreadModeSchema = v.InferOutput<typeof PdfSpreadModeSchema>

export const PdfThemeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Dark\n- `1` — Light'),
)

export type PdfThemeSchema = v.InferOutput<typeof PdfThemeSchema>

export const PersonAliasCheckDtoSchema = v.strictObject({
  personId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  alias: v.pipe(v.string(), v.minCodePoints(1)),
})

export type PersonAliasCheckDtoSchema = v.InferOutput<typeof PersonAliasCheckDtoSchema>

export const PersonDtoStatCountSchema = v.partial(
  v.strictObject({
    value: PersonDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PersonDtoStatCountSchema = v.InferOutput<typeof PersonDtoStatCountSchema>

export const PersonFilterFieldSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Members:\n- `1` — Role\n- `2` — Name\n- `3` — SeriesCount\n- `4` — ChapterCount\n- `5` — Library',
  ),
)

export type PersonFilterFieldSchema = v.InferOutput<typeof PersonFilterFieldSchema>

export const PersonFilterStatementDtoSchema = v.partial(
  v.strictObject({
    comparison: FilterComparisonSchema,
    field: PersonFilterFieldSchema,
    value: v.nullable(v.string()),
  }),
)

export type PersonFilterStatementDtoSchema = v.InferOutput<typeof PersonFilterStatementDtoSchema>

export const PersonSortFieldSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description('Members:\n- `1` — Name\n- `2` — SeriesCount\n- `3` — ChapterCount'),
)

export type PersonSortFieldSchema = v.InferOutput<typeof PersonSortFieldSchema>

export const PersonSortOptionDtoSchema = v.partial(
  v.strictObject({ sortField: PersonSortFieldSchema, isAscending: v.boolean() }),
)

export type PersonSortOptionDtoSchema = v.InferOutput<typeof PersonSortOptionDtoSchema>

export const PersonFilterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    statements: v.nullable(v.array(PersonFilterStatementDtoSchema)),
    combination: FilterCombinationSchema,
    sortOptions: PersonSortOptionDtoSchema,
    entityType: FilterEntityTypeSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PersonFilterDtoSchema = v.InferOutput<typeof PersonFilterDtoSchema>

export const PersonMergeDtoSchema = v.strictObject({
  destId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  srcId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type PersonMergeDtoSchema = v.InferOutput<typeof PersonMergeDtoSchema>

export const PersonalToCDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  title: v.nullable(v.string()),
  bookScrollId: v.optional(v.nullable(v.string())),
  selectedText: v.optional(v.nullable(v.string())),
  chapterTitle: v.optional(v.nullable(v.string())),
})

export type PersonalToCDtoSchema = v.InferOutput<typeof PersonalToCDtoSchema>

export const ProfileStatBarDtoSchema = v.partial(
  v.strictObject({
    booksRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    comicsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    authorsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    reviews: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ratings: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProfileStatBarDtoSchema = v.InferOutput<typeof ProfileStatBarDtoSchema>

export const ProgressDtoSchema = v.strictObject({
  volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  pageNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  bookScrollId: v.optional(v.nullable(v.string())),
  koboSpan: v.optional(v.nullable(v.string())),
  lastModifiedUtc: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ProgressDtoSchema = v.InferOutput<typeof ProgressDtoSchema>

export const PromoteCollectionsDtoSchema = v.partial(
  v.strictObject({
    collectionIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    promoted: v.boolean(),
  }),
)

export type PromoteCollectionsDtoSchema = v.InferOutput<typeof PromoteCollectionsDtoSchema>

export const PromoteReadingListsDtoSchema = v.partial(
  v.strictObject({
    readingListIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    promoted: v.boolean(),
  }),
)

export type PromoteReadingListsDtoSchema = v.InferOutput<typeof PromoteReadingListsDtoSchema>

export const PublicationStatusStatCountSchema = v.partial(
  v.strictObject({
    value: PublicationStatusSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PublicationStatusStatCountSchema = v.InferOutput<
  typeof PublicationStatusStatCountSchema
>

export const QueryContextSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(4)]),
  v.description('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard'),
)

export type QueryContextSchema = v.InferOutput<typeof QueryContextSchema>

export const ReadStatusTransitionRuleSchema = v.partial(
  v.strictObject({
    enabled: v.boolean(),
    days: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    transitionStatus: ScrobbleReadStatusSchema,
    excludedPublicationStatus: v.nullable(v.array(PublicationStatusSchema)),
  }),
)

export type ReadStatusTransitionRuleSchema = v.InferOutput<typeof ReadStatusTransitionRuleSchema>

export const ReadTimeByHourDtoSchema = v.partial(
  v.strictObject({
    dataSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    stats: v.nullable(v.array(Int32StatCountSchema)),
  }),
)

export type ReadTimeByHourDtoSchema = v.InferOutput<typeof ReadTimeByHourDtoSchema>

export const ReaderModeSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description(
    'Members:\n- `0` — Left and Right (LeftRight)\n- `1` — Up and Down (UpDown)\n- `2` — Webtoon',
  ),
)

export type ReaderModeSchema = v.InferOutput<typeof ReaderModeSchema>

export const ReadingActivityDataDtoSchema = v.partial(
  v.strictObject({
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTimeUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalWords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryName: v.nullable(v.string()),
    seriesName: v.nullable(v.string()),
    chapterTitle: v.nullable(v.string()),
    clientInfo: ClientInfoDtoSchema,
  }),
)

export type ReadingActivityDataDtoSchema = v.InferOutput<typeof ReadingActivityDataDtoSchema>

export const ReadingActivityGraphEntryDtoSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    totalTimeReadingSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalWords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalChaptersFullyRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type ReadingActivityGraphEntryDtoSchema = v.InferOutput<
  typeof ReadingActivityGraphEntryDtoSchema
>

export const ReadingDirectionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — LeftToRight\n- `1` — RightToLeft'),
)

export type ReadingDirectionSchema = v.InferOutput<typeof ReadingDirectionSchema>

export const ReadingHistoryChapterItemDtoSchema = v.partial(
  v.strictObject({
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
    startTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    durationSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    startPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    endPage: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    completed: v.boolean(),
  }),
)

export type ReadingHistoryChapterItemDtoSchema = v.InferOutput<
  typeof ReadingHistoryChapterItemDtoSchema
>

export const ReadingHistoryItemDtoSchema = v.partial(
  v.strictObject({
    sessionDataIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    sessionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isGeneratedSession: v.boolean(),
    startTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    localDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    seriesFormat: MangaFormatSchema,
    chapters: v.nullable(v.array(ReadingHistoryChapterItemDtoSchema)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryName: v.nullable(v.string()),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    durationSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReadingHistoryItemDtoSchema = v.InferOutput<typeof ReadingHistoryItemDtoSchema>

export const ReadingListTagDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.nullable(v.string()),
  normalizedTitle: v.nullable(v.string()),
})

export type ReadingListTagDtoSchema = v.InferOutput<typeof ReadingListTagDtoSchema>

export const ReadingListDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  title: v.optional(v.nullable(v.string())),
  summary: v.optional(v.nullable(v.string())),
  promoted: v.optional(v.boolean()),
  coverImageLocked: v.optional(v.boolean()),
  itemCount: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  startingYear: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  startingMonth: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  endingYear: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  endingMonth: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  ageRating: AgeRatingSchema,
  ownerUserName: v.optional(v.nullable(v.string())),
  sourcePath: v.optional(v.nullable(v.string())),
  downloadUrl: v.optional(v.nullable(v.string())),
  shaHash: v.optional(v.nullable(v.string())),
  provider: v.optional(ReadingListProviderSchema),
  lastSyncCheckUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  lastSyncedUtc: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  totalItemsAtImport: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  tags: v.optional(v.nullable(v.array(ReadingListTagDtoSchema))),
  canSync: v.optional(v.boolean()),
  hasCoverImage: v.optional(v.boolean()),
})

export type ReadingListDtoSchema = v.InferOutput<typeof ReadingListDtoSchema>

export const ReadingListFilterFieldSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
  ]),
  v.description(
    'Members:\n- `1` — Title\n- `2` — ReleaseYear\n- `3` — ItemCount\n- `4` — Tags\n- `5` — Writer\n- `6` — Artist\n- `7` — Provider\n- `8` — MissingItemCount',
  ),
)

export type ReadingListFilterFieldSchema = v.InferOutput<typeof ReadingListFilterFieldSchema>

export const ReadingListFilterStatementDtoSchema = v.partial(
  v.strictObject({
    comparison: FilterComparisonSchema,
    field: ReadingListFilterFieldSchema,
    value: v.nullable(v.string()),
  }),
)

export type ReadingListFilterStatementDtoSchema = v.InferOutput<
  typeof ReadingListFilterStatementDtoSchema
>

export const ReadingListSortFieldSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description(
    'Members:\n- `1` — Title\n- `2` — ReleaseYearStart\n- `3` — ReleaseYearEnd\n- `4` — ItemCount',
  ),
)

export type ReadingListSortFieldSchema = v.InferOutput<typeof ReadingListSortFieldSchema>

export const ReadingListSortOptionDtoSchema = v.partial(
  v.strictObject({ sortField: ReadingListSortFieldSchema, isAscending: v.boolean() }),
)

export type ReadingListSortOptionDtoSchema = v.InferOutput<typeof ReadingListSortOptionDtoSchema>

export const ReadingListFilterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    statements: v.nullable(v.array(ReadingListFilterStatementDtoSchema)),
    combination: FilterCombinationSchema,
    sortOptions: ReadingListSortOptionDtoSchema,
    entityType: FilterEntityTypeSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReadingListFilterDtoSchema = v.InferOutput<typeof ReadingListFilterDtoSchema>

export const ReadingListInfoDtoSchema = v.partial(
  v.strictObject({
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    isAllEpub: v.boolean(),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type ReadingListInfoDtoSchema = v.InferOutput<typeof ReadingListInfoDtoSchema>

export const ReadingListItemChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    range: v.nullable(v.string()),
    titleName: v.nullable(v.string()),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    summary: v.nullable(v.string()),
    writerName: v.nullable(v.string()),
    writerId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    pencillerName: v.nullable(v.string()),
    pencillerId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ReadingListItemChapterDtoSchema = v.InferOutput<typeof ReadingListItemChapterDtoSchema>

export const ReadingListItemVolumeDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReadingListItemVolumeDtoSchema = v.InferOutput<typeof ReadingListItemVolumeDtoSchema>

export const ReadingListItemDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesName: v.nullable(v.string()),
    seriesSortName: v.nullable(v.string()),
    seriesFormat: MangaFormatSchema,
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    chapterNumber: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    volumeNumber: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    chapterTitleName: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    libraryType: LibraryTypeSchema,
    libraryName: v.nullable(v.string()),
    releaseDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ deprecated: true }),
    ),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastReadingProgressUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fileSize: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ deprecated: true }),
    ),
    summary: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    isSpecial: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    chapter: ReadingListItemChapterDtoSchema,
    volume: ReadingListItemVolumeDtoSchema,
  }),
)

export type ReadingListItemDtoSchema = v.InferOutput<typeof ReadingListItemDtoSchema>

export const ReadingPaceDtoSchema = v.partial(
  v.strictObject({
    hoursRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wordsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    booksRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    comicsRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    daysInRange: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReadingPaceDtoSchema = v.InferOutput<typeof ReadingPaceDtoSchema>

export const ReadingProfileKindSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Default\n- `1` — User\n- `2` — Implicit'),
)

export type ReadingProfileKindSchema = v.InferOutput<typeof ReadingProfileKindSchema>

export const ReadingSessionDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    startTimeUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    endTimeUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isActive: v.boolean(),
    activityData: v.nullable(v.array(ReadingActivityDataDtoSchema)),
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
  }),
)

export type ReadingSessionDtoSchema = v.InferOutput<typeof ReadingSessionDtoSchema>

export const RecommendedSeriesDtoSchema = v.strictObject({
  series: SeriesDtoSchema,
  source: v.optional(RecommendationSourceSchema),
})

export type RecommendedSeriesDtoSchema = v.InferOutput<typeof RecommendedSeriesDtoSchema>

export const RecommendationDtoSchema = v.partial(
  v.strictObject({
    ownedSeries: v.nullable(v.array(RecommendedSeriesDtoSchema)),
    externalSeries: v.nullable(v.array(ExternalSeriesDtoSchema)),
  }),
)

export type RecommendationDtoSchema = v.InferOutput<typeof RecommendationDtoSchema>

export const RefreshSeriesDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    forceUpdate: v.boolean(),
    forceColorscape: v.boolean(),
  }),
)

export type RefreshSeriesDtoSchema = v.InferOutput<typeof RefreshSeriesDtoSchema>

export const RegisterDtoSchema = v.strictObject({
  username: v.pipe(v.string(), v.minCodePoints(1)),
  email: v.optional(v.nullable(v.string())),
  password: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(256)),
})

export type RegisterDtoSchema = v.InferOutput<typeof RegisterDtoSchema>

export const RelatedSeriesDtoSchema = v.partial(
  v.strictObject({
    sourceSeriesId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sequels: v.nullable(v.array(SeriesDtoSchema)),
    prequels: v.nullable(v.array(SeriesDtoSchema)),
    spinOffs: v.nullable(v.array(SeriesDtoSchema)),
    adaptations: v.nullable(v.array(SeriesDtoSchema)),
    sideStories: v.nullable(v.array(SeriesDtoSchema)),
    characters: v.nullable(v.array(SeriesDtoSchema)),
    contains: v.nullable(v.array(SeriesDtoSchema)),
    others: v.nullable(v.array(SeriesDtoSchema)),
    alternativeSettings: v.nullable(v.array(SeriesDtoSchema)),
    alternativeVersions: v.nullable(v.array(SeriesDtoSchema)),
    doujinshis: v.nullable(v.array(SeriesDtoSchema)),
    parent: v.nullable(v.array(SeriesDtoSchema)),
    editions: v.nullable(v.array(SeriesDtoSchema)),
    annuals: v.nullable(v.array(SeriesDtoSchema)),
    cameos: v.nullable(v.array(SeriesDtoSchema)),
  }),
)

export type RelatedSeriesDtoSchema = v.InferOutput<typeof RelatedSeriesDtoSchema>

export const RemapRuleDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    normalizedCblSeriesName: v.nullable(v.string()),
    cblSeriesName: v.nullable(v.string()),
    cblVolume: v.nullable(v.string()),
    cblNumber: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    volumeNumber: v.nullable(v.string()),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    kind: CblRemapRuleKindSchema,
    chapterRange: v.nullable(v.string()),
    chapterTitleName: v.nullable(v.string()),
    chapterIsSpecial: v.boolean(),
    libraryType: LibraryTypeSchema,
    seriesNameAtMapping: v.nullable(v.string()),
    appUserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isGlobal: v.boolean(),
    createdByUserName: v.nullable(v.string()),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type RemapRuleDtoSchema = v.InferOutput<typeof RemapRuleDtoSchema>

export const RemoveBookmarkForSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type RemoveBookmarkForSeriesDtoSchema = v.InferOutput<
  typeof RemoveBookmarkForSeriesDtoSchema
>

export const RenewKavitaPlusLicenseDtoSchema = v.strictObject({
  email: v.pipe(v.string(), v.email(), v.minCodePoints(1)),
  billingInterval: KavitaPlusBillingIntervalSchema,
})

export type RenewKavitaPlusLicenseDtoSchema = v.InferOutput<typeof RenewKavitaPlusLicenseDtoSchema>

export const RereadChapterDtoSchema = v.partial(
  v.strictObject({
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
    format: MangaFormatSchema,
  }),
)

export type RereadChapterDtoSchema = v.InferOutput<typeof RereadChapterDtoSchema>

export const RereadDtoSchema = v.strictObject({
  shouldPrompt: v.boolean(),
  timePrompt: v.optional(v.boolean()),
  fullReread: v.optional(v.boolean()),
  daysSinceLastRead: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  chapterOnContinue: v.optional(RereadChapterDtoSchema),
  chapterOnReread: v.optional(RereadChapterDtoSchema),
})

export type RereadDtoSchema = v.InferOutput<typeof RereadDtoSchema>

export const ResetPasswordDtoSchema = v.strictObject({
  userName: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(256)),
  oldPassword: v.optional(v.nullable(v.string())),
})

export type ResetPasswordDtoSchema = v.InferOutput<typeof ResetPasswordDtoSchema>

export const ReviewScrobbleTargetSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2)]),
  v.description('Members:\n- `0` — Private\n- `1` — Friends\n- `2` — Public'),
)

export type ReviewScrobbleTargetSchema = v.InferOutput<typeof ReviewScrobbleTargetSchema>

export const RotateAuthKeyRequestDtoSchema = v.strictObject({
  keyLength: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(8),
    v.maxValue(32),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  expiresUtc: v.optional(v.nullable(v.string())),
})

export type RotateAuthKeyRequestDtoSchema = v.InferOutput<typeof RotateAuthKeyRequestDtoSchema>

export const RunMetadataMappingsRequestDtoSchema = v.partial(
  v.strictObject({
    allLibraries: v.boolean(),
    includedLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    excludedLibraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type RunMetadataMappingsRequestDtoSchema = v.InferOutput<
  typeof RunMetadataMappingsRequestDtoSchema
>

export const ScalingOptionSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Members:\n- `0` — FitToHeight\n- `1` — FitToWidth\n- `2` — Original\n- `3` — Automatic',
  ),
)

export type ScalingOptionSchema = v.InferOutput<typeof ScalingOptionSchema>

export const ScanFolderDtoSchema = v.partial(
  v.strictObject({
    apiKey: v.nullable(v.string()),
    folderPath: v.nullable(v.string()),
    abortOnNoSeriesMatch: v.boolean(),
  }),
)

export type ScanFolderDtoSchema = v.InferOutput<typeof ScanFolderDtoSchema>

export const ScrobbleErrorDtoSchema = v.partial(
  v.strictObject({
    comment: v.nullable(v.string()),
    details: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ScrobbleErrorDtoSchema = v.InferOutput<typeof ScrobbleErrorDtoSchema>

export const ScrobbleEventDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    seriesName: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isProcessed: v.boolean(),
    volumeNumber: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    chapterNumber: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    rating: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    readStatus: ScrobbleReadStatusSchema,
    scrobbleEventType: ScrobbleEventTypeSchema,
    scrobbleProvider: ScrobbleProviderSchema,
    isErrored: v.boolean(),
    errorDetails: v.nullable(v.string()),
  }),
)

export type ScrobbleEventDtoSchema = v.InferOutput<typeof ScrobbleEventDtoSchema>

export const ScrobbleEventSortFieldSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
  ]),
  v.description(
    'Members:\n- `0` — None\n- `1` — Created\n- `2` — LastModified\n- `3` — Type\n- `4` — Series\n- `5` — IsProcessed\n- `6` — ScrobbleEventFilter',
  ),
)

export type ScrobbleEventSortFieldSchema = v.InferOutput<typeof ScrobbleEventSortFieldSchema>

export const ScrobbleEventFilterSchema = v.partial(
  v.strictObject({
    field: ScrobbleEventSortFieldSchema,
    isDescending: v.boolean(),
    query: v.nullable(v.string()),
    includeReviews: v.boolean(),
  }),
)

export type ScrobbleEventFilterSchema = v.InferOutput<typeof ScrobbleEventFilterSchema>

export const ScrobbleHoldDtoSchema = v.partial(
  v.strictObject({
    seriesName: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ScrobbleHoldDtoSchema = v.InferOutput<typeof ScrobbleHoldDtoSchema>

export const ScrobbleProviderSettingsDtoSchema = v.partial(
  v.strictObject({
    progressScrobbling: v.boolean(),
    wantToReadSync: v.boolean(),
    ratingScrobbling: v.boolean(),
    reviewsScrobbling: v.boolean(),
    reviewScrobbleTarget: ReviewScrobbleTargetSchema,
    allLibraries: v.boolean(),
    libraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    highestAgeRating: AgeRatingSchema,
    inactiveSeriesRule: ReadStatusTransitionRuleSchema,
    droppedSeriesRule: ReadStatusTransitionRuleSchema,
  }),
)

export type ScrobbleProviderSettingsDtoSchema = v.InferOutput<
  typeof ScrobbleProviderSettingsDtoSchema
>

export const ScrobbleProviderDtoSchema = v.partial(
  v.strictObject({
    provider: ScrobbleProviderSchema,
    userName: v.nullable(v.string()),
    authenticationToken: v.nullable(v.string()),
    refreshToken: v.nullable(v.string()),
    validUntilUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastSyncedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hasRunScrobbleEventGeneration: v.boolean(),
    scrobbleEventGenerationRan: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    settings: ScrobbleProviderSettingsDtoSchema,
  }),
)

export type ScrobbleProviderDtoSchema = v.InferOutput<typeof ScrobbleProviderDtoSchema>

export const SearchResultDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    originalName: v.nullable(v.string()),
    sortName: v.nullable(v.string()),
    localizedName: v.nullable(v.string()),
    format: MangaFormatSchema,
    libraryName: v.nullable(v.string()),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SearchResultDtoSchema = v.InferOutput<typeof SearchResultDtoSchema>

export const SearchResultGroupDtoSchema = v.partial(
  v.strictObject({
    libraries: v.nullable(v.array(LibraryDtoSchema)),
    series: v.nullable(v.array(SearchResultDtoSchema)),
    collections: v.nullable(v.array(AppUserCollectionDtoSchema)),
    readingLists: v.nullable(v.array(ReadingListDtoSchema)),
    persons: v.nullable(v.array(PersonDtoSchema)),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    files: v.nullable(v.array(MangaFileDtoSchema)),
    chapters: v.nullable(v.array(ChapterDtoSchema)),
    bookmarks: v.nullable(v.array(BookmarkSearchResultDtoSchema)),
    annotations: v.nullable(v.array(AnnotationDtoSchema)),
  }),
)

export type SearchResultGroupDtoSchema = v.InferOutput<typeof SearchResultGroupDtoSchema>

export const SendSeriesToEmailDeviceDtoSchema = v.partial(
  v.strictObject({
    deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SendSeriesToEmailDeviceDtoSchema = v.InferOutput<
  typeof SendSeriesToEmailDeviceDtoSchema
>

export const SendToEmailDeviceDtoSchema = v.partial(
  v.strictObject({
    deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type SendToEmailDeviceDtoSchema = v.InferOutput<typeof SendToEmailDeviceDtoSchema>

export const SeriesByIdsDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type SeriesByIdsDtoSchema = v.InferOutput<typeof SeriesByIdsDtoSchema>

export const VolumeDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    name: v.nullable(v.string()),
    number: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastModified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapters: v.nullable(v.array(ChapterDtoSchema)),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    coverImageLocked: v.boolean(),
    hasCoverImage: v.boolean(),
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type VolumeDtoSchema = v.InferOutput<typeof VolumeDtoSchema>

export const SeriesDetailDtoSchema = v.partial(
  v.strictObject({
    specials: v.nullable(v.array(ChapterDtoSchema)),
    chapters: v.nullable(v.array(ChapterDtoSchema)),
    volumes: v.nullable(v.array(VolumeDtoSchema)),
    storylineChapters: v.nullable(v.array(ChapterDtoSchema)),
    libraryType: LibraryTypeSchema,
    unreadCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesDetailDtoSchema = v.InferOutput<typeof SeriesDetailDtoSchema>

export const SeriesDetailPlusDtoSchema = v.partial(
  v.strictObject({
    recommendations: RecommendationDtoSchema,
    reviews: v.nullable(v.array(UserReviewDtoSchema)),
    ratings: v.nullable(v.array(RatingDtoSchema)),
    series: ExternalSeriesDetailDtoSchema,
  }),
)

export type SeriesDetailPlusDtoSchema = v.InferOutput<typeof SeriesDetailPlusDtoSchema>

export const SeriesDtoStatCountSchema = v.partial(
  v.strictObject({
    value: SeriesDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SeriesDtoStatCountSchema = v.InferOutput<typeof SeriesDtoStatCountSchema>

export const SeriesFilterFieldSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
    v.literal(16),
    v.literal(17),
    v.literal(18),
    v.literal(19),
    v.literal(20),
    v.literal(21),
    v.literal(22),
    v.literal(23),
    v.literal(24),
    v.literal(25),
    v.literal(26),
    v.literal(27),
    v.literal(28),
    v.literal(29),
    v.literal(30),
    v.literal(31),
    v.literal(32),
    v.literal(33),
    v.literal(34),
  ]),
  v.description(
    'Members:\n- `0` — Summary\n- `1` — SeriesName\n- `2` — PublicationStatus\n- `3` — Languages\n- `4` — AgeRating\n- `5` — UserRating\n- `6` — Tags\n- `7` — CollectionTags\n- `8` — Translators\n- `9` — Characters\n- `10` — Publisher\n- `11` — Editor\n- `12` — CoverArtist\n- `13` — Letterer\n- `14` — Colorist\n- `15` — Inker\n- `16` — Penciller\n- `17` — Writers\n- `18` — Genres\n- `19` — Libraries\n- `20` — ReadProgress\n- `21` — Formats\n- `22` — ReleaseYear\n- `23` — ReadTime\n- `24` — Path\n- `25` — FilePath\n- `26` — WantToRead\n- `27` — ReadingDate\n- `28` — AverageRating\n- `29` — Imprint\n- `30` — Team\n- `31` — Location\n- `32` — ReadLast\n- `33` — FileSize\n- `34` — CollapseSeriesRelationships',
  ),
)

export type SeriesFilterFieldSchema = v.InferOutput<typeof SeriesFilterFieldSchema>

export const SeriesFilterStatementDtoSchema = v.partial(
  v.strictObject({
    comparison: FilterComparisonSchema,
    field: SeriesFilterFieldSchema,
    value: v.nullable(v.string()),
  }),
)

export type SeriesFilterStatementDtoSchema = v.InferOutput<typeof SeriesFilterStatementDtoSchema>

export const SeriesSortFieldSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(10),
    v.literal(11),
  ]),
  v.description(
    'Members:\n- `1` — SortName\n- `2` — CreatedDate\n- `3` — LastModifiedDate\n- `4` — LastChapterAdded\n- `5` — TimeToRead\n- `6` — ReleaseYear\n- `7` — ReadProgress\n- `8` — AverageRating\n- `9` — Random\n- `10` — UserRating\n- `11` — UnreadChapterCount',
  ),
)

export type SeriesSortFieldSchema = v.InferOutput<typeof SeriesSortFieldSchema>

export const SeriesSortOptionDtoSchema = v.partial(
  v.strictObject({ sortField: SeriesSortFieldSchema, isAscending: v.boolean() }),
)

export type SeriesSortOptionDtoSchema = v.InferOutput<typeof SeriesSortOptionDtoSchema>

export const SeriesFilterV2DtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    statements: v.nullable(v.array(SeriesFilterStatementDtoSchema)),
    combination: FilterCombinationSchema,
    sortOptions: SeriesSortOptionDtoSchema,
    entityType: FilterEntityTypeSchema,
    limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesFilterV2DtoSchema = v.InferOutput<typeof SeriesFilterV2DtoSchema>

export const SeriesMetadataDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    summary: v.nullable(v.string()),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    ageRating: AgeRatingSchema,
    releaseYear: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    language: v.nullable(v.string()),
    maxCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    publicationStatus: PublicationStatusSchema,
    webLinks: v.nullable(v.string()),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    ageRatingLocked: v.boolean(),
    publicationStatusLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    releaseYearLocked: v.boolean(),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeriesMetadataDtoSchema = v.InferOutput<typeof SeriesMetadataDtoSchema>

export const ServerInfoSlimDtoSchema = v.strictObject({
  installId: v.nullable(v.string()),
  isDocker: v.optional(v.boolean()),
  kavitaVersion: v.nullable(v.string()),
  firstInstallDate: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  firstInstallVersion: v.optional(v.nullable(v.string())),
})

export type ServerInfoSlimDtoSchema = v.InferOutput<typeof ServerInfoSlimDtoSchema>

export const SmtpConfigDtoSchema = v.partial(
  v.strictObject({
    senderAddress: v.nullable(v.string()),
    senderDisplayName: v.nullable(v.string()),
    userName: v.nullable(v.string()),
    password: v.nullable(v.string()),
    host: v.nullable(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableSsl: v.boolean(),
    sizeLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    customizedTemplates: v.boolean(),
  }),
)

export type SmtpConfigDtoSchema = v.InferOutput<typeof SmtpConfigDtoSchema>

export const ServerSettingDtoSchema = v.partial(
  v.strictObject({
    cacheDirectory: v.nullable(v.string()),
    taskScan: v.nullable(v.string()),
    taskBackup: v.nullable(v.string()),
    taskCleanup: v.nullable(v.string()),
    taskCblSync: v.nullable(v.string()),
    taskCompositeCovers: v.nullable(v.string()),
    loggingLevel: v.nullable(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ipAddresses: v.nullable(v.string()),
    allowStatCollection: v.boolean(),
    enableOpds: v.boolean(),
    baseUrl: v.nullable(v.string()),
    bookmarksDirectory: v.nullable(v.string()),
    installVersion: v.nullable(v.string()),
    installId: v.nullable(v.string()),
    encodeMediaAs: EncodeFormatSchema,
    totalBackups: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    enableFolderWatching: v.boolean(),
    totalLogs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hostName: v.nullable(v.string()),
    cacheSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    onDeckProgressDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    onDeckUpdateDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    coverImageSize: CoverImageSizeSchema,
    pdfRenderResolution: PdfRenderResolutionSchema,
    smtpConfig: SmtpConfigDtoSchema,
    oidcConfig: OidcConfigDtoSchema,
    enableKobo: v.boolean(),
    enableKepubify: v.boolean(),
    firstInstallDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    firstInstallVersion: v.nullable(v.string()),
    statsApiHits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ServerSettingDtoSchema = v.InferOutput<typeof ServerSettingDtoSchema>

export const ServerStatisticsDtoSchema = v.partial(
  v.strictObject({
    chapterCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    volumeCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    seriesCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalFiles: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalSize: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalGenres: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalTags: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPeople: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalReadingTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ServerStatisticsDtoSchema = v.InferOutput<typeof ServerStatisticsDtoSchema>

export const SideNavStreamTypeSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
  ]),
  v.description(
    'Members:\n- `1` — Collections\n- `2` — ReadingLists\n- `3` — Bookmarks\n- `4` — Library\n- `5` — SmartFilter\n- `6` — ExternalSource\n- `7` — AllSeries\n- `8` — WantToRead\n- `9` — BrowsePeople',
  ),
)

export type SideNavStreamTypeSchema = v.InferOutput<typeof SideNavStreamTypeSchema>

export const SideNavStreamDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  isProvided: v.optional(v.boolean()),
  order: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  smartFilterEncoded: v.optional(v.nullable(v.string())),
  smartFilterId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  externalSourceId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  externalSource: v.optional(ExternalSourceDtoSchema),
  streamType: v.optional(SideNavStreamTypeSchema),
  visible: v.optional(v.boolean()),
  libraryId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  library: v.optional(LibraryDtoSchema),
  entityType: v.optional(FilterEntityTypeSchema),
})

export type SideNavStreamDtoSchema = v.InferOutput<typeof SideNavStreamDtoSchema>

export const ThemeProviderSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('Members:\n- `1` — System\n- `2` — Custom'),
)

export type ThemeProviderSchema = v.InferOutput<typeof ThemeProviderSchema>

export const SiteThemeDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  normalizedName: v.nullable(v.string()),
  fileName: v.nullable(v.string()),
  isDefault: v.optional(v.boolean()),
  provider: v.optional(ThemeProviderSchema),
  previewUrls: v.optional(v.nullable(v.array(v.string()))),
  description: v.optional(v.nullable(v.string())),
  author: v.optional(v.nullable(v.string())),
  compatibleVersion: v.optional(v.nullable(v.string())),
  selector: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true }))),
})

export type SiteThemeDtoSchema = v.InferOutput<typeof SiteThemeDtoSchema>

export const SmartFilterDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.nullable(v.string()),
  filter: v.nullable(v.string()),
  entityType: FilterEntityTypeSchema,
})

export type SmartFilterDtoSchema = v.InferOutput<typeof SmartFilterDtoSchema>

export const StatBucketDtoSchema = v.partial(
  v.strictObject({
    rangeStart: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rangeEnd: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    percentage: v.number(),
  }),
)

export type StatBucketDtoSchema = v.InferOutput<typeof StatBucketDtoSchema>

export const SpreadStatsDtoSchema = v.partial(
  v.strictObject({
    buckets: v.nullable(v.array(StatBucketDtoSchema)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SpreadStatsDtoSchema = v.InferOutput<typeof SpreadStatsDtoSchema>

export const StandaloneChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    range: v.nullable(v.string()),
    number: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    title: v.nullable(v.string()),
    files: v.nullable(v.array(MangaFileDtoSchema)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalReads: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastReadingProgressUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastReadingProgress: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    coverImageLocked: v.boolean(),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    titleName: v.nullable(v.string()),
    summary: v.nullable(v.string()),
    ageRating: AgeRatingSchema,
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    webLinks: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    publicationStatus: PublicationStatusSchema,
    language: v.nullable(v.string()),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    ageRatingLocked: v.boolean(),
    publicationStatusLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    releaseDateLocked: v.boolean(),
    titleNameLocked: v.boolean(),
    sortOrderLocked: v.boolean(),
    hasCoverImage: v.boolean(),
    format: MangaFormatSchema,
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    libraryType: LibraryTypeSchema,
    volumeTitle: v.nullable(v.string()),
  }),
)

export type StandaloneChapterDtoSchema = v.InferOutput<typeof StandaloneChapterDtoSchema>

export const StringStatCountSchema = v.partial(
  v.strictObject({
    value: v.nullable(v.string()),
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type StringStatCountSchema = v.InferOutput<typeof StringStatCountSchema>

export const StringBreakDownDtoSchema = v.partial(
  v.strictObject({
    data: v.nullable(v.array(StringStatCountSchema)),
    total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalOptions: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    missing: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type StringBreakDownDtoSchema = v.InferOutput<typeof StringBreakDownDtoSchema>

export const TachiyomiChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    range: v.nullable(v.string()),
    minNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    maxNumber: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSpecial: v.boolean(),
    title: v.nullable(v.string()),
    files: v.nullable(v.array(MangaFileDtoSchema)),
    pagesRead: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalReads: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastReadingProgressUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastReadingProgress: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    coverImageLocked: v.boolean(),
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastModifiedUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    titleName: v.nullable(v.string()),
    summary: v.nullable(v.string()),
    ageRating: AgeRatingSchema,
    wordCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    volumeTitle: v.nullable(v.string()),
    minHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    maxHoursToRead: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    avgHoursToRead: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    webLinks: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    publicationStatus: PublicationStatusSchema,
    language: v.nullable(v.string()),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    ageRatingLocked: v.boolean(),
    publicationStatusLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    releaseDateLocked: v.boolean(),
    titleNameLocked: v.boolean(),
    sortOrderLocked: v.boolean(),
    hasCoverImage: v.boolean(),
    format: MangaFormatSchema,
    aniListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    malId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hardcoverId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metronId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cbrId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    number: v.nullable(v.string()),
  }),
)

export type TachiyomiChapterDtoSchema = v.InferOutput<typeof TachiyomiChapterDtoSchema>

export const TagDtoStatCountSchema = v.partial(
  v.strictObject({
    value: TagDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type TagDtoStatCountSchema = v.InferOutput<typeof TagDtoStatCountSchema>

export const TokenRequestDtoSchema = v.partial(
  v.strictObject({ token: v.nullable(v.string()), refreshToken: v.nullable(v.string()) }),
)

export type TokenRequestDtoSchema = v.InferOutput<typeof TokenRequestDtoSchema>

export const TokenValidityInfoDtoSchema = v.partial(
  v.strictObject({
    provider: ScrobbleProviderSchema,
    validUntilUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TokenValidityInfoDtoSchema = v.InferOutput<typeof TokenValidityInfoDtoSchema>

export const TopReadDtoSchema = v.partial(
  v.strictObject({
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    comicsTime: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    booksTime: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    mangaTime: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type TopReadDtoSchema = v.InferOutput<typeof TopReadDtoSchema>

export const UndoKoboRemoveBookDtoSchema = v.partial(
  v.strictObject({
    syncPointId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    undoBookIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UndoKoboRemoveBookDtoSchema = v.InferOutput<typeof UndoKoboRemoveBookDtoSchema>

export const UpdateAgeRestrictionDtoSchema = v.strictObject({
  ageRating: AgeRatingSchema,
  includeUnknowns: v.boolean(),
})

export type UpdateAgeRestrictionDtoSchema = v.InferOutput<typeof UpdateAgeRestrictionDtoSchema>

export const UpdateChapterDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    summary: v.nullable(v.string()),
    genres: v.nullable(v.array(GenreTagDtoSchema)),
    tags: v.nullable(v.array(TagDtoSchema)),
    writers: v.nullable(v.array(PersonDtoSchema)),
    coverArtists: v.nullable(v.array(PersonDtoSchema)),
    publishers: v.nullable(v.array(PersonDtoSchema)),
    characters: v.nullable(v.array(PersonDtoSchema)),
    pencillers: v.nullable(v.array(PersonDtoSchema)),
    inkers: v.nullable(v.array(PersonDtoSchema)),
    imprints: v.nullable(v.array(PersonDtoSchema)),
    colorists: v.nullable(v.array(PersonDtoSchema)),
    letterers: v.nullable(v.array(PersonDtoSchema)),
    editors: v.nullable(v.array(PersonDtoSchema)),
    translators: v.nullable(v.array(PersonDtoSchema)),
    teams: v.nullable(v.array(PersonDtoSchema)),
    locations: v.nullable(v.array(PersonDtoSchema)),
    ageRating: AgeRatingSchema,
    language: v.nullable(v.string()),
    ageRatingLocked: v.boolean(),
    titleNameLocked: v.boolean(),
    genresLocked: v.boolean(),
    tagsLocked: v.boolean(),
    writerLocked: v.boolean(),
    characterLocked: v.boolean(),
    coloristLocked: v.boolean(),
    editorLocked: v.boolean(),
    inkerLocked: v.boolean(),
    imprintLocked: v.boolean(),
    lettererLocked: v.boolean(),
    pencillerLocked: v.boolean(),
    publisherLocked: v.boolean(),
    translatorLocked: v.boolean(),
    teamLocked: v.boolean(),
    locationLocked: v.boolean(),
    coverArtistLocked: v.boolean(),
    languageLocked: v.boolean(),
    summaryLocked: v.boolean(),
    isbnLocked: v.boolean(),
    releaseDateLocked: v.boolean(),
    sortOrder: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    sortOrderLocked: v.boolean(),
    webLinks: v.nullable(v.string()),
    isbn: v.nullable(v.string()),
    releaseDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    titleName: v.nullable(v.string()),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metronId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type UpdateChapterDtoSchema = v.InferOutput<typeof UpdateChapterDtoSchema>

export const UpdateClientDeviceNameDtoSchema = v.partial(
  v.strictObject({
    deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type UpdateClientDeviceNameDtoSchema = v.InferOutput<typeof UpdateClientDeviceNameDtoSchema>

export const UpdateDefaultThemeDtoSchema = v.partial(
  v.strictObject({
    themeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UpdateDefaultThemeDtoSchema = v.InferOutput<typeof UpdateDefaultThemeDtoSchema>

export const UpdateEmailDeviceDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  platform: EmailDevicePlatformSchema,
  emailAddress: v.pipe(v.string(), v.minCodePoints(1)),
})

export type UpdateEmailDeviceDtoSchema = v.InferOutput<typeof UpdateEmailDeviceDtoSchema>

export const UpdateEmailDtoSchema = v.partial(
  v.strictObject({ email: v.nullable(v.string()), password: v.nullable(v.string()) }),
)

export type UpdateEmailDtoSchema = v.InferOutput<typeof UpdateEmailDtoSchema>

export const UpdateKepubifyDtoSchema = v.partial(v.strictObject({ enabled: v.boolean() }))

export type UpdateKepubifyDtoSchema = v.InferOutput<typeof UpdateKepubifyDtoSchema>

export const UpdateLibraryDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  type: LibraryTypeSchema,
  folders: v.array(v.string()),
  folderWatchMode: v.optional(FolderWatchModeSchema),
  includeInDashboard: v.boolean(),
  includeInSearch: v.boolean(),
  manageCollections: v.boolean(),
  manageReadingLists: v.boolean(),
  allowScrobbling: v.boolean(),
  allowMetadataMatching: v.boolean(),
  enableMetadata: v.boolean(),
  removePrefixForSortName: v.boolean(),
  inheritWebLinksFromFirstChapter: v.boolean(),
  defaultLanguage: v.optional(v.nullable(v.string())),
  metadataProvider: v.optional(MetadataProviderSchema),
  fileGroupTypes: v.array(FileTypeGroupSchema),
  excludePatterns: v.array(v.string()),
})

export type UpdateLibraryDtoSchema = v.InferOutput<typeof UpdateLibraryDtoSchema>

export const UpdateLibraryForUserDtoSchema = v.strictObject({
  username: v.nullable(v.string()),
  selectedLibraries: v.nullable(v.array(LibraryDtoSchema)),
})

export type UpdateLibraryForUserDtoSchema = v.InferOutput<typeof UpdateLibraryForUserDtoSchema>

export const UpdateLicenseDtoSchema = v.strictObject({
  license: v.nullable(v.string()),
  email: v.nullable(v.string()),
  discordId: v.optional(v.nullable(v.string())),
})

export type UpdateLicenseDtoSchema = v.InferOutput<typeof UpdateLicenseDtoSchema>

export const UpdateNotificationDtoSchema = v.strictObject({
  currentVersion: v.nullable(v.string()),
  updateVersion: v.nullable(v.string()),
  updateBody: v.nullable(v.string()),
  updateTitle: v.nullable(v.string()),
  updateUrl: v.nullable(v.string()),
  isDocker: v.optional(v.boolean()),
  isPrerelease: v.optional(v.boolean()),
  publishDate: v.nullable(v.string()),
  isOnNightlyInRelease: v.optional(v.boolean()),
  isReleaseNewer: v.optional(v.boolean()),
  isReleaseEqual: v.optional(v.boolean()),
  added: v.optional(v.nullable(v.array(v.string()))),
  removed: v.optional(v.nullable(v.array(v.string()))),
  changed: v.optional(v.nullable(v.array(v.string()))),
  fixed: v.optional(v.nullable(v.array(v.string()))),
  theme: v.optional(v.nullable(v.array(v.string()))),
  developer: v.optional(v.nullable(v.array(v.string()))),
  api: v.optional(v.nullable(v.array(v.string()))),
  featureRequests: v.optional(v.nullable(v.array(v.string()))),
  knownIssues: v.optional(v.nullable(v.array(v.string()))),
  blogPart: v.optional(v.nullable(v.string())),
})

export type UpdateNotificationDtoSchema = v.InferOutput<typeof UpdateNotificationDtoSchema>

export const UpdatePersonDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  coverImageLocked: v.boolean(),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  aliases: v.optional(v.nullable(v.array(v.string()))),
  description: v.optional(v.nullable(v.string())),
  aniListId: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  malId: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  hardcoverId: v.optional(v.nullable(v.string())),
  asin: v.optional(v.nullable(v.string())),
})

export type UpdatePersonDtoSchema = v.InferOutput<typeof UpdatePersonDtoSchema>

export const UpdateRatingDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    userRating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type UpdateRatingDtoSchema = v.InferOutput<typeof UpdateRatingDtoSchema>

export const UpdateReadingListByChapterDtoSchema = v.partial(
  v.strictObject({
    chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UpdateReadingListByChapterDtoSchema = v.InferOutput<
  typeof UpdateReadingListByChapterDtoSchema
>

export const UpdateReadingListByMultipleDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    volumeIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    chapterIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateReadingListByMultipleDtoSchema = v.InferOutput<
  typeof UpdateReadingListByMultipleDtoSchema
>

export const UpdateReadingListByMultipleSeriesDtoSchema = v.partial(
  v.strictObject({
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateReadingListByMultipleSeriesDtoSchema = v.InferOutput<
  typeof UpdateReadingListByMultipleSeriesDtoSchema
>

export const UpdateReadingListBySeriesDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UpdateReadingListBySeriesDtoSchema = v.InferOutput<
  typeof UpdateReadingListBySeriesDtoSchema
>

export const UpdateReadingListByVolumeDtoSchema = v.partial(
  v.strictObject({
    volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UpdateReadingListByVolumeDtoSchema = v.InferOutput<
  typeof UpdateReadingListByVolumeDtoSchema
>

export const UpdateReadingListDtoSchema = v.strictObject({
  readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  title: v.optional(v.nullable(v.string())),
  summary: v.optional(v.nullable(v.string())),
  promoted: v.optional(v.boolean()),
  coverImageLocked: v.optional(v.boolean()),
  startingMonth: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  startingYear: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  endingMonth: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  endingYear: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  tags: v.optional(v.nullable(v.array(v.string()))),
})

export type UpdateReadingListDtoSchema = v.InferOutput<typeof UpdateReadingListDtoSchema>

export const UpdateReadingListPositionSchema = v.strictObject({
  readingListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  readingListItemId: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  fromPosition: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  toPosition: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type UpdateReadingListPositionSchema = v.InferOutput<typeof UpdateReadingListPositionSchema>

export const UpdateRelatedSeriesDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    adaptations: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    characters: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    contains: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    others: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    prequels: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    sequels: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    sideStories: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    spinOffs: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    alternativeSettings: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    alternativeVersions: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    doujinshis: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    editions: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    annuals: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    cameos: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateRelatedSeriesDtoSchema = v.InferOutput<typeof UpdateRelatedSeriesDtoSchema>

export const UpdateRemapRuleDtoSchema = v.partial(
  v.strictObject({
    cblSeriesName: v.nullable(v.string()),
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    volumeId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cblVolume: v.nullable(v.string()),
    cblNumber: v.nullable(v.string()),
  }),
)

export type UpdateRemapRuleDtoSchema = v.InferOutput<typeof UpdateRemapRuleDtoSchema>

export const UpdateScrobbleProviderDtoSchema = v.strictObject({
  provider: ScrobbleProviderSchema,
  userName: v.optional(v.nullable(v.string())),
  authenticationToken: v.optional(v.nullable(v.string())),
  refreshToken: v.optional(v.nullable(v.string())),
})

export type UpdateScrobbleProviderDtoSchema = v.InferOutput<typeof UpdateScrobbleProviderDtoSchema>

export const UpdateSeriesDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    localizedName: v.nullable(v.string()),
    sortName: v.nullable(v.string()),
    coverImageLocked: v.boolean(),
    nameLocked: v.boolean(),
    sortNameLocked: v.boolean(),
    localizedNameLocked: v.boolean(),
    metadataProviderOverride: MetadataProviderSchema,
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metronId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type UpdateSeriesDtoSchema = v.InferOutput<typeof UpdateSeriesDtoSchema>

export const UpdateSeriesForTagDtoSchema = v.partial(
  v.strictObject({
    tag: AppUserCollectionDtoSchema,
    seriesIdsToRemove: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateSeriesForTagDtoSchema = v.InferOutput<typeof UpdateSeriesForTagDtoSchema>

export const UpdateSeriesMetadataDtoSchema = v.partial(
  v.strictObject({ seriesMetadata: SeriesMetadataDtoSchema }),
)

export type UpdateSeriesMetadataDtoSchema = v.InferOutput<typeof UpdateSeriesMetadataDtoSchema>

export const UpdateStreamPositionDtoSchema = v.partial(
  v.strictObject({
    streamName: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fromPosition: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    toPosition: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    positionIncludesInvisible: v.boolean(),
  }),
)

export type UpdateStreamPositionDtoSchema = v.InferOutput<typeof UpdateStreamPositionDtoSchema>

export const UpdateUserDtoSchema = v.partial(
  v.strictObject({
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    roles: v.nullable(v.array(v.string())),
    libraries: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    ageRestriction: AgeRestrictionDtoSchema,
    email: v.nullable(v.string()),
    identityProvider: IdentityProviderSchema,
  }),
)

export type UpdateUserDtoSchema = v.InferOutput<typeof UpdateUserDtoSchema>

export const UpdateUserReviewDtoSchema = v.partial(
  v.strictObject({
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    body: v.nullable(v.string()),
  }),
)

export type UpdateUserReviewDtoSchema = v.InferOutput<typeof UpdateUserReviewDtoSchema>

export const UpdateUsernameRequestDtoSchema = v.strictObject({ username: v.nullable(v.string()) })

export type UpdateUsernameRequestDtoSchema = v.InferOutput<typeof UpdateUsernameRequestDtoSchema>

export const UpdateVolumeDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    aniListId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    malId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    hardcoverId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metronId: v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    comicVineId: v.nullable(v.string()),
    mangaBakaId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cbrId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type UpdateVolumeDtoSchema = v.InferOutput<typeof UpdateVolumeDtoSchema>

export const UpdateWantToReadDtoSchema = v.partial(
  v.strictObject({
    seriesIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  }),
)

export type UpdateWantToReadDtoSchema = v.InferOutput<typeof UpdateWantToReadDtoSchema>

export const UploadCoverFileDtoSchema = v.strictObject({
  id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  url: v.optional(v.nullable(v.string())),
  fileName: v.optional(v.nullable(v.string())),
  lockCover: v.optional(v.boolean()),
})

export type UploadCoverFileDtoSchema = v.InferOutput<typeof UploadCoverFileDtoSchema>

export const UploadUrlDtoSchema = v.strictObject({ url: v.pipe(v.string(), v.minCodePoints(1)) })

export type UploadUrlDtoSchema = v.InferOutput<typeof UploadUrlDtoSchema>

export const UserPreferencesDtoSchema = v.strictObject({
  theme: SiteThemeDtoSchema,
  globalPageLayoutMode: v.optional(PageLayoutModeSchema),
  blurUnreadSummaries: v.boolean(),
  promptForDownloadSize: v.boolean(),
  noTransitions: v.boolean(),
  collapseSeriesRelationships: v.boolean(),
  locale: v.pipe(v.string(), v.minCodePoints(1)),
  colorScapeEnabled: v.boolean(),
  dataSaver: v.boolean(),
  promptForRereadsAfter: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  onDeckProgressDays: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  onDeckUpdateDays: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  customKeyBinds: v.partial(
    v.strictObject({
      NavigateToSettings: v.array(KeyBindSchema),
      OpenSearch: v.array(KeyBindSchema),
      NavigateToScrobbling: v.array(KeyBindSchema),
      ToggleFullScreen: v.array(KeyBindSchema),
      BookmarkPage: v.array(KeyBindSchema),
      OpenHelp: v.array(KeyBindSchema),
      GoTo: v.array(KeyBindSchema),
      ToggleMenu: v.array(KeyBindSchema),
      PageLeft: v.array(KeyBindSchema),
      PageRight: v.array(KeyBindSchema),
      Escape: v.array(KeyBindSchema),
      PageUp: v.array(KeyBindSchema),
      PageDown: v.array(KeyBindSchema),
      OffsetDoublePage: v.array(KeyBindSchema),
      NextChapter: v.array(KeyBindSchema),
      PreviousChapter: v.array(KeyBindSchema),
      FirstPage: v.array(KeyBindSchema),
      LastPage: v.array(KeyBindSchema),
      NavigateHome: v.array(KeyBindSchema),
      OpenEventWidget: v.array(KeyBindSchema),
    }),
  ),
  aniListScrobblingEnabled: v.optional(v.boolean()),
  wantToReadSync: v.optional(v.boolean()),
  bookReaderHighlightSlots: v.array(HighlightSlotSchema),
  socialPreferences: AppUserSocialPreferencesSchema,
  opdsPreferences: AppUserOpdsPreferencesSchema,
  koboSyncPreferences: AppUserKoboSyncPreferencesSchema,
})

export type UserPreferencesDtoSchema = v.InferOutput<typeof UserPreferencesDtoSchema>

export const UserDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    oidcId: v.nullable(v.string()),
    username: v.nullable(v.string()),
    email: v.nullable(v.string()),
    roles: v.nullable(v.array(v.string())),
    token: v.nullable(v.string()),
    refreshToken: v.nullable(v.string()),
    apiKey: v.nullable(v.string()),
    preferences: UserPreferencesDtoSchema,
    ageRestriction: AgeRestrictionDtoSchema,
    kavitaVersion: v.nullable(v.string()),
    identityProvider: IdentityProviderSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    authKeys: v.nullable(v.array(AuthKeyDtoSchema)),
    hasCoverImage: v.boolean(),
  }),
)

export type UserDtoSchema = v.InferOutput<typeof UserDtoSchema>

export const UserParamsSchema = v.partial(
  v.strictObject({
    pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserParamsSchema = v.InferOutput<typeof UserParamsSchema>

export const UserRatingAndReviewDtoSchema = v.partial(
  v.strictObject({
    rating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    review: v.nullable(v.string()),
    hasBeenRated: v.boolean(),
  }),
)

export type UserRatingAndReviewDtoSchema = v.InferOutput<typeof UserRatingAndReviewDtoSchema>

export const UserReadStatisticsSchema = v.partial(
  v.strictObject({
    totalPagesRead: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalWordsRead: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timeSpentReading: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastActiveUtc: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    avgHoursPerWeekSpentReading: v.number(),
  }),
)

export type UserReadStatisticsSchema = v.InferOutput<typeof UserReadStatisticsSchema>

export const WritingStyleSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('Members:\n- `0` — Horizontal\n- `1` — Vertical'),
)

export type WritingStyleSchema = v.InferOutput<typeof WritingStyleSchema>

export const UserReadingProfileDtoSchema = v.strictObject({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  userId: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  name: v.optional(v.nullable(v.string())),
  kind: v.optional(ReadingProfileKindSchema),
  deviceIds: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  seriesIds: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  libraryIds: v.optional(
    v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  ),
  readingDirection: ReadingDirectionSchema,
  scalingOption: ScalingOptionSchema,
  pageSplitOption: PageSplitOptionSchema,
  readerMode: ReaderModeSchema,
  autoCloseMenu: v.boolean(),
  showScreenHints: v.boolean(),
  emulateBook: v.boolean(),
  layoutMode: LayoutModeSchema,
  backgroundColor: v.pipe(v.string(), v.minCodePoints(1)),
  swipeToPaginate: v.boolean(),
  allowAutomaticWebtoonReaderDetection: v.boolean(),
  widthOverride: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  disableWidthOverride: v.optional(BreakPointSchema),
  bookReaderMargin: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  bookReaderLineSpacing: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  bookReaderFontSize: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  bookReaderFontFamily: v.pipe(v.string(), v.minCodePoints(1)),
  bookReaderTapToPaginate: v.boolean(),
  bookReaderReadingDirection: ReadingDirectionSchema,
  bookReaderWritingStyle: WritingStyleSchema,
  bookReaderThemeName: v.pipe(v.string(), v.minCodePoints(1)),
  bookReaderLayoutMode: BookPageLayoutModeSchema,
  bookReaderImmersiveMode: v.boolean(),
  bookReaderDisableBookmarkIcon: v.boolean(),
  pdfTheme: PdfThemeSchema,
  pdfScrollMode: PdfScrollModeSchema,
  pdfSpreadMode: PdfSpreadModeSchema,
})

export type UserReadingProfileDtoSchema = v.InferOutput<typeof UserReadingProfileDtoSchema>

export const UserReviewExtendedDtoSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    body: v.nullable(v.string()),
    seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    chapterId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    rating: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    series: SeriesDtoSchema,
    chapter: ChapterDtoSchema,
    createdUtc: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    writers: v.nullable(v.array(PersonDtoSchema)),
  }),
)

export type UserReviewExtendedDtoSchema = v.InferOutput<typeof UserReviewExtendedDtoSchema>

export const UserTokenInfoDtoSchema = v.partial(
  v.strictObject({
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    username: v.nullable(v.string()),
    tokens: v.nullable(v.array(TokenValidityInfoDtoSchema)),
  }),
)

export type UserTokenInfoDtoSchema = v.InferOutput<typeof UserTokenInfoDtoSchema>

export const YearMonthGroupingDtoSchema = v.partial(
  v.strictObject({
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    month: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type YearMonthGroupingDtoSchema = v.InferOutput<typeof YearMonthGroupingDtoSchema>

export const YearMonthGroupingDtoStatCountSchema = v.partial(
  v.strictObject({
    value: YearMonthGroupingDtoSchema,
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type YearMonthGroupingDtoStatCountSchema = v.InferOutput<
  typeof YearMonthGroupingDtoStatCountSchema
>
