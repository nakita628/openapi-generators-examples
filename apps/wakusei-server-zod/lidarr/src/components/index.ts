import * as z from 'zod'

export const AlbumAddTypeSchema = z.enum(['automatic', 'manual'])

export type AlbumAddTypeSchema = z.infer<typeof AlbumAddTypeSchema>

export const AddAlbumOptionsSchema = z.strictObject({
  addType: AlbumAddTypeSchema.exactOptional(),
  searchForNewAlbum: z.boolean().exactOptional(),
})

export type AddAlbumOptionsSchema = z.infer<typeof AddAlbumOptionsSchema>

export const MonitorTypesSchema = z.enum([
  'all',
  'future',
  'missing',
  'existing',
  'latest',
  'first',
  'none',
  'unknown',
])

export type MonitorTypesSchema = z.infer<typeof MonitorTypesSchema>

export const AddArtistOptionsSchema = z.strictObject({
  monitor: MonitorTypesSchema.exactOptional(),
  albumsToMonitor: z.array(z.string()).nullable().exactOptional(),
  monitored: z.boolean().exactOptional(),
  searchForMissingAlbums: z.boolean().exactOptional(),
})

export type AddArtistOptionsSchema = z.infer<typeof AddArtistOptionsSchema>

export const MediumResourceSchema = z.strictObject({
  mediumNumber: z.int32().exactOptional(),
  mediumName: z.string().nullable().exactOptional(),
  mediumFormat: z.string().nullable().exactOptional(),
})

export type MediumResourceSchema = z.infer<typeof MediumResourceSchema>

export const AlbumReleaseResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  albumId: z.int32().exactOptional(),
  foreignReleaseId: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  status: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  trackCount: z.int32().exactOptional(),
  media: z.array(MediumResourceSchema).nullable().exactOptional(),
  mediumCount: z.int32().meta({ readOnly: true }).exactOptional(),
  disambiguation: z.string().nullable().exactOptional(),
  country: z.array(z.string()).nullable().exactOptional(),
  label: z.array(z.string()).nullable().exactOptional(),
  format: z.string().nullable().exactOptional(),
  monitored: z.boolean().exactOptional(),
})

export type AlbumReleaseResourceSchema = z.infer<typeof AlbumReleaseResourceSchema>

export const RatingsSchema = z.strictObject({
  votes: z.int32().exactOptional(),
  value: z.number().exactOptional(),
})

export type RatingsSchema = z.infer<typeof RatingsSchema>

export const ArtistStatusTypeSchema = z.enum(['continuing', 'ended', 'deleted'])

export type ArtistStatusTypeSchema = z.infer<typeof ArtistStatusTypeSchema>

export const LinksSchema = z.strictObject({
  url: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type LinksSchema = z.infer<typeof LinksSchema>

export const MediaCoverTypesSchema = z.enum([
  'unknown',
  'poster',
  'banner',
  'fanart',
  'screenshot',
  'headshot',
  'cover',
  'disc',
  'logo',
  'clearlogo',
])

export type MediaCoverTypesSchema = z.infer<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = z.strictObject({
  url: z.string().nullable().exactOptional(),
  coverType: MediaCoverTypesSchema.exactOptional(),
  extension: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  remoteUrl: z.string().nullable().exactOptional(),
})

export type MediaCoverSchema = z.infer<typeof MediaCoverSchema>

export const MemberSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  instrument: z.string().nullable().exactOptional(),
  images: z.array(MediaCoverSchema).nullable().exactOptional(),
})

export type MemberSchema = z.infer<typeof MemberSchema>

export const NewItemMonitorTypesSchema = z.enum(['all', 'none', 'new'])

export type NewItemMonitorTypesSchema = z.infer<typeof NewItemMonitorTypesSchema>

export const ArtistStatisticsResourceSchema = z.strictObject({
  albumCount: z.int32().exactOptional(),
  trackFileCount: z.int32().exactOptional(),
  trackCount: z.int32().exactOptional(),
  totalTrackCount: z.int32().exactOptional(),
  sizeOnDisk: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  percentOfTracks: z.number().meta({ readOnly: true }).exactOptional(),
})

export type ArtistStatisticsResourceSchema = z.infer<typeof ArtistStatisticsResourceSchema>

export const AlbumStatisticsResourceSchema = z.strictObject({
  trackFileCount: z.int32().exactOptional(),
  trackCount: z.int32().exactOptional(),
  totalTrackCount: z.int32().exactOptional(),
  sizeOnDisk: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  percentOfTracks: z.number().meta({ readOnly: true }).exactOptional(),
})

export type AlbumStatisticsResourceSchema = z.infer<typeof AlbumStatisticsResourceSchema>

type AlbumResourceType = {
  id?: number
  title?: string | null
  disambiguation?: string | null
  overview?: string | null
  artistId?: number
  foreignAlbumId?: string | null
  monitored?: boolean
  anyReleaseOk?: boolean
  profileId?: number
  duration?: number
  albumType?: string | null
  secondaryTypes?: string[] | null
  mediumCount?: number
  ratings?: z.infer<typeof RatingsSchema>
  releaseDate?: string | null
  releases?: z.infer<typeof AlbumReleaseResourceSchema>[] | null
  genres?: string[] | null
  media?: z.infer<typeof MediumResourceSchema>[] | null
  artist?: z.infer<typeof ArtistResourceSchema>
  images?: z.infer<typeof MediaCoverSchema>[] | null
  links?: z.infer<typeof LinksSchema>[] | null
  lastSearchTime?: string | null
  statistics?: z.infer<typeof AlbumStatisticsResourceSchema>
  addOptions?: z.infer<typeof AddAlbumOptionsSchema>
  remoteCover?: string | null
}

export const AlbumResourceSchema: z.ZodType<AlbumResourceType> = z.strictObject({
  id: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
  disambiguation: z.string().nullable().exactOptional(),
  overview: z.string().nullable().exactOptional(),
  artistId: z.int32().exactOptional(),
  foreignAlbumId: z.string().nullable().exactOptional(),
  monitored: z.boolean().exactOptional(),
  anyReleaseOk: z.boolean().exactOptional(),
  profileId: z.int32().exactOptional(),
  duration: z.int32().exactOptional(),
  albumType: z.string().nullable().exactOptional(),
  secondaryTypes: z.array(z.string()).nullable().exactOptional(),
  mediumCount: z.int32().meta({ readOnly: true }).exactOptional(),
  ratings: RatingsSchema.exactOptional(),
  releaseDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  releases: z.array(AlbumReleaseResourceSchema).nullable().exactOptional(),
  genres: z.array(z.string()).nullable().exactOptional(),
  media: z.array(MediumResourceSchema).nullable().exactOptional(),
  artist: z.lazy(() => ArtistResourceSchema).exactOptional(),
  images: z.array(MediaCoverSchema).nullable().exactOptional(),
  links: z.array(LinksSchema).nullable().exactOptional(),
  lastSearchTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  statistics: AlbumStatisticsResourceSchema.exactOptional(),
  addOptions: AddAlbumOptionsSchema.exactOptional(),
  remoteCover: z.string().nullable().exactOptional(),
})

export type AlbumResourceSchema = z.infer<typeof AlbumResourceSchema>

type ArtistResourceType = {
  id?: number
  status?: z.infer<typeof ArtistStatusTypeSchema>
  ended?: boolean
  artistName?: string | null
  foreignArtistId?: string | null
  mbId?: string | null
  tadbId?: number
  discogsId?: number
  allMusicId?: string | null
  overview?: string | null
  artistType?: string | null
  disambiguation?: string | null
  links?: z.infer<typeof LinksSchema>[] | null
  nextAlbum?: z.infer<typeof AlbumResourceSchema>
  lastAlbum?: z.infer<typeof AlbumResourceSchema>
  images?: z.infer<typeof MediaCoverSchema>[] | null
  members?: z.infer<typeof MemberSchema>[] | null
  remotePoster?: string | null
  path?: string | null
  qualityProfileId?: number
  metadataProfileId?: number
  monitored?: boolean
  monitorNewItems?: z.infer<typeof NewItemMonitorTypesSchema>
  rootFolderPath?: string | null
  folder?: string | null
  genres?: string[] | null
  cleanName?: string | null
  sortName?: string | null
  tags?: number[] | null
  added?: string
  addOptions?: z.infer<typeof AddArtistOptionsSchema>
  ratings?: z.infer<typeof RatingsSchema>
  statistics?: z.infer<typeof ArtistStatisticsResourceSchema>
}

