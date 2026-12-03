import * as v from 'valibot'

export const UserGroupIdSchema = v.picklist([
  'Nothing',
  'Limited',
  'Regular',
  'Trusted',
  'Moderator',
  'Admin',
])

export type UserGroupIdSchema = v.InferOutput<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = v.picklist([
  'Nothing',
  'Basics',
  'Intermediate',
  'Advanced',
  'Native',
])

export type UserLanguageProficiencySchema = v.InferOutput<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = v.partial(
  v.strictObject({
    cultureCode: v.nullable(v.string()),
    proficiency: UserLanguageProficiencySchema,
  }),
)

export type UserKnownLanguageContractSchema = v.InferOutput<typeof UserKnownLanguageContractSchema>

export const EntryThumbForApiContractSchema = v.partial(
  v.strictObject({
    mime: v.nullable(v.string()),
    name: v.nullable(v.string()),
    urlOriginal: v.nullable(v.string()),
    urlSmallThumb: v.nullable(v.string()),
    urlThumb: v.nullable(v.string()),
    urlTinyThumb: v.nullable(v.string()),
  }),
)

export type EntryThumbForApiContractSchema = v.InferOutput<typeof EntryThumbForApiContractSchema>

export const OldUsernameContractSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    oldName: v.nullable(v.string()),
  }),
)

export type OldUsernameContractSchema = v.InferOutput<typeof OldUsernameContractSchema>

export const UserForApiContractSchema = v.partial(
  v.strictObject({
    active: v.boolean(),
    groupId: UserGroupIdSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    knownLanguages: v.nullable(v.array(UserKnownLanguageContractSchema)),
    mainPicture: EntryThumbForApiContractSchema,
    memberSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.nullable(v.string()),
    oldUsernames: v.nullable(v.array(OldUsernameContractSchema)),
    verifiedArtist: v.boolean(),
  }),
)

export type UserForApiContractSchema = v.InferOutput<typeof UserForApiContractSchema>

export const EntryStatusSchema = v.picklist(['Draft', 'Finished', 'Approved', 'Locked'])

export type EntryStatusSchema = v.InferOutput<typeof EntryStatusSchema>

export const ArchivedObjectVersionForApiContractSchema = v.partial(
  v.strictObject({
    agentName: v.nullable(v.string()),
    anythingChanged: v.boolean(),
    author: UserForApiContractSchema,
    changedFields: v.nullable(v.array(v.string())),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    hidden: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isSnapshot: v.boolean(),
    notes: v.nullable(v.string()),
    reason: v.nullable(v.string()),
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArchivedObjectVersionForApiContractSchema = v.InferOutput<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = v.picklist(['Created', 'Updated', 'Deleted', 'Restored'])

export type EntryEditEventSchema = v.InferOutput<typeof EntryEditEventSchema>

export const ArtistTypeSchema = v.picklist([
  'Unknown',
  'Circle',
  'Label',
  'Producer',
  'Animator',
  'Illustrator',
  'Lyricist',
  'Vocaloid',
  'UTAU',
  'CeVIO',
  'OtherVoiceSynthesizer',
  'OtherVocalist',
  'OtherGroup',
  'OtherIndividual',
  'Utaite',
  'Band',
  'Vocalist',
  'Character',
  'SynthesizerV',
  'CoverArtist',
])

export type ArtistTypeSchema = v.InferOutput<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = v.picklist([
  'Unspecified',
  'Japanese',
  'Romaji',
  'English',
])

export type ContentLanguageSelectionSchema = v.InferOutput<typeof ContentLanguageSelectionSchema>

export const DiscTypeSchema = v.picklist([
  'Unknown',
  'Album',
  'Single',
  'EP',
  'SplitAlbum',
  'Compilation',
  'Video',
  'Artbook',
  'Game',
  'Fanmade',
  'Instrumental',
  'Other',
])

export type DiscTypeSchema = v.InferOutput<typeof DiscTypeSchema>

export const EntryTypeSchema = v.picklist([
  'Undefined',
  'Album',
  'Artist',
  'DiscussionTopic',
  'PV',
  'ReleaseEvent',
  'ReleaseEventSeries',
  'Song',
  'SongList',
  'Tag',
  'User',
  'Venue',
])

export type EntryTypeSchema = v.InferOutput<typeof EntryTypeSchema>

export const EventCategorySchema = v.picklist([
  'Unspecified',
  'AlbumRelease',
  'Anniversary',
  'Club',
  'Concert',
  'Contest',
  'Convention',
  'Other',
  'Festival',
])

export type EventCategorySchema = v.InferOutput<typeof EventCategorySchema>

export const LocalizedStringContractSchema = v.partial(
  v.strictObject({ language: ContentLanguageSelectionSchema, value: v.nullable(v.string()) }),
)

export type LocalizedStringContractSchema = v.InferOutput<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = v.partial(v.strictObject({ json: v.nullable(v.string()) }))

export type PVExtendedMetadataSchema = v.InferOutput<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = v.picklist(['Original', 'Reprint', 'Other'])

export type PVTypeSchema = v.InferOutput<typeof PVTypeSchema>

export const PVServiceSchema = v.picklist([
  'NicoNicoDouga',
  'Youtube',
  'SoundCloud',
  'Vimeo',
  'Piapro',
  'Bilibili',
  'File',
  'LocalFile',
  'Creofuga',
  'Bandcamp',
])

export type PVServiceSchema = v.InferOutput<typeof PVServiceSchema>

export const PVContractSchema = v.partial(
  v.strictObject({
    author: v.nullable(v.string()),
    createdBy: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    disabled: v.boolean(),
    extendedMetadata: PVExtendedMetadataSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    publishDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pvId: v.nullable(v.string()),
    pvType: PVTypeSchema,
    service: PVServiceSchema,
    thumbUrl: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type PVContractSchema = v.InferOutput<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = v.picklist([
  'Nothing',
  'Concerts',
  'VocaloidRanking',
  'Pools',
  'Other',
])

export type SongListFeaturedCategorySchema = v.InferOutput<typeof SongListFeaturedCategorySchema>

export const SongTypeSchema = v.picklist([
  'Unspecified',
  'Original',
  'Remaster',
  'Remix',
  'Cover',
  'Arrangement',
  'Instrumental',
  'Mashup',
  'MusicPV',
  'DramaPV',
  'Live',
  'Illustration',
  'Other',
])

export type SongTypeSchema = v.InferOutput<typeof SongTypeSchema>

export const TagBaseContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    categoryName: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    urlSlug: v.nullable(v.string()),
  }),
)

export type TagBaseContractSchema = v.InferOutput<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tag: TagBaseContractSchema,
  }),
)

