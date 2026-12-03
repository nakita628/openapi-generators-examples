import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AddAlbumOptionsSchema,
  AddArtistOptionsSchema,
  AlbumReleaseResourceSchema,
  AlbumResourcePagingResourceSchema,
  AlbumResourceSchema,
  AlbumStatisticsResourceSchema,
  AlbumStudioResourceSchema,
  AlbumsMonitoredResourceSchema,
  AllowFingerprintingSchema,
  ArtistEditorResourceSchema,
  ArtistResourceSchema,
  ArtistStatisticsResourceSchema,
  ArtistStatusTypeSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  CertificateValidationTypeSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatBulkResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  EntityHistoryEventTypeSchema,
  FieldSchema,
  FileDateTypeSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListMonitorTypeSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LinksSchema,
  LocalizationResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportResourceSchema,
  ManualImportUpdateResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MediumResourceSchema,
  MemberSchema,
  MetadataProfileResourceSchema,
  MetadataProviderConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  NamingConfigResourceSchema,
  NewItemMonitorTypesSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ParsedTrackInfoSchema,
  PingResourceSchema,
  ProfileFormatItemResourceSchema,
  ProfilePrimaryAlbumTypeItemResourceSchema,
  ProfileReleaseStatusItemResourceSchema,
  ProfileSecondaryAlbumTypeItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProxyTypeSchema,
  QualityDefinitionResourceSchema,
  QualityModelSchema,
  QualityProfileQualityItemResourceSchema,
  QualityProfileResourceSchema,
  QualitySchema,
  QueueBulkResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueResourceSchema,
  QueueStatusResourceSchema,
  RatingsSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameTrackResourceSchema,
  RescanAfterRefreshTypeSchema,
  RetagTrackResourceSchema,
  RootFolderResourceSchema,
  SearchResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  TrackFileListResourceSchema,
  TrackFileResourceSchema,
  TrackResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
  WriteAudioTagsTypeSchema,
} from './components'