export const ArtistResourceSchema: z.ZodType<ArtistResourceType> = z.strictObject({
  id: z.int32().exactOptional(),
  status: ArtistStatusTypeSchema.exactOptional(),
  ended: z.boolean().meta({ readOnly: true }).exactOptional(),
  artistName: z.string().nullable().exactOptional(),
  foreignArtistId: z.string().nullable().exactOptional(),
  mbId: z.string().nullable().exactOptional(),
  tadbId: z.int32().exactOptional(),
  discogsId: z.int32().exactOptional(),
  allMusicId: z.string().nullable().exactOptional(),
  overview: z.string().nullable().exactOptional(),
  artistType: z.string().nullable().exactOptional(),
  disambiguation: z.string().nullable().exactOptional(),
  links: z.array(LinksSchema).nullable().exactOptional(),
  nextAlbum: z.lazy(() => AlbumResourceSchema).exactOptional(),
  lastAlbum: z.lazy(() => AlbumResourceSchema).exactOptional(),
  images: z.array(MediaCoverSchema).nullable().exactOptional(),
  members: z.array(MemberSchema).nullable().exactOptional(),
  remotePoster: z.string().nullable().exactOptional(),
  path: z.string().nullable().exactOptional(),
  qualityProfileId: z.int32().exactOptional(),
  metadataProfileId: z.int32().exactOptional(),
  monitored: z.boolean().exactOptional(),
  monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
  rootFolderPath: z.string().nullable().exactOptional(),
  folder: z.string().nullable().exactOptional(),
  genres: z.array(z.string()).nullable().exactOptional(),
  cleanName: z.string().nullable().exactOptional(),
  sortName: z.string().nullable().exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  added: z.iso.datetime({ offset: true }).exactOptional(),
  addOptions: AddArtistOptionsSchema.exactOptional(),
  ratings: RatingsSchema.exactOptional(),
  statistics: ArtistStatisticsResourceSchema.exactOptional(),
})

export type ArtistResourceSchema = z.infer<typeof ArtistResourceSchema>

export const SortDirectionSchema = z.enum(['default', 'ascending', 'descending'])

export type SortDirectionSchema = z.infer<typeof SortDirectionSchema>

export const AlbumResourcePagingResourceSchema = z.strictObject({
  page: z.int32().exactOptional(),
  pageSize: z.int32().exactOptional(),
  sortKey: z.string().nullable().exactOptional(),
  sortDirection: SortDirectionSchema.exactOptional(),
  totalRecords: z.int32().exactOptional(),
  records: z.array(AlbumResourceSchema).nullable().exactOptional(),
})

export type AlbumResourcePagingResourceSchema = z.infer<typeof AlbumResourcePagingResourceSchema>

export const AlbumStudioArtistResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  monitored: z.boolean().nullable().exactOptional(),
  albums: z.array(AlbumResourceSchema).nullable().exactOptional(),
})

export type AlbumStudioArtistResourceSchema = z.infer<typeof AlbumStudioArtistResourceSchema>

export const MonitoringOptionsSchema = z.strictObject({
  monitor: MonitorTypesSchema.exactOptional(),
  albumsToMonitor: z.array(z.string()).nullable().exactOptional(),
  monitored: z.boolean().exactOptional(),
})

export type MonitoringOptionsSchema = z.infer<typeof MonitoringOptionsSchema>

export const AlbumStudioResourceSchema = z.strictObject({
  artist: z.array(AlbumStudioArtistResourceSchema).nullable().exactOptional(),
  monitoringOptions: MonitoringOptionsSchema.exactOptional(),
  monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
})

export type AlbumStudioResourceSchema = z.infer<typeof AlbumStudioResourceSchema>

export const AlbumsMonitoredResourceSchema = z.strictObject({
  albumIds: z.array(z.int32()).nullable().exactOptional(),
  monitored: z.boolean().exactOptional(),
})

export type AlbumsMonitoredResourceSchema = z.infer<typeof AlbumsMonitoredResourceSchema>

export const AllowFingerprintingSchema = z.enum(['never', 'newFiles', 'allFiles'])

export type AllowFingerprintingSchema = z.infer<typeof AllowFingerprintingSchema>

export const ApplyTagsSchema = z.enum(['add', 'remove', 'replace'])

export type ApplyTagsSchema = z.infer<typeof ApplyTagsSchema>

export const ArtistEditorResourceSchema = z.strictObject({
  artistIds: z.array(z.int32()).nullable().exactOptional(),
  monitored: z.boolean().nullable().exactOptional(),
  monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
  qualityProfileId: z.int32().nullable().exactOptional(),
  metadataProfileId: z.int32().nullable().exactOptional(),
  rootFolderPath: z.string().nullable().exactOptional(),
  tags: z.array(z.int32()).nullable().exactOptional(),
  applyTags: ApplyTagsSchema.exactOptional(),
  moveFiles: z.boolean().exactOptional(),
  deleteFiles: z.boolean().exactOptional(),
  addImportListExclusion: z.boolean().exactOptional(),
})

export type ArtistEditorResourceSchema = z.infer<typeof ArtistEditorResourceSchema>

export const ArtistTitleInfoSchema = z.strictObject({
  title: z.string().nullable().exactOptional(),
  titleWithoutYear: z.string().nullable().exactOptional(),
  year: z.int32().exactOptional(),
})

export type ArtistTitleInfoSchema = z.infer<typeof ArtistTitleInfoSchema>

export const AuthenticationRequiredTypeSchema = z.enum(['enabled', 'disabledForLocalAddresses'])

export type AuthenticationRequiredTypeSchema = z.infer<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = z.enum(['none', 'basic', 'forms', 'external'])

export type AuthenticationTypeSchema = z.infer<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = z.strictObject({
  value: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  order: z.int32().exactOptional(),
  hint: z.string().nullable().exactOptional(),
})

export type SelectOptionSchema = z.infer<typeof SelectOptionSchema>

export const PrivacyLevelSchema = z.enum(['normal', 'password', 'apiKey', 'userName'])

export type PrivacyLevelSchema = z.infer<typeof PrivacyLevelSchema>

export const FieldSchema = z.strictObject({
  order: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  label: z.string().nullable().exactOptional(),
  unit: z.string().nullable().exactOptional(),
  helpText: z.string().nullable().exactOptional(),
  helpTextWarning: z.string().nullable().exactOptional(),
  helpLink: z.string().nullable().exactOptional(),
  value: z.any().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  advanced: z.boolean().exactOptional(),
  selectOptions: z.array(SelectOptionSchema).nullable().exactOptional(),
  selectOptionsProviderAction: z.string().nullable().exactOptional(),
  section: z.string().nullable().exactOptional(),
  hidden: z.string().nullable().exactOptional(),
  privacy: PrivacyLevelSchema.exactOptional(),
  placeholder: z.string().nullable().exactOptional(),
  isFloat: z.boolean().exactOptional(),
})

export type FieldSchema = z.infer<typeof FieldSchema>

export const AutoTaggingSpecificationSchemaSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  implementation: z.string().nullable().exactOptional(),
  implementationName: z.string().nullable().exactOptional(),
  negate: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
  fields: z.array(FieldSchema).nullable().exactOptional(),
})

export type AutoTaggingSpecificationSchemaSchema = z.infer<
  typeof AutoTaggingSpecificationSchemaSchema
>

export const AutoTaggingResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  removeTagsAutomatically: z.boolean().exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  specifications: z.array(AutoTaggingSpecificationSchemaSchema).nullable().exactOptional(),
})

export type AutoTaggingResourceSchema = z.infer<typeof AutoTaggingResourceSchema>

export const BackupTypeSchema = z.enum(['scheduled', 'manual', 'update'])

export type BackupTypeSchema = z.infer<typeof BackupTypeSchema>

export const BackupResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  path: z.string().nullable().exactOptional(),
  type: BackupTypeSchema.exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  time: z.iso.datetime({ offset: true }).exactOptional(),
})

export type BackupResourceSchema = z.infer<typeof BackupResourceSchema>

export const BlocklistBulkResourceSchema = z.strictObject({
  ids: z.array(z.int32()).nullable().exactOptional(),
})

export type BlocklistBulkResourceSchema = z.infer<typeof BlocklistBulkResourceSchema>

export const QualitySchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type QualitySchema = z.infer<typeof QualitySchema>

export const RevisionSchema = z.strictObject({
  version: z.int32().exactOptional(),
  real: z.int32().exactOptional(),
  isRepack: z.boolean().exactOptional(),
})

export type RevisionSchema = z.infer<typeof RevisionSchema>

export const QualityModelSchema = z.strictObject({
  quality: QualitySchema.exactOptional(),
  revision: RevisionSchema.exactOptional(),
})

export type QualityModelSchema = z.infer<typeof QualityModelSchema>