export type TagUsageForApiContractSchema = v.InferOutput<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = v.picklist(['Official', 'Commercial', 'Reference', 'Other'])

export type WebLinkCategorySchema = v.InferOutput<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = v.partial(
  v.strictObject({
    category: WebLinkCategorySchema,
    description: v.nullable(v.string()),
    disabled: v.boolean(),
    url: v.nullable(v.string()),
  }),
)

export type ArchivedWebLinkContractSchema = v.InferOutput<typeof ArchivedWebLinkContractSchema>

export const EntryForApiContractSchema = v.partial(
  v.strictObject({
    activityDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    additionalNames: v.nullable(v.string()),
    artistString: v.nullable(v.string()),
    artistType: ArtistTypeSchema,
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultName: v.nullable(v.string()),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    description: v.nullable(v.string()),
    discType: DiscTypeSchema,
    entryType: EntryTypeSchema,
    eventCategory: EventCategorySchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    pvs: v.nullable(v.array(PVContractSchema)),
    releaseEventSeriesName: v.nullable(v.string()),
    songListFeaturedCategory: SongListFeaturedCategorySchema,
    songType: SongTypeSchema,
    status: EntryStatusSchema,
    tagCategoryName: v.nullable(v.string()),
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    urlSlug: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(ArchivedWebLinkContractSchema)),
  }),
)

export type EntryForApiContractSchema = v.InferOutput<typeof EntryForApiContractSchema>

export const ActivityEntryForApiContractSchema = v.partial(
  v.strictObject({
    archivedVersion: ArchivedObjectVersionForApiContractSchema,
    author: UserForApiContractSchema,
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    editEvent: EntryEditEventSchema,
    entry: EntryForApiContractSchema,
  }),
)

export type ActivityEntryForApiContractSchema = v.InferOutput<
  typeof ActivityEntryForApiContractSchema
>

export const ActivityEntryForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ActivityEntryForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ActivityEntryForApiContractPartialFindResultSchema = v.InferOutput<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = v.picklist(['None', 'ArchivedVersion', 'Entry'])

export type ActivityEntryOptionalFieldsSchema = v.InferOutput<
  typeof ActivityEntryOptionalFieldsSchema
>

export const ActivityEntrySortRuleSchema = v.picklist(['CreateDateDescending', 'CreateDate'])

export type ActivityEntrySortRuleSchema = v.InferOutput<typeof ActivityEntrySortRuleSchema>

export const AdvancedFilterTypeSchema = v.picklist([
  'Nothing',
  'ArtistType',
  'WebLink',
  'HasUserAccount',
  'RootVoicebank',
  'VoiceProvider',
  'HasStoreLink',
  'HasTracks',
  'NoCoverPicture',
  'HasAlbum',
  'HasOriginalMedia',
  'HasMedia',
  'HasMultipleVoicebanks',
  'HasPublishDate',
  'Lyrics',
  'LyricsContent',
])

export type AdvancedFilterTypeSchema = v.InferOutput<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = v.partial(
  v.strictObject({
    filterType: AdvancedFilterTypeSchema,
    negate: v.boolean(),
    param: v.nullable(v.string()),
  }),
)

export type AdvancedSearchFilterParamsSchema = v.InferOutput<
  typeof AdvancedSearchFilterParamsSchema
>

