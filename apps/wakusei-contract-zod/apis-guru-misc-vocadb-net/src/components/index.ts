import * as z from 'zod'

export const UserGroupIdSchema = z.enum([
  'Nothing',
  'Limited',
  'Regular',
  'Trusted',
  'Moderator',
  'Admin',
])

export type UserGroupIdSchema = z.infer<typeof UserGroupIdSchema>

export const UserLanguageProficiencySchema = z.enum([
  'Nothing',
  'Basics',
  'Intermediate',
  'Advanced',
  'Native',
])

export type UserLanguageProficiencySchema = z.infer<typeof UserLanguageProficiencySchema>

export const UserKnownLanguageContractSchema = z.strictObject({
  cultureCode: z.string().nullable().exactOptional(),
  proficiency: UserLanguageProficiencySchema.exactOptional(),
})

export type UserKnownLanguageContractSchema = z.infer<typeof UserKnownLanguageContractSchema>

export const EntryThumbForApiContractSchema = z.strictObject({
  mime: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  urlOriginal: z.string().nullable().exactOptional(),
  urlSmallThumb: z.string().nullable().exactOptional(),
  urlThumb: z.string().nullable().exactOptional(),
  urlTinyThumb: z.string().nullable().exactOptional(),
})

export type EntryThumbForApiContractSchema = z.infer<typeof EntryThumbForApiContractSchema>

export const OldUsernameContractSchema = z.strictObject({
  date: z.iso.datetime({ offset: true }).exactOptional(),
  oldName: z.string().nullable().exactOptional(),
})

export type OldUsernameContractSchema = z.infer<typeof OldUsernameContractSchema>

export const UserForApiContractSchema = z.strictObject({
  active: z.boolean().exactOptional(),
  groupId: UserGroupIdSchema.exactOptional(),
  id: z.int32().exactOptional(),
  knownLanguages: z.array(UserKnownLanguageContractSchema).nullable().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  memberSince: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().nullable().exactOptional(),
  oldUsernames: z.array(OldUsernameContractSchema).nullable().exactOptional(),
  verifiedArtist: z.boolean().exactOptional(),
})

export type UserForApiContractSchema = z.infer<typeof UserForApiContractSchema>

export const EntryStatusSchema = z.enum(['Draft', 'Finished', 'Approved', 'Locked'])

export type EntryStatusSchema = z.infer<typeof EntryStatusSchema>

export const ArchivedObjectVersionForApiContractSchema = z.strictObject({
  agentName: z.string().nullable().exactOptional(),
  anythingChanged: z.boolean().exactOptional(),
  author: UserForApiContractSchema.exactOptional(),
  changedFields: z.array(z.string()).nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  hidden: z.boolean().exactOptional(),
  id: z.int32().exactOptional(),
  isSnapshot: z.boolean().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  version: z.int32().exactOptional(),
})

export type ArchivedObjectVersionForApiContractSchema = z.infer<
  typeof ArchivedObjectVersionForApiContractSchema
>

export const EntryEditEventSchema = z.enum(['Created', 'Updated', 'Deleted', 'Restored'])

export type EntryEditEventSchema = z.infer<typeof EntryEditEventSchema>