type CustomFormatSpecificationSchemaType = {
  id?: number
  name?: string | null
  implementation?: string | null
  implementationName?: string | null
  infoLink?: string | null
  negate?: boolean
  required?: boolean
  fields?: z.infer<typeof FieldSchema>[] | null
  presets?: CustomFormatSpecificationSchemaType[] | null
}

export const CustomFormatSpecificationSchemaSchema: z.ZodType<CustomFormatSpecificationSchemaType> =
  z.strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    implementation: z.string().nullable().exactOptional(),
    implementationName: z.string().nullable().exactOptional(),
    infoLink: z.string().nullable().exactOptional(),
    negate: z.boolean().exactOptional(),
    required: z.boolean().exactOptional(),
    fields: z.array(FieldSchema).nullable().exactOptional(),
    presets: z
      .array(z.lazy(() => CustomFormatSpecificationSchemaSchema))
      .nullable()
      .exactOptional(),
  })

export type CustomFormatSpecificationSchemaSchema = z.infer<
  typeof CustomFormatSpecificationSchemaSchema
>

export const CustomFormatResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
  specifications: z.array(CustomFormatSpecificationSchemaSchema).nullable().exactOptional(),
})

export type CustomFormatResourceSchema = z.infer<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = z.enum(['unknown', 'usenet', 'torrent'])

export type DownloadProtocolSchema = z.infer<typeof DownloadProtocolSchema>

export const BlocklistResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  artistId: z.int32().exactOptional(),
  albumIds: z.array(z.int32()).nullable().exactOptional(),
  sourceTitle: z.string().nullable().exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  protocol: DownloadProtocolSchema.exactOptional(),
  indexer: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  artist: ArtistResourceSchema.exactOptional(),
})

export type BlocklistResourceSchema = z.infer<typeof BlocklistResourceSchema>

export const BlocklistResourcePagingResourceSchema = z.strictObject({
  page: z.int32().exactOptional(),
  pageSize: z.int32().exactOptional(),
  sortKey: z.string().nullable().exactOptional(),
  sortDirection: SortDirectionSchema.exactOptional(),
  totalRecords: z.int32().exactOptional(),
  records: z.array(BlocklistResourceSchema).nullable().exactOptional(),
})

export type BlocklistResourcePagingResourceSchema = z.infer<
  typeof BlocklistResourcePagingResourceSchema
>

export const CertificateValidationTypeSchema = z.enum([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
])

export type CertificateValidationTypeSchema = z.infer<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = z.enum(['unspecified', 'manual', 'scheduled'])

export type CommandTriggerSchema = z.infer<typeof CommandTriggerSchema>

export const CommandSchema = z.strictObject({
  sendUpdatesToClient: z.boolean().exactOptional(),
  updateScheduledTask: z.boolean().meta({ readOnly: true }).exactOptional(),
  completionMessage: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  requiresDiskAccess: z.boolean().meta({ readOnly: true }).exactOptional(),
  isExclusive: z.boolean().meta({ readOnly: true }).exactOptional(),
  isTypeExclusive: z.boolean().meta({ readOnly: true }).exactOptional(),
  isLongRunning: z.boolean().meta({ readOnly: true }).exactOptional(),
  name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  lastExecutionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  lastStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  trigger: CommandTriggerSchema.exactOptional(),
  suppressMessages: z.boolean().exactOptional(),
  clientUserAgent: z.string().nullable().exactOptional(),
})

export type CommandSchema = z.infer<typeof CommandSchema>

export const CommandPrioritySchema = z.enum(['normal', 'high', 'low'])

export type CommandPrioritySchema = z.infer<typeof CommandPrioritySchema>

export const CommandStatusSchema = z.enum([
  'queued',
  'started',
  'completed',
  'failed',
  'aborted',
  'cancelled',
  'orphaned',
])

export type CommandStatusSchema = z.infer<typeof CommandStatusSchema>

export const CommandResultSchema = z.enum(['unknown', 'successful', 'unsuccessful'])

export type CommandResultSchema = z.infer<typeof CommandResultSchema>

export const CommandResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  commandName: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  body: CommandSchema.exactOptional(),
  priority: CommandPrioritySchema.exactOptional(),
  status: CommandStatusSchema.exactOptional(),
  result: CommandResultSchema.exactOptional(),
  queued: z.iso.datetime({ offset: true }).exactOptional(),
  started: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  ended: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  duration: z.string().nullable().exactOptional(),
  exception: z.string().nullable().exactOptional(),
  trigger: CommandTriggerSchema.exactOptional(),
  clientUserAgent: z.string().nullable().exactOptional(),
  stateChangeTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  sendUpdatesToClient: z.boolean().exactOptional(),
  updateScheduledTask: z.boolean().exactOptional(),
  lastExecutionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type CommandResourceSchema = z.infer<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  type: z.string().nullable().exactOptional(),
  label: z.string().nullable().exactOptional(),
  filters: z.array(z.record(z.string(), z.any())).nullable().exactOptional(),
})

export type CustomFilterResourceSchema = z.infer<typeof CustomFilterResourceSchema>

export const CustomFormatBulkResourceSchema = z.strictObject({
  ids: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  includeCustomFormatWhenRenaming: z.boolean().nullable().exactOptional(),
})

export type CustomFormatBulkResourceSchema = z.infer<typeof CustomFormatBulkResourceSchema>

export const DatabaseTypeSchema = z.enum(['sqLite', 'postgreSQL'])

export type DatabaseTypeSchema = z.infer<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  enableUsenet: z.boolean().exactOptional(),
  enableTorrent: z.boolean().exactOptional(),
  preferredProtocol: DownloadProtocolSchema.exactOptional(),
  usenetDelay: z.int32().exactOptional(),
  torrentDelay: z.int32().exactOptional(),
  bypassIfHighestQuality: z.boolean().exactOptional(),
  bypassIfAboveCustomFormatScore: z.boolean().exactOptional(),
  minimumCustomFormatScore: z.int32().exactOptional(),
  order: z.int32().exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
})

export type DelayProfileResourceSchema = z.infer<typeof DelayProfileResourceSchema>

export const DiskSpaceResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  path: z.string().nullable().exactOptional(),
  label: z.string().nullable().exactOptional(),
  freeSpace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalSpace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type DiskSpaceResourceSchema = z.infer<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = z.strictObject({
  ids: z.array(z.int32()).nullable().exactOptional(),
  tags: z.array(z.int32()).nullable().exactOptional(),
  applyTags: ApplyTagsSchema.exactOptional(),
  enable: z.boolean().nullable().exactOptional(),
  priority: z.int32().nullable().exactOptional(),
  removeCompletedDownloads: z.boolean().nullable().exactOptional(),
  removeFailedDownloads: z.boolean().nullable().exactOptional(),
})

export type DownloadClientBulkResourceSchema = z.infer<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  downloadClientWorkingFolders: z.string().nullable().exactOptional(),
  enableCompletedDownloadHandling: z.boolean().exactOptional(),
  autoRedownloadFailed: z.boolean().exactOptional(),
  autoRedownloadFailedFromInteractiveSearch: z.boolean().exactOptional(),
})

export type DownloadClientConfigResourceSchema = z.infer<typeof DownloadClientConfigResourceSchema>

export const ProviderMessageTypeSchema = z.enum(['info', 'warning', 'error'])

export type ProviderMessageTypeSchema = z.infer<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = z.strictObject({
  message: z.string().nullable().exactOptional(),
  type: ProviderMessageTypeSchema.exactOptional(),
})

export type ProviderMessageSchema = z.infer<typeof ProviderMessageSchema>

type DownloadClientResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: DownloadClientResourceType[] | null
  enable?: boolean
  protocol?: z.infer<typeof DownloadProtocolSchema>
  priority?: number
  removeCompletedDownloads?: boolean
  removeFailedDownloads?: boolean
}

export const DownloadClientResourceSchema: z.ZodType<DownloadClientResourceType> = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  fields: z.array(FieldSchema).nullable().exactOptional(),
  implementationName: z.string().nullable().exactOptional(),
  implementation: z.string().nullable().exactOptional(),
  configContract: z.string().nullable().exactOptional(),
  infoLink: z.string().nullable().exactOptional(),
  message: ProviderMessageSchema.exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  presets: z
    .array(z.lazy(() => DownloadClientResourceSchema))
    .nullable()
    .exactOptional(),
  enable: z.boolean().exactOptional(),
  protocol: DownloadProtocolSchema.exactOptional(),
  priority: z.int32().exactOptional(),
  removeCompletedDownloads: z.boolean().exactOptional(),
  removeFailedDownloads: z.boolean().exactOptional(),
})

export type DownloadClientResourceSchema = z.infer<typeof DownloadClientResourceSchema>