export const OptionalDateTimeContractSchema = v.partial(
  v.strictObject({
    day: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    formatted: v.nullable(v.string()),
    isEmpty: v.boolean(),
    month: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    year: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type OptionalDateTimeContractSchema = v.InferOutput<typeof OptionalDateTimeContractSchema>

export const ArtistContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistType: ArtistTypeSchema,
    deleted: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    pictureMime: v.nullable(v.string()),
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistContractSchema = v.InferOutput<typeof ArtistContractSchema>

export const ArtistEventRolesSchema = v.picklist([
  'Default',
  'Dancer',
  'DJ',
  'Instrumentalist',
  'Organizer',
  'Promoter',
  'VJ',
  'Vocalist',
  'VoiceManipulator',
  'OtherPerformer',
  'Other',
])

export type ArtistEventRolesSchema = v.InferOutput<typeof ArtistEventRolesSchema>

export const ArtistForEventContractSchema = v.partial(
  v.strictObject({
    artist: ArtistContractSchema,
    effectiveRoles: ArtistEventRolesSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    roles: ArtistEventRolesSchema,
  }),
)

export type ArtistForEventContractSchema = v.InferOutput<typeof ArtistForEventContractSchema>

export const WebLinkContractSchema = v.partial(
  v.strictObject({
    category: WebLinkCategorySchema,
    description: v.nullable(v.string()),
    descriptionOrUrl: v.nullable(v.string()),
    disabled: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type WebLinkContractSchema = v.InferOutput<typeof WebLinkContractSchema>

export const ReleaseEventSeriesContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    category: EventCategorySchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    pictureMime: v.nullable(v.string()),
    status: EntryStatusSchema,
    urlSlug: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkContractSchema)),
  }),
)

export type ReleaseEventSeriesContractSchema = v.InferOutput<
  typeof ReleaseEventSeriesContractSchema
>

export const SongListBaseContractSchema = v.partial(
  v.strictObject({
    featuredCategory: SongListFeaturedCategorySchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type SongListBaseContractSchema = v.InferOutput<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = v.partial(
  v.strictObject({
    formatted: v.nullable(v.string()),
    hasValue: v.boolean(),
    latitude: v.nullable(v.number()),
    longitude: v.nullable(v.number()),
  }),
)

export type OptionalGeoPointContractSchema = v.InferOutput<typeof OptionalGeoPointContractSchema>

export const VenueContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    address: v.nullable(v.string()),
    addressCountryCode: v.nullable(v.string()),
    coordinates: OptionalGeoPointContractSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkContractSchema)),
  }),
)

export type VenueContractSchema = v.InferOutput<typeof VenueContractSchema>

export const ReleaseEventContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    category: EventCategorySchema,
    customName: v.boolean(),
    date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasVenueOrVenueName: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    inheritedCategory: EventCategorySchema,
    name: v.nullable(v.string()),
    pictureMime: v.nullable(v.string()),
    series: ReleaseEventSeriesContractSchema,
    songList: SongListBaseContractSchema,
    status: EntryStatusSchema,
    urlSlug: v.nullable(v.string()),
    venue: VenueContractSchema,
    venueName: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReleaseEventContractSchema = v.InferOutput<typeof ReleaseEventContractSchema>

