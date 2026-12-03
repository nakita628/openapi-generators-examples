import { type } from 'arktype'

export const UserGroupIdSchema = type(
  "'Nothing' | 'Limited' | 'Regular' | 'Trusted' | 'Moderator' | 'Admin'",
)

export type UserGroupIdSchema = typeof UserGroupIdSchema.infer

export const UserLanguageProficiencySchema = type(
  "'Nothing' | 'Basics' | 'Intermediate' | 'Advanced' | 'Native'",
)

export type UserLanguageProficiencySchema = typeof UserLanguageProficiencySchema.infer

export const UserKnownLanguageContractSchema = type({
  'cultureCode?': 'string | null',
  'proficiency?': UserLanguageProficiencySchema,
  '+': 'reject',
})

export type UserKnownLanguageContractSchema = typeof UserKnownLanguageContractSchema.infer

export const EntryThumbForApiContractSchema = type({
  'mime?': 'string | null',
  'name?': 'string | null',
  'urlOriginal?': 'string | null',
  'urlSmallThumb?': 'string | null',
  'urlThumb?': 'string | null',
  'urlTinyThumb?': 'string | null',
  '+': 'reject',
})

export type EntryThumbForApiContractSchema = typeof EntryThumbForApiContractSchema.infer

export const OldUsernameContractSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'oldName?': 'string | null',
  '+': 'reject',
})

export type OldUsernameContractSchema = typeof OldUsernameContractSchema.infer

export const UserForApiContractSchema = type({
  'active?': 'boolean',
  'groupId?': UserGroupIdSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'knownLanguages?': type(type(UserKnownLanguageContractSchema).array()).or('null'),
  'mainPicture?': EntryThumbForApiContractSchema,
  'memberSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': 'string | null',
  'oldUsernames?': type(type(OldUsernameContractSchema).array()).or('null'),
  'verifiedArtist?': 'boolean',
  '+': 'reject',
})

export type UserForApiContractSchema = typeof UserForApiContractSchema.infer

export const EntryStatusSchema = type("'Draft' | 'Finished' | 'Approved' | 'Locked'")

export type EntryStatusSchema = typeof EntryStatusSchema.infer