export const EntityHistoryEventTypeSchema = z.enum([
  'unknown',
  'grabbed',
  'artistFolderImported',
  'trackFileImported',
  'downloadFailed',
  'trackFileDeleted',
  'trackFileRenamed',
  'albumImportIncomplete',
  'downloadImported',
  'trackFileRetagged',
  'downloadIgnored',
])

export type EntityHistoryEventTypeSchema = z.infer<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = z.enum(['none', 'albumReleaseDate'])

export type FileDateTypeSchema = z.infer<typeof FileDateTypeSchema>

export const HealthCheckResultSchema = z.enum(['ok', 'notice', 'warning', 'error'])

export type HealthCheckResultSchema = z.infer<typeof HealthCheckResultSchema>

export const HealthResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  source: z.string().nullable().exactOptional(),
  type: HealthCheckResultSchema.exactOptional(),
  message: z.string().nullable().exactOptional(),
  wikiUrl: z.string().nullable().exactOptional(),
})

export type HealthResourceSchema = z.infer<typeof HealthResourceSchema>

export const MediaInfoResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  audioChannels: z.number().exactOptional(),
  audioBitRate: z.string().nullable().exactOptional(),
  audioCodec: z.string().nullable().exactOptional(),
  audioBits: z.string().nullable().exactOptional(),
  audioSampleRate: z.string().nullable().exactOptional(),
})

export type MediaInfoResourceSchema = z.infer<typeof MediaInfoResourceSchema>

export const IsoCountrySchema = z.strictObject({
  twoLetterCode: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type IsoCountrySchema = z.infer<typeof IsoCountrySchema>

export const MediaInfoModelSchema = z.strictObject({
  audioFormat: z.string().nullable().exactOptional(),
  audioBitrate: z.int32().exactOptional(),
  audioChannels: z.int32().exactOptional(),
  audioBits: z.int32().exactOptional(),
  audioSampleRate: z.int32().exactOptional(),
})

export type MediaInfoModelSchema = z.infer<typeof MediaInfoModelSchema>

export const ParsedTrackInfoSchema = z.strictObject({
  title: z.string().nullable().exactOptional(),
  cleanTitle: z.string().nullable().exactOptional(),
  artistTitle: z.string().nullable().exactOptional(),
  albumTitle: z.string().nullable().exactOptional(),
  artistTitleInfo: ArtistTitleInfoSchema.exactOptional(),
  artistMBId: z.string().nullable().exactOptional(),
  albumMBId: z.string().nullable().exactOptional(),
  releaseMBId: z.string().nullable().exactOptional(),
  recordingMBId: z.string().nullable().exactOptional(),
  trackMBId: z.string().nullable().exactOptional(),
  discNumber: z.int32().exactOptional(),
  discCount: z.int32().exactOptional(),
  country: IsoCountrySchema.exactOptional(),
  year: z.int32().exactOptional(),
  label: z.string().nullable().exactOptional(),
  catalogNumber: z.string().nullable().exactOptional(),
  disambiguation: z.string().nullable().exactOptional(),
  duration: z.string().exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  mediaInfo: MediaInfoModelSchema.exactOptional(),
  trackNumbers: z.array(z.int32()).nullable().exactOptional(),
  releaseGroup: z.string().nullable().exactOptional(),
  releaseHash: z.string().nullable().exactOptional(),
})

export type ParsedTrackInfoSchema = z.infer<typeof ParsedTrackInfoSchema>

export const TrackFileResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  artistId: z.int32().exactOptional(),
  albumId: z.int32().exactOptional(),
  path: z.string().nullable().exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dateAdded: z.iso.datetime({ offset: true }).exactOptional(),
  sceneName: z.string().nullable().exactOptional(),
  releaseGroup: z.string().nullable().exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  qualityWeight: z.int32().exactOptional(),
  customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
  customFormatScore: z.int32().exactOptional(),
  indexerFlags: z.int32().nullable().exactOptional(),
  mediaInfo: MediaInfoResourceSchema.exactOptional(),
  qualityCutoffNotMet: z.boolean().exactOptional(),
  audioTags: ParsedTrackInfoSchema.exactOptional(),
})

export type TrackFileResourceSchema = z.infer<typeof TrackFileResourceSchema>

export const TrackResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  artistId: z.int32().exactOptional(),
  foreignTrackId: z.string().nullable().exactOptional(),
  foreignRecordingId: z.string().nullable().exactOptional(),
  trackFileId: z.int32().exactOptional(),
  albumId: z.int32().exactOptional(),
  explicit: z.boolean().exactOptional(),
  absoluteTrackNumber: z.int32().exactOptional(),
  trackNumber: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  trackFile: TrackFileResourceSchema.exactOptional(),
  mediumNumber: z.int32().exactOptional(),
  hasFile: z.boolean().exactOptional(),
  artist: ArtistResourceSchema.exactOptional(),
  ratings: RatingsSchema.exactOptional(),
})

export type TrackResourceSchema = z.infer<typeof TrackResourceSchema>

export const HistoryResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  albumId: z.int32().exactOptional(),
  artistId: z.int32().exactOptional(),
  trackId: z.int32().exactOptional(),
  sourceTitle: z.string().nullable().exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
  customFormatScore: z.int32().exactOptional(),
  qualityCutoffNotMet: z.boolean().exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  downloadId: z.string().nullable().exactOptional(),
  eventType: EntityHistoryEventTypeSchema.exactOptional(),
  data: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  album: AlbumResourceSchema.exactOptional(),
  artist: ArtistResourceSchema.exactOptional(),
  track: TrackResourceSchema.exactOptional(),
})

export type HistoryResourceSchema = z.infer<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = z.strictObject({
  page: z.int32().exactOptional(),
  pageSize: z.int32().exactOptional(),
  sortKey: z.string().nullable().exactOptional(),
  sortDirection: SortDirectionSchema.exactOptional(),
  totalRecords: z.int32().exactOptional(),
  records: z.array(HistoryResourceSchema).nullable().exactOptional(),
})

export type HistoryResourcePagingResourceSchema = z.infer<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = z.enum(['builtIn', 'script', 'external', 'apt', 'docker'])

export type UpdateMechanismSchema = z.infer<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = z.enum(['http', 'socks4', 'socks5'])

export type ProxyTypeSchema = z.infer<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  bindAddress: z.string().nullable().exactOptional(),
  port: z.int32().exactOptional(),
  sslPort: z.int32().exactOptional(),
  enableSsl: z.boolean().exactOptional(),
  launchBrowser: z.boolean().exactOptional(),
  authenticationMethod: AuthenticationTypeSchema.exactOptional(),
  authenticationRequired: AuthenticationRequiredTypeSchema.exactOptional(),
  analyticsEnabled: z.boolean().exactOptional(),
  username: z.string().nullable().exactOptional(),
  password: z.string().nullable().exactOptional(),
  passwordConfirmation: z.string().nullable().exactOptional(),
  logLevel: z.string().nullable().exactOptional(),
  logSizeLimit: z.int32().exactOptional(),
  consoleLogLevel: z.string().nullable().exactOptional(),
  branch: z.string().nullable().exactOptional(),
  apiKey: z.string().nullable().exactOptional(),
  sslCertPath: z.string().nullable().exactOptional(),
  sslCertPassword: z.string().nullable().exactOptional(),
  urlBase: z.string().nullable().exactOptional(),
  instanceName: z.string().nullable().exactOptional(),
  applicationUrl: z.string().nullable().exactOptional(),
  updateAutomatically: z.boolean().exactOptional(),
  updateMechanism: UpdateMechanismSchema.exactOptional(),
  updateScriptPath: z.string().nullable().exactOptional(),
  proxyEnabled: z.boolean().exactOptional(),
  proxyType: ProxyTypeSchema.exactOptional(),
  proxyHostname: z.string().nullable().exactOptional(),
  proxyPort: z.int32().exactOptional(),
  proxyUsername: z.string().nullable().exactOptional(),
  proxyPassword: z.string().nullable().exactOptional(),
  proxyBypassFilter: z.string().nullable().exactOptional(),
  proxyBypassLocalAddresses: z.boolean().exactOptional(),
  certificateValidation: CertificateValidationTypeSchema.exactOptional(),
  backupFolder: z.string().nullable().exactOptional(),
  backupInterval: z.int32().exactOptional(),
  backupRetention: z.int32().exactOptional(),
  trustCgnatIpAddresses: z.boolean().exactOptional(),
})