export const WebLinkForApiContractSchema = v.partial(
  v.strictObject({
    category: WebLinkCategorySchema,
    description: v.nullable(v.string()),
    descriptionOrUrl: v.nullable(v.string()),
    disabled: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type WebLinkForApiContractSchema = v.InferOutput<typeof WebLinkForApiContractSchema>

export const VenueForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    address: v.nullable(v.string()),
    addressCountryCode: v.nullable(v.string()),
    coordinates: OptionalGeoPointContractSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    events: v.nullable(v.array(ReleaseEventContractSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type VenueForApiContractSchema = v.InferOutput<typeof VenueForApiContractSchema>

export const ReleaseEventForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artists: v.nullable(v.array(ArtistForEventContractSchema)),
    category: EventCategorySchema,
    date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: v.nullable(v.string()),
    endDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    pvs: v.nullable(v.array(PVContractSchema)),
    series: ReleaseEventSeriesContractSchema,
    seriesId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    seriesNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    seriesSuffix: v.nullable(v.string()),
    songList: SongListBaseContractSchema,
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    urlSlug: v.nullable(v.string()),
    venue: VenueForApiContractSchema,
    venueName: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type ReleaseEventForApiContractSchema = v.InferOutput<
  typeof ReleaseEventForApiContractSchema
>

export const AlbumContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistString: v.nullable(v.string()),
    coverPictureMime: v.nullable(v.string()),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted: v.boolean(),
    discType: DiscTypeSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    ratingAverage: v.number(),
    ratingCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseDate: OptionalDateTimeContractSchema,
    releaseEvent: ReleaseEventForApiContractSchema,
    status: EntryStatusSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlbumContractSchema = v.InferOutput<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = v.picklist(['Audio', 'Video'])

export type DiscMediaTypeSchema = v.InferOutput<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = v.partial(
  v.strictObject({
    discNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mediaType: DiscMediaTypeSchema,
    name: v.nullable(v.string()),
  }),
)

export type AlbumDiscPropertiesContractSchema = v.InferOutput<
  typeof AlbumDiscPropertiesContractSchema
>

export const ArtistCategoriesSchema = v.picklist([
  'Nothing',
  'Vocalist',
  'Producer',
  'Animator',
  'Label',
  'Circle',
  'Other',
  'Band',
  'Illustrator',
  'Subject',
])

export type ArtistCategoriesSchema = v.InferOutput<typeof ArtistCategoriesSchema>

export const ArtistRolesSchema = v.picklist([
  'Default',
  'Animator',
  'Arranger',
  'Composer',
  'Distributor',
  'Illustrator',
  'Instrumentalist',
  'Lyricist',
  'Mastering',
  'Publisher',
  'Vocalist',
  'VoiceManipulator',
  'Other',
  'Mixer',
  'Chorus',
  'Encoder',
  'VocalDataProvider',
])

export type ArtistRolesSchema = v.InferOutput<typeof ArtistRolesSchema>

export const ArtistForAlbumForApiContractSchema = v.partial(
  v.strictObject({
    artist: ArtistContractSchema,
    categories: ArtistCategoriesSchema,
    effectiveRoles: ArtistRolesSchema,
    isSupport: v.boolean(),
    name: v.nullable(v.string()),
    roles: ArtistRolesSchema,
  }),
)

export type ArtistForAlbumForApiContractSchema = v.InferOutput<
  typeof ArtistForAlbumForApiContractSchema
>

export const AlbumIdentifierContractSchema = v.partial(
  v.strictObject({ value: v.nullable(v.string()) }),
)

export type AlbumIdentifierContractSchema = v.InferOutput<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = v.picklist(['Nothing', 'Dislike', 'Like', 'Favorite'])

export type SongVoteRatingSchema = v.InferOutput<typeof SongVoteRatingSchema>

export const ArtistForSongContractSchema = v.partial(
  v.strictObject({
    artist: ArtistContractSchema,
    categories: ArtistCategoriesSchema,
    effectiveRoles: ArtistRolesSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isCustomName: v.boolean(),
    isSupport: v.boolean(),
    name: v.nullable(v.string()),
    roles: ArtistRolesSchema,
  }),
)

export type ArtistForSongContractSchema = v.InferOutput<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = v.picklist(['Original', 'Romanized', 'Translation'])

export type TranslationTypeSchema = v.InferOutput<typeof TranslationTypeSchema>

export const LyricsForSongContractSchema = v.strictObject({
  cultureCode: v.optional(v.nullable(v.string()), ''),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  source: v.optional(v.nullable(v.string()), ''),
  translationType: v.optional(TranslationTypeSchema),
  url: v.optional(v.nullable(v.string()), ''),
  value: v.optional(v.nullable(v.string())),
})

export type LyricsForSongContractSchema = v.InferOutput<typeof LyricsForSongContractSchema>

export const PVServicesSchema = v.picklist([
  'Nothing',
  'NicoNicoDouga',
  'Youtube',
  'SoundCloud',
  'Vimeo',
  'Piapro',
  'Bilibili',
  'File',
  'LocalFile',
  'Creofuga',
  'Bandcamp',
])

export type PVServicesSchema = v.InferOutput<typeof PVServicesSchema>

export const SongForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    albums: v.nullable(v.array(AlbumContractSchema)),
    artistString: v.nullable(v.string()),
    artists: v.nullable(v.array(ArtistForSongContractSchema)),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultName: v.nullable(v.string()),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    deleted: v.boolean(),
    favoritedTimes: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lengthSeconds: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lyrics: v.nullable(v.array(LyricsForSongContractSchema)),
    mainPicture: EntryThumbForApiContractSchema,
    maxMilliBpm: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    mergedTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minMilliBpm: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    originalVersionId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    publishDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pvServices: PVServicesSchema,
    pvs: v.nullable(v.array(PVContractSchema)),
    ratingScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseEvent: ReleaseEventForApiContractSchema,
    songType: SongTypeSchema,
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    thumbUrl: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type SongForApiContractSchema = v.InferOutput<typeof SongForApiContractSchema>

export const SongInAlbumForApiContractSchema = v.partial(
  v.strictObject({
    discNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    rating: SongVoteRatingSchema,
    song: SongForApiContractSchema,
    trackNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongInAlbumForApiContractSchema = v.InferOutput<typeof SongInAlbumForApiContractSchema>

export const AlbumForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistString: v.nullable(v.string()),
    artists: v.nullable(v.array(ArtistForAlbumForApiContractSchema)),
    barcode: v.nullable(v.string()),
    catalogNumber: v.nullable(v.string()),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultName: v.nullable(v.string()),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    discType: DiscTypeSchema,
    discs: v.nullable(v.array(AlbumDiscPropertiesContractSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    identifiers: v.nullable(v.array(AlbumIdentifierContractSchema)),
    mainPicture: EntryThumbForApiContractSchema,
    mergedTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    pvs: v.nullable(v.array(PVContractSchema)),
    ratingAverage: v.number(),
    ratingCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseDate: OptionalDateTimeContractSchema,
    releaseEvent: ReleaseEventForApiContractSchema,
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    tracks: v.nullable(v.array(SongInAlbumForApiContractSchema)),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type AlbumForApiContractSchema = v.InferOutput<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(AlbumForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlbumForApiContractPartialFindResultSchema = v.InferOutput<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = v.picklist(['PhysicalDisc', 'DigitalDownload', 'Other'])

export type MediaTypeSchema = v.InferOutput<typeof MediaTypeSchema>

export const PurchaseStatusSchema = v.picklist(['Nothing', 'Wishlisted', 'Ordered', 'Owned'])

export type PurchaseStatusSchema = v.InferOutput<typeof PurchaseStatusSchema>

export const AlbumForUserForApiContractSchema = v.partial(
  v.strictObject({
    album: AlbumForApiContractSchema,
    mediaType: MediaTypeSchema,
    purchaseStatus: PurchaseStatusSchema,
    rating: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    user: UserForApiContractSchema,
  }),
)

export type AlbumForUserForApiContractSchema = v.InferOutput<
  typeof AlbumForUserForApiContractSchema
>

export const AlbumForUserForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(AlbumForUserForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AlbumForUserForApiContractPartialFindResultSchema = v.InferOutput<
  typeof AlbumForUserForApiContractPartialFindResultSchema
>

export const AlbumOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Artists',
  'Description',
  'Discs',
  'Identifiers',
  'MainPicture',
  'Names',
  'PVs',
  'ReleaseEvent',
  'Tags',
  'Tracks',
  'WebLinks',
])

export type AlbumOptionalFieldsSchema = v.InferOutput<typeof AlbumOptionalFieldsSchema>

export const AlbumReviewContractSchema = v.partial(
  v.strictObject({
    albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    languageCode: v.nullable(v.string()),
    text: v.nullable(v.string()),
    title: v.nullable(v.string()),
    user: UserForApiContractSchema,
  }),
)

export type AlbumReviewContractSchema = v.InferOutput<typeof AlbumReviewContractSchema>

export const AlbumSortRuleSchema = v.picklist([
  'None',
  'Name',
  'ReleaseDate',
  'ReleaseDateWithNulls',
  'AdditionDate',
  'RatingAverage',
  'RatingTotal',
  'NameThenReleaseDate',
  'CollectionCount',
])

export type AlbumSortRuleSchema = v.InferOutput<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = v.picklist([
  'Everything',
  'OnlyMainAlbums',
  'OnlyCollaborations',
])

export type ArtistAlbumParticipationStatusSchema = v.InferOutput<
  typeof ArtistAlbumParticipationStatusSchema
>

export const ArtistLinkTypeSchema = v.picklist([
  'CharacterDesigner',
  'Group',
  'Illustrator',
  'Manager',
  'VoiceProvider',
])

export type ArtistLinkTypeSchema = v.InferOutput<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = v.partial(
  v.strictObject({ artist: ArtistContractSchema, linkType: ArtistLinkTypeSchema }),
)

export type ArtistForArtistForApiContractSchema = v.InferOutput<
  typeof ArtistForArtistForApiContractSchema
>

export const ArtistRelationsForApiSchema = v.partial(
  v.strictObject({
    latestAlbums: v.nullable(v.array(AlbumForApiContractSchema)),
    latestEvents: v.nullable(v.array(ReleaseEventForApiContractSchema)),
    latestSongs: v.nullable(v.array(SongForApiContractSchema)),
    popularAlbums: v.nullable(v.array(AlbumForApiContractSchema)),
    popularSongs: v.nullable(v.array(SongForApiContractSchema)),
  }),
)

export type ArtistRelationsForApiSchema = v.InferOutput<typeof ArtistRelationsForApiSchema>

export const ArtistForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistLinks: v.nullable(v.array(ArtistForArtistForApiContractSchema)),
    artistLinksReverse: v.nullable(v.array(ArtistForArtistForApiContractSchema)),
    artistType: ArtistTypeSchema,
    baseVoicebank: ArtistContractSchema,
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultName: v.nullable(v.string()),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    mergedTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    pictureMime: v.nullable(v.string()),
    relations: ArtistRelationsForApiSchema,
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type ArtistForApiContractSchema = v.InferOutput<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ArtistForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistForApiContractPartialFindResultSchema = v.InferOutput<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = v.partial(
  v.strictObject({
    artist: ArtistForApiContractSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistForUserForApiContractSchema = v.InferOutput<
  typeof ArtistForUserForApiContractSchema
>

export const ArtistForUserForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ArtistForUserForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistForUserForApiContractPartialFindResultSchema = v.InferOutput<
  typeof ArtistForUserForApiContractPartialFindResultSchema
>

export const ArtistOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'ArtistLinks',
  'ArtistLinksReverse',
  'BaseVoicebank',
  'Description',
  'MainPicture',
  'Names',
  'Tags',
  'WebLinks',
])

export type ArtistOptionalFieldsSchema = v.InferOutput<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = v.picklist([
  'None',
  'LatestAlbums',
  'LatestEvents',
  'LatestSongs',
  'PopularAlbums',
  'PopularSongs',
  'All',
])

export type ArtistRelationsFieldsSchema = v.InferOutput<typeof ArtistRelationsFieldsSchema>

export const ArtistSortRuleSchema = v.picklist([
  'None',
  'Name',
  'AdditionDate',
  'AdditionDateAsc',
  'ReleaseDate',
  'SongCount',
  'SongRating',
  'FollowerCount',
  'ArtistType',
])

export type ArtistSortRuleSchema = v.InferOutput<typeof ArtistSortRuleSchema>

export const CommentForApiContractSchema = v.partial(
  v.strictObject({
    author: UserForApiContractSchema,
    authorName: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    entry: EntryForApiContractSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.nullable(v.string()),
  }),
)

export type CommentForApiContractSchema = v.InferOutput<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(CommentForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CommentForApiContractPartialFindResultSchema = v.InferOutput<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = v.picklist(['None', 'Entry'])

export type CommentOptionalFieldsSchema = v.InferOutput<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = v.picklist(['CreateDateDescending', 'CreateDate'])

export type CommentSortRuleSchema = v.InferOutput<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = v.picklist([
  'Default',
  'Japanese',
  'Romaji',
  'English',
])

export type ContentLanguagePreferenceSchema = v.InferOutput<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = v.picklist([
  'MaliciousIP',
  'Spamming',
  'RemovePermissions',
  'Other',
])

export type UserReportTypeSchema = v.InferOutput<typeof UserReportTypeSchema>

export const CreateReportModelSchema = v.partial(
  v.strictObject({ reason: v.nullable(v.string()), reportType: UserReportTypeSchema }),
)

export type CreateReportModelSchema = v.InferOutput<typeof CreateReportModelSchema>

export const DiscussionFolderContractSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastTopicAuthor: UserForApiContractSchema,
    lastTopicDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    name: v.nullable(v.string()),
    topicCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DiscussionFolderContractSchema = v.InferOutput<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = v.picklist(['None', 'LastTopic', 'TopicCount'])

export type DiscussionFolderOptionalFieldsSchema = v.InferOutput<
  typeof DiscussionFolderOptionalFieldsSchema
>

export const DiscussionTopicContractSchema = v.partial(
  v.strictObject({
    author: UserForApiContractSchema,
    commentCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    comments: v.nullable(v.array(CommentForApiContractSchema)),
    content: v.nullable(v.string()),
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    folderId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lastComment: CommentForApiContractSchema,
    locked: v.boolean(),
    name: v.nullable(v.string()),
  }),
)

export type DiscussionTopicContractSchema = v.InferOutput<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(DiscussionTopicContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DiscussionTopicContractPartialFindResultSchema = v.InferOutput<
  typeof DiscussionTopicContractPartialFindResultSchema
>

export const DiscussionTopicOptionalFieldsSchema = v.picklist([
  'None',
  'Comments',
  'CommentCount',
  'Content',
  'LastComment',
  'All',
])

export type DiscussionTopicOptionalFieldsSchema = v.InferOutput<
  typeof DiscussionTopicOptionalFieldsSchema
>

export const DiscussionTopicSortRuleSchema = v.picklist([
  'None',
  'Name',
  'DateCreated',
  'LastCommentDate',
])

export type DiscussionTopicSortRuleSchema = v.InferOutput<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = v.picklist(['Kilometers', 'Miles'])

export type DistanceUnitSchema = v.InferOutput<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = v.partial(
  v.strictObject({ english: v.nullable(v.string()), original: v.nullable(v.string()) }),
)

export type EnglishTranslatedStringContractSchema = v.InferOutput<
  typeof EnglishTranslatedStringContractSchema
>

export const EntryEditDataContractSchema = v.partial(
  v.strictObject({
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    userName: v.nullable(v.string()),
  }),
)

export type EntryEditDataContractSchema = v.InferOutput<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(EntryForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EntryForApiContractPartialFindResultSchema = v.InferOutput<
  typeof EntryForApiContractPartialFindResultSchema
>

export const EntryOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Description',
  'MainPicture',
  'Names',
  'PVs',
  'Tags',
  'WebLinks',
])

export type EntryOptionalFieldsSchema = v.InferOutput<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = v.picklist(['None', 'Name', 'AdditionDate', 'ActivityDate'])

export type EntrySortRuleSchema = v.InferOutput<typeof EntrySortRuleSchema>

export const EntryTypesSchema = v.picklist([
  'Nothing',
  'Album',
  'Artist',
  'DiscussionTopic',
  'PV',
  'ReleaseEvent',
  'ReleaseEventSeries',
  'Song',
  'SongList',
  'Tag',
  'User',
  'Venue',
])

export type EntryTypesSchema = v.InferOutput<typeof EntryTypesSchema>

export const EventReportTypeSchema = v.picklist([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type EventReportTypeSchema = v.InferOutput<typeof EventReportTypeSchema>

export const EventSortRuleSchema = v.picklist([
  'None',
  'Name',
  'Date',
  'AdditionDate',
  'SeriesName',
  'VenueName',
])

export type EventSortRuleSchema = v.InferOutput<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    language: ContentLanguageSelectionSchema,
    value: v.nullable(v.string()),
  }),
)

export type LocalizedStringWithIdContractSchema = v.InferOutput<
  typeof LocalizedStringWithIdContractSchema
>

export const LogicalGroupingSchema = v.picklist(['And', 'Or'])

export type LogicalGroupingSchema = v.InferOutput<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = v.picklist(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'])

export type NameMatchModeSchema = v.InferOutput<typeof NameMatchModeSchema>

export const SongContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    artistString: v.nullable(v.string()),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted: v.boolean(),
    favoritedTimes: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    lengthSeconds: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    nicoId: v.nullable(v.string()),
    publishDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pvServices: PVServicesSchema,
    ratingScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    songType: SongTypeSchema,
    status: EntryStatusSchema,
    thumbUrl: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongContractSchema = v.InferOutput<typeof SongContractSchema>

export const PVForSongContractSchema = v.partial(
  v.strictObject({
    author: v.nullable(v.string()),
    createdBy: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    disabled: v.boolean(),
    extendedMetadata: PVExtendedMetadataSchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    publishDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    pvId: v.nullable(v.string()),
    pvType: PVTypeSchema,
    service: PVServiceSchema,
    song: SongContractSchema,
    thumbUrl: v.nullable(v.string()),
    url: v.nullable(v.string()),
  }),
)

export type PVForSongContractSchema = v.InferOutput<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(PVForSongContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PVForSongContractPartialFindResultSchema = v.InferOutput<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = v.picklist([
  'Nothing',
  'Wishlisted',
  'Ordered',
  'Owned',
  'All',
])

export type PurchaseStatusesSchema = v.InferOutput<typeof PurchaseStatusesSchema>

export const RatedSongForUserForApiContractSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    rating: SongVoteRatingSchema,
    song: SongForApiContractSchema,
    user: UserForApiContractSchema,
  }),
)

export type RatedSongForUserForApiContractSchema = v.InferOutput<
  typeof RatedSongForUserForApiContractSchema
>

export const RatedSongForUserForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(RatedSongForUserForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type RatedSongForUserForApiContractPartialFindResultSchema = v.InferOutput<
  typeof RatedSongForUserForApiContractPartialFindResultSchema
>

export const RatedSongForUserSortRuleSchema = v.picklist([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'RatingDate',
])

export type RatedSongForUserSortRuleSchema = v.InferOutput<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = v.partial(
  v.strictObject({
    artistMatches: v.nullable(v.array(SongForApiContractSchema)),
    likeMatches: v.nullable(v.array(SongForApiContractSchema)),
    tagMatches: v.nullable(v.array(SongForApiContractSchema)),
  }),
)

export type RelatedSongsContractSchema = v.InferOutput<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ReleaseEventForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReleaseEventForApiContractPartialFindResultSchema = v.InferOutput<
  typeof ReleaseEventForApiContractPartialFindResultSchema
>

export const ReleaseEventOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Artists',
  'Description',
  'MainPicture',
  'Names',
  'Series',
  'SongList',
  'Tags',
  'Venue',
  'WebLinks',
  'PVs',
])

export type ReleaseEventOptionalFieldsSchema = v.InferOutput<
  typeof ReleaseEventOptionalFieldsSchema
>

export const ReleaseEventSeriesForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    category: EventCategorySchema,
    description: v.nullable(v.string()),
    events: v.nullable(v.array(ReleaseEventForApiContractSchema)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringContractSchema)),
    status: EntryStatusSchema,
    urlSlug: v.nullable(v.string()),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type ReleaseEventSeriesForApiContractSchema = v.InferOutput<
  typeof ReleaseEventSeriesForApiContractSchema
>

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(ReleaseEventSeriesForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReleaseEventSeriesForApiContractPartialFindResultSchema = v.InferOutput<
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema
>

export const ReleaseEventSeriesForEditForApiContractSchema = v.partial(
  v.strictObject({
    category: EventCategorySchema,
    defaultNameLanguage: ContentLanguageSelectionSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringWithIdContractSchema)),
    status: EntryStatusSchema,
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type ReleaseEventSeriesForEditForApiContractSchema = v.InferOutput<
  typeof ReleaseEventSeriesForEditForApiContractSchema
>

export const ReleaseEventSeriesOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'MainPicture',
  'Names',
  'WebLinks',
])

export type ReleaseEventSeriesOptionalFieldsSchema = v.InferOutput<
  typeof ReleaseEventSeriesOptionalFieldsSchema
>

export const SongForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(SongForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongForApiContractPartialFindResultSchema = v.InferOutput<
  typeof SongForApiContractPartialFindResultSchema
>

export const SongInListEditContractSchema = v.partial(
  v.strictObject({
    notes: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    song: SongForApiContractSchema,
    songInListId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongInListEditContractSchema = v.InferOutput<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = v.partial(
  v.strictObject({
    notes: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    song: SongForApiContractSchema,
  }),
)

export type SongInListForApiContractSchema = v.InferOutput<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(SongInListForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongInListForApiContractPartialFindResultSchema = v.InferOutput<
  typeof SongInListForApiContractPartialFindResultSchema
>

export const SongListForApiContractSchema = v.partial(
  v.strictObject({
    author: UserForApiContractSchema,
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    eventDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    events: v.nullable(v.array(ReleaseEventForApiContractSchema)),
    featuredCategory: SongListFeaturedCategorySchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    latestComments: v.nullable(v.array(CommentForApiContractSchema)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    status: EntryStatusSchema,
    tags: v.nullable(v.array(TagUsageForApiContractSchema)),
  }),
)

export type SongListForApiContractSchema = v.InferOutput<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(SongListForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SongListForApiContractPartialFindResultSchema = v.InferOutput<
  typeof SongListForApiContractPartialFindResultSchema
>

export const SongListForEditForApiContractSchema = v.partial(
  v.strictObject({
    deleted: v.boolean(),
    description: v.nullable(v.string()),
    eventDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    featuredCategory: SongListFeaturedCategorySchema,
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    songLinks: v.nullable(v.array(SongInListEditContractSchema)),
    status: EntryStatusSchema,
    updateNotes: v.nullable(v.string()),
  }),
)

export type SongListForEditForApiContractSchema = v.InferOutput<
  typeof SongListForEditForApiContractSchema
>

export const SongListOptionalFieldsSchema = v.picklist([
  'None',
  'Description',
  'Events',
  'MainPicture',
  'Tags',
])

export type SongListOptionalFieldsSchema = v.InferOutput<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = v.picklist(['None', 'Name', 'Date', 'CreateDate'])

export type SongListSortRuleSchema = v.InferOutput<typeof SongListSortRuleSchema>

export const SongOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Albums',
  'Artists',
  'Lyrics',
  'MainPicture',
  'Names',
  'PVs',
  'ReleaseEvent',
  'Tags',
  'ThumbUrl',
  'WebLinks',
  'Bpm',
])

export type SongOptionalFieldsSchema = v.InferOutput<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = v.partial(v.strictObject({ rating: SongVoteRatingSchema }))

export type SongRatingContractSchema = v.InferOutput<typeof SongRatingContractSchema>

export const SongSortRuleSchema = v.picklist([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'TagUsageCount',
  'SongType',
])

export type SongSortRuleSchema = v.InferOutput<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = v.picklist(['Nothing', 'Vocaloid', 'UTAU', 'Other'])

export type SongVocalistSelectionSchema = v.InferOutput<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = v.picklist(['Ascending', 'Descending'])

export type SortDirectionSchema = v.InferOutput<typeof SortDirectionSchema>

export const TagForApiContractSchema = v.partial(
  v.strictObject({
    additionalNames: v.nullable(v.string()),
    aliasedTo: TagBaseContractSchema,
    categoryName: v.nullable(v.string()),
    createDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    defaultNameLanguage: ContentLanguageSelectionSchema,
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mainPicture: EntryThumbForApiContractSchema,
    name: v.nullable(v.string()),
    names: v.nullable(v.array(LocalizedStringWithIdContractSchema)),
    parent: TagBaseContractSchema,
    relatedTags: v.nullable(v.array(TagBaseContractSchema)),
    status: EntryStatusSchema,
    targets: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    translatedDescription: EnglishTranslatedStringContractSchema,
    urlSlug: v.nullable(v.string()),
    usageCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webLinks: v.nullable(v.array(WebLinkForApiContractSchema)),
  }),
)

export type TagForApiContractSchema = v.InferOutput<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(TagForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TagForApiContractPartialFindResultSchema = v.InferOutput<
  typeof TagForApiContractPartialFindResultSchema
>

export const TagOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'AliasedTo',
  'Description',
  'MainPicture',
  'Names',
  'Parent',
  'RelatedTags',
  'TranslatedDescription',
  'WebLinks',
])

export type TagOptionalFieldsSchema = v.InferOutput<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = v.picklist([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type TagReportTypeSchema = v.InferOutput<typeof TagReportTypeSchema>

export const TagSortRuleSchema = v.picklist(['Nothing', 'Name', 'AdditionDate', 'UsageCount'])

export type TagSortRuleSchema = v.InferOutput<typeof TagSortRuleSchema>

export const TagTargetTypesSchema = v.picklist([
  'Nothing',
  'Album',
  'Artist',
  'AlbumArtist',
  'Event',
  'Song',
  'AlbumSong',
  'ArtistSong',
  'SongList',
  'All',
])

export type TagTargetTypesSchema = v.InferOutput<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = v.picklist(['CreateDate', 'PublishDate', 'Popularity'])

export type TopSongsDateFilterTypeSchema = v.InferOutput<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = v.picklist(['Interested', 'Attending'])

export type UserEventRelationshipTypeSchema = v.InferOutput<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(UserForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserForApiContractPartialFindResultSchema = v.InferOutput<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = v.picklist(['Nothing', 'Received', 'Sent', 'Notifications'])

export type UserInboxTypeSchema = v.InferOutput<typeof UserInboxTypeSchema>

export const UserMessageContractSchema = v.partial(
  v.strictObject({
    body: v.nullable(v.string()),
    createdFormatted: v.nullable(v.string()),
    highPriority: v.boolean(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    inbox: UserInboxTypeSchema,
    read: v.boolean(),
    receiver: UserForApiContractSchema,
    sender: UserForApiContractSchema,
    subject: v.nullable(v.string()),
  }),
)

export type UserMessageContractSchema = v.InferOutput<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(UserMessageContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserMessageContractPartialFindResultSchema = v.InferOutput<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = v.picklist([
  'None',
  'KnownLanguages',
  'MainPicture',
  'OldUsernames',
])

export type UserOptionalFieldsSchema = v.InferOutput<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = v.picklist(['RegisterDate', 'Name', 'Group'])

export type UserSortRuleSchema = v.InferOutput<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = v.partial(
  v.strictObject({
    items: v.nullable(v.array(VenueForApiContractSchema)),
    term: v.nullable(v.string()),
    totalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type VenueForApiContractPartialFindResultSchema = v.InferOutput<
  typeof VenueForApiContractPartialFindResultSchema
>

export const VenueOptionalFieldsSchema = v.picklist([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'Names',
  'WebLinks',
])

export type VenueOptionalFieldsSchema = v.InferOutput<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = v.picklist([
  'InvalidInfo',
  'Duplicate',
  'Inappropriate',
  'Other',
])

export type VenueReportTypeSchema = v.InferOutput<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = v.picklist(['None', 'Name', 'Distance'])

export type VenueSortRuleSchema = v.InferOutput<typeof VenueSortRuleSchema>