export const ArtistTypeSchema = z.enum([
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

export type ArtistTypeSchema = z.infer<typeof ArtistTypeSchema>

export const ContentLanguageSelectionSchema = z.enum([
  'Unspecified',
  'Japanese',
  'Romaji',
  'English',
])

export type ContentLanguageSelectionSchema = z.infer<typeof ContentLanguageSelectionSchema>

export const DiscTypeSchema = z.enum([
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

export type DiscTypeSchema = z.infer<typeof DiscTypeSchema>

export const EntryTypeSchema = z.enum([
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

export type EntryTypeSchema = z.infer<typeof EntryTypeSchema>

export const EventCategorySchema = z.enum([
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

export type EventCategorySchema = z.infer<typeof EventCategorySchema>

export const LocalizedStringContractSchema = z.strictObject({
  language: ContentLanguageSelectionSchema.exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type LocalizedStringContractSchema = z.infer<typeof LocalizedStringContractSchema>

export const PVExtendedMetadataSchema = z.strictObject({
  json: z.string().nullable().exactOptional(),
})

export type PVExtendedMetadataSchema = z.infer<typeof PVExtendedMetadataSchema>

export const PVTypeSchema = z.enum(['Original', 'Reprint', 'Other'])

export type PVTypeSchema = z.infer<typeof PVTypeSchema>

export const PVServiceSchema = z.enum([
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

export type PVServiceSchema = z.infer<typeof PVServiceSchema>

export const PVContractSchema = z.strictObject({
  author: z.string().nullable().exactOptional(),
  createdBy: z.int32().nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  extendedMetadata: PVExtendedMetadataSchema.exactOptional(),
  id: z.int32().exactOptional(),
  length: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  publishDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  pvId: z.string().nullable().exactOptional(),
  pvType: PVTypeSchema.exactOptional(),
  service: PVServiceSchema.exactOptional(),
  thumbUrl: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type PVContractSchema = z.infer<typeof PVContractSchema>

export const SongListFeaturedCategorySchema = z.enum([
  'Nothing',
  'Concerts',
  'VocaloidRanking',
  'Pools',
  'Other',
])

export type SongListFeaturedCategorySchema = z.infer<typeof SongListFeaturedCategorySchema>

export const SongTypeSchema = z.enum([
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

export type SongTypeSchema = z.infer<typeof SongTypeSchema>

export const TagBaseContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  categoryName: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  urlSlug: z.string().nullable().exactOptional(),
})

export type TagBaseContractSchema = z.infer<typeof TagBaseContractSchema>

export const TagUsageForApiContractSchema = z.strictObject({
  count: z.int32().exactOptional(),
  tag: TagBaseContractSchema.exactOptional(),
})

export type TagUsageForApiContractSchema = z.infer<typeof TagUsageForApiContractSchema>

export const WebLinkCategorySchema = z.enum(['Official', 'Commercial', 'Reference', 'Other'])

export type WebLinkCategorySchema = z.infer<typeof WebLinkCategorySchema>

export const ArchivedWebLinkContractSchema = z.strictObject({
  category: WebLinkCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ArchivedWebLinkContractSchema = z.infer<typeof ArchivedWebLinkContractSchema>

export const EntryForApiContractSchema = z.strictObject({
  activityDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  additionalNames: z.string().nullable().exactOptional(),
  artistString: z.string().nullable().exactOptional(),
  artistType: ArtistTypeSchema.exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  defaultName: z.string().nullable().exactOptional(),
  defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  discType: DiscTypeSchema.exactOptional(),
  entryType: EntryTypeSchema.exactOptional(),
  eventCategory: EventCategorySchema.exactOptional(),
  id: z.int32().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
  pvs: z.array(PVContractSchema).nullable().exactOptional(),
  releaseEventSeriesName: z.string().nullable().exactOptional(),
  songListFeaturedCategory: SongListFeaturedCategorySchema.exactOptional(),
  songType: SongTypeSchema.exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  tagCategoryName: z.string().nullable().exactOptional(),
  tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
  urlSlug: z.string().nullable().exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(ArchivedWebLinkContractSchema).nullable().exactOptional(),
})

export type EntryForApiContractSchema = z.infer<typeof EntryForApiContractSchema>

export const ActivityEntryForApiContractSchema = z.strictObject({
  archivedVersion: ArchivedObjectVersionForApiContractSchema.exactOptional(),
  author: UserForApiContractSchema.exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  editEvent: EntryEditEventSchema.exactOptional(),
  entry: EntryForApiContractSchema.exactOptional(),
})

export type ActivityEntryForApiContractSchema = z.infer<typeof ActivityEntryForApiContractSchema>

export const ActivityEntryForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ActivityEntryForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ActivityEntryForApiContractPartialFindResultSchema = z.infer<
  typeof ActivityEntryForApiContractPartialFindResultSchema
>

export const ActivityEntryOptionalFieldsSchema = z.enum(['None', 'ArchivedVersion', 'Entry'])

export type ActivityEntryOptionalFieldsSchema = z.infer<typeof ActivityEntryOptionalFieldsSchema>

export const ActivityEntrySortRuleSchema = z.enum(['CreateDateDescending', 'CreateDate'])

export type ActivityEntrySortRuleSchema = z.infer<typeof ActivityEntrySortRuleSchema>

export const AdvancedFilterTypeSchema = z.enum([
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

export type AdvancedFilterTypeSchema = z.infer<typeof AdvancedFilterTypeSchema>

export const AdvancedSearchFilterParamsSchema = z.strictObject({
  filterType: AdvancedFilterTypeSchema.exactOptional(),
  negate: z.boolean().exactOptional(),
  param: z.string().nullable().exactOptional(),
})

export type AdvancedSearchFilterParamsSchema = z.infer<typeof AdvancedSearchFilterParamsSchema>

export const OptionalDateTimeContractSchema = z.strictObject({
  day: z.int32().nullable().exactOptional(),
  formatted: z.string().nullable().exactOptional(),
  isEmpty: z.boolean().exactOptional(),
  month: z.int32().nullable().exactOptional(),
  year: z.int32().nullable().exactOptional(),
})

export type OptionalDateTimeContractSchema = z.infer<typeof OptionalDateTimeContractSchema>

export const ArtistContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  artistType: ArtistTypeSchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  pictureMime: z.string().nullable().exactOptional(),
  releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  version: z.int32().exactOptional(),
})

export type ArtistContractSchema = z.infer<typeof ArtistContractSchema>

export const ArtistEventRolesSchema = z.enum([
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

export type ArtistEventRolesSchema = z.infer<typeof ArtistEventRolesSchema>

export const ArtistForEventContractSchema = z.strictObject({
  artist: ArtistContractSchema.exactOptional(),
  effectiveRoles: ArtistEventRolesSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  roles: ArtistEventRolesSchema.exactOptional(),
})

export type ArtistForEventContractSchema = z.infer<typeof ArtistForEventContractSchema>

export const WebLinkContractSchema = z.strictObject({
  category: WebLinkCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  descriptionOrUrl: z.string().nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  id: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type WebLinkContractSchema = z.infer<typeof WebLinkContractSchema>

export const ReleaseEventSeriesContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  category: EventCategorySchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  pictureMime: z.string().nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  urlSlug: z.string().nullable().exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkContractSchema).nullable().exactOptional(),
})

export type ReleaseEventSeriesContractSchema = z.infer<typeof ReleaseEventSeriesContractSchema>

export const SongListBaseContractSchema = z.strictObject({
  featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type SongListBaseContractSchema = z.infer<typeof SongListBaseContractSchema>

export const OptionalGeoPointContractSchema = z.strictObject({
  formatted: z.string().nullable().exactOptional(),
  hasValue: z.boolean().exactOptional(),
  latitude: z.number().nullable().exactOptional(),
  longitude: z.number().nullable().exactOptional(),
})

export type OptionalGeoPointContractSchema = z.infer<typeof OptionalGeoPointContractSchema>

export const VenueContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  address: z.string().nullable().exactOptional(),
  addressCountryCode: z.string().nullable().exactOptional(),
  coordinates: OptionalGeoPointContractSchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkContractSchema).nullable().exactOptional(),
})

export type VenueContractSchema = z.infer<typeof VenueContractSchema>

export const ReleaseEventContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  category: EventCategorySchema.exactOptional(),
  customName: z.boolean().exactOptional(),
  date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  hasVenueOrVenueName: z.boolean().meta({ readOnly: true }).exactOptional(),
  id: z.int32().exactOptional(),
  inheritedCategory: EventCategorySchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  pictureMime: z.string().nullable().exactOptional(),
  series: ReleaseEventSeriesContractSchema.exactOptional(),
  songList: SongListBaseContractSchema.exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  urlSlug: z.string().nullable().exactOptional(),
  venue: VenueContractSchema.exactOptional(),
  venueName: z.string().nullable().exactOptional(),
  version: z.int32().exactOptional(),
})

export type ReleaseEventContractSchema = z.infer<typeof ReleaseEventContractSchema>

export const WebLinkForApiContractSchema = z.strictObject({
  category: WebLinkCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  descriptionOrUrl: z.string().nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  id: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type WebLinkForApiContractSchema = z.infer<typeof WebLinkForApiContractSchema>

export const VenueForApiContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  address: z.string().nullable().exactOptional(),
  addressCountryCode: z.string().nullable().exactOptional(),
  coordinates: OptionalGeoPointContractSchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  events: z.array(ReleaseEventContractSchema).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
})

export type VenueForApiContractSchema = z.infer<typeof VenueForApiContractSchema>

export const ReleaseEventForApiContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  artists: z.array(ArtistForEventContractSchema).nullable().exactOptional(),
  category: EventCategorySchema.exactOptional(),
  date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
  pvs: z.array(PVContractSchema).nullable().exactOptional(),
  series: ReleaseEventSeriesContractSchema.exactOptional(),
  seriesId: z.int32().nullable().exactOptional(),
  seriesNumber: z.int32().exactOptional(),
  seriesSuffix: z.string().nullable().exactOptional(),
  songList: SongListBaseContractSchema.exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
  urlSlug: z.string().nullable().exactOptional(),
  venue: VenueForApiContractSchema.exactOptional(),
  venueName: z.string().nullable().exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
})

export type ReleaseEventForApiContractSchema = z.infer<typeof ReleaseEventForApiContractSchema>

export const AlbumContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  artistString: z.string().nullable().exactOptional(),
  coverPictureMime: z.string().nullable().exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  deleted: z.boolean().exactOptional(),
  discType: DiscTypeSchema.exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  ratingAverage: z.number().exactOptional(),
  ratingCount: z.int32().exactOptional(),
  releaseDate: OptionalDateTimeContractSchema.exactOptional(),
  releaseEvent: ReleaseEventForApiContractSchema.exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  version: z.int32().exactOptional(),
})

export type AlbumContractSchema = z.infer<typeof AlbumContractSchema>

export const DiscMediaTypeSchema = z.enum(['Audio', 'Video'])

export type DiscMediaTypeSchema = z.infer<typeof DiscMediaTypeSchema>

export const AlbumDiscPropertiesContractSchema = z.strictObject({
  discNumber: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  mediaType: DiscMediaTypeSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type AlbumDiscPropertiesContractSchema = z.infer<typeof AlbumDiscPropertiesContractSchema>

export const ArtistCategoriesSchema = z.enum([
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

export type ArtistCategoriesSchema = z.infer<typeof ArtistCategoriesSchema>

export const ArtistRolesSchema = z.enum([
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

export type ArtistRolesSchema = z.infer<typeof ArtistRolesSchema>

export const ArtistForAlbumForApiContractSchema = z.strictObject({
  artist: ArtistContractSchema.exactOptional(),
  categories: ArtistCategoriesSchema.exactOptional(),
  effectiveRoles: ArtistRolesSchema.exactOptional(),
  isSupport: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  roles: ArtistRolesSchema.exactOptional(),
})

export type ArtistForAlbumForApiContractSchema = z.infer<typeof ArtistForAlbumForApiContractSchema>

export const AlbumIdentifierContractSchema = z.strictObject({
  value: z.string().nullable().exactOptional(),
})

export type AlbumIdentifierContractSchema = z.infer<typeof AlbumIdentifierContractSchema>

export const SongVoteRatingSchema = z.enum(['Nothing', 'Dislike', 'Like', 'Favorite'])

export type SongVoteRatingSchema = z.infer<typeof SongVoteRatingSchema>

export const ArtistForSongContractSchema = z.strictObject({
  artist: ArtistContractSchema.exactOptional(),
  categories: ArtistCategoriesSchema.exactOptional(),
  effectiveRoles: ArtistRolesSchema.exactOptional(),
  id: z.int32().exactOptional(),
  isCustomName: z.boolean().exactOptional(),
  isSupport: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  roles: ArtistRolesSchema.exactOptional(),
})

export type ArtistForSongContractSchema = z.infer<typeof ArtistForSongContractSchema>

export const TranslationTypeSchema = z.enum(['Original', 'Romanized', 'Translation'])

export type TranslationTypeSchema = z.infer<typeof TranslationTypeSchema>

export const LyricsForSongContractSchema = z.strictObject({
  cultureCode: z.string().nullable().default('').exactOptional(),
  id: z.int32().exactOptional(),
  source: z.string().nullable().default('').exactOptional(),
  translationType: TranslationTypeSchema.exactOptional(),
  url: z.string().nullable().default('').exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type LyricsForSongContractSchema = z.infer<typeof LyricsForSongContractSchema>

export const PVServicesSchema = z.enum([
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

export type PVServicesSchema = z.infer<typeof PVServicesSchema>

export const SongForApiContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  albums: z.array(AlbumContractSchema).nullable().exactOptional(),
  artistString: z.string().nullable().exactOptional(),
  artists: z.array(ArtistForSongContractSchema).nullable().exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  defaultName: z.string().nullable().exactOptional(),
  defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  favoritedTimes: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  lengthSeconds: z.int32().exactOptional(),
  lyrics: z.array(LyricsForSongContractSchema).nullable().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  maxMilliBpm: z.int32().nullable().exactOptional(),
  mergedTo: z.int32().exactOptional(),
  minMilliBpm: z.int32().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
  originalVersionId: z.int32().exactOptional(),
  publishDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  pvServices: PVServicesSchema.exactOptional(),
  pvs: z.array(PVContractSchema).nullable().exactOptional(),
  ratingScore: z.int32().exactOptional(),
  releaseEvent: ReleaseEventForApiContractSchema.exactOptional(),
  songType: SongTypeSchema.exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
  thumbUrl: z.string().nullable().exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
})

export type SongForApiContractSchema = z.infer<typeof SongForApiContractSchema>

export const SongInAlbumForApiContractSchema = z.strictObject({
  discNumber: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  rating: SongVoteRatingSchema.exactOptional(),
  song: SongForApiContractSchema.exactOptional(),
  trackNumber: z.int32().exactOptional(),
})

export type SongInAlbumForApiContractSchema = z.infer<typeof SongInAlbumForApiContractSchema>

export const AlbumForApiContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  artistString: z.string().nullable().exactOptional(),
  artists: z.array(ArtistForAlbumForApiContractSchema).nullable().exactOptional(),
  barcode: z.string().nullable().exactOptional(),
  catalogNumber: z.string().nullable().exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  defaultName: z.string().nullable().exactOptional(),
  defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  discType: DiscTypeSchema.exactOptional(),
  discs: z.array(AlbumDiscPropertiesContractSchema).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  identifiers: z.array(AlbumIdentifierContractSchema).nullable().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  mergedTo: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
  pvs: z.array(PVContractSchema).nullable().exactOptional(),
  ratingAverage: z.number().exactOptional(),
  ratingCount: z.int32().exactOptional(),
  releaseDate: OptionalDateTimeContractSchema.exactOptional(),
  releaseEvent: ReleaseEventForApiContractSchema.exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
  tracks: z.array(SongInAlbumForApiContractSchema).nullable().exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
})

export type AlbumForApiContractSchema = z.infer<typeof AlbumForApiContractSchema>

export const AlbumForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type AlbumForApiContractPartialFindResultSchema = z.infer<
  typeof AlbumForApiContractPartialFindResultSchema
>

export const MediaTypeSchema = z.enum(['PhysicalDisc', 'DigitalDownload', 'Other'])

export type MediaTypeSchema = z.infer<typeof MediaTypeSchema>

export const PurchaseStatusSchema = z.enum(['Nothing', 'Wishlisted', 'Ordered', 'Owned'])

export type PurchaseStatusSchema = z.infer<typeof PurchaseStatusSchema>

export const AlbumForUserForApiContractSchema = z.strictObject({
  album: AlbumForApiContractSchema.exactOptional(),
  mediaType: MediaTypeSchema.exactOptional(),
  purchaseStatus: PurchaseStatusSchema.exactOptional(),
  rating: z.int32().exactOptional(),
  user: UserForApiContractSchema.exactOptional(),
})

export type AlbumForUserForApiContractSchema = z.infer<typeof AlbumForUserForApiContractSchema>

export const AlbumForUserForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(AlbumForUserForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type AlbumForUserForApiContractPartialFindResultSchema = z.infer<
  typeof AlbumForUserForApiContractPartialFindResultSchema
>

export const AlbumOptionalFieldsSchema = z.enum([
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

export type AlbumOptionalFieldsSchema = z.infer<typeof AlbumOptionalFieldsSchema>

export const AlbumReviewContractSchema = z.strictObject({
  albumId: z.int32().exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.int32().exactOptional(),
  languageCode: z.string().nullable().exactOptional(),
  text: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  user: UserForApiContractSchema.exactOptional(),
})

export type AlbumReviewContractSchema = z.infer<typeof AlbumReviewContractSchema>

export const AlbumSortRuleSchema = z.enum([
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

export type AlbumSortRuleSchema = z.infer<typeof AlbumSortRuleSchema>

export const ArtistAlbumParticipationStatusSchema = z.enum([
  'Everything',
  'OnlyMainAlbums',
  'OnlyCollaborations',
])

export type ArtistAlbumParticipationStatusSchema = z.infer<
  typeof ArtistAlbumParticipationStatusSchema
>

export const ArtistLinkTypeSchema = z.enum([
  'CharacterDesigner',
  'Group',
  'Illustrator',
  'Manager',
  'VoiceProvider',
])

export type ArtistLinkTypeSchema = z.infer<typeof ArtistLinkTypeSchema>

export const ArtistForArtistForApiContractSchema = z.strictObject({
  artist: ArtistContractSchema.exactOptional(),
  linkType: ArtistLinkTypeSchema.exactOptional(),
})

export type ArtistForArtistForApiContractSchema = z.infer<
  typeof ArtistForArtistForApiContractSchema
>

export const ArtistRelationsForApiSchema = z.strictObject({
  latestAlbums: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
  latestEvents: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
  latestSongs: z.array(SongForApiContractSchema).nullable().exactOptional(),
  popularAlbums: z.array(AlbumForApiContractSchema).nullable().exactOptional(),
  popularSongs: z.array(SongForApiContractSchema).nullable().exactOptional(),
})

export type ArtistRelationsForApiSchema = z.infer<typeof ArtistRelationsForApiSchema>

export const ArtistForApiContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  artistLinks: z.array(ArtistForArtistForApiContractSchema).nullable().exactOptional(),
  artistLinksReverse: z.array(ArtistForArtistForApiContractSchema).nullable().exactOptional(),
  artistType: ArtistTypeSchema.exactOptional(),
  baseVoicebank: ArtistContractSchema.exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  defaultName: z.string().nullable().exactOptional(),
  defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  mergedTo: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
  pictureMime: z.string().nullable().exactOptional(),
  relations: ArtistRelationsForApiSchema.exactOptional(),
  releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
})

export type ArtistForApiContractSchema = z.infer<typeof ArtistForApiContractSchema>

export const ArtistForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ArtistForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ArtistForApiContractPartialFindResultSchema = z.infer<
  typeof ArtistForApiContractPartialFindResultSchema
>

export const ArtistForUserForApiContractSchema = z.strictObject({
  artist: ArtistForApiContractSchema.exactOptional(),
  id: z.int32().exactOptional(),
})

export type ArtistForUserForApiContractSchema = z.infer<typeof ArtistForUserForApiContractSchema>

export const ArtistForUserForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ArtistForUserForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ArtistForUserForApiContractPartialFindResultSchema = z.infer<
  typeof ArtistForUserForApiContractPartialFindResultSchema
>

export const ArtistOptionalFieldsSchema = z.enum([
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

export type ArtistOptionalFieldsSchema = z.infer<typeof ArtistOptionalFieldsSchema>

export const ArtistRelationsFieldsSchema = z.enum([
  'None',
  'LatestAlbums',
  'LatestEvents',
  'LatestSongs',
  'PopularAlbums',
  'PopularSongs',
  'All',
])

export type ArtistRelationsFieldsSchema = z.infer<typeof ArtistRelationsFieldsSchema>

export const ArtistSortRuleSchema = z.enum([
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

export type ArtistSortRuleSchema = z.infer<typeof ArtistSortRuleSchema>

export const CommentForApiContractSchema = z.strictObject({
  author: UserForApiContractSchema.exactOptional(),
  authorName: z.string().nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  entry: EntryForApiContractSchema.exactOptional(),
  id: z.int32().exactOptional(),
  message: z.string().nullable().exactOptional(),
})

export type CommentForApiContractSchema = z.infer<typeof CommentForApiContractSchema>

export const CommentForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(CommentForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type CommentForApiContractPartialFindResultSchema = z.infer<
  typeof CommentForApiContractPartialFindResultSchema
>

export const CommentOptionalFieldsSchema = z.enum(['None', 'Entry'])

export type CommentOptionalFieldsSchema = z.infer<typeof CommentOptionalFieldsSchema>

export const CommentSortRuleSchema = z.enum(['CreateDateDescending', 'CreateDate'])

export type CommentSortRuleSchema = z.infer<typeof CommentSortRuleSchema>

export const ContentLanguagePreferenceSchema = z.enum(['Default', 'Japanese', 'Romaji', 'English'])

export type ContentLanguagePreferenceSchema = z.infer<typeof ContentLanguagePreferenceSchema>

export const UserReportTypeSchema = z.enum([
  'MaliciousIP',
  'Spamming',
  'RemovePermissions',
  'Other',
])

export type UserReportTypeSchema = z.infer<typeof UserReportTypeSchema>

export const CreateReportModelSchema = z.strictObject({
  reason: z.string().nullable().exactOptional(),
  reportType: UserReportTypeSchema.exactOptional(),
})

export type CreateReportModelSchema = z.infer<typeof CreateReportModelSchema>

export const DiscussionFolderContractSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  lastTopicAuthor: UserForApiContractSchema.exactOptional(),
  lastTopicDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  topicCount: z.int32().exactOptional(),
})

export type DiscussionFolderContractSchema = z.infer<typeof DiscussionFolderContractSchema>

export const DiscussionFolderOptionalFieldsSchema = z.enum(['None', 'LastTopic', 'TopicCount'])

export type DiscussionFolderOptionalFieldsSchema = z.infer<
  typeof DiscussionFolderOptionalFieldsSchema
>

export const DiscussionTopicContractSchema = z.strictObject({
  author: UserForApiContractSchema.exactOptional(),
  commentCount: z.int32().exactOptional(),
  comments: z.array(CommentForApiContractSchema).nullable().exactOptional(),
  content: z.string().nullable().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  folderId: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  lastComment: CommentForApiContractSchema.exactOptional(),
  locked: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type DiscussionTopicContractSchema = z.infer<typeof DiscussionTopicContractSchema>

export const DiscussionTopicContractPartialFindResultSchema = z.strictObject({
  items: z.array(DiscussionTopicContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type DiscussionTopicContractPartialFindResultSchema = z.infer<
  typeof DiscussionTopicContractPartialFindResultSchema
>

export const DiscussionTopicOptionalFieldsSchema = z.enum([
  'None',
  'Comments',
  'CommentCount',
  'Content',
  'LastComment',
  'All',
])

export type DiscussionTopicOptionalFieldsSchema = z.infer<
  typeof DiscussionTopicOptionalFieldsSchema
>

export const DiscussionTopicSortRuleSchema = z.enum([
  'None',
  'Name',
  'DateCreated',
  'LastCommentDate',
])

export type DiscussionTopicSortRuleSchema = z.infer<typeof DiscussionTopicSortRuleSchema>

export const DistanceUnitSchema = z.enum(['Kilometers', 'Miles'])

export type DistanceUnitSchema = z.infer<typeof DistanceUnitSchema>

export const EnglishTranslatedStringContractSchema = z.strictObject({
  english: z.string().nullable().exactOptional(),
  original: z.string().nullable().exactOptional(),
})

export type EnglishTranslatedStringContractSchema = z.infer<
  typeof EnglishTranslatedStringContractSchema
>

export const EntryEditDataContractSchema = z.strictObject({
  time: z.iso.datetime({ offset: true }).exactOptional(),
  userId: z.int32().exactOptional(),
  userName: z.string().nullable().exactOptional(),
})

export type EntryEditDataContractSchema = z.infer<typeof EntryEditDataContractSchema>

export const EntryForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(EntryForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type EntryForApiContractPartialFindResultSchema = z.infer<
  typeof EntryForApiContractPartialFindResultSchema
>

export const EntryOptionalFieldsSchema = z.enum([
  'None',
  'AdditionalNames',
  'Description',
  'MainPicture',
  'Names',
  'PVs',
  'Tags',
  'WebLinks',
])

export type EntryOptionalFieldsSchema = z.infer<typeof EntryOptionalFieldsSchema>

export const EntrySortRuleSchema = z.enum(['None', 'Name', 'AdditionDate', 'ActivityDate'])

export type EntrySortRuleSchema = z.infer<typeof EntrySortRuleSchema>

export const EntryTypesSchema = z.enum([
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

export type EntryTypesSchema = z.infer<typeof EntryTypesSchema>

export const EventReportTypeSchema = z.enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])

export type EventReportTypeSchema = z.infer<typeof EventReportTypeSchema>

export const EventSortRuleSchema = z.enum([
  'None',
  'Name',
  'Date',
  'AdditionDate',
  'SeriesName',
  'VenueName',
])

export type EventSortRuleSchema = z.infer<typeof EventSortRuleSchema>

export const LocalizedStringWithIdContractSchema = z.strictObject({
  id: z.int32().exactOptional(),
  language: ContentLanguageSelectionSchema.exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type LocalizedStringWithIdContractSchema = z.infer<
  typeof LocalizedStringWithIdContractSchema
>

export const LogicalGroupingSchema = z.enum(['And', 'Or'])

export type LogicalGroupingSchema = z.infer<typeof LogicalGroupingSchema>

export const NameMatchModeSchema = z.enum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'])

export type NameMatchModeSchema = z.infer<typeof NameMatchModeSchema>

export const SongContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  artistString: z.string().nullable().exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  deleted: z.boolean().exactOptional(),
  favoritedTimes: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  lengthSeconds: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  nicoId: z.string().nullable().exactOptional(),
  publishDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  pvServices: PVServicesSchema.exactOptional(),
  ratingScore: z.int32().exactOptional(),
  songType: SongTypeSchema.exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  thumbUrl: z.string().nullable().exactOptional(),
  version: z.int32().exactOptional(),
})

export type SongContractSchema = z.infer<typeof SongContractSchema>

export const PVForSongContractSchema = z.strictObject({
  author: z.string().nullable().exactOptional(),
  createdBy: z.int32().nullable().exactOptional(),
  disabled: z.boolean().exactOptional(),
  extendedMetadata: PVExtendedMetadataSchema.exactOptional(),
  id: z.int32().exactOptional(),
  length: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  publishDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  pvId: z.string().nullable().exactOptional(),
  pvType: PVTypeSchema.exactOptional(),
  service: PVServiceSchema.exactOptional(),
  song: SongContractSchema.exactOptional(),
  thumbUrl: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type PVForSongContractSchema = z.infer<typeof PVForSongContractSchema>

export const PVForSongContractPartialFindResultSchema = z.strictObject({
  items: z.array(PVForSongContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type PVForSongContractPartialFindResultSchema = z.infer<
  typeof PVForSongContractPartialFindResultSchema
>

export const PurchaseStatusesSchema = z.enum(['Nothing', 'Wishlisted', 'Ordered', 'Owned', 'All'])

export type PurchaseStatusesSchema = z.infer<typeof PurchaseStatusesSchema>

export const RatedSongForUserForApiContractSchema = z.strictObject({
  date: z.iso.datetime({ offset: true }).exactOptional(),
  rating: SongVoteRatingSchema.exactOptional(),
  song: SongForApiContractSchema.exactOptional(),
  user: UserForApiContractSchema.exactOptional(),
})

export type RatedSongForUserForApiContractSchema = z.infer<
  typeof RatedSongForUserForApiContractSchema
>

export const RatedSongForUserForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(RatedSongForUserForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type RatedSongForUserForApiContractPartialFindResultSchema = z.infer<
  typeof RatedSongForUserForApiContractPartialFindResultSchema
>

export const RatedSongForUserSortRuleSchema = z.enum([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'RatingDate',
])

export type RatedSongForUserSortRuleSchema = z.infer<typeof RatedSongForUserSortRuleSchema>

export const RelatedSongsContractSchema = z.strictObject({
  artistMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
  likeMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
  tagMatches: z.array(SongForApiContractSchema).nullable().exactOptional(),
})

export type RelatedSongsContractSchema = z.infer<typeof RelatedSongsContractSchema>

export const ReleaseEventForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ReleaseEventForApiContractPartialFindResultSchema = z.infer<
  typeof ReleaseEventForApiContractPartialFindResultSchema
>

export const ReleaseEventOptionalFieldsSchema = z.enum([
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

export type ReleaseEventOptionalFieldsSchema = z.infer<typeof ReleaseEventOptionalFieldsSchema>

export const ReleaseEventSeriesForApiContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  category: EventCategorySchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  events: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringContractSchema).nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  urlSlug: z.string().nullable().exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
})

export type ReleaseEventSeriesForApiContractSchema = z.infer<
  typeof ReleaseEventSeriesForApiContractSchema
>

export const ReleaseEventSeriesForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(ReleaseEventSeriesForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type ReleaseEventSeriesForApiContractPartialFindResultSchema = z.infer<
  typeof ReleaseEventSeriesForApiContractPartialFindResultSchema
>

export const ReleaseEventSeriesForEditForApiContractSchema = z.strictObject({
  category: EventCategorySchema.exactOptional(),
  defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringWithIdContractSchema).nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
})

export type ReleaseEventSeriesForEditForApiContractSchema = z.infer<
  typeof ReleaseEventSeriesForEditForApiContractSchema
>

export const ReleaseEventSeriesOptionalFieldsSchema = z.enum([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'MainPicture',
  'Names',
  'WebLinks',
])

export type ReleaseEventSeriesOptionalFieldsSchema = z.infer<
  typeof ReleaseEventSeriesOptionalFieldsSchema
>

export const SongForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(SongForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type SongForApiContractPartialFindResultSchema = z.infer<
  typeof SongForApiContractPartialFindResultSchema
>

export const SongInListEditContractSchema = z.strictObject({
  notes: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  song: SongForApiContractSchema.exactOptional(),
  songInListId: z.int32().exactOptional(),
})

export type SongInListEditContractSchema = z.infer<typeof SongInListEditContractSchema>

export const SongInListForApiContractSchema = z.strictObject({
  notes: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  song: SongForApiContractSchema.exactOptional(),
})

export type SongInListForApiContractSchema = z.infer<typeof SongInListForApiContractSchema>

export const SongInListForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(SongInListForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type SongInListForApiContractPartialFindResultSchema = z.infer<
  typeof SongInListForApiContractPartialFindResultSchema
>

export const SongListForApiContractSchema = z.strictObject({
  author: UserForApiContractSchema.exactOptional(),
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  eventDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  events: z.array(ReleaseEventForApiContractSchema).nullable().exactOptional(),
  featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
  id: z.int32().exactOptional(),
  latestComments: z.array(CommentForApiContractSchema).nullable().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  tags: z.array(TagUsageForApiContractSchema).nullable().exactOptional(),
})

export type SongListForApiContractSchema = z.infer<typeof SongListForApiContractSchema>

export const SongListForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(SongListForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type SongListForApiContractPartialFindResultSchema = z.infer<
  typeof SongListForApiContractPartialFindResultSchema
>

export const SongListForEditForApiContractSchema = z.strictObject({
  deleted: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  eventDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
  id: z.int32().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  songLinks: z.array(SongInListEditContractSchema).nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  updateNotes: z.string().nullable().exactOptional(),
})

export type SongListForEditForApiContractSchema = z.infer<
  typeof SongListForEditForApiContractSchema
>

export const SongListOptionalFieldsSchema = z.enum([
  'None',
  'Description',
  'Events',
  'MainPicture',
  'Tags',
])

export type SongListOptionalFieldsSchema = z.infer<typeof SongListOptionalFieldsSchema>

export const SongListSortRuleSchema = z.enum(['None', 'Name', 'Date', 'CreateDate'])

export type SongListSortRuleSchema = z.infer<typeof SongListSortRuleSchema>

export const SongOptionalFieldsSchema = z.enum([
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

export type SongOptionalFieldsSchema = z.infer<typeof SongOptionalFieldsSchema>

export const SongRatingContractSchema = z.strictObject({
  rating: SongVoteRatingSchema.exactOptional(),
})

export type SongRatingContractSchema = z.infer<typeof SongRatingContractSchema>

export const SongSortRuleSchema = z.enum([
  'None',
  'Name',
  'AdditionDate',
  'PublishDate',
  'FavoritedTimes',
  'RatingScore',
  'TagUsageCount',
  'SongType',
])

export type SongSortRuleSchema = z.infer<typeof SongSortRuleSchema>

export const SongVocalistSelectionSchema = z.enum(['Nothing', 'Vocaloid', 'UTAU', 'Other'])

export type SongVocalistSelectionSchema = z.infer<typeof SongVocalistSelectionSchema>

export const SortDirectionSchema = z.enum(['Ascending', 'Descending'])

export type SortDirectionSchema = z.infer<typeof SortDirectionSchema>

export const TagForApiContractSchema = z.strictObject({
  additionalNames: z.string().nullable().exactOptional(),
  aliasedTo: TagBaseContractSchema.exactOptional(),
  categoryName: z.string().nullable().exactOptional(),
  createDate: z.iso.datetime({ offset: true }).exactOptional(),
  defaultNameLanguage: ContentLanguageSelectionSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  mainPicture: EntryThumbForApiContractSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  names: z.array(LocalizedStringWithIdContractSchema).nullable().exactOptional(),
  parent: TagBaseContractSchema.exactOptional(),
  relatedTags: z.array(TagBaseContractSchema).nullable().exactOptional(),
  status: EntryStatusSchema.exactOptional(),
  targets: z.int32().exactOptional(),
  translatedDescription: EnglishTranslatedStringContractSchema.exactOptional(),
  urlSlug: z.string().nullable().exactOptional(),
  usageCount: z.int32().exactOptional(),
  version: z.int32().exactOptional(),
  webLinks: z.array(WebLinkForApiContractSchema).nullable().exactOptional(),
})

export type TagForApiContractSchema = z.infer<typeof TagForApiContractSchema>

export const TagForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(TagForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type TagForApiContractPartialFindResultSchema = z.infer<
  typeof TagForApiContractPartialFindResultSchema
>

export const TagOptionalFieldsSchema = z.enum([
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

export type TagOptionalFieldsSchema = z.infer<typeof TagOptionalFieldsSchema>

export const TagReportTypeSchema = z.enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])

export type TagReportTypeSchema = z.infer<typeof TagReportTypeSchema>

export const TagSortRuleSchema = z.enum(['Nothing', 'Name', 'AdditionDate', 'UsageCount'])

export type TagSortRuleSchema = z.infer<typeof TagSortRuleSchema>

export const TagTargetTypesSchema = z.enum([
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

export type TagTargetTypesSchema = z.infer<typeof TagTargetTypesSchema>

export const TopSongsDateFilterTypeSchema = z.enum(['CreateDate', 'PublishDate', 'Popularity'])

export type TopSongsDateFilterTypeSchema = z.infer<typeof TopSongsDateFilterTypeSchema>

export const UserEventRelationshipTypeSchema = z.enum(['Interested', 'Attending'])

export type UserEventRelationshipTypeSchema = z.infer<typeof UserEventRelationshipTypeSchema>

export const UserForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(UserForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type UserForApiContractPartialFindResultSchema = z.infer<
  typeof UserForApiContractPartialFindResultSchema
>

export const UserInboxTypeSchema = z.enum(['Nothing', 'Received', 'Sent', 'Notifications'])

export type UserInboxTypeSchema = z.infer<typeof UserInboxTypeSchema>

export const UserMessageContractSchema = z.strictObject({
  body: z.string().nullable().exactOptional(),
  createdFormatted: z.string().nullable().exactOptional(),
  highPriority: z.boolean().exactOptional(),
  id: z.int32().exactOptional(),
  inbox: UserInboxTypeSchema.exactOptional(),
  read: z.boolean().exactOptional(),
  receiver: UserForApiContractSchema.exactOptional(),
  sender: UserForApiContractSchema.exactOptional(),
  subject: z.string().nullable().exactOptional(),
})

export type UserMessageContractSchema = z.infer<typeof UserMessageContractSchema>

export const UserMessageContractPartialFindResultSchema = z.strictObject({
  items: z.array(UserMessageContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type UserMessageContractPartialFindResultSchema = z.infer<
  typeof UserMessageContractPartialFindResultSchema
>

export const UserOptionalFieldsSchema = z.enum([
  'None',
  'KnownLanguages',
  'MainPicture',
  'OldUsernames',
])

export type UserOptionalFieldsSchema = z.infer<typeof UserOptionalFieldsSchema>

export const UserSortRuleSchema = z.enum(['RegisterDate', 'Name', 'Group'])

export type UserSortRuleSchema = z.infer<typeof UserSortRuleSchema>

export const VenueForApiContractPartialFindResultSchema = z.strictObject({
  items: z.array(VenueForApiContractSchema).nullable().exactOptional(),
  term: z.string().nullable().exactOptional(),
  totalCount: z.int32().exactOptional(),
})

export type VenueForApiContractPartialFindResultSchema = z.infer<
  typeof VenueForApiContractPartialFindResultSchema
>

export const VenueOptionalFieldsSchema = z.enum([
  'None',
  'AdditionalNames',
  'Description',
  'Events',
  'Names',
  'WebLinks',
])

export type VenueOptionalFieldsSchema = z.infer<typeof VenueOptionalFieldsSchema>

export const VenueReportTypeSchema = z.enum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'])

export type VenueReportTypeSchema = z.infer<typeof VenueReportTypeSchema>

export const VenueSortRuleSchema = z.enum(['None', 'Name', 'Distance'])

export type VenueSortRuleSchema = z.infer<typeof VenueSortRuleSchema>