export type HostConfigResourceSchema = z.infer<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = z.strictObject({
  ids: z.array(z.int32()).nullable().exactOptional(),
  tags: z.array(z.int32()).nullable().exactOptional(),
  applyTags: ApplyTagsSchema.exactOptional(),
  enableAutomaticAdd: z.boolean().nullable().exactOptional(),
  rootFolderPath: z.string().nullable().exactOptional(),
  qualityProfileId: z.int32().nullable().exactOptional(),
})

export type ImportListBulkResourceSchema = z.infer<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  foreignId: z.string().nullable().exactOptional(),
  artistName: z.string().nullable().exactOptional(),
})

export type ImportListExclusionResourceSchema = z.infer<typeof ImportListExclusionResourceSchema>

export const ImportListMonitorTypeSchema = z.enum(['none', 'specificAlbum', 'entireArtist'])

export type ImportListMonitorTypeSchema = z.infer<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = z.enum(['program', 'spotify', 'lastFm', 'other', 'advanced'])

export type ImportListTypeSchema = z.infer<typeof ImportListTypeSchema>

type ImportListResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: ImportListResourceType[] | null
  enableAutomaticAdd?: boolean
  shouldMonitor?: z.infer<typeof ImportListMonitorTypeSchema>
  shouldMonitorExisting?: boolean
  shouldSearch?: boolean
  rootFolderPath?: string | null
  monitorNewItems?: z.infer<typeof NewItemMonitorTypesSchema>
  qualityProfileId?: number
  metadataProfileId?: number
  listType?: z.infer<typeof ImportListTypeSchema>
  listOrder?: number
  minRefreshInterval?: string
}

export const ImportListResourceSchema: z.ZodType<ImportListResourceType> = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  fields: z.array(FieldSchema).nullable().exactOptional(),
  implementationName: z.string().nullable().exactOptional(),
  implementation: z.string().nullable().exactOptional(),
  configContract: z.string().nullable().exactOptional(),
  infoLink: z.string().nullable().exactOptional(),
  message: ProviderMessageSchema.exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  presets: z
    .array(z.lazy(() => ImportListResourceSchema))
    .nullable()
    .exactOptional(),
  enableAutomaticAdd: z.boolean().exactOptional(),
  shouldMonitor: ImportListMonitorTypeSchema.exactOptional(),
  shouldMonitorExisting: z.boolean().exactOptional(),
  shouldSearch: z.boolean().exactOptional(),
  rootFolderPath: z.string().nullable().exactOptional(),
  monitorNewItems: NewItemMonitorTypesSchema.exactOptional(),
  qualityProfileId: z.int32().exactOptional(),
  metadataProfileId: z.int32().exactOptional(),
  listType: ImportListTypeSchema.exactOptional(),
  listOrder: z.int32().exactOptional(),
  minRefreshInterval: z.string().exactOptional(),
})

export type ImportListResourceSchema = z.infer<typeof ImportListResourceSchema>

export const IndexerBulkResourceSchema = z.strictObject({
  ids: z.array(z.int32()).nullable().exactOptional(),
  tags: z.array(z.int32()).nullable().exactOptional(),
  applyTags: ApplyTagsSchema.exactOptional(),
  enableRss: z.boolean().nullable().exactOptional(),
  enableAutomaticSearch: z.boolean().nullable().exactOptional(),
  enableInteractiveSearch: z.boolean().nullable().exactOptional(),
  priority: z.int32().nullable().exactOptional(),
})

export type IndexerBulkResourceSchema = z.infer<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  minimumAge: z.int32().exactOptional(),
  maximumSize: z.int32().exactOptional(),
  retention: z.int32().exactOptional(),
  rssSyncInterval: z.int32().exactOptional(),
})

export type IndexerConfigResourceSchema = z.infer<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  nameLower: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type IndexerFlagResourceSchema = z.infer<typeof IndexerFlagResourceSchema>

type IndexerResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: IndexerResourceType[] | null
  enableRss?: boolean
  enableAutomaticSearch?: boolean
  enableInteractiveSearch?: boolean
  supportsRss?: boolean
  supportsSearch?: boolean
  protocol?: z.infer<typeof DownloadProtocolSchema>
  priority?: number
  downloadClientId?: number
}

export const IndexerResourceSchema: z.ZodType<IndexerResourceType> = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  fields: z.array(FieldSchema).nullable().exactOptional(),
  implementationName: z.string().nullable().exactOptional(),
  implementation: z.string().nullable().exactOptional(),
  configContract: z.string().nullable().exactOptional(),
  infoLink: z.string().nullable().exactOptional(),
  message: ProviderMessageSchema.exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  presets: z
    .array(z.lazy(() => IndexerResourceSchema))
    .nullable()
    .exactOptional(),
  enableRss: z.boolean().exactOptional(),
  enableAutomaticSearch: z.boolean().exactOptional(),
  enableInteractiveSearch: z.boolean().exactOptional(),
  supportsRss: z.boolean().exactOptional(),
  supportsSearch: z.boolean().exactOptional(),
  protocol: DownloadProtocolSchema.exactOptional(),
  priority: z.int32().exactOptional(),
  downloadClientId: z.int32().exactOptional(),
})

export type IndexerResourceSchema = z.infer<typeof IndexerResourceSchema>

export const LanguageResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  nameLower: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type LanguageResourceSchema = z.infer<typeof LanguageResourceSchema>

export const LocalizationResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  strings: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
})

export type LocalizationResourceSchema = z.infer<typeof LocalizationResourceSchema>

export const LogFileResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  filename: z.string().nullable().exactOptional(),
  lastWriteTime: z.iso.datetime({ offset: true }).exactOptional(),
  contentsUrl: z.string().nullable().exactOptional(),
  downloadUrl: z.string().nullable().exactOptional(),
})

export type LogFileResourceSchema = z.infer<typeof LogFileResourceSchema>

export const LogResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  time: z.iso.datetime({ offset: true }).exactOptional(),
  exception: z.string().nullable().exactOptional(),
  exceptionType: z.string().nullable().exactOptional(),
  level: z.string().nullable().exactOptional(),
  logger: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  method: z.string().nullable().exactOptional(),
})

export type LogResourceSchema = z.infer<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = z.strictObject({
  page: z.int32().exactOptional(),
  pageSize: z.int32().exactOptional(),
  sortKey: z.string().nullable().exactOptional(),
  sortDirection: SortDirectionSchema.exactOptional(),
  totalRecords: z.int32().exactOptional(),
  records: z.array(LogResourceSchema).nullable().exactOptional(),
})

export type LogResourcePagingResourceSchema = z.infer<typeof LogResourcePagingResourceSchema>

export const RejectionTypeSchema = z.enum(['permanent', 'temporary'])

export type RejectionTypeSchema = z.infer<typeof RejectionTypeSchema>

export const RejectionSchema = z.strictObject({
  reason: z.string().nullable().exactOptional(),
  type: RejectionTypeSchema.exactOptional(),
})

export type RejectionSchema = z.infer<typeof RejectionSchema>

export const ManualImportResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  path: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  artist: ArtistResourceSchema.exactOptional(),
  album: AlbumResourceSchema.exactOptional(),
  albumReleaseId: z.int32().exactOptional(),
  tracks: z.array(TrackResourceSchema).nullable().exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  releaseGroup: z.string().nullable().exactOptional(),
  qualityWeight: z.int32().exactOptional(),
  downloadId: z.string().nullable().exactOptional(),
  indexerFlags: z.int32().exactOptional(),
  rejections: z.array(RejectionSchema).nullable().exactOptional(),
  audioTags: ParsedTrackInfoSchema.exactOptional(),
  additionalFile: z.boolean().exactOptional(),
  replaceExistingFiles: z.boolean().exactOptional(),
  disableReleaseSwitching: z.boolean().exactOptional(),
})

export type ManualImportResourceSchema = z.infer<typeof ManualImportResourceSchema>

export const ManualImportUpdateResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  path: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  artistId: z.int32().nullable().exactOptional(),
  albumId: z.int32().nullable().exactOptional(),
  albumReleaseId: z.int32().nullable().exactOptional(),
  tracks: z.array(TrackResourceSchema).nullable().exactOptional(),
  trackIds: z.array(z.int32()).nullable().exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  releaseGroup: z.string().nullable().exactOptional(),
  indexerFlags: z.int32().exactOptional(),
  downloadId: z.string().nullable().exactOptional(),
  additionalFile: z.boolean().exactOptional(),
  replaceExistingFiles: z.boolean().exactOptional(),
  disableReleaseSwitching: z.boolean().exactOptional(),
  rejections: z.array(RejectionSchema).nullable().exactOptional(),
})

export type ManualImportUpdateResourceSchema = z.infer<typeof ManualImportUpdateResourceSchema>