export const contract = {
  getApiV1Album: oc
    .route({ method: 'GET', path: '/api/v1/album', tags: ['Album'] })
    .input(
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'foreignAlbumId?': type('string'),
        'includeAllArtistAlbums?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(AlbumResourceSchema).array()),
  postApiV1Album: oc
    .route({ method: 'POST', path: '/api/v1/album', tags: ['Album'] })
    .input(AlbumResourceSchema)
    .output(AlbumResourceSchema),
  getApiV1AlbumId: oc
    .route({ method: 'GET', path: '/api/v1/album/{id}', tags: ['Album'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(AlbumResourceSchema),
  putApiV1AlbumId: oc
    .route({ method: 'PUT', path: '/api/v1/album/{id}', tags: ['Album'] })
    .input(
      type({
        id: type('string'),
        'title?': type('string | null'),
        'disambiguation?': type('string | null'),
        'overview?': type('string | null'),
        'artistId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'foreignAlbumId?': type('string | null'),
        'monitored?': type('boolean'),
        'anyReleaseOk?': type('boolean'),
        'profileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumType?': type('string | null'),
        'secondaryTypes?': type('string[] | null'),
        'mediumCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'ratings?': RatingsSchema,
        'releaseDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'releases?': type(type(AlbumReleaseResourceSchema).array()).or('null'),
        'genres?': type('string[] | null'),
        'media?': type(type(MediumResourceSchema).array()).or('null'),
        'artist?': ArtistResourceSchema,
        'images?': type(type(MediaCoverSchema).array()).or('null'),
        'links?': type(type(LinksSchema).array()).or('null'),
        'lastSearchTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'statistics?': AlbumStatisticsResourceSchema,
        'addOptions?': AddAlbumOptionsSchema,
        'remoteCover?': type('string | null'),
      }),
    )
    .output(AlbumResourceSchema),
  deleteApiV1AlbumId: oc
    .route({ method: 'DELETE', path: '/api/v1/album/{id}', tags: ['Album'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deleteFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addImportListExclusion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  putApiV1AlbumMonitor: oc
    .route({ method: 'PUT', path: '/api/v1/album/monitor', tags: ['Album'] })
    .input(AlbumsMonitoredResourceSchema),
  getApiV1AlbumLookup: oc
    .route({ method: 'GET', path: '/api/v1/album/lookup', tags: ['AlbumLookup'] })
    .input(type({ 'term?': type('string') }))
    .output(type(AlbumResourceSchema).array()),
  postApiV1Albumstudio: oc
    .route({ method: 'POST', path: '/api/v1/albumstudio', tags: ['AlbumStudio'] })
    .input(AlbumStudioResourceSchema),
  getApi: oc.route({ method: 'GET', path: '/api', tags: ['ApiInfo'] }),
  getApiV1ArtistId: oc
    .route({ method: 'GET', path: '/api/v1/artist/{id}', tags: ['Artist'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ArtistResourceSchema),
  putApiV1ArtistId: oc
    .route({ method: 'PUT', path: '/api/v1/artist/{id}', tags: ['Artist'] })
    .input(
      type({
        id: type('string'),
        'moveFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': ArtistStatusTypeSchema,
        'ended?': type('boolean'),
        'artistName?': type('string | null'),
        'foreignArtistId?': type('string | null'),
        'mbId?': type('string | null'),
        'tadbId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'discogsId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'allMusicId?': type('string | null'),
        'overview?': type('string | null'),
        'artistType?': type('string | null'),
        'disambiguation?': type('string | null'),
        'links?': type(type(LinksSchema).array()).or('null'),
        'nextAlbum?': AlbumResourceSchema,
        'lastAlbum?': AlbumResourceSchema,
        'images?': type(type(MediaCoverSchema).array()).or('null'),
        'members?': type(type(MemberSchema).array()).or('null'),
        'remotePoster?': type('string | null'),
        'path?': type('string | null'),
        'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'monitored?': type('boolean'),
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'rootFolderPath?': type('string | null'),
        'folder?': type('string | null'),
        'genres?': type('string[] | null'),
        'cleanName?': type('string | null'),
        'sortName?': type('string | null'),
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'added?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'addOptions?': AddArtistOptionsSchema,
        'ratings?': RatingsSchema,
        'statistics?': ArtistStatisticsResourceSchema,
      }),
    )
    .output(ArtistResourceSchema),
  deleteApiV1ArtistId: oc
    .route({ method: 'DELETE', path: '/api/v1/artist/{id}', tags: ['Artist'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deleteFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addImportListExclusion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getApiV1Artist: oc
    .route({ method: 'GET', path: '/api/v1/artist', tags: ['Artist'] })
    .input(type({ 'mbId?': type('string.uuid') }))
    .output(type(ArtistResourceSchema).array()),
  postApiV1Artist: oc
    .route({ method: 'POST', path: '/api/v1/artist', tags: ['Artist'] })
    .input(ArtistResourceSchema)
    .output(ArtistResourceSchema),
  putApiV1ArtistEditor: oc
    .route({ method: 'PUT', path: '/api/v1/artist/editor', tags: ['ArtistEditor'] })
    .input(ArtistEditorResourceSchema),
  deleteApiV1ArtistEditor: oc
    .route({ method: 'DELETE', path: '/api/v1/artist/editor', tags: ['ArtistEditor'] })
    .input(ArtistEditorResourceSchema),
  getApiV1ArtistLookup: oc
    .route({ method: 'GET', path: '/api/v1/artist/lookup', tags: ['ArtistLookup'] })
    .input(type({ 'term?': type('string') }))
    .output(type(ArtistResourceSchema).array()),
  getLogin: oc.route({ method: 'GET', path: '/login', tags: ['StaticResource'] }),
  postLogin: oc
    .route({ method: 'POST', path: '/login', tags: ['Authentication'] })
    .input(type({ 'returnUrl?': type('string') })),
  getLogout: oc.route({ method: 'GET', path: '/logout', tags: ['Authentication'] }),
  getApiV1AutotaggingId: oc
    .route({ method: 'GET', path: '/api/v1/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(AutoTaggingResourceSchema),
  putApiV1AutotaggingId: oc
    .route({ method: 'PUT', path: '/api/v1/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      type({
        id: type('string'),
        'name?': type('string | null'),
        'removeTagsAutomatically?': type('boolean'),
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'specifications?': type(type(AutoTaggingSpecificationSchemaSchema).array()).or('null'),
      }),
    )
    .output(AutoTaggingResourceSchema),
  deleteApiV1AutotaggingId: oc
    .route({ method: 'DELETE', path: '/api/v1/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Autotagging: oc
    .route({ method: 'GET', path: '/api/v1/autotagging', tags: ['AutoTagging'] })
    .output(type(AutoTaggingResourceSchema).array()),
  postApiV1Autotagging: oc
    .route({ method: 'POST', path: '/api/v1/autotagging', tags: ['AutoTagging'] })
    .input(AutoTaggingResourceSchema)
    .output(AutoTaggingResourceSchema),
  getApiV1AutotaggingSchema: oc.route({
    method: 'GET',
    path: '/api/v1/autotagging/schema',
    tags: ['AutoTagging'],
  }),
  getApiV1SystemBackup: oc
    .route({ method: 'GET', path: '/api/v1/system/backup', tags: ['Backup'] })
    .output(type(BackupResourceSchema).array()),
  deleteApiV1SystemBackupId: oc
    .route({ method: 'DELETE', path: '/api/v1/system/backup/{id}', tags: ['Backup'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postApiV1SystemBackupRestoreId: oc
    .route({ method: 'POST', path: '/api/v1/system/backup/restore/{id}', tags: ['Backup'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postApiV1SystemBackupRestoreUpload: oc.route({
    method: 'POST',
    path: '/api/v1/system/backup/restore/upload',
    tags: ['Backup'],
  }),
  getApiV1Blocklist: oc
    .route({ method: 'GET', path: '/api/v1/blocklist', tags: ['Blocklist'] })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': type('string'),
        'sortDirection?': SortDirectionSchema,
      }),
    )
    .output(BlocklistResourcePagingResourceSchema),
  deleteApiV1BlocklistId: oc
    .route({ method: 'DELETE', path: '/api/v1/blocklist/{id}', tags: ['Blocklist'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  deleteApiV1BlocklistBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/blocklist/bulk', tags: ['Blocklist'] })
    .input(BlocklistBulkResourceSchema),
  getApiV1Calendar: oc
    .route({ method: 'GET', path: '/api/v1/calendar', tags: ['Calendar'] })
    .input(
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type('string'),
      }),
    )
    .output(type(AlbumResourceSchema).array()),
  getApiV1CalendarId: oc
    .route({ method: 'GET', path: '/api/v1/calendar/{id}', tags: ['Calendar'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(AlbumResourceSchema),
  getFeedV1CalendarLidarrIcs: oc
    .route({ method: 'GET', path: '/feed/v1/calendar/lidarr.ics', tags: ['CalendarFeed'] })
    .input(
      type({
        'pastDays?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'futureDays?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tags?': type('string'),
        'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getApiV1CommandId: oc
    .route({ method: 'GET', path: '/api/v1/command/{id}', tags: ['Command'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CommandResourceSchema),
  deleteApiV1CommandId: oc
    .route({ method: 'DELETE', path: '/api/v1/command/{id}', tags: ['Command'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Command: oc
    .route({ method: 'GET', path: '/api/v1/command', tags: ['Command'] })
    .output(type(CommandResourceSchema).array()),
  postApiV1Command: oc
    .route({ method: 'POST', path: '/api/v1/command', tags: ['Command'] })
    .input(CommandResourceSchema)
    .output(CommandResourceSchema),
  getApiV1CustomfilterId: oc
    .route({ method: 'GET', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CustomFilterResourceSchema),
  putApiV1CustomfilterId: oc
    .route({ method: 'PUT', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      type({
        id: type('string'),
        'type?': type('string | null'),
        'label?': type('string | null'),
        'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
      }),
    )
    .output(CustomFilterResourceSchema),
  deleteApiV1CustomfilterId: oc
    .route({ method: 'DELETE', path: '/api/v1/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Customfilter: oc
    .route({ method: 'GET', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
    .output(type(CustomFilterResourceSchema).array()),
  postApiV1Customfilter: oc
    .route({ method: 'POST', path: '/api/v1/customfilter', tags: ['CustomFilter'] })
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema),
  getApiV1CustomformatId: oc
    .route({ method: 'GET', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CustomFormatResourceSchema),
  putApiV1CustomformatId: oc
    .route({ method: 'PUT', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      type({
        id: type('string'),
        'name?': type('string | null'),
        'includeCustomFormatWhenRenaming?': type('boolean | null'),
        'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
      }),
    )
    .output(CustomFormatResourceSchema),
  deleteApiV1CustomformatId: oc
    .route({ method: 'DELETE', path: '/api/v1/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Customformat: oc
    .route({ method: 'GET', path: '/api/v1/customformat', tags: ['CustomFormat'] })
    .output(type(CustomFormatResourceSchema).array()),
  postApiV1Customformat: oc
    .route({ method: 'POST', path: '/api/v1/customformat', tags: ['CustomFormat'] })
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema),
  putApiV1CustomformatBulk: oc
    .route({ method: 'PUT', path: '/api/v1/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema)
    .output(CustomFormatResourceSchema),
  deleteApiV1CustomformatBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema),
  getApiV1CustomformatSchema: oc.route({
    method: 'GET',
    path: '/api/v1/customformat/schema',
    tags: ['CustomFormat'],
  }),
  getApiV1WantedCutoff: oc
    .route({ method: 'GET', path: '/api/v1/wanted/cutoff', tags: ['Cutoff'] })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': type('string'),
        'sortDirection?': SortDirectionSchema,
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AlbumResourcePagingResourceSchema),
  getApiV1WantedCutoffId: oc
    .route({ method: 'GET', path: '/api/v1/wanted/cutoff/{id}', tags: ['Cutoff'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(AlbumResourceSchema),
  getApiV1Delayprofile: oc
    .route({ method: 'GET', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
    .output(type(DelayProfileResourceSchema).array()),
  postApiV1Delayprofile: oc
    .route({ method: 'POST', path: '/api/v1/delayprofile', tags: ['DelayProfile'] })
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema),
  getApiV1DelayprofileId: oc
    .route({ method: 'GET', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(DelayProfileResourceSchema),
  putApiV1DelayprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      type({
        id: type('string'),
        'enableUsenet?': type('boolean'),
        'enableTorrent?': type('boolean'),
        'preferredProtocol?': DownloadProtocolSchema,
        'usenetDelay?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'torrentDelay?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bypassIfHighestQuality?': type('boolean'),
        'bypassIfAboveCustomFormatScore?': type('boolean'),
        'minimumCustomFormatScore?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
      }),
    )
    .output(DelayProfileResourceSchema),
  deleteApiV1DelayprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  putApiV1DelayprofileReorderId: oc
    .route({ method: 'PUT', path: '/api/v1/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'afterId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Diskspace: oc
    .route({ method: 'GET', path: '/api/v1/diskspace', tags: ['DiskSpace'] })
    .output(type(DiskSpaceResourceSchema).array()),
  getApiV1DownloadclientId: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(DownloadClientResourceSchema),
  putApiV1DownloadclientId: oc
    .route({ method: 'PUT', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
        'protocol?': DownloadProtocolSchema,
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'removeCompletedDownloads?': type('boolean'),
        'removeFailedDownloads?': type('boolean'),
      }),
    )
    .output(DownloadClientResourceSchema),
  deleteApiV1DownloadclientId: oc
    .route({ method: 'DELETE', path: '/api/v1/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Downloadclient: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
    .output(type(DownloadClientResourceSchema).array()),
  postApiV1Downloadclient: oc
    .route({ method: 'POST', path: '/api/v1/downloadclient', tags: ['DownloadClient'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
        'protocol?': DownloadProtocolSchema,
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'removeCompletedDownloads?': type('boolean'),
        'removeFailedDownloads?': type('boolean'),
      }),
    )
    .output(DownloadClientResourceSchema),
  putApiV1DownloadclientBulk: oc
    .route({ method: 'PUT', path: '/api/v1/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema)
    .output(DownloadClientResourceSchema),
  deleteApiV1DownloadclientBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema),
  getApiV1DownloadclientSchema: oc
    .route({ method: 'GET', path: '/api/v1/downloadclient/schema', tags: ['DownloadClient'] })
    .output(type(DownloadClientResourceSchema).array()),
  postApiV1DownloadclientTest: oc
    .route({ method: 'POST', path: '/api/v1/downloadclient/test', tags: ['DownloadClient'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
        'protocol?': DownloadProtocolSchema,
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'removeCompletedDownloads?': type('boolean'),
        'removeFailedDownloads?': type('boolean'),
      }),
    ),
  postApiV1DownloadclientTestall: oc.route({
    method: 'POST',
    path: '/api/v1/downloadclient/testall',
    tags: ['DownloadClient'],
  }),
  postApiV1DownloadclientActionName: oc
    .route({
      method: 'POST',
      path: '/api/v1/downloadclient/action/{name}',
      tags: ['DownloadClient'],
    })
    .input(
      type({
        name: type('string'),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
        'protocol?': DownloadProtocolSchema,
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'removeCompletedDownloads?': type('boolean'),
        'removeFailedDownloads?': type('boolean'),
      }),
    ),
  getApiV1ConfigDownloadclientId: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/downloadclient/{id}',
      tags: ['DownloadClientConfig'],
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(DownloadClientConfigResourceSchema),
  putApiV1ConfigDownloadclientId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/config/downloadclient/{id}',
      tags: ['DownloadClientConfig'],
    })
    .input(
      type({
        id: type('string'),
        'downloadClientWorkingFolders?': type('string | null'),
        'enableCompletedDownloadHandling?': type('boolean'),
        'autoRedownloadFailed?': type('boolean'),
        'autoRedownloadFailedFromInteractiveSearch?': type('boolean'),
      }),
    )
    .output(DownloadClientConfigResourceSchema),
  getApiV1ConfigDownloadclient: oc
    .route({ method: 'GET', path: '/api/v1/config/downloadclient', tags: ['DownloadClientConfig'] })
    .output(DownloadClientConfigResourceSchema),
  getApiV1Filesystem: oc
    .route({ method: 'GET', path: '/api/v1/filesystem', tags: ['FileSystem'] })
    .input(
      type({
        'path?': type('string'),
        'includeFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowFoldersWithoutTrailingSlashes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getApiV1FilesystemType: oc
    .route({ method: 'GET', path: '/api/v1/filesystem/type', tags: ['FileSystem'] })
    .input(type({ 'path?': type('string') })),
  getApiV1FilesystemMediafiles: oc
    .route({ method: 'GET', path: '/api/v1/filesystem/mediafiles', tags: ['FileSystem'] })
    .input(type({ 'path?': type('string') })),
  getApiV1Health: oc
    .route({ method: 'GET', path: '/api/v1/health', tags: ['Health'] })
    .output(type(HealthResourceSchema).array()),
  getApiV1History: oc
    .route({ method: 'GET', path: '/api/v1/history', tags: ['History'] })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': type('string'),
        'sortDirection?': SortDirectionSchema,
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'eventType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'downloadId?': type('string'),
        'artistIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'quality?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
      }),
    )
    .output(HistoryResourcePagingResourceSchema),
  getApiV1HistorySince: oc
    .route({ method: 'GET', path: '/api/v1/history/since', tags: ['History'] })
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventType?': EntityHistoryEventTypeSchema,
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(HistoryResourceSchema).array()),
  getApiV1HistoryArtist: oc
    .route({ method: 'GET', path: '/api/v1/history/artist', tags: ['History'] })
    .input(
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'eventType?': EntityHistoryEventTypeSchema,
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(HistoryResourceSchema).array()),
  postApiV1HistoryFailedId: oc
    .route({ method: 'POST', path: '/api/v1/history/failed/{id}', tags: ['History'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1ConfigHostId: oc
    .route({ method: 'GET', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(HostConfigResourceSchema),
  putApiV1ConfigHostId: oc
    .route({ method: 'PUT', path: '/api/v1/config/host/{id}', tags: ['HostConfig'] })
    .input(
      type({
        id: type('string'),
        'bindAddress?': type('string | null'),
        'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sslPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableSsl?': type('boolean'),
        'launchBrowser?': type('boolean'),
        'authenticationMethod?': AuthenticationTypeSchema,
        'authenticationRequired?': AuthenticationRequiredTypeSchema,
        'analyticsEnabled?': type('boolean'),
        'username?': type('string | null'),
        'password?': type('string | null'),
        'passwordConfirmation?': type('string | null'),
        'logLevel?': type('string | null'),
        'logSizeLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'consoleLogLevel?': type('string | null'),
        'branch?': type('string | null'),
        'apiKey?': type('string | null'),
        'sslCertPath?': type('string | null'),
        'sslCertPassword?': type('string | null'),
        'urlBase?': type('string | null'),
        'instanceName?': type('string | null'),
        'applicationUrl?': type('string | null'),
        'updateAutomatically?': type('boolean'),
        'updateMechanism?': UpdateMechanismSchema,
        'updateScriptPath?': type('string | null'),
        'proxyEnabled?': type('boolean'),
        'proxyType?': ProxyTypeSchema,
        'proxyHostname?': type('string | null'),
        'proxyPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'proxyUsername?': type('string | null'),
        'proxyPassword?': type('string | null'),
        'proxyBypassFilter?': type('string | null'),
        'proxyBypassLocalAddresses?': type('boolean'),
        'certificateValidation?': CertificateValidationTypeSchema,
        'backupFolder?': type('string | null'),
        'backupInterval?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'backupRetention?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'trustCgnatIpAddresses?': type('boolean'),
      }),
    )
    .output(HostConfigResourceSchema),
  getApiV1ConfigHost: oc
    .route({ method: 'GET', path: '/api/v1/config/host', tags: ['HostConfig'] })
    .output(HostConfigResourceSchema),
  getApiV1ImportlistId: oc
    .route({ method: 'GET', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ImportListResourceSchema),
  putApiV1ImportlistId: oc
    .route({ method: 'PUT', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enableAutomaticAdd?': type('boolean'),
        'shouldMonitor?': ImportListMonitorTypeSchema,
        'shouldMonitorExisting?': type('boolean'),
        'shouldSearch?': type('boolean'),
        'rootFolderPath?': type('string | null'),
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'listType?': ImportListTypeSchema,
        'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minRefreshInterval?': type('string'),
      }),
    )
    .output(ImportListResourceSchema),
  deleteApiV1ImportlistId: oc
    .route({ method: 'DELETE', path: '/api/v1/importlist/{id}', tags: ['ImportList'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Importlist: oc
    .route({ method: 'GET', path: '/api/v1/importlist', tags: ['ImportList'] })
    .output(type(ImportListResourceSchema).array()),
  postApiV1Importlist: oc
    .route({ method: 'POST', path: '/api/v1/importlist', tags: ['ImportList'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enableAutomaticAdd?': type('boolean'),
        'shouldMonitor?': ImportListMonitorTypeSchema,
        'shouldMonitorExisting?': type('boolean'),
        'shouldSearch?': type('boolean'),
        'rootFolderPath?': type('string | null'),
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'listType?': ImportListTypeSchema,
        'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minRefreshInterval?': type('string'),
      }),
    )
    .output(ImportListResourceSchema),
  putApiV1ImportlistBulk: oc
    .route({ method: 'PUT', path: '/api/v1/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema)
    .output(ImportListResourceSchema),
  deleteApiV1ImportlistBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema),
  getApiV1ImportlistSchema: oc
    .route({ method: 'GET', path: '/api/v1/importlist/schema', tags: ['ImportList'] })
    .output(type(ImportListResourceSchema).array()),
  postApiV1ImportlistTest: oc
    .route({ method: 'POST', path: '/api/v1/importlist/test', tags: ['ImportList'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enableAutomaticAdd?': type('boolean'),
        'shouldMonitor?': ImportListMonitorTypeSchema,
        'shouldMonitorExisting?': type('boolean'),
        'shouldSearch?': type('boolean'),
        'rootFolderPath?': type('string | null'),
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'listType?': ImportListTypeSchema,
        'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minRefreshInterval?': type('string'),
      }),
    ),
  postApiV1ImportlistTestall: oc.route({
    method: 'POST',
    path: '/api/v1/importlist/testall',
    tags: ['ImportList'],
  }),
  postApiV1ImportlistActionName: oc
    .route({ method: 'POST', path: '/api/v1/importlist/action/{name}', tags: ['ImportList'] })
    .input(
      type({
        name: type('string'),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enableAutomaticAdd?': type('boolean'),
        'shouldMonitor?': ImportListMonitorTypeSchema,
        'shouldMonitorExisting?': type('boolean'),
        'shouldSearch?': type('boolean'),
        'rootFolderPath?': type('string | null'),
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'qualityProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'metadataProfileId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'listType?': ImportListTypeSchema,
        'listOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minRefreshInterval?': type('string'),
      }),
    ),
  getApiV1ImportlistexclusionId: oc
    .route({
      method: 'GET',
      path: '/api/v1/importlistexclusion/{id}',
      tags: ['ImportListExclusion'],
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ImportListExclusionResourceSchema),
  putApiV1ImportlistexclusionId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/importlistexclusion/{id}',
      tags: ['ImportListExclusion'],
    })
    .input(
      type({
        id: type('string'),
        'foreignId?': type('string | null'),
        'artistName?': type('string | null'),
      }),
    )
    .output(ImportListExclusionResourceSchema),
  deleteApiV1ImportlistexclusionId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/importlistexclusion/{id}',
      tags: ['ImportListExclusion'],
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Importlistexclusion: oc
    .route({ method: 'GET', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
    .output(type(ImportListExclusionResourceSchema).array()),
  postApiV1Importlistexclusion: oc
    .route({ method: 'POST', path: '/api/v1/importlistexclusion', tags: ['ImportListExclusion'] })
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema),
  getApiV1IndexerId: oc
    .route({ method: 'GET', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(IndexerResourceSchema),
  putApiV1IndexerId: oc
    .route({ method: 'PUT', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(IndexerResourceSchema).array()).or('null'),
        'enableRss?': type('boolean'),
        'enableAutomaticSearch?': type('boolean'),
        'enableInteractiveSearch?': type('boolean'),
        'supportsRss?': type('boolean'),
        'supportsSearch?': type('boolean'),
        'protocol?': DownloadProtocolSchema,
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(IndexerResourceSchema),
  deleteApiV1IndexerId: oc
    .route({ method: 'DELETE', path: '/api/v1/indexer/{id}', tags: ['Indexer'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Indexer: oc
    .route({ method: 'GET', path: '/api/v1/indexer', tags: ['Indexer'] })
    .output(type(IndexerResourceSchema).array()),
  postApiV1Indexer: oc
    .route({ method: 'POST', path: '/api/v1/indexer', tags: ['Indexer'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(IndexerResourceSchema).array()).or('null'),
        'enableRss?': type('boolean'),
        'enableAutomaticSearch?': type('boolean'),
        'enableInteractiveSearch?': type('boolean'),
        'supportsRss?': type('boolean'),
        'supportsSearch?': type('boolean'),
        'protocol?': DownloadProtocolSchema,
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(IndexerResourceSchema),
  putApiV1IndexerBulk: oc
    .route({ method: 'PUT', path: '/api/v1/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema)
    .output(IndexerResourceSchema),
  deleteApiV1IndexerBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema),
  getApiV1IndexerSchema: oc
    .route({ method: 'GET', path: '/api/v1/indexer/schema', tags: ['Indexer'] })
    .output(type(IndexerResourceSchema).array()),
  postApiV1IndexerTest: oc
    .route({ method: 'POST', path: '/api/v1/indexer/test', tags: ['Indexer'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(IndexerResourceSchema).array()).or('null'),
        'enableRss?': type('boolean'),
        'enableAutomaticSearch?': type('boolean'),
        'enableInteractiveSearch?': type('boolean'),
        'supportsRss?': type('boolean'),
        'supportsSearch?': type('boolean'),
        'protocol?': DownloadProtocolSchema,
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postApiV1IndexerTestall: oc.route({
    method: 'POST',
    path: '/api/v1/indexer/testall',
    tags: ['Indexer'],
  }),
  postApiV1IndexerActionName: oc
    .route({ method: 'POST', path: '/api/v1/indexer/action/{name}', tags: ['Indexer'] })
    .input(
      type({
        name: type('string'),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(IndexerResourceSchema).array()).or('null'),
        'enableRss?': type('boolean'),
        'enableAutomaticSearch?': type('boolean'),
        'enableInteractiveSearch?': type('boolean'),
        'supportsRss?': type('boolean'),
        'supportsSearch?': type('boolean'),
        'protocol?': DownloadProtocolSchema,
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'downloadClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1ConfigIndexerId: oc
    .route({ method: 'GET', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(IndexerConfigResourceSchema),
  putApiV1ConfigIndexerId: oc
    .route({ method: 'PUT', path: '/api/v1/config/indexer/{id}', tags: ['IndexerConfig'] })
    .input(
      type({
        id: type('string'),
        'minimumAge?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maximumSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'retention?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rssSyncInterval?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(IndexerConfigResourceSchema),
  getApiV1ConfigIndexer: oc
    .route({ method: 'GET', path: '/api/v1/config/indexer', tags: ['IndexerConfig'] })
    .output(IndexerConfigResourceSchema),
  getApiV1Indexerflag: oc
    .route({ method: 'GET', path: '/api/v1/indexerflag', tags: ['IndexerFlag'] })
    .output(type(IndexerFlagResourceSchema).array()),
  getApiV1LanguageId: oc
    .route({ method: 'GET', path: '/api/v1/language/{id}', tags: ['Language'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(LanguageResourceSchema),
  getApiV1Language: oc
    .route({ method: 'GET', path: '/api/v1/language', tags: ['Language'] })
    .output(type(LanguageResourceSchema).array()),
  getApiV1Localization: oc
    .route({ method: 'GET', path: '/api/v1/localization', tags: ['Localization'] })
    .output(LocalizationResourceSchema),
  getApiV1Log: oc
    .route({ method: 'GET', path: '/api/v1/log', tags: ['Log'] })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': type('string'),
        'sortDirection?': SortDirectionSchema,
        'level?': type('string'),
      }),
    )
    .output(LogResourcePagingResourceSchema),
  getApiV1LogFile: oc
    .route({ method: 'GET', path: '/api/v1/log/file', tags: ['LogFile'] })
    .output(type(LogFileResourceSchema).array()),
  getApiV1LogFileFilename: oc
    .route({ method: 'GET', path: '/api/v1/log/file/{filename}', tags: ['LogFile'] })
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
  getApiV1Manualimport: oc
    .route({ method: 'GET', path: '/api/v1/manualimport', tags: ['ManualImport'] })
    .input(
      type({
        'folder?': type('string'),
        'downloadId?': type('string'),
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filterExistingFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'replaceExistingFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(ManualImportResourceSchema).array()),
  postApiV1Manualimport: oc
    .route({ method: 'POST', path: '/api/v1/manualimport', tags: ['ManualImport'] })
    .input(type(ManualImportUpdateResourceSchema).array()),
  getApiV1MediacoverArtistArtistIdFilename: oc
    .route({
      method: 'GET',
      path: '/api/v1/mediacover/artist/{artistId}/{filename}',
      tags: ['MediaCover'],
    })
    .input(
      type({
        artistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        filename: type('string').and(/(.+)\.(jpg|png|gif)/),
      }),
    ),
  getApiV1MediacoverAlbumAlbumIdFilename: oc
    .route({
      method: 'GET',
      path: '/api/v1/mediacover/album/{albumId}/{filename}',
      tags: ['MediaCover'],
    })
    .input(
      type({
        albumId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        filename: type('string').and(/(.+)\.(jpg|png|gif)/),
      }),
    ),
  getApiV1ConfigMediamanagementId: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/mediamanagement/{id}',
      tags: ['MediaManagementConfig'],
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(MediaManagementConfigResourceSchema),
  putApiV1ConfigMediamanagementId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/config/mediamanagement/{id}',
      tags: ['MediaManagementConfig'],
    })
    .input(
      type({
        id: type('string'),
        'autoUnmonitorPreviouslyDownloadedTracks?': type('boolean'),
        'recycleBin?': type('string | null'),
        'recycleBinCleanupDays?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
        'createEmptyArtistFolders?': type('boolean'),
        'deleteEmptyFolders?': type('boolean'),
        'fileDate?': FileDateTypeSchema,
        'watchLibraryForChanges?': type('boolean'),
        'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
        'allowFingerprinting?': AllowFingerprintingSchema,
        'setPermissionsLinux?': type('boolean'),
        'chmodFolder?': type('string | null'),
        'chownGroup?': type('string | null'),
        'skipFreeSpaceCheckWhenImporting?': type('boolean'),
        'minimumFreeSpaceWhenImporting?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'copyUsingHardlinks?': type('boolean'),
        'enableMediaInfo?': type('boolean'),
        'useScriptImport?': type('boolean'),
        'scriptImportPath?': type('string | null'),
        'importExtraFiles?': type('boolean'),
        'extraFileExtensions?': type('string | null'),
      }),
    )
    .output(MediaManagementConfigResourceSchema),
  getApiV1ConfigMediamanagement: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/mediamanagement',
      tags: ['MediaManagementConfig'],
    })
    .output(MediaManagementConfigResourceSchema),
  getApiV1MetadataId: oc
    .route({ method: 'GET', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(MetadataResourceSchema),
  putApiV1MetadataId: oc
    .route({ method: 'PUT', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
      }),
    )
    .output(MetadataResourceSchema),
  deleteApiV1MetadataId: oc
    .route({ method: 'DELETE', path: '/api/v1/metadata/{id}', tags: ['Metadata'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Metadata: oc
    .route({ method: 'GET', path: '/api/v1/metadata', tags: ['Metadata'] })
    .output(type(MetadataResourceSchema).array()),
  postApiV1Metadata: oc
    .route({ method: 'POST', path: '/api/v1/metadata', tags: ['Metadata'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
      }),
    )
    .output(MetadataResourceSchema),
  getApiV1MetadataSchema: oc
    .route({ method: 'GET', path: '/api/v1/metadata/schema', tags: ['Metadata'] })
    .output(type(MetadataResourceSchema).array()),
  postApiV1MetadataTest: oc
    .route({ method: 'POST', path: '/api/v1/metadata/test', tags: ['Metadata'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
      }),
    ),
  postApiV1MetadataTestall: oc.route({
    method: 'POST',
    path: '/api/v1/metadata/testall',
    tags: ['Metadata'],
  }),
  postApiV1MetadataActionName: oc
    .route({ method: 'POST', path: '/api/v1/metadata/action/{name}', tags: ['Metadata'] })
    .input(
      type({
        name: type('string'),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': type('boolean'),
      }),
    ),
  getApiV1Metadataprofile: oc
    .route({ method: 'GET', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
    .output(type(MetadataProfileResourceSchema).array()),
  postApiV1Metadataprofile: oc
    .route({ method: 'POST', path: '/api/v1/metadataprofile', tags: ['MetadataProfile'] })
    .input(MetadataProfileResourceSchema)
    .output(MetadataProfileResourceSchema),
  getApiV1MetadataprofileId: oc
    .route({ method: 'GET', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(MetadataProfileResourceSchema),
  putApiV1MetadataprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
    .input(
      type({
        id: type('string'),
        'name?': type('string | null'),
        'primaryAlbumTypes?': type(type(ProfilePrimaryAlbumTypeItemResourceSchema).array()).or(
          'null',
        ),
        'secondaryAlbumTypes?': type(type(ProfileSecondaryAlbumTypeItemResourceSchema).array()).or(
          'null',
        ),
        'releaseStatuses?': type(type(ProfileReleaseStatusItemResourceSchema).array()).or('null'),
      }),
    )
    .output(MetadataProfileResourceSchema),
  deleteApiV1MetadataprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/metadataprofile/{id}', tags: ['MetadataProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1MetadataprofileSchema: oc
    .route({
      method: 'GET',
      path: '/api/v1/metadataprofile/schema',
      tags: ['MetadataProfileSchema'],
    })
    .output(MetadataProfileResourceSchema),
  getApiV1ConfigMetadataproviderId: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/metadataprovider/{id}',
      tags: ['MetadataProviderConfig'],
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(MetadataProviderConfigResourceSchema),
  putApiV1ConfigMetadataproviderId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/config/metadataprovider/{id}',
      tags: ['MetadataProviderConfig'],
    })
    .input(
      type({
        id: type('string'),
        'metadataSource?': type('string | null'),
        'writeAudioTags?': WriteAudioTagsTypeSchema,
        'scrubAudioTags?': type('boolean'),
        'embedCoverArt?': type('boolean'),
      }),
    )
    .output(MetadataProviderConfigResourceSchema),
  getApiV1ConfigMetadataprovider: oc
    .route({
      method: 'GET',
      path: '/api/v1/config/metadataprovider',
      tags: ['MetadataProviderConfig'],
    })
    .output(MetadataProviderConfigResourceSchema),
  getApiV1WantedMissing: oc
    .route({ method: 'GET', path: '/api/v1/wanted/missing', tags: ['Missing'] })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': type('string'),
        'sortDirection?': SortDirectionSchema,
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AlbumResourcePagingResourceSchema),
  getApiV1WantedMissingId: oc
    .route({ method: 'GET', path: '/api/v1/wanted/missing/{id}', tags: ['Missing'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(AlbumResourceSchema),
  getApiV1ConfigNamingId: oc
    .route({ method: 'GET', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(NamingConfigResourceSchema),
  putApiV1ConfigNamingId: oc
    .route({ method: 'PUT', path: '/api/v1/config/naming/{id}', tags: ['NamingConfig'] })
    .input(
      type({
        id: type('string'),
        'renameTracks?': type('boolean'),
        'replaceIllegalCharacters?': type('boolean'),
        'colonReplacementFormat?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'standardTrackFormat?': type('string | null'),
        'multiDiscTrackFormat?': type('string | null'),
        'artistFolderFormat?': type('string | null'),
        'includeArtistName?': type('boolean'),
        'includeAlbumTitle?': type('boolean'),
        'includeQuality?': type('boolean'),
        'replaceSpaces?': type('boolean'),
        'separator?': type('string | null'),
        'numberStyle?': type('string | null'),
      }),
    )
    .output(NamingConfigResourceSchema),
  getApiV1ConfigNaming: oc
    .route({ method: 'GET', path: '/api/v1/config/naming', tags: ['NamingConfig'] })
    .output(NamingConfigResourceSchema),
  getApiV1ConfigNamingExamples: oc
    .route({ method: 'GET', path: '/api/v1/config/naming/examples', tags: ['NamingConfig'] })
    .input(
      type({
        'renameTracks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replaceIllegalCharacters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'colonReplacementFormat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'standardTrackFormat?': type('string'),
        'multiDiscTrackFormat?': type('string'),
        'artistFolderFormat?': type('string'),
        'includeArtistName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbumTitle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeQuality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replaceSpaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'separator?': type('string'),
        'numberStyle?': type('string'),
        'id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'resourceName?': type('string'),
      }),
    ),
  getApiV1NotificationId: oc
    .route({ method: 'GET', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(NotificationResourceSchema),
  putApiV1NotificationId: oc
    .route({ method: 'PUT', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': type('string | null'),
        'onGrab?': type('boolean'),
        'onReleaseImport?': type('boolean'),
        'onUpgrade?': type('boolean'),
        'onRename?': type('boolean'),
        'onArtistAdd?': type('boolean'),
        'onArtistDelete?': type('boolean'),
        'onAlbumDelete?': type('boolean'),
        'onHealthIssue?': type('boolean'),
        'onHealthRestored?': type('boolean'),
        'onDownloadFailure?': type('boolean'),
        'onImportFailure?': type('boolean'),
        'onTrackRetag?': type('boolean'),
        'onApplicationUpdate?': type('boolean'),
        'supportsOnGrab?': type('boolean'),
        'supportsOnReleaseImport?': type('boolean'),
        'supportsOnUpgrade?': type('boolean'),
        'supportsOnRename?': type('boolean'),
        'supportsOnArtistAdd?': type('boolean'),
        'supportsOnArtistDelete?': type('boolean'),
        'supportsOnAlbumDelete?': type('boolean'),
        'supportsOnHealthIssue?': type('boolean'),
        'supportsOnHealthRestored?': type('boolean'),
        'includeHealthWarnings?': type('boolean'),
        'supportsOnDownloadFailure?': type('boolean'),
        'supportsOnImportFailure?': type('boolean'),
        'supportsOnTrackRetag?': type('boolean'),
        'supportsOnApplicationUpdate?': type('boolean'),
        'testCommand?': type('string | null'),
      }),
    )
    .output(NotificationResourceSchema),
  deleteApiV1NotificationId: oc
    .route({ method: 'DELETE', path: '/api/v1/notification/{id}', tags: ['Notification'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Notification: oc
    .route({ method: 'GET', path: '/api/v1/notification', tags: ['Notification'] })
    .output(type(NotificationResourceSchema).array()),
  postApiV1Notification: oc
    .route({ method: 'POST', path: '/api/v1/notification', tags: ['Notification'] })
    .input(
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': type('string | null'),
        'onGrab?': type('boolean'),
        'onReleaseImport?': type('boolean'),
        'onUpgrade?': type('boolean'),
        'onRename?': type('boolean'),
        'onArtistAdd?': type('boolean'),
        'onArtistDelete?': type('boolean'),
        'onAlbumDelete?': type('boolean'),
        'onHealthIssue?': type('boolean'),
        'onHealthRestored?': type('boolean'),
        'onDownloadFailure?': type('boolean'),
        'onImportFailure?': type('boolean'),
        'onTrackRetag?': type('boolean'),
        'onApplicationUpdate?': type('boolean'),
        'supportsOnGrab?': type('boolean'),
        'supportsOnReleaseImport?': type('boolean'),
        'supportsOnUpgrade?': type('boolean'),
        'supportsOnRename?': type('boolean'),
        'supportsOnArtistAdd?': type('boolean'),
        'supportsOnArtistDelete?': type('boolean'),
        'supportsOnAlbumDelete?': type('boolean'),
        'supportsOnHealthIssue?': type('boolean'),
        'supportsOnHealthRestored?': type('boolean'),
        'includeHealthWarnings?': type('boolean'),
        'supportsOnDownloadFailure?': type('boolean'),
        'supportsOnImportFailure?': type('boolean'),
        'supportsOnTrackRetag?': type('boolean'),
        'supportsOnApplicationUpdate?': type('boolean'),
        'testCommand?': type('string | null'),
      }),
    )
    .output(NotificationResourceSchema),
  getApiV1NotificationSchema: oc
    .route({ method: 'GET', path: '/api/v1/notification/schema', tags: ['Notification'] })
    .output(type(NotificationResourceSchema).array()),
  postApiV1NotificationTest: oc
    .route({ method: 'POST', path: '/api/v1/notification/test', tags: ['Notification'] })
    .input(
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string | null'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': type('string | null'),
        'onGrab?': type('boolean'),
        'onReleaseImport?': type('boolean'),
        'onUpgrade?': type('boolean'),
        'onRename?': type('boolean'),
        'onArtistAdd?': type('boolean'),
        'onArtistDelete?': type('boolean'),
        'onAlbumDelete?': type('boolean'),
        'onHealthIssue?': type('boolean'),
        'onHealthRestored?': type('boolean'),
        'onDownloadFailure?': type('boolean'),
        'onImportFailure?': type('boolean'),
        'onTrackRetag?': type('boolean'),
        'onApplicationUpdate?': type('boolean'),
        'supportsOnGrab?': type('boolean'),
        'supportsOnReleaseImport?': type('boolean'),
        'supportsOnUpgrade?': type('boolean'),
        'supportsOnRename?': type('boolean'),
        'supportsOnArtistAdd?': type('boolean'),
        'supportsOnArtistDelete?': type('boolean'),
        'supportsOnAlbumDelete?': type('boolean'),
        'supportsOnHealthIssue?': type('boolean'),
        'supportsOnHealthRestored?': type('boolean'),
        'includeHealthWarnings?': type('boolean'),
        'supportsOnDownloadFailure?': type('boolean'),
        'supportsOnImportFailure?': type('boolean'),
        'supportsOnTrackRetag?': type('boolean'),
        'supportsOnApplicationUpdate?': type('boolean'),
        'testCommand?': type('string | null'),
      }),
    ),
  postApiV1NotificationTestall: oc.route({
    method: 'POST',
    path: '/api/v1/notification/testall',
    tags: ['Notification'],
  }),
  postApiV1NotificationActionName: oc
    .route({ method: 'POST', path: '/api/v1/notification/action/{name}', tags: ['Notification'] })
    .input(
      type({
        name: type('string'),
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': type('string | null'),
        'implementation?': type('string | null'),
        'configContract?': type('string | null'),
        'infoLink?': type('string | null'),
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': type('string | null'),
        'onGrab?': type('boolean'),
        'onReleaseImport?': type('boolean'),
        'onUpgrade?': type('boolean'),
        'onRename?': type('boolean'),
        'onArtistAdd?': type('boolean'),
        'onArtistDelete?': type('boolean'),
        'onAlbumDelete?': type('boolean'),
        'onHealthIssue?': type('boolean'),
        'onHealthRestored?': type('boolean'),
        'onDownloadFailure?': type('boolean'),
        'onImportFailure?': type('boolean'),
        'onTrackRetag?': type('boolean'),
        'onApplicationUpdate?': type('boolean'),
        'supportsOnGrab?': type('boolean'),
        'supportsOnReleaseImport?': type('boolean'),
        'supportsOnUpgrade?': type('boolean'),
        'supportsOnRename?': type('boolean'),
        'supportsOnArtistAdd?': type('boolean'),
        'supportsOnArtistDelete?': type('boolean'),
        'supportsOnAlbumDelete?': type('boolean'),
        'supportsOnHealthIssue?': type('boolean'),
        'supportsOnHealthRestored?': type('boolean'),
        'includeHealthWarnings?': type('boolean'),
        'supportsOnDownloadFailure?': type('boolean'),
        'supportsOnImportFailure?': type('boolean'),
        'supportsOnTrackRetag?': type('boolean'),
        'supportsOnApplicationUpdate?': type('boolean'),
        'testCommand?': type('string | null'),
      }),
    ),
  getApiV1Parse: oc
    .route({ method: 'GET', path: '/api/v1/parse', tags: ['Parse'] })
    .input(type({ 'title?': type('string') }))
    .output(ParseResourceSchema),
  getPing: oc.route({ method: 'GET', path: '/ping', tags: ['Ping'] }).output(PingResourceSchema),
  getApiV1QualitydefinitionId: oc
    .route({ method: 'GET', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(QualityDefinitionResourceSchema),
  putApiV1QualitydefinitionId: oc
    .route({ method: 'PUT', path: '/api/v1/qualitydefinition/{id}', tags: ['QualityDefinition'] })
    .input(
      type({
        id: type('string'),
        'quality?': QualitySchema,
        'title?': type('string | null'),
        'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minSize?': type('number | null'),
        'maxSize?': type('number | null'),
        'preferredSize?': type('number | null'),
      }),
    )
    .output(QualityDefinitionResourceSchema),
  getApiV1Qualitydefinition: oc
    .route({ method: 'GET', path: '/api/v1/qualitydefinition', tags: ['QualityDefinition'] })
    .output(type(QualityDefinitionResourceSchema).array()),
  putApiV1QualitydefinitionUpdate: oc
    .route({ method: 'PUT', path: '/api/v1/qualitydefinition/update', tags: ['QualityDefinition'] })
    .input(type(QualityDefinitionResourceSchema).array()),
  getApiV1Qualityprofile: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
    .output(type(QualityProfileResourceSchema).array()),
  postApiV1Qualityprofile: oc
    .route({ method: 'POST', path: '/api/v1/qualityprofile', tags: ['QualityProfile'] })
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema),
  getApiV1QualityprofileId: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(QualityProfileResourceSchema),
  putApiV1QualityprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      type({
        id: type('string'),
        'name?': type('string | null'),
        'upgradeAllowed?': type('boolean'),
        'cutoff?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'items?': type(type(QualityProfileQualityItemResourceSchema).array()).or('null'),
        'minFormatScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cutoffFormatScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'formatItems?': type(type(ProfileFormatItemResourceSchema).array()).or('null'),
      }),
    )
    .output(QualityProfileResourceSchema),
  deleteApiV1QualityprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1QualityprofileSchema: oc
    .route({ method: 'GET', path: '/api/v1/qualityprofile/schema', tags: ['QualityProfileSchema'] })
    .output(QualityProfileResourceSchema),
  deleteApiV1QueueId: oc
    .route({ method: 'DELETE', path: '/api/v1/queue/{id}', tags: ['Queue'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  deleteApiV1QueueBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/queue/bulk', tags: ['Queue'] })
    .input(
      type({
        'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ids?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
      }),
    ),
  getApiV1Queue: oc
    .route({ method: 'GET', path: '/api/v1/queue', tags: ['Queue'] })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': type('string'),
        'sortDirection?': SortDirectionSchema,
        'includeUnknownArtistItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'artistIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'protocol?': DownloadProtocolSchema,
        'quality?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
      }),
    )
    .output(QueueResourcePagingResourceSchema),
  postApiV1QueueGrabId: oc
    .route({ method: 'POST', path: '/api/v1/queue/grab/{id}', tags: ['QueueAction'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postApiV1QueueGrabBulk: oc
    .route({ method: 'POST', path: '/api/v1/queue/grab/bulk', tags: ['QueueAction'] })
    .input(QueueBulkResourceSchema),
  getApiV1QueueDetails: oc
    .route({ method: 'GET', path: '/api/v1/queue/details', tags: ['QueueDetails'] })
    .input(
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(QueueResourceSchema).array()),
  getApiV1QueueStatus: oc
    .route({ method: 'GET', path: '/api/v1/queue/status', tags: ['QueueStatus'] })
    .output(QueueStatusResourceSchema),
  getApiV1Release: oc
    .route({ method: 'GET', path: '/api/v1/release', tags: ['Release'] })
    .input(
      type({
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(ReleaseResourceSchema).array()),
  postApiV1Release: oc
    .route({ method: 'POST', path: '/api/v1/release', tags: ['Release'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  getApiV1ReleaseprofileId: oc
    .route({ method: 'GET', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ReleaseProfileResourceSchema),
  putApiV1ReleaseprofileId: oc
    .route({ method: 'PUT', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      type({
        id: type('string'),
        'enabled?': type('boolean'),
        'required?': type('string[] | null'),
        'ignored?': type('string[] | null'),
        'indexerId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
      }),
    )
    .output(ReleaseProfileResourceSchema),
  deleteApiV1ReleaseprofileId: oc
    .route({ method: 'DELETE', path: '/api/v1/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Releaseprofile: oc
    .route({ method: 'GET', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
    .output(type(ReleaseProfileResourceSchema).array()),
  postApiV1Releaseprofile: oc
    .route({ method: 'POST', path: '/api/v1/releaseprofile', tags: ['ReleaseProfile'] })
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema),
  postApiV1ReleasePush: oc
    .route({ method: 'POST', path: '/api/v1/release/push', tags: ['ReleasePush'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  getApiV1RemotepathmappingId: oc
    .route({ method: 'GET', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(RemotePathMappingResourceSchema),
  putApiV1RemotepathmappingId: oc
    .route({ method: 'PUT', path: '/api/v1/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      type({
        id: type('string'),
        'host?': type('string | null'),
        'remotePath?': type('string | null'),
        'localPath?': type('string | null'),
      }),
    )
    .output(RemotePathMappingResourceSchema),
  deleteApiV1RemotepathmappingId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/remotepathmapping/{id}',
      tags: ['RemotePathMapping'],
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Remotepathmapping: oc
    .route({ method: 'GET', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
    .output(type(RemotePathMappingResourceSchema).array()),
  postApiV1Remotepathmapping: oc
    .route({ method: 'POST', path: '/api/v1/remotepathmapping', tags: ['RemotePathMapping'] })
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema),
  getApiV1Rename: oc
    .route({ method: 'GET', path: '/api/v1/rename', tags: ['RenameTrack'] })
    .input(
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(RenameTrackResourceSchema).array()),
  getApiV1Retag: oc
    .route({ method: 'GET', path: '/api/v1/retag', tags: ['RetagTrack'] })
    .input(
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(RetagTrackResourceSchema).array()),
  getApiV1RootfolderId: oc
    .route({ method: 'GET', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(RootFolderResourceSchema),
  putApiV1RootfolderId: oc
    .route({ method: 'PUT', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      type({
        id: type('string'),
        'name?': type('string | null'),
        'path?': type('string | null'),
        'defaultMetadataProfileId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'defaultQualityProfileId?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'defaultMonitorOption?': MonitorTypesSchema,
        'defaultNewItemMonitorOption?': NewItemMonitorTypesSchema,
        'defaultTags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'accessible?': type('boolean'),
        'freeSpace?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'totalSpace?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      }),
    )
    .output(RootFolderResourceSchema),
  deleteApiV1RootfolderId: oc
    .route({ method: 'DELETE', path: '/api/v1/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Rootfolder: oc
    .route({ method: 'GET', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
    .output(type(RootFolderResourceSchema).array()),
  postApiV1Rootfolder: oc
    .route({ method: 'POST', path: '/api/v1/rootfolder', tags: ['RootFolder'] })
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema),
  getApiV1Search: oc
    .route({ method: 'GET', path: '/api/v1/search', tags: ['Search'] })
    .input(type({ 'term?': type('string') }))
    .output(type(SearchResourceSchema).array()),
  getContentPath: oc
    .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
    .input(type({ path: type('string').and(/^(?!api\/).*/) })),
  get: oc
    .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
    .input(type({ path: type('string') })),
  getPath: oc
    .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
    .input(type({ path: type('string').and(/^(?!(api|feed)\/).*/) })),
  getApiV1SystemStatus: oc
    .route({ method: 'GET', path: '/api/v1/system/status', tags: ['System'] })
    .output(SystemResourceSchema),
  getApiV1SystemRoutes: oc.route({
    method: 'GET',
    path: '/api/v1/system/routes',
    tags: ['System'],
  }),
  getApiV1SystemRoutesDuplicate: oc.route({
    method: 'GET',
    path: '/api/v1/system/routes/duplicate',
    tags: ['System'],
  }),
  postApiV1SystemShutdown: oc.route({
    method: 'POST',
    path: '/api/v1/system/shutdown',
    tags: ['System'],
  }),
  postApiV1SystemRestart: oc.route({
    method: 'POST',
    path: '/api/v1/system/restart',
    tags: ['System'],
  }),
  getApiV1TagId: oc
    .route({ method: 'GET', path: '/api/v1/tag/{id}', tags: ['Tag'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(TagResourceSchema),
  putApiV1TagId: oc
    .route({ method: 'PUT', path: '/api/v1/tag/{id}', tags: ['Tag'] })
    .input(type({ id: type('string'), 'label?': type('string | null') }))
    .output(TagResourceSchema),
  deleteApiV1TagId: oc.route({ method: 'DELETE', path: '/api/v1/tag/{id}', tags: ['Tag'] }).input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  getApiV1Tag: oc
    .route({ method: 'GET', path: '/api/v1/tag', tags: ['Tag'] })
    .output(type(TagResourceSchema).array()),
  postApiV1Tag: oc
    .route({ method: 'POST', path: '/api/v1/tag', tags: ['Tag'] })
    .input(TagResourceSchema)
    .output(TagResourceSchema),
  getApiV1TagDetailId: oc
    .route({ method: 'GET', path: '/api/v1/tag/detail/{id}', tags: ['TagDetails'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(TagDetailsResourceSchema),
  getApiV1TagDetail: oc
    .route({ method: 'GET', path: '/api/v1/tag/detail', tags: ['TagDetails'] })
    .output(type(TagDetailsResourceSchema).array()),
  getApiV1SystemTask: oc
    .route({ method: 'GET', path: '/api/v1/system/task', tags: ['Task'] })
    .output(type(TaskResourceSchema).array()),
  getApiV1SystemTaskId: oc
    .route({ method: 'GET', path: '/api/v1/system/task/{id}', tags: ['Task'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(TaskResourceSchema),
  getApiV1Track: oc
    .route({ method: 'GET', path: '/api/v1/track', tags: ['Track'] })
    .input(
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumReleaseId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'trackIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
      }),
    )
    .output(type(TrackResourceSchema).array()),
  getApiV1TrackId: oc
    .route({ method: 'GET', path: '/api/v1/track/{id}', tags: ['Track'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(TrackResourceSchema),
  getApiV1TrackfileId: oc
    .route({ method: 'GET', path: '/api/v1/trackfile/{id}', tags: ['TrackFile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(TrackFileResourceSchema),
  putApiV1TrackfileId: oc
    .route({ method: 'PUT', path: '/api/v1/trackfile/{id}', tags: ['TrackFile'] })
    .input(
      type({
        id: type('string'),
        'artistId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'path?': type('string | null'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'dateAdded?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sceneName?': type('string | null'),
        'releaseGroup?': type('string | null'),
        'quality?': QualityModelSchema,
        'qualityWeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
        'customFormatScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'indexerFlags?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'mediaInfo?': MediaInfoResourceSchema,
        'qualityCutoffNotMet?': type('boolean'),
        'audioTags?': ParsedTrackInfoSchema,
      }),
    )
    .output(TrackFileResourceSchema),
  deleteApiV1TrackfileId: oc
    .route({ method: 'DELETE', path: '/api/v1/trackfile/{id}', tags: ['TrackFile'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getApiV1Trackfile: oc
    .route({ method: 'GET', path: '/api/v1/trackfile', tags: ['TrackFile'] })
    .input(
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'trackFileIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'albumId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'unmapped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(TrackFileResourceSchema).array()),
  putApiV1TrackfileEditor: oc
    .route({ method: 'PUT', path: '/api/v1/trackfile/editor', tags: ['TrackFile'] })
    .input(TrackFileListResourceSchema),
  deleteApiV1TrackfileBulk: oc
    .route({ method: 'DELETE', path: '/api/v1/trackfile/bulk', tags: ['TrackFile'] })
    .input(TrackFileListResourceSchema),
  getApiV1ConfigUiId: oc
    .route({ method: 'GET', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(UiConfigResourceSchema),
  putApiV1ConfigUiId: oc
    .route({ method: 'PUT', path: '/api/v1/config/ui/{id}', tags: ['UiConfig'] })
    .input(
      type({
        id: type('string'),
        'firstDayOfWeek?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'calendarWeekColumnHeader?': type('string | null'),
        'shortDateFormat?': type('string | null'),
        'longDateFormat?': type('string | null'),
        'timeFormat?': type('string | null'),
        'showRelativeDates?': type('boolean'),
        'enableColorImpairedMode?': type('boolean'),
        'uiLanguage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'expandAlbumByDefault?': type('boolean'),
        'expandSingleByDefault?': type('boolean'),
        'expandEPByDefault?': type('boolean'),
        'expandBroadcastByDefault?': type('boolean'),
        'expandOtherByDefault?': type('boolean'),
        'theme?': type('string | null'),
      }),
    )
    .output(UiConfigResourceSchema),
  getApiV1ConfigUi: oc
    .route({ method: 'GET', path: '/api/v1/config/ui', tags: ['UiConfig'] })
    .output(UiConfigResourceSchema),
  getApiV1Update: oc
    .route({ method: 'GET', path: '/api/v1/update', tags: ['Update'] })
    .output(type(UpdateResourceSchema).array()),
  getApiV1LogFileUpdate: oc
    .route({ method: 'GET', path: '/api/v1/log/file/update', tags: ['UpdateLogFile'] })
    .output(type(LogFileResourceSchema).array()),
  getApiV1LogFileUpdateFilename: oc
    .route({ method: 'GET', path: '/api/v1/log/file/update/{filename}', tags: ['UpdateLogFile'] })
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
}