export const ArchivedObjectVersionForApiContractSchema = type({
  'agentName?': 'string | null',
  'anythingChanged?': 'boolean',
  'author?': UserForApiContractSchema,
  'changedFields?': 'string[] | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hidden?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSnapshot?': 'boolean',
  'notes?': 'string | null',
  'reason?': 'string | null',
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArchivedObjectVersionForApiContractSchema =
  typeof ArchivedObjectVersionForApiContractSchema.infer

export const EntryEditEventSchema = type("'Created' | 'Updated' | 'Deleted' | 'Restored'")

export type EntryEditEventSchema = typeof EntryEditEventSchema.infer

export const ArtistTypeSchema = type.enumerated(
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
)

export type ArtistTypeSchema = typeof ArtistTypeSchema.infer

export const ContentLanguageSelectionSchema = type(
  "'Unspecified' | 'Japanese' | 'Romaji' | 'English'",
)

export type ContentLanguageSelectionSchema = typeof ContentLanguageSelectionSchema.infer

export const DiscTypeSchema = type(
  "'Unknown' | 'Album' | 'Single' | 'EP' | 'SplitAlbum' | 'Compilation' | 'Video' | 'Artbook' | 'Game' | 'Fanmade' | 'Instrumental' | 'Other'",
)

export type DiscTypeSchema = typeof DiscTypeSchema.infer

export const EntryTypeSchema = type(
  "'Undefined' | 'Album' | 'Artist' | 'DiscussionTopic' | 'PV' | 'ReleaseEvent' | 'ReleaseEventSeries' | 'Song' | 'SongList' | 'Tag' | 'User' | 'Venue'",
)

export type EntryTypeSchema = typeof EntryTypeSchema.infer

export const EventCategorySchema = type(
  "'Unspecified' | 'AlbumRelease' | 'Anniversary' | 'Club' | 'Concert' | 'Contest' | 'Convention' | 'Other' | 'Festival'",
)

export type EventCategorySchema = typeof EventCategorySchema.infer

export const LocalizedStringContractSchema = type({
  'language?': ContentLanguageSelectionSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type LocalizedStringContractSchema = typeof LocalizedStringContractSchema.infer

export const PVExtendedMetadataSchema = type({ 'json?': 'string | null', '+': 'reject' })

export type PVExtendedMetadataSchema = typeof PVExtendedMetadataSchema.infer

export const PVTypeSchema = type("'Original' | 'Reprint' | 'Other'")

export type PVTypeSchema = typeof PVTypeSchema.infer

export const PVServiceSchema = type(
  "'NicoNicoDouga' | 'Youtube' | 'SoundCloud' | 'Vimeo' | 'Piapro' | 'Bilibili' | 'File' | 'LocalFile' | 'Creofuga' | 'Bandcamp'",
)

export type PVServiceSchema = typeof PVServiceSchema.infer

export const PVContractSchema = type({
  'author?': 'string | null',
  'createdBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'disabled?': 'boolean',
  'extendedMetadata?': PVExtendedMetadataSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'length?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'publishDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pvId?': 'string | null',
  'pvType?': PVTypeSchema,
  'service?': PVServiceSchema,
  'thumbUrl?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type PVContractSchema = typeof PVContractSchema.infer

export const SongListFeaturedCategorySchema = type(
  "'Nothing' | 'Concerts' | 'VocaloidRanking' | 'Pools' | 'Other'",
)

export type SongListFeaturedCategorySchema = typeof SongListFeaturedCategorySchema.infer

export const SongTypeSchema = type(
  "'Unspecified' | 'Original' | 'Remaster' | 'Remix' | 'Cover' | 'Arrangement' | 'Instrumental' | 'Mashup' | 'MusicPV' | 'DramaPV' | 'Live' | 'Illustration' | 'Other'",
)

export type SongTypeSchema = typeof SongTypeSchema.infer

export const TagBaseContractSchema = type({
  'additionalNames?': 'string | null',
  'categoryName?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'urlSlug?': 'string | null',
  '+': 'reject',
})

export type TagBaseContractSchema = typeof TagBaseContractSchema.infer

export const TagUsageForApiContractSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tag?': TagBaseContractSchema,
  '+': 'reject',
})

export type TagUsageForApiContractSchema = typeof TagUsageForApiContractSchema.infer

export const WebLinkCategorySchema = type("'Official' | 'Commercial' | 'Reference' | 'Other'")

export type WebLinkCategorySchema = typeof WebLinkCategorySchema.infer

export const ArchivedWebLinkContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'disabled?': 'boolean',
  'url?': 'string | null',
  '+': 'reject',
})

export type ArchivedWebLinkContractSchema = typeof ArchivedWebLinkContractSchema.infer

export const EntryForApiContractSchema = type({
  'activityDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'additionalNames?': 'string | null',
  'artistString?': 'string | null',
  'artistType?': ArtistTypeSchema,
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultName?': 'string | null',
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'description?': 'string | null',
  'discType?': DiscTypeSchema,
  'entryType?': EntryTypeSchema,
  'eventCategory?': EventCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'pvs?': type(type(PVContractSchema).array()).or('null'),
  'releaseEventSeriesName?': 'string | null',
  'songListFeaturedCategory?': SongListFeaturedCategorySchema,
  'songType?': SongTypeSchema,
  'status?': EntryStatusSchema,
  'tagCategoryName?': 'string | null',
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'urlSlug?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(ArchivedWebLinkContractSchema).array()).or('null'),
  '+': 'reject',
})

export type EntryForApiContractSchema = typeof EntryForApiContractSchema.infer

export const ActivityEntryForApiContractSchema = type({
  'archivedVersion?': ArchivedObjectVersionForApiContractSchema,
  'author?': UserForApiContractSchema,
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'editEvent?': EntryEditEventSchema,
  'entry?': EntryForApiContractSchema,
  '+': 'reject',
})

export type ActivityEntryForApiContractSchema = typeof ActivityEntryForApiContractSchema.infer

export const ActivityEntryForApiContractPartialFindResultSchema = type({
  'items?': type(type(ActivityEntryForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ActivityEntryForApiContractPartialFindResultSchema =
  typeof ActivityEntryForApiContractPartialFindResultSchema.infer

export const ActivityEntryOptionalFieldsSchema = type("'None' | 'ArchivedVersion' | 'Entry'")

export type ActivityEntryOptionalFieldsSchema = typeof ActivityEntryOptionalFieldsSchema.infer

export const ActivityEntrySortRuleSchema = type("'CreateDateDescending' | 'CreateDate'")

export type ActivityEntrySortRuleSchema = typeof ActivityEntrySortRuleSchema.infer

export const AdvancedFilterTypeSchema = type(
  "'Nothing' | 'ArtistType' | 'WebLink' | 'HasUserAccount' | 'RootVoicebank' | 'VoiceProvider' | 'HasStoreLink' | 'HasTracks' | 'NoCoverPicture' | 'HasAlbum' | 'HasOriginalMedia' | 'HasMedia' | 'HasMultipleVoicebanks' | 'HasPublishDate' | 'Lyrics' | 'LyricsContent'",
)

export type AdvancedFilterTypeSchema = typeof AdvancedFilterTypeSchema.infer

export const AdvancedSearchFilterParamsSchema = type({
  'filterType?': AdvancedFilterTypeSchema,
  'negate?': 'boolean',
  'param?': 'string | null',
  '+': 'reject',
})

export type AdvancedSearchFilterParamsSchema = typeof AdvancedSearchFilterParamsSchema.infer

export const OptionalDateTimeContractSchema = type({
  'day?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'formatted?': 'string | null',
  'isEmpty?': 'boolean',
  'month?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type OptionalDateTimeContractSchema = typeof OptionalDateTimeContractSchema.infer

export const ArtistContractSchema = type({
  'additionalNames?': 'string | null',
  'artistType?': ArtistTypeSchema,
  'deleted?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'pictureMime?': 'string | null',
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistContractSchema = typeof ArtistContractSchema.infer

export const ArtistEventRolesSchema = type(
  "'Default' | 'Dancer' | 'DJ' | 'Instrumentalist' | 'Organizer' | 'Promoter' | 'VJ' | 'Vocalist' | 'VoiceManipulator' | 'OtherPerformer' | 'Other'",
)

export type ArtistEventRolesSchema = typeof ArtistEventRolesSchema.infer

export const ArtistForEventContractSchema = type({
  'artist?': ArtistContractSchema,
  'effectiveRoles?': ArtistEventRolesSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'roles?': ArtistEventRolesSchema,
  '+': 'reject',
})

export type ArtistForEventContractSchema = typeof ArtistForEventContractSchema.infer

export const WebLinkContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'descriptionOrUrl?': 'string | null',
  'disabled?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type WebLinkContractSchema = typeof WebLinkContractSchema.infer

export const ReleaseEventSeriesContractSchema = type({
  'additionalNames?': 'string | null',
  'category?': EventCategorySchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'pictureMime?': 'string | null',
  'status?': EntryStatusSchema,
  'urlSlug?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkContractSchema).array()).or('null'),
  '+': 'reject',
})

export type ReleaseEventSeriesContractSchema = typeof ReleaseEventSeriesContractSchema.infer

export const SongListBaseContractSchema = type({
  'featuredCategory?': SongListFeaturedCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type SongListBaseContractSchema = typeof SongListBaseContractSchema.infer

export const OptionalGeoPointContractSchema = type({
  'formatted?': 'string | null',
  'hasValue?': 'boolean',
  'latitude?': 'number | null',
  'longitude?': 'number | null',
  '+': 'reject',
})

export type OptionalGeoPointContractSchema = typeof OptionalGeoPointContractSchema.infer

export const VenueContractSchema = type({
  'additionalNames?': 'string | null',
  'address?': 'string | null',
  'addressCountryCode?': 'string | null',
  'coordinates?': OptionalGeoPointContractSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkContractSchema).array()).or('null'),
  '+': 'reject',
})

export type VenueContractSchema = typeof VenueContractSchema.infer

export const ReleaseEventContractSchema = type({
  'additionalNames?': 'string | null',
  'category?': EventCategorySchema,
  'customName?': 'boolean',
  'date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'deleted?': 'boolean',
  'description?': 'string | null',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'hasVenueOrVenueName?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inheritedCategory?': EventCategorySchema,
  'name?': 'string | null',
  'pictureMime?': 'string | null',
  'series?': ReleaseEventSeriesContractSchema,
  'songList?': SongListBaseContractSchema,
  'status?': EntryStatusSchema,
  'urlSlug?': 'string | null',
  'venue?': VenueContractSchema,
  'venueName?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReleaseEventContractSchema = typeof ReleaseEventContractSchema.infer

export const WebLinkForApiContractSchema = type({
  'category?': WebLinkCategorySchema,
  'description?': 'string | null',
  'descriptionOrUrl?': 'string | null',
  'disabled?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type WebLinkForApiContractSchema = typeof WebLinkForApiContractSchema.infer

export const VenueForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'address?': 'string | null',
  'addressCountryCode?': 'string | null',
  'coordinates?': OptionalGeoPointContractSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'events?': type(type(ReleaseEventContractSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type VenueForApiContractSchema = typeof VenueForApiContractSchema.infer

export const ReleaseEventForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'artists?': type(type(ArtistForEventContractSchema).array()).or('null'),
  'category?': EventCategorySchema,
  'date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'pvs?': type(type(PVContractSchema).array()).or('null'),
  'series?': ReleaseEventSeriesContractSchema,
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'seriesNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesSuffix?': 'string | null',
  'songList?': SongListBaseContractSchema,
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'urlSlug?': 'string | null',
  'venue?': VenueForApiContractSchema,
  'venueName?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type ReleaseEventForApiContractSchema = typeof ReleaseEventForApiContractSchema.infer

export const AlbumContractSchema = type({
  'additionalNames?': 'string | null',
  'artistString?': 'string | null',
  'coverPictureMime?': 'string | null',
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted?': 'boolean',
  'discType?': DiscTypeSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'ratingAverage?': 'number',
  'ratingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseDate?': OptionalDateTimeContractSchema,
  'releaseEvent?': ReleaseEventForApiContractSchema,
  'status?': EntryStatusSchema,
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AlbumContractSchema = typeof AlbumContractSchema.infer

export const DiscMediaTypeSchema = type("'Audio' | 'Video'")

export type DiscMediaTypeSchema = typeof DiscMediaTypeSchema.infer

export const AlbumDiscPropertiesContractSchema = type({
  'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediaType?': DiscMediaTypeSchema,
  'name?': 'string | null',
  '+': 'reject',
})

export type AlbumDiscPropertiesContractSchema = typeof AlbumDiscPropertiesContractSchema.infer

export const ArtistCategoriesSchema = type(
  "'Nothing' | 'Vocalist' | 'Producer' | 'Animator' | 'Label' | 'Circle' | 'Other' | 'Band' | 'Illustrator' | 'Subject'",
)

export type ArtistCategoriesSchema = typeof ArtistCategoriesSchema.infer

export const ArtistRolesSchema = type.enumerated(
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
)

export type ArtistRolesSchema = typeof ArtistRolesSchema.infer

export const ArtistForAlbumForApiContractSchema = type({
  'artist?': ArtistContractSchema,
  'categories?': ArtistCategoriesSchema,
  'effectiveRoles?': ArtistRolesSchema,
  'isSupport?': 'boolean',
  'name?': 'string | null',
  'roles?': ArtistRolesSchema,
  '+': 'reject',
})

export type ArtistForAlbumForApiContractSchema = typeof ArtistForAlbumForApiContractSchema.infer

export const AlbumIdentifierContractSchema = type({ 'value?': 'string | null', '+': 'reject' })

export type AlbumIdentifierContractSchema = typeof AlbumIdentifierContractSchema.infer

export const SongVoteRatingSchema = type("'Nothing' | 'Dislike' | 'Like' | 'Favorite'")

export type SongVoteRatingSchema = typeof SongVoteRatingSchema.infer

export const ArtistForSongContractSchema = type({
  'artist?': ArtistContractSchema,
  'categories?': ArtistCategoriesSchema,
  'effectiveRoles?': ArtistRolesSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isCustomName?': 'boolean',
  'isSupport?': 'boolean',
  'name?': 'string | null',
  'roles?': ArtistRolesSchema,
  '+': 'reject',
})

export type ArtistForSongContractSchema = typeof ArtistForSongContractSchema.infer

export const TranslationTypeSchema = type("'Original' | 'Romanized' | 'Translation'")

export type TranslationTypeSchema = typeof TranslationTypeSchema.infer

export const LyricsForSongContractSchema = type({
  'cultureCode?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'translationType?': TranslationTypeSchema,
  'url?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type LyricsForSongContractSchema = typeof LyricsForSongContractSchema.infer

export const PVServicesSchema = type(
  "'Nothing' | 'NicoNicoDouga' | 'Youtube' | 'SoundCloud' | 'Vimeo' | 'Piapro' | 'Bilibili' | 'File' | 'LocalFile' | 'Creofuga' | 'Bandcamp'",
)

export type PVServicesSchema = typeof PVServicesSchema.infer

export const SongForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'albums?': type(type(AlbumContractSchema).array()).or('null'),
  'artistString?': 'string | null',
  'artists?': type(type(ArtistForSongContractSchema).array()).or('null'),
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultName?': 'string | null',
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'deleted?': 'boolean',
  'favoritedTimes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lengthSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lyrics?': type(type(LyricsForSongContractSchema).array()).or('null'),
  'mainPicture?': EntryThumbForApiContractSchema,
  'maxMilliBpm?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mergedTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minMilliBpm?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'originalVersionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'publishDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pvServices?': PVServicesSchema,
  'pvs?': type(type(PVContractSchema).array()).or('null'),
  'ratingScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseEvent?': ReleaseEventForApiContractSchema,
  'songType?': SongTypeSchema,
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'thumbUrl?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type SongForApiContractSchema = typeof SongForApiContractSchema.infer

export const SongInAlbumForApiContractSchema = type({
  'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'rating?': SongVoteRatingSchema,
  'song?': SongForApiContractSchema,
  'trackNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SongInAlbumForApiContractSchema = typeof SongInAlbumForApiContractSchema.infer

export const AlbumForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'artistString?': 'string | null',
  'artists?': type(type(ArtistForAlbumForApiContractSchema).array()).or('null'),
  'barcode?': 'string | null',
  'catalogNumber?': 'string | null',
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultName?': 'string | null',
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'discType?': DiscTypeSchema,
  'discs?': type(type(AlbumDiscPropertiesContractSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'identifiers?': type(type(AlbumIdentifierContractSchema).array()).or('null'),
  'mainPicture?': EntryThumbForApiContractSchema,
  'mergedTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'pvs?': type(type(PVContractSchema).array()).or('null'),
  'ratingAverage?': 'number',
  'ratingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseDate?': OptionalDateTimeContractSchema,
  'releaseEvent?': ReleaseEventForApiContractSchema,
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'tracks?': type(type(SongInAlbumForApiContractSchema).array()).or('null'),
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type AlbumForApiContractSchema = typeof AlbumForApiContractSchema.infer

export const AlbumForApiContractPartialFindResultSchema = type({
  'items?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AlbumForApiContractPartialFindResultSchema =
  typeof AlbumForApiContractPartialFindResultSchema.infer

export const MediaTypeSchema = type("'PhysicalDisc' | 'DigitalDownload' | 'Other'")

export type MediaTypeSchema = typeof MediaTypeSchema.infer

export const PurchaseStatusSchema = type("'Nothing' | 'Wishlisted' | 'Ordered' | 'Owned'")

export type PurchaseStatusSchema = typeof PurchaseStatusSchema.infer

export const AlbumForUserForApiContractSchema = type({
  'album?': AlbumForApiContractSchema,
  'mediaType?': MediaTypeSchema,
  'purchaseStatus?': PurchaseStatusSchema,
  'rating?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user?': UserForApiContractSchema,
  '+': 'reject',
})

export type AlbumForUserForApiContractSchema = typeof AlbumForUserForApiContractSchema.infer

export const AlbumForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(AlbumForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AlbumForUserForApiContractPartialFindResultSchema =
  typeof AlbumForUserForApiContractPartialFindResultSchema.infer

export const AlbumOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Artists' | 'Description' | 'Discs' | 'Identifiers' | 'MainPicture' | 'Names' | 'PVs' | 'ReleaseEvent' | 'Tags' | 'Tracks' | 'WebLinks'",
)

export type AlbumOptionalFieldsSchema = typeof AlbumOptionalFieldsSchema.infer

export const AlbumReviewContractSchema = type({
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'languageCode?': 'string | null',
  'text?': 'string | null',
  'title?': 'string | null',
  'user?': UserForApiContractSchema,
  '+': 'reject',
})

export type AlbumReviewContractSchema = typeof AlbumReviewContractSchema.infer

export const AlbumSortRuleSchema = type(
  "'None' | 'Name' | 'ReleaseDate' | 'ReleaseDateWithNulls' | 'AdditionDate' | 'RatingAverage' | 'RatingTotal' | 'NameThenReleaseDate' | 'CollectionCount'",
)

export type AlbumSortRuleSchema = typeof AlbumSortRuleSchema.infer

export const ArtistAlbumParticipationStatusSchema = type(
  "'Everything' | 'OnlyMainAlbums' | 'OnlyCollaborations'",
)

export type ArtistAlbumParticipationStatusSchema = typeof ArtistAlbumParticipationStatusSchema.infer

export const ArtistLinkTypeSchema = type(
  "'CharacterDesigner' | 'Group' | 'Illustrator' | 'Manager' | 'VoiceProvider'",
)

export type ArtistLinkTypeSchema = typeof ArtistLinkTypeSchema.infer

export const ArtistForArtistForApiContractSchema = type({
  'artist?': ArtistContractSchema,
  'linkType?': ArtistLinkTypeSchema,
  '+': 'reject',
})

export type ArtistForArtistForApiContractSchema = typeof ArtistForArtistForApiContractSchema.infer

export const ArtistRelationsForApiSchema = type({
  'latestAlbums?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'latestEvents?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'latestSongs?': type(type(SongForApiContractSchema).array()).or('null'),
  'popularAlbums?': type(type(AlbumForApiContractSchema).array()).or('null'),
  'popularSongs?': type(type(SongForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type ArtistRelationsForApiSchema = typeof ArtistRelationsForApiSchema.infer

export const ArtistForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'artistLinks?': type(type(ArtistForArtistForApiContractSchema).array()).or('null'),
  'artistLinksReverse?': type(type(ArtistForArtistForApiContractSchema).array()).or('null'),
  'artistType?': ArtistTypeSchema,
  'baseVoicebank?': ArtistContractSchema,
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultName?': 'string | null',
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'mergedTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'pictureMime?': 'string | null',
  'relations?': ArtistRelationsForApiSchema,
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type ArtistForApiContractSchema = typeof ArtistForApiContractSchema.infer

export const ArtistForApiContractPartialFindResultSchema = type({
  'items?': type(type(ArtistForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistForApiContractPartialFindResultSchema =
  typeof ArtistForApiContractPartialFindResultSchema.infer

export const ArtistForUserForApiContractSchema = type({
  'artist?': ArtistForApiContractSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistForUserForApiContractSchema = typeof ArtistForUserForApiContractSchema.infer

export const ArtistForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(ArtistForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistForUserForApiContractPartialFindResultSchema =
  typeof ArtistForUserForApiContractPartialFindResultSchema.infer

export const ArtistOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'ArtistLinks' | 'ArtistLinksReverse' | 'BaseVoicebank' | 'Description' | 'MainPicture' | 'Names' | 'Tags' | 'WebLinks'",
)

export type ArtistOptionalFieldsSchema = typeof ArtistOptionalFieldsSchema.infer

export const ArtistRelationsFieldsSchema = type(
  "'None' | 'LatestAlbums' | 'LatestEvents' | 'LatestSongs' | 'PopularAlbums' | 'PopularSongs' | 'All'",
)

export type ArtistRelationsFieldsSchema = typeof ArtistRelationsFieldsSchema.infer

export const ArtistSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'AdditionDateAsc' | 'ReleaseDate' | 'SongCount' | 'SongRating' | 'FollowerCount' | 'ArtistType'",
)

export type ArtistSortRuleSchema = typeof ArtistSortRuleSchema.infer

export const CommentForApiContractSchema = type({
  'author?': UserForApiContractSchema,
  'authorName?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'entry?': EntryForApiContractSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string | null',
  '+': 'reject',
})

export type CommentForApiContractSchema = typeof CommentForApiContractSchema.infer

export const CommentForApiContractPartialFindResultSchema = type({
  'items?': type(type(CommentForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CommentForApiContractPartialFindResultSchema =
  typeof CommentForApiContractPartialFindResultSchema.infer

export const CommentOptionalFieldsSchema = type("'None' | 'Entry'")

export type CommentOptionalFieldsSchema = typeof CommentOptionalFieldsSchema.infer

export const CommentSortRuleSchema = type("'CreateDateDescending' | 'CreateDate'")

export type CommentSortRuleSchema = typeof CommentSortRuleSchema.infer

export const ContentLanguagePreferenceSchema = type("'Default' | 'Japanese' | 'Romaji' | 'English'")

export type ContentLanguagePreferenceSchema = typeof ContentLanguagePreferenceSchema.infer

export const UserReportTypeSchema = type(
  "'MaliciousIP' | 'Spamming' | 'RemovePermissions' | 'Other'",
)

export type UserReportTypeSchema = typeof UserReportTypeSchema.infer

export const CreateReportModelSchema = type({
  'reason?': 'string | null',
  'reportType?': UserReportTypeSchema,
  '+': 'reject',
})

export type CreateReportModelSchema = typeof CreateReportModelSchema.infer

export const DiscussionFolderContractSchema = type({
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastTopicAuthor?': UserForApiContractSchema,
  'lastTopicDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': 'string | null',
  'topicCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DiscussionFolderContractSchema = typeof DiscussionFolderContractSchema.infer

export const DiscussionFolderOptionalFieldsSchema = type("'None' | 'LastTopic' | 'TopicCount'")

export type DiscussionFolderOptionalFieldsSchema = typeof DiscussionFolderOptionalFieldsSchema.infer

export const DiscussionTopicContractSchema = type({
  'author?': UserForApiContractSchema,
  'commentCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'comments?': type(type(CommentForApiContractSchema).array()).or('null'),
  'content?': 'string | null',
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'folderId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastComment?': CommentForApiContractSchema,
  'locked?': 'boolean',
  'name?': 'string | null',
  '+': 'reject',
})

export type DiscussionTopicContractSchema = typeof DiscussionTopicContractSchema.infer

export const DiscussionTopicContractPartialFindResultSchema = type({
  'items?': type(type(DiscussionTopicContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type DiscussionTopicContractPartialFindResultSchema =
  typeof DiscussionTopicContractPartialFindResultSchema.infer

export const DiscussionTopicOptionalFieldsSchema = type(
  "'None' | 'Comments' | 'CommentCount' | 'Content' | 'LastComment' | 'All'",
)

export type DiscussionTopicOptionalFieldsSchema = typeof DiscussionTopicOptionalFieldsSchema.infer

export const DiscussionTopicSortRuleSchema = type(
  "'None' | 'Name' | 'DateCreated' | 'LastCommentDate'",
)

export type DiscussionTopicSortRuleSchema = typeof DiscussionTopicSortRuleSchema.infer

export const DistanceUnitSchema = type("'Kilometers' | 'Miles'")

export type DistanceUnitSchema = typeof DistanceUnitSchema.infer

export const EnglishTranslatedStringContractSchema = type({
  'english?': 'string | null',
  'original?': 'string | null',
  '+': 'reject',
})

export type EnglishTranslatedStringContractSchema =
  typeof EnglishTranslatedStringContractSchema.infer

export const EntryEditDataContractSchema = type({
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'userName?': 'string | null',
  '+': 'reject',
})

export type EntryEditDataContractSchema = typeof EntryEditDataContractSchema.infer

export const EntryForApiContractPartialFindResultSchema = type({
  'items?': type(type(EntryForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EntryForApiContractPartialFindResultSchema =
  typeof EntryForApiContractPartialFindResultSchema.infer

export const EntryOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'MainPicture' | 'Names' | 'PVs' | 'Tags' | 'WebLinks'",
)

export type EntryOptionalFieldsSchema = typeof EntryOptionalFieldsSchema.infer

export const EntrySortRuleSchema = type("'None' | 'Name' | 'AdditionDate' | 'ActivityDate'")

export type EntrySortRuleSchema = typeof EntrySortRuleSchema.infer

export const EntryTypesSchema = type(
  "'Nothing' | 'Album' | 'Artist' | 'DiscussionTopic' | 'PV' | 'ReleaseEvent' | 'ReleaseEventSeries' | 'Song' | 'SongList' | 'Tag' | 'User' | 'Venue'",
)

export type EntryTypesSchema = typeof EntryTypesSchema.infer

export const EventReportTypeSchema = type("'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'")

export type EventReportTypeSchema = typeof EventReportTypeSchema.infer

export const EventSortRuleSchema = type(
  "'None' | 'Name' | 'Date' | 'AdditionDate' | 'SeriesName' | 'VenueName'",
)

export type EventSortRuleSchema = typeof EventSortRuleSchema.infer

export const LocalizedStringWithIdContractSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'language?': ContentLanguageSelectionSchema,
  'value?': 'string | null',
  '+': 'reject',
})

export type LocalizedStringWithIdContractSchema = typeof LocalizedStringWithIdContractSchema.infer

export const LogicalGroupingSchema = type("'And' | 'Or'")

export type LogicalGroupingSchema = typeof LogicalGroupingSchema.infer

export const NameMatchModeSchema = type("'Auto' | 'Partial' | 'StartsWith' | 'Exact' | 'Words'")

export type NameMatchModeSchema = typeof NameMatchModeSchema.infer

export const SongContractSchema = type({
  'additionalNames?': 'string | null',
  'artistString?': 'string | null',
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted?': 'boolean',
  'favoritedTimes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lengthSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nicoId?': 'string | null',
  'publishDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pvServices?': PVServicesSchema,
  'ratingScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'songType?': SongTypeSchema,
  'status?': EntryStatusSchema,
  'thumbUrl?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SongContractSchema = typeof SongContractSchema.infer

export const PVForSongContractSchema = type({
  'author?': 'string | null',
  'createdBy?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'disabled?': 'boolean',
  'extendedMetadata?': PVExtendedMetadataSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'length?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'publishDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pvId?': 'string | null',
  'pvType?': PVTypeSchema,
  'service?': PVServiceSchema,
  'song?': SongContractSchema,
  'thumbUrl?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type PVForSongContractSchema = typeof PVForSongContractSchema.infer

export const PVForSongContractPartialFindResultSchema = type({
  'items?': type(type(PVForSongContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PVForSongContractPartialFindResultSchema =
  typeof PVForSongContractPartialFindResultSchema.infer

export const PurchaseStatusesSchema = type("'Nothing' | 'Wishlisted' | 'Ordered' | 'Owned' | 'All'")

export type PurchaseStatusesSchema = typeof PurchaseStatusesSchema.infer

export const RatedSongForUserForApiContractSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rating?': SongVoteRatingSchema,
  'song?': SongForApiContractSchema,
  'user?': UserForApiContractSchema,
  '+': 'reject',
})

export type RatedSongForUserForApiContractSchema = typeof RatedSongForUserForApiContractSchema.infer

export const RatedSongForUserForApiContractPartialFindResultSchema = type({
  'items?': type(type(RatedSongForUserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type RatedSongForUserForApiContractPartialFindResultSchema =
  typeof RatedSongForUserForApiContractPartialFindResultSchema.infer

export const RatedSongForUserSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'PublishDate' | 'FavoritedTimes' | 'RatingScore' | 'RatingDate'",
)

export type RatedSongForUserSortRuleSchema = typeof RatedSongForUserSortRuleSchema.infer

export const RelatedSongsContractSchema = type({
  'artistMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  'likeMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  'tagMatches?': type(type(SongForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type RelatedSongsContractSchema = typeof RelatedSongsContractSchema.infer

export const ReleaseEventForApiContractPartialFindResultSchema = type({
  'items?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReleaseEventForApiContractPartialFindResultSchema =
  typeof ReleaseEventForApiContractPartialFindResultSchema.infer

export const ReleaseEventOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Artists' | 'Description' | 'MainPicture' | 'Names' | 'Series' | 'SongList' | 'Tags' | 'Venue' | 'WebLinks' | 'PVs'",
)

export type ReleaseEventOptionalFieldsSchema = typeof ReleaseEventOptionalFieldsSchema.infer

export const ReleaseEventSeriesForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'category?': EventCategorySchema,
  'description?': 'string | null',
  'events?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'urlSlug?': 'string | null',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type ReleaseEventSeriesForApiContractSchema =
  typeof ReleaseEventSeriesForApiContractSchema.infer

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = type({
  'items?': type(type(ReleaseEventSeriesForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ReleaseEventSeriesForApiContractPartialFindResultSchema =
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema.infer

export const ReleaseEventSeriesForEditForApiContractSchema = type({
  'category?': EventCategorySchema,
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringWithIdContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type ReleaseEventSeriesForEditForApiContractSchema =
  typeof ReleaseEventSeriesForEditForApiContractSchema.infer

export const ReleaseEventSeriesOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'Events' | 'MainPicture' | 'Names' | 'WebLinks'",
)

export type ReleaseEventSeriesOptionalFieldsSchema =
  typeof ReleaseEventSeriesOptionalFieldsSchema.infer

export const SongForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SongForApiContractPartialFindResultSchema =
  typeof SongForApiContractPartialFindResultSchema.infer

export const SongInListEditContractSchema = type({
  'notes?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'song?': SongForApiContractSchema,
  'songInListId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SongInListEditContractSchema = typeof SongInListEditContractSchema.infer

export const SongInListForApiContractSchema = type({
  'notes?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'song?': SongForApiContractSchema,
  '+': 'reject',
})

export type SongInListForApiContractSchema = typeof SongInListForApiContractSchema.infer

export const SongInListForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongInListForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SongInListForApiContractPartialFindResultSchema =
  typeof SongInListForApiContractPartialFindResultSchema.infer

export const SongListForApiContractSchema = type({
  'author?': UserForApiContractSchema,
  'deleted?': 'boolean',
  'description?': 'string | null',
  'eventDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'events?': type(type(ReleaseEventForApiContractSchema).array()).or('null'),
  'featuredCategory?': SongListFeaturedCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latestComments?': type(type(CommentForApiContractSchema).array()).or('null'),
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'status?': EntryStatusSchema,
  'tags?': type(type(TagUsageForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type SongListForApiContractSchema = typeof SongListForApiContractSchema.infer

export const SongListForApiContractPartialFindResultSchema = type({
  'items?': type(type(SongListForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SongListForApiContractPartialFindResultSchema =
  typeof SongListForApiContractPartialFindResultSchema.infer

export const SongListForEditForApiContractSchema = type({
  'deleted?': 'boolean',
  'description?': 'string | null',
  'eventDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'featuredCategory?': SongListFeaturedCategorySchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'songLinks?': type(type(SongInListEditContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'updateNotes?': 'string | null',
  '+': 'reject',
})

export type SongListForEditForApiContractSchema = typeof SongListForEditForApiContractSchema.infer

export const SongListOptionalFieldsSchema = type(
  "'None' | 'Description' | 'Events' | 'MainPicture' | 'Tags'",
)

export type SongListOptionalFieldsSchema = typeof SongListOptionalFieldsSchema.infer

export const SongListSortRuleSchema = type("'None' | 'Name' | 'Date' | 'CreateDate'")

export type SongListSortRuleSchema = typeof SongListSortRuleSchema.infer

export const SongOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Albums' | 'Artists' | 'Lyrics' | 'MainPicture' | 'Names' | 'PVs' | 'ReleaseEvent' | 'Tags' | 'ThumbUrl' | 'WebLinks' | 'Bpm'",
)

export type SongOptionalFieldsSchema = typeof SongOptionalFieldsSchema.infer

export const SongRatingContractSchema = type({ 'rating?': SongVoteRatingSchema, '+': 'reject' })

export type SongRatingContractSchema = typeof SongRatingContractSchema.infer

export const SongSortRuleSchema = type(
  "'None' | 'Name' | 'AdditionDate' | 'PublishDate' | 'FavoritedTimes' | 'RatingScore' | 'TagUsageCount' | 'SongType'",
)

export type SongSortRuleSchema = typeof SongSortRuleSchema.infer

export const SongVocalistSelectionSchema = type("'Nothing' | 'Vocaloid' | 'UTAU' | 'Other'")

export type SongVocalistSelectionSchema = typeof SongVocalistSelectionSchema.infer

export const SortDirectionSchema = type("'Ascending' | 'Descending'")

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const TagForApiContractSchema = type({
  'additionalNames?': 'string | null',
  'aliasedTo?': TagBaseContractSchema,
  'categoryName?': 'string | null',
  'createDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'defaultNameLanguage?': ContentLanguageSelectionSchema,
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mainPicture?': EntryThumbForApiContractSchema,
  'name?': 'string | null',
  'names?': type(type(LocalizedStringWithIdContractSchema).array()).or('null'),
  'parent?': TagBaseContractSchema,
  'relatedTags?': type(type(TagBaseContractSchema).array()).or('null'),
  'status?': EntryStatusSchema,
  'targets?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'translatedDescription?': EnglishTranslatedStringContractSchema,
  'urlSlug?': 'string | null',
  'usageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webLinks?': type(type(WebLinkForApiContractSchema).array()).or('null'),
  '+': 'reject',
})

export type TagForApiContractSchema = typeof TagForApiContractSchema.infer

export const TagForApiContractPartialFindResultSchema = type({
  'items?': type(type(TagForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type TagForApiContractPartialFindResultSchema =
  typeof TagForApiContractPartialFindResultSchema.infer

export const TagOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'AliasedTo' | 'Description' | 'MainPicture' | 'Names' | 'Parent' | 'RelatedTags' | 'TranslatedDescription' | 'WebLinks'",
)

export type TagOptionalFieldsSchema = typeof TagOptionalFieldsSchema.infer

export const TagReportTypeSchema = type("'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'")

export type TagReportTypeSchema = typeof TagReportTypeSchema.infer

export const TagSortRuleSchema = type("'Nothing' | 'Name' | 'AdditionDate' | 'UsageCount'")

export type TagSortRuleSchema = typeof TagSortRuleSchema.infer

export const TagTargetTypesSchema = type(
  "'Nothing' | 'Album' | 'Artist' | 'AlbumArtist' | 'Event' | 'Song' | 'AlbumSong' | 'ArtistSong' | 'SongList' | 'All'",
)

export type TagTargetTypesSchema = typeof TagTargetTypesSchema.infer

export const TopSongsDateFilterTypeSchema = type("'CreateDate' | 'PublishDate' | 'Popularity'")

export type TopSongsDateFilterTypeSchema = typeof TopSongsDateFilterTypeSchema.infer

export const UserEventRelationshipTypeSchema = type("'Interested' | 'Attending'")

export type UserEventRelationshipTypeSchema = typeof UserEventRelationshipTypeSchema.infer

export const UserForApiContractPartialFindResultSchema = type({
  'items?': type(type(UserForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UserForApiContractPartialFindResultSchema =
  typeof UserForApiContractPartialFindResultSchema.infer

export const UserInboxTypeSchema = type("'Nothing' | 'Received' | 'Sent' | 'Notifications'")

export type UserInboxTypeSchema = typeof UserInboxTypeSchema.infer

export const UserMessageContractSchema = type({
  'body?': 'string | null',
  'createdFormatted?': 'string | null',
  'highPriority?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'inbox?': UserInboxTypeSchema,
  'read?': 'boolean',
  'receiver?': UserForApiContractSchema,
  'sender?': UserForApiContractSchema,
  'subject?': 'string | null',
  '+': 'reject',
})

export type UserMessageContractSchema = typeof UserMessageContractSchema.infer

export const UserMessageContractPartialFindResultSchema = type({
  'items?': type(type(UserMessageContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type UserMessageContractPartialFindResultSchema =
  typeof UserMessageContractPartialFindResultSchema.infer

export const UserOptionalFieldsSchema = type(
  "'None' | 'KnownLanguages' | 'MainPicture' | 'OldUsernames'",
)

export type UserOptionalFieldsSchema = typeof UserOptionalFieldsSchema.infer

export const UserSortRuleSchema = type("'RegisterDate' | 'Name' | 'Group'")

export type UserSortRuleSchema = typeof UserSortRuleSchema.infer

export const VenueForApiContractPartialFindResultSchema = type({
  'items?': type(type(VenueForApiContractSchema).array()).or('null'),
  'term?': 'string | null',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type VenueForApiContractPartialFindResultSchema =
  typeof VenueForApiContractPartialFindResultSchema.infer

export const VenueOptionalFieldsSchema = type(
  "'None' | 'AdditionalNames' | 'Description' | 'Events' | 'Names' | 'WebLinks'",
)

export type VenueOptionalFieldsSchema = typeof VenueOptionalFieldsSchema.infer

export const VenueReportTypeSchema = type("'InvalidInfo' | 'Duplicate' | 'Inappropriate' | 'Other'")

export type VenueReportTypeSchema = typeof VenueReportTypeSchema.infer

export const VenueSortRuleSchema = type("'None' | 'Name' | 'Distance'")

export type VenueSortRuleSchema = typeof VenueSortRuleSchema.infer