export const ProperDownloadTypesSchema = z.enum(['preferAndUpgrade', 'doNotUpgrade', 'doNotPrefer'])

export type ProperDownloadTypesSchema = z.infer<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = z.enum(['always', 'afterManual', 'never'])

export type RescanAfterRefreshTypeSchema = z.infer<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  autoUnmonitorPreviouslyDownloadedTracks: z.boolean().exactOptional(),
  recycleBin: z.string().nullable().exactOptional(),
  recycleBinCleanupDays: z.int32().exactOptional(),
  downloadPropersAndRepacks: ProperDownloadTypesSchema.exactOptional(),
  createEmptyArtistFolders: z.boolean().exactOptional(),
  deleteEmptyFolders: z.boolean().exactOptional(),
  fileDate: FileDateTypeSchema.exactOptional(),
  watchLibraryForChanges: z.boolean().exactOptional(),
  rescanAfterRefresh: RescanAfterRefreshTypeSchema.exactOptional(),
  allowFingerprinting: AllowFingerprintingSchema.exactOptional(),
  setPermissionsLinux: z.boolean().exactOptional(),
  chmodFolder: z.string().nullable().exactOptional(),
  chownGroup: z.string().nullable().exactOptional(),
  skipFreeSpaceCheckWhenImporting: z.boolean().exactOptional(),
  minimumFreeSpaceWhenImporting: z.int32().exactOptional(),
  copyUsingHardlinks: z.boolean().exactOptional(),
  enableMediaInfo: z.boolean().exactOptional(),
  useScriptImport: z.boolean().exactOptional(),
  scriptImportPath: z.string().nullable().exactOptional(),
  importExtraFiles: z.boolean().exactOptional(),
  extraFileExtensions: z.string().nullable().exactOptional(),
})

export type MediaManagementConfigResourceSchema = z.infer<
  typeof MediaManagementConfigResourceSchema
>

export const PrimaryAlbumTypeSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type PrimaryAlbumTypeSchema = z.infer<typeof PrimaryAlbumTypeSchema>

export const ProfilePrimaryAlbumTypeItemResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  albumType: PrimaryAlbumTypeSchema.exactOptional(),
  allowed: z.boolean().exactOptional(),
})

export type ProfilePrimaryAlbumTypeItemResourceSchema = z.infer<
  typeof ProfilePrimaryAlbumTypeItemResourceSchema
>

export const SecondaryAlbumTypeSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type SecondaryAlbumTypeSchema = z.infer<typeof SecondaryAlbumTypeSchema>

export const ProfileSecondaryAlbumTypeItemResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  albumType: SecondaryAlbumTypeSchema.exactOptional(),
  allowed: z.boolean().exactOptional(),
})

export type ProfileSecondaryAlbumTypeItemResourceSchema = z.infer<
  typeof ProfileSecondaryAlbumTypeItemResourceSchema
>

export const ReleaseStatusSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type ReleaseStatusSchema = z.infer<typeof ReleaseStatusSchema>

export const ProfileReleaseStatusItemResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  releaseStatus: ReleaseStatusSchema.exactOptional(),
  allowed: z.boolean().exactOptional(),
})

export type ProfileReleaseStatusItemResourceSchema = z.infer<
  typeof ProfileReleaseStatusItemResourceSchema
>

export const MetadataProfileResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  primaryAlbumTypes: z.array(ProfilePrimaryAlbumTypeItemResourceSchema).nullable().exactOptional(),
  secondaryAlbumTypes: z
    .array(ProfileSecondaryAlbumTypeItemResourceSchema)
    .nullable()
    .exactOptional(),
  releaseStatuses: z.array(ProfileReleaseStatusItemResourceSchema).nullable().exactOptional(),
})

export type MetadataProfileResourceSchema = z.infer<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = z.enum(['no', 'newFiles', 'allFiles', 'sync'])

export type WriteAudioTagsTypeSchema = z.infer<typeof WriteAudioTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  metadataSource: z.string().nullable().exactOptional(),
  writeAudioTags: WriteAudioTagsTypeSchema.exactOptional(),
  scrubAudioTags: z.boolean().exactOptional(),
  embedCoverArt: z.boolean().exactOptional(),
})

export type MetadataProviderConfigResourceSchema = z.infer<
  typeof MetadataProviderConfigResourceSchema
>

type MetadataResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: MetadataResourceType[] | null
  enable?: boolean
}

export const MetadataResourceSchema: z.ZodType<MetadataResourceType> = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  fields: z.array(FieldSchema).nullable().exactOptional(),
  implementationName: z.string().nullable().exactOptional(),
  implementation: z.string().nullable().exactOptional(),
  configContract: z.string().nullable().exactOptional(),
  infoLink: z.string().nullable().exactOptional(),
  message: ProviderMessageSchema.exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  presets: z
    .array(z.lazy(() => MetadataResourceSchema))
    .nullable()
    .exactOptional(),
  enable: z.boolean().exactOptional(),
})

export type MetadataResourceSchema = z.infer<typeof MetadataResourceSchema>

export const NamingConfigResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  renameTracks: z.boolean().exactOptional(),
  replaceIllegalCharacters: z.boolean().exactOptional(),
  colonReplacementFormat: z.int32().exactOptional(),
  standardTrackFormat: z.string().nullable().exactOptional(),
  multiDiscTrackFormat: z.string().nullable().exactOptional(),
  artistFolderFormat: z.string().nullable().exactOptional(),
  includeArtistName: z.boolean().exactOptional(),
  includeAlbumTitle: z.boolean().exactOptional(),
  includeQuality: z.boolean().exactOptional(),
  replaceSpaces: z.boolean().exactOptional(),
  separator: z.string().nullable().exactOptional(),
  numberStyle: z.string().nullable().exactOptional(),
})

export type NamingConfigResourceSchema = z.infer<typeof NamingConfigResourceSchema>

type NotificationResourceType = {
  id?: number
  name?: string | null
  fields?: z.infer<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: z.infer<typeof ProviderMessageSchema>
  tags?: number[] | null
  presets?: NotificationResourceType[] | null
  link?: string | null
  onGrab?: boolean
  onReleaseImport?: boolean
  onUpgrade?: boolean
  onRename?: boolean
  onArtistAdd?: boolean
  onArtistDelete?: boolean
  onAlbumDelete?: boolean
  onHealthIssue?: boolean
  onHealthRestored?: boolean
  onDownloadFailure?: boolean
  onImportFailure?: boolean
  onTrackRetag?: boolean
  onApplicationUpdate?: boolean
  supportsOnGrab?: boolean
  supportsOnReleaseImport?: boolean
  supportsOnUpgrade?: boolean
  supportsOnRename?: boolean
  supportsOnArtistAdd?: boolean
  supportsOnArtistDelete?: boolean
  supportsOnAlbumDelete?: boolean
  supportsOnHealthIssue?: boolean
  supportsOnHealthRestored?: boolean
  includeHealthWarnings?: boolean
  supportsOnDownloadFailure?: boolean
  supportsOnImportFailure?: boolean
  supportsOnTrackRetag?: boolean
  supportsOnApplicationUpdate?: boolean
  testCommand?: string | null
}

export const NotificationResourceSchema: z.ZodType<NotificationResourceType> = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  fields: z.array(FieldSchema).nullable().exactOptional(),
  implementationName: z.string().nullable().exactOptional(),
  implementation: z.string().nullable().exactOptional(),
  configContract: z.string().nullable().exactOptional(),
  infoLink: z.string().nullable().exactOptional(),
  message: ProviderMessageSchema.exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  presets: z
    .array(z.lazy(() => NotificationResourceSchema))
    .nullable()
    .exactOptional(),
  link: z.string().nullable().exactOptional(),
  onGrab: z.boolean().exactOptional(),
  onReleaseImport: z.boolean().exactOptional(),
  onUpgrade: z.boolean().exactOptional(),
  onRename: z.boolean().exactOptional(),
  onArtistAdd: z.boolean().exactOptional(),
  onArtistDelete: z.boolean().exactOptional(),
  onAlbumDelete: z.boolean().exactOptional(),
  onHealthIssue: z.boolean().exactOptional(),
  onHealthRestored: z.boolean().exactOptional(),
  onDownloadFailure: z.boolean().exactOptional(),
  onImportFailure: z.boolean().exactOptional(),
  onTrackRetag: z.boolean().exactOptional(),
  onApplicationUpdate: z.boolean().exactOptional(),
  supportsOnGrab: z.boolean().exactOptional(),
  supportsOnReleaseImport: z.boolean().exactOptional(),
  supportsOnUpgrade: z.boolean().exactOptional(),
  supportsOnRename: z.boolean().exactOptional(),
  supportsOnArtistAdd: z.boolean().exactOptional(),
  supportsOnArtistDelete: z.boolean().exactOptional(),
  supportsOnAlbumDelete: z.boolean().exactOptional(),
  supportsOnHealthIssue: z.boolean().exactOptional(),
  supportsOnHealthRestored: z.boolean().exactOptional(),
  includeHealthWarnings: z.boolean().exactOptional(),
  supportsOnDownloadFailure: z.boolean().exactOptional(),
  supportsOnImportFailure: z.boolean().exactOptional(),
  supportsOnTrackRetag: z.boolean().exactOptional(),
  supportsOnApplicationUpdate: z.boolean().exactOptional(),
  testCommand: z.string().nullable().exactOptional(),
})

export type NotificationResourceSchema = z.infer<typeof NotificationResourceSchema>

export const ParsedAlbumInfoSchema = z.strictObject({
  releaseTitle: z.string().nullable().exactOptional(),
  albumTitle: z.string().nullable().exactOptional(),
  artistName: z.string().nullable().exactOptional(),
  albumType: z.string().nullable().exactOptional(),
  artistTitleInfo: ArtistTitleInfoSchema.exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  releaseDate: z.string().nullable().exactOptional(),
  discography: z.boolean().exactOptional(),
  discographyStart: z.int32().exactOptional(),
  discographyEnd: z.int32().exactOptional(),
  releaseGroup: z.string().nullable().exactOptional(),
  releaseHash: z.string().nullable().exactOptional(),
  releaseVersion: z.string().nullable().exactOptional(),
})

export type ParsedAlbumInfoSchema = z.infer<typeof ParsedAlbumInfoSchema>

export const ParseResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  title: z.string().nullable().exactOptional(),
  parsedAlbumInfo: ParsedAlbumInfoSchema.exactOptional(),
  artist: ArtistResourceSchema.exactOptional(),
  albums: z.array(AlbumResourceSchema).nullable().exactOptional(),
  customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
  customFormatScore: z.int32().exactOptional(),
})

export type ParseResourceSchema = z.infer<typeof ParseResourceSchema>

export const PingResourceSchema = z.strictObject({ status: z.string().nullable().exactOptional() })

export type PingResourceSchema = z.infer<typeof PingResourceSchema>

export const ProfileFormatItemResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  format: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  score: z.int32().exactOptional(),
})

export type ProfileFormatItemResourceSchema = z.infer<typeof ProfileFormatItemResourceSchema>

export const QualityDefinitionResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  quality: QualitySchema.exactOptional(),
  title: z.string().nullable().exactOptional(),
  weight: z.int32().exactOptional(),
  minSize: z.number().nullable().exactOptional(),
  maxSize: z.number().nullable().exactOptional(),
  preferredSize: z.number().nullable().exactOptional(),
})

export type QualityDefinitionResourceSchema = z.infer<typeof QualityDefinitionResourceSchema>

type QualityProfileQualityItemResourceType = {
  id?: number
  name?: string | null
  quality?: z.infer<typeof QualitySchema>
  items?: QualityProfileQualityItemResourceType[] | null
  allowed?: boolean
}

export const QualityProfileQualityItemResourceSchema: z.ZodType<QualityProfileQualityItemResourceType> =
  z.strictObject({
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    quality: QualitySchema.exactOptional(),
    items: z
      .array(z.lazy(() => QualityProfileQualityItemResourceSchema))
      .nullable()
      .exactOptional(),
    allowed: z.boolean().exactOptional(),
  })

export type QualityProfileQualityItemResourceSchema = z.infer<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  upgradeAllowed: z.boolean().exactOptional(),
  cutoff: z.int32().exactOptional(),
  items: z.array(QualityProfileQualityItemResourceSchema).nullable().exactOptional(),
  minFormatScore: z.int32().exactOptional(),
  cutoffFormatScore: z.int32().exactOptional(),
  formatItems: z.array(ProfileFormatItemResourceSchema).nullable().exactOptional(),
})

export type QualityProfileResourceSchema = z.infer<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = z.strictObject({
  ids: z.array(z.int32()).nullable().exactOptional(),
})

export type QueueBulkResourceSchema = z.infer<typeof QueueBulkResourceSchema>

export const TrackedDownloadStatusSchema = z.enum(['ok', 'warning', 'error'])

export type TrackedDownloadStatusSchema = z.infer<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = z.enum([
  'downloading',
  'downloadFailed',
  'downloadFailedPending',
  'importBlocked',
  'importPending',
  'importing',
  'importFailed',
  'imported',
  'ignored',
])

export type TrackedDownloadStateSchema = z.infer<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = z.strictObject({
  title: z.string().nullable().exactOptional(),
  messages: z.array(z.string()).nullable().exactOptional(),
})

export type TrackedDownloadStatusMessageSchema = z.infer<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  artistId: z.int32().nullable().exactOptional(),
  albumId: z.int32().nullable().exactOptional(),
  artist: ArtistResourceSchema.exactOptional(),
  album: AlbumResourceSchema.exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
  customFormatScore: z.int32().exactOptional(),
  size: z.number().exactOptional(),
  title: z.string().nullable().exactOptional(),
  sizeleft: z.number().exactOptional(),
  timeleft: z.string().nullable().exactOptional(),
  estimatedCompletionTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  added: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  status: z.string().nullable().exactOptional(),
  trackedDownloadStatus: TrackedDownloadStatusSchema.exactOptional(),
  trackedDownloadState: TrackedDownloadStateSchema.exactOptional(),
  statusMessages: z.array(TrackedDownloadStatusMessageSchema).nullable().exactOptional(),
  errorMessage: z.string().nullable().exactOptional(),
  downloadId: z.string().nullable().exactOptional(),
  protocol: DownloadProtocolSchema.exactOptional(),
  downloadClient: z.string().nullable().exactOptional(),
  downloadClientHasPostImportCategory: z.boolean().exactOptional(),
  indexer: z.string().nullable().exactOptional(),
  outputPath: z.string().nullable().exactOptional(),
  trackFileCount: z.int32().exactOptional(),
  trackHasFileCount: z.int32().exactOptional(),
  downloadForced: z.boolean().exactOptional(),
})

export type QueueResourceSchema = z.infer<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = z.strictObject({
  page: z.int32().exactOptional(),
  pageSize: z.int32().exactOptional(),
  sortKey: z.string().nullable().exactOptional(),
  sortDirection: SortDirectionSchema.exactOptional(),
  totalRecords: z.int32().exactOptional(),
  records: z.array(QueueResourceSchema).nullable().exactOptional(),
})

export type QueueResourcePagingResourceSchema = z.infer<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  totalCount: z.int32().exactOptional(),
  count: z.int32().exactOptional(),
  unknownCount: z.int32().exactOptional(),
  errors: z.boolean().exactOptional(),
  warnings: z.boolean().exactOptional(),
  unknownErrors: z.boolean().exactOptional(),
  unknownWarnings: z.boolean().exactOptional(),
})

export type QueueStatusResourceSchema = z.infer<typeof QueueStatusResourceSchema>

export const ReleaseProfileResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  enabled: z.boolean().exactOptional(),
  required: z.array(z.string()).nullable().exactOptional(),
  ignored: z.array(z.string()).nullable().exactOptional(),
  indexerId: z.int32().exactOptional(),
  tags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
})

export type ReleaseProfileResourceSchema = z.infer<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  guid: z.string().nullable().exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  qualityWeight: z.int32().exactOptional(),
  age: z.int32().exactOptional(),
  ageHours: z.number().exactOptional(),
  ageMinutes: z.number().exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  indexerId: z.int32().exactOptional(),
  indexer: z.string().nullable().exactOptional(),
  releaseGroup: z.string().nullable().exactOptional(),
  subGroup: z.string().nullable().exactOptional(),
  releaseHash: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  discography: z.boolean().exactOptional(),
  sceneSource: z.boolean().exactOptional(),
  airDate: z.string().nullable().exactOptional(),
  artistName: z.string().nullable().exactOptional(),
  albumTitle: z.string().nullable().exactOptional(),
  approved: z.boolean().exactOptional(),
  temporarilyRejected: z.boolean().exactOptional(),
  rejected: z.boolean().exactOptional(),
  rejections: z.array(z.string()).nullable().exactOptional(),
  publishDate: z.iso.datetime({ offset: true }).exactOptional(),
  commentUrl: z.string().nullable().exactOptional(),
  downloadUrl: z.string().nullable().exactOptional(),
  infoUrl: z.string().nullable().exactOptional(),
  downloadAllowed: z.boolean().exactOptional(),
  releaseWeight: z.int32().exactOptional(),
  customFormats: z.array(CustomFormatResourceSchema).nullable().exactOptional(),
  customFormatScore: z.int32().exactOptional(),
  magnetUrl: z.string().nullable().exactOptional(),
  infoHash: z.string().nullable().exactOptional(),
  seeders: z.int32().nullable().exactOptional(),
  leechers: z.int32().nullable().exactOptional(),
  protocol: DownloadProtocolSchema.exactOptional(),
  indexerFlags: z.int32().exactOptional(),
  artistId: z.int32().nullable().exactOptional(),
  albumId: z.int32().nullable().exactOptional(),
  downloadClientId: z.int32().nullable().exactOptional(),
  downloadClient: z.string().nullable().exactOptional(),
})

export type ReleaseResourceSchema = z.infer<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  host: z.string().nullable().exactOptional(),
  remotePath: z.string().nullable().exactOptional(),
  localPath: z.string().nullable().exactOptional(),
})

export type RemotePathMappingResourceSchema = z.infer<typeof RemotePathMappingResourceSchema>

export const RenameTrackResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  artistId: z.int32().exactOptional(),
  albumId: z.int32().exactOptional(),
  trackNumbers: z.array(z.int32()).nullable().exactOptional(),
  trackFileId: z.int32().exactOptional(),
  existingPath: z.string().nullable().exactOptional(),
  newPath: z.string().nullable().exactOptional(),
})

export type RenameTrackResourceSchema = z.infer<typeof RenameTrackResourceSchema>

export const TagDifferenceSchema = z.strictObject({
  field: z.string().nullable().exactOptional(),
  oldValue: z.string().nullable().exactOptional(),
  newValue: z.string().nullable().exactOptional(),
})

export type TagDifferenceSchema = z.infer<typeof TagDifferenceSchema>

export const RetagTrackResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  artistId: z.int32().exactOptional(),
  albumId: z.int32().exactOptional(),
  trackNumbers: z.array(z.int32()).nullable().exactOptional(),
  trackFileId: z.int32().exactOptional(),
  path: z.string().nullable().exactOptional(),
  changes: z.array(TagDifferenceSchema).nullable().exactOptional(),
})

export type RetagTrackResourceSchema = z.infer<typeof RetagTrackResourceSchema>

export const RootFolderResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  path: z.string().nullable().exactOptional(),
  defaultMetadataProfileId: z.int32().exactOptional(),
  defaultQualityProfileId: z.int32().exactOptional(),
  defaultMonitorOption: MonitorTypesSchema.exactOptional(),
  defaultNewItemMonitorOption: NewItemMonitorTypesSchema.exactOptional(),
  defaultTags: z
    .array(z.int32())
    .refine((val) => new Set(val).size === val.length)
    .nullable()
    .exactOptional(),
  accessible: z.boolean().exactOptional(),
  freeSpace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  totalSpace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
})

export type RootFolderResourceSchema = z.infer<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = z.enum(['console', 'service', 'tray'])

export type RuntimeModeSchema = z.infer<typeof RuntimeModeSchema>

export const SearchResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  foreignId: z.string().nullable().exactOptional(),
  artist: ArtistResourceSchema.exactOptional(),
  album: AlbumResourceSchema.exactOptional(),
})

export type SearchResourceSchema = z.infer<typeof SearchResourceSchema>

export const SystemResourceSchema = z.strictObject({
  appName: z.string().nullable().exactOptional(),
  instanceName: z.string().nullable().exactOptional(),
  version: z.string().nullable().exactOptional(),
  buildTime: z.iso.datetime({ offset: true }).exactOptional(),
  isDebug: z.boolean().exactOptional(),
  isProduction: z.boolean().exactOptional(),
  isAdmin: z.boolean().exactOptional(),
  isUserInteractive: z.boolean().exactOptional(),
  startupPath: z.string().nullable().exactOptional(),
  appData: z.string().nullable().exactOptional(),
  osName: z.string().nullable().exactOptional(),
  osVersion: z.string().nullable().exactOptional(),
  isNetCore: z.boolean().exactOptional(),
  isLinux: z.boolean().exactOptional(),
  isOsx: z.boolean().exactOptional(),
  isWindows: z.boolean().exactOptional(),
  isDocker: z.boolean().exactOptional(),
  mode: RuntimeModeSchema.exactOptional(),
  branch: z.string().nullable().exactOptional(),
  databaseType: DatabaseTypeSchema.exactOptional(),
  databaseVersion: z.string().nullable().exactOptional(),
  authentication: AuthenticationTypeSchema.exactOptional(),
  migrationVersion: z.int32().exactOptional(),
  urlBase: z.string().nullable().exactOptional(),
  runtimeVersion: z.string().nullable().exactOptional(),
  runtimeName: z.string().nullable().exactOptional(),
  startTime: z.iso.datetime({ offset: true }).exactOptional(),
  packageVersion: z.string().nullable().exactOptional(),
  packageAuthor: z.string().nullable().exactOptional(),
  packageUpdateMechanism: UpdateMechanismSchema.exactOptional(),
  packageUpdateMechanismMessage: z.string().nullable().exactOptional(),
})

export type SystemResourceSchema = z.infer<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  label: z.string().nullable().exactOptional(),
  delayProfileIds: z.array(z.int32()).nullable().exactOptional(),
  importListIds: z.array(z.int32()).nullable().exactOptional(),
  notificationIds: z.array(z.int32()).nullable().exactOptional(),
  restrictionIds: z.array(z.int32()).nullable().exactOptional(),
  indexerIds: z.array(z.int32()).nullable().exactOptional(),
  downloadClientIds: z.array(z.int32()).nullable().exactOptional(),
  autoTagIds: z.array(z.int32()).nullable().exactOptional(),
  artistIds: z.array(z.int32()).nullable().exactOptional(),
})

export type TagDetailsResourceSchema = z.infer<typeof TagDetailsResourceSchema>

export const TagResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  label: z.string().nullable().exactOptional(),
})

export type TagResourceSchema = z.infer<typeof TagResourceSchema>

export const TaskResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
  taskName: z.string().nullable().exactOptional(),
  interval: z.int32().exactOptional(),
  lastExecution: z.iso.datetime({ offset: true }).exactOptional(),
  lastStartTime: z.iso.datetime({ offset: true }).exactOptional(),
  nextExecution: z.iso.datetime({ offset: true }).exactOptional(),
  lastDuration: z.string().meta({ readOnly: true }).exactOptional(),
})

export type TaskResourceSchema = z.infer<typeof TaskResourceSchema>

export const TrackFileListResourceSchema = z.strictObject({
  trackFileIds: z.array(z.int32()).nullable().exactOptional(),
  quality: QualityModelSchema.exactOptional(),
  sceneName: z.string().nullable().exactOptional(),
  releaseGroup: z.string().nullable().exactOptional(),
})

export type TrackFileListResourceSchema = z.infer<typeof TrackFileListResourceSchema>

export const UiConfigResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  firstDayOfWeek: z.int32().exactOptional(),
  calendarWeekColumnHeader: z.string().nullable().exactOptional(),
  shortDateFormat: z.string().nullable().exactOptional(),
  longDateFormat: z.string().nullable().exactOptional(),
  timeFormat: z.string().nullable().exactOptional(),
  showRelativeDates: z.boolean().exactOptional(),
  enableColorImpairedMode: z.boolean().exactOptional(),
  uiLanguage: z.int32().exactOptional(),
  expandAlbumByDefault: z.boolean().exactOptional(),
  expandSingleByDefault: z.boolean().exactOptional(),
  expandEPByDefault: z.boolean().exactOptional(),
  expandBroadcastByDefault: z.boolean().exactOptional(),
  expandOtherByDefault: z.boolean().exactOptional(),
  theme: z.string().nullable().exactOptional(),
})

export type UiConfigResourceSchema = z.infer<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = z.strictObject({
  new: z.array(z.string()).nullable().exactOptional(),
  fixed: z.array(z.string()).nullable().exactOptional(),
})

export type UpdateChangesSchema = z.infer<typeof UpdateChangesSchema>

export const UpdateResourceSchema = z.strictObject({
  id: z.int32().exactOptional(),
  version: z.string().nullable().exactOptional(),
  branch: z.string().nullable().exactOptional(),
  releaseDate: z.iso.datetime({ offset: true }).exactOptional(),
  fileName: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
  installed: z.boolean().exactOptional(),
  installedOn: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  installable: z.boolean().exactOptional(),
  latest: z.boolean().exactOptional(),
  changes: UpdateChangesSchema.exactOptional(),
  hash: z.string().nullable().exactOptional(),
})

export type UpdateResourceSchema = z.infer<typeof UpdateResourceSchema>
