import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddMovieOptionsSchema,
  AlternativeTitleResourceSchema,
  ApiInfoResourceSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BackupRestoreResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  BlocklistResourceSchema,
  CalendarReleaseTypeSchema,
  CertificateValidationTypeSchema,
  CollectionMovieResourceSchema,
  CollectionResourceSchema,
  CollectionUpdateResourceSchema,
  ColonReplacementFormatSchema,
  CommandResourceSchema,
  CreditResourceSchema,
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
  ExtraFileResourceSchema,
  FieldSchema,
  FileDateTypeSchema,
  FileSystemMediaFileResourceSchema,
  FileSystemResultSchema,
  FileSystemTypeResourceSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListMoviesResourceSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LanguageSchema,
  LocalizationLanguageResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  MovieCollectionResourceSchema,
  MovieEditorResourceSchema,
  MovieFileListResourceSchema,
  MovieFileResourceSchema,
  MovieFolderResourceSchema,
  MovieHistoryEventTypeSchema,
  MovieResourcePagingResourceSchema,
  MovieResourceSchema,
  MovieRuntimeFormatTypeSchema,
  MovieStatisticsResourceSchema,
  MovieStatusTypeSchema,
  NamingConfigResourceSchema,
  NamingExampleResourceSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  PingResourceSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProviderTestAllResultSchema,
  ProxyTypeSchema,
  QualityDefinitionLimitsResourceSchema,
  QualityDefinitionResourceSchema,
  QualityModelSchema,
  QualityProfileQualityItemResourceSchema,
  QualityProfileResourceSchema,
  QualitySchema,
  QueueBulkResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueResourceSchema,
  QueueStatusResourceSchema,
  QueueStatusSchema,
  RatingsSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameMovieResourceSchema,
  RescanAfterRefreshTypeSchema,
  RootFolderResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  SystemRestartResourceSchema,
  SystemShutdownResourceSchema,
  TMDbCountryCodeSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
} from './components'

export const contract = {
  getApiV3Alttitle: oc
    .route({ method: 'GET', path: '/api/v3/alttitle', tags: ['AlternativeTitle'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        movieMetadataId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(AlternativeTitleResourceSchema)),
  getApiV3AlttitleId: oc
    .route({ method: 'GET', path: '/api/v3/alttitle/{id}', tags: ['AlternativeTitle'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AlternativeTitleResourceSchema),
  getApi: oc
    .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
    .output(ApiInfoResourceSchema),
  getLoginSso: oc.route({ method: 'GET', path: '/login/sso', tags: ['Authentication'] }).input(
    v.object({
      returnUrl: v.optional(v.string()),
      rememberMe: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  ),
  getLogin: oc.route({ method: 'GET', path: '/login', tags: ['StaticResource'] }),
  postLogin: oc
    .route({ method: 'POST', path: '/login', tags: ['Authentication'], successStatus: 201 })
    .input(v.object({ returnUrl: v.optional(v.string()) })),
  getLogout: oc.route({ method: 'GET', path: '/logout', tags: ['Authentication'] }),
  getApiV3Autotagging: oc
    .route({ method: 'GET', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
    .output(v.array(AutoTaggingResourceSchema)),
  postApiV3Autotagging: oc
    .route({
      method: 'POST',
      path: '/api/v3/autotagging',
      tags: ['AutoTagging'],
      successStatus: 201,
    })
    .input(AutoTaggingResourceSchema)
    .output(AutoTaggingResourceSchema),
  getApiV3AutotaggingId: oc
    .route({ method: 'GET', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AutoTaggingResourceSchema),
  putApiV3AutotaggingId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/autotagging/{id}',
      tags: ['AutoTagging'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        removeTagsAutomatically: v.optional(v.boolean()),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        specifications: v.optional(v.nullable(v.array(AutoTaggingSpecificationSchemaSchema))),
      }),
    )
    .output(AutoTaggingResourceSchema),
  deleteApiV3AutotaggingId: oc
    .route({ method: 'DELETE', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getApiV3AutotaggingSchema: oc
    .route({ method: 'GET', path: '/api/v3/autotagging/schema', tags: ['AutoTagging'] })
    .output(v.array(AutoTaggingSpecificationSchemaSchema)),
  getApiV3SystemBackup: oc
    .route({ method: 'GET', path: '/api/v3/system/backup', tags: ['Backup'] })
    .output(v.array(BackupResourceSchema)),
  deleteApiV3SystemBackupId: oc
    .route({ method: 'DELETE', path: '/api/v3/system/backup/{id}', tags: ['Backup'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  postApiV3SystemBackupRestoreId: oc
    .route({ method: 'POST', path: '/api/v3/system/backup/restore/{id}', tags: ['Backup'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BackupRestoreResourceSchema),
  postApiV3SystemBackupRestoreUpload: oc
    .route({ method: 'POST', path: '/api/v3/system/backup/restore/upload', tags: ['Backup'] })
    .output(BackupRestoreResourceSchema),
  getApiV3Blocklist: oc
    .route({ method: 'GET', path: '/api/v3/blocklist', tags: ['Blocklist'] })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        movieIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        protocols: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(DownloadProtocolSchema),
          ),
        ),
      }),
    )
    .output(BlocklistResourcePagingResourceSchema),
  getApiV3BlocklistMovie: oc
    .route({ method: 'GET', path: '/api/v3/blocklist/movie', tags: ['Blocklist'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(BlocklistResourceSchema)),
  deleteApiV3BlocklistId: oc
    .route({ method: 'DELETE', path: '/api/v3/blocklist/{id}', tags: ['Blocklist'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  deleteApiV3BlocklistBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/blocklist/bulk', tags: ['Blocklist'] })
    .input(BlocklistBulkResourceSchema)
    .output(v.any()),
  getApiV3Calendar: oc
    .route({ method: 'GET', path: '/api/v3/calendar', tags: ['Calendar'] })
    .input(
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        unmonitored: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tags: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(v.array(MovieResourceSchema)),
  getFeedV3CalendarRadarrIcs: oc
    .route({
      method: 'GET',
      path: '/feed/v3/calendar/radarr.ics',
      tags: ['CalendarFeed'],
      successStatus: 204,
    })
    .input(
      v.object({
        pastDays: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '7',
            ),
            v.metadata({ default: 7 }),
          ),
        ),
        futureDays: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '28',
            ),
            v.metadata({ default: 28 }),
          ),
        ),
        tags: v.optional(v.optional(v.string(), '')),
        unmonitored: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        releaseTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CalendarReleaseTypeSchema),
          ),
        ),
      }),
    ),
  getApiV3Collection: oc
    .route({ method: 'GET', path: '/api/v3/collection', tags: ['Collection'] })
    .input(
      v.object({
        tmdbId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(CollectionResourceSchema)),
  putApiV3Collection: oc
    .route({ method: 'PUT', path: '/api/v3/collection', tags: ['Collection'] })
    .input(CollectionUpdateResourceSchema)
    .output(v.array(CollectionResourceSchema)),
  getApiV3CollectionId: oc
    .route({ method: 'GET', path: '/api/v3/collection/{id}', tags: ['Collection'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(CollectionResourceSchema),
  putApiV3CollectionId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/collection/{id}',
      tags: ['Collection'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        title: v.optional(v.nullable(v.string())),
        sortTitle: v.optional(v.nullable(v.string())),
        tmdbId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        images: v.optional(v.nullable(v.array(MediaCoverSchema))),
        overview: v.optional(v.nullable(v.string())),
        monitored: v.optional(v.boolean()),
        rootFolderPath: v.optional(v.nullable(v.string())),
        qualityProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        searchOnAdd: v.optional(v.boolean()),
        minimumAvailability: v.optional(MovieStatusTypeSchema),
        movies: v.optional(v.nullable(v.array(CollectionMovieResourceSchema))),
        missingMovies: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
      }),
    )
    .output(CollectionResourceSchema),
  getApiV3Command: oc
    .route({ method: 'GET', path: '/api/v3/command', tags: ['Command'] })
    .output(v.array(CommandResourceSchema)),
  postApiV3Command: oc
    .route({ method: 'POST', path: '/api/v3/command', tags: ['Command'], successStatus: 201 })
    .input(CommandResourceSchema)
    .output(CommandResourceSchema),
  getApiV3CommandId: oc
    .route({ method: 'GET', path: '/api/v3/command/{id}', tags: ['Command'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(CommandResourceSchema),
  deleteApiV3CommandId: oc
    .route({ method: 'DELETE', path: '/api/v3/command/{id}', tags: ['Command'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getApiV3Credit: oc
    .route({ method: 'GET', path: '/api/v3/credit', tags: ['Credit'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        movieMetadataId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(CreditResourceSchema)),
  getApiV3CreditId: oc
    .route({ method: 'GET', path: '/api/v3/credit/{id}', tags: ['Credit'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(CreditResourceSchema),
  getApiV3Customfilter: oc
    .route({ method: 'GET', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
    .output(v.array(CustomFilterResourceSchema)),
  postApiV3Customfilter: oc
    .route({
      method: 'POST',
      path: '/api/v3/customfilter',
      tags: ['CustomFilter'],
      successStatus: 201,
    })
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema),
  getApiV3CustomfilterId: oc
    .route({ method: 'GET', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(CustomFilterResourceSchema),
  putApiV3CustomfilterId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/customfilter/{id}',
      tags: ['CustomFilter'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        type: v.optional(v.nullable(v.string())),
        label: v.optional(v.nullable(v.string())),
        filters: v.optional(v.nullable(v.array(v.record(v.string(), v.any())))),
      }),
    )
    .output(CustomFilterResourceSchema),
  deleteApiV3CustomfilterId: oc
    .route({ method: 'DELETE', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getApiV3Customformat: oc
    .route({ method: 'GET', path: '/api/v3/customformat', tags: ['CustomFormat'] })
    .output(v.array(CustomFormatResourceSchema)),
  postApiV3Customformat: oc
    .route({
      method: 'POST',
      path: '/api/v3/customformat',
      tags: ['CustomFormat'],
      successStatus: 201,
    })
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema),
  getApiV3CustomformatId: oc
    .route({ method: 'GET', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(CustomFormatResourceSchema),
  putApiV3CustomformatId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/customformat/{id}',
      tags: ['CustomFormat'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        includeCustomFormatWhenRenaming: v.optional(v.nullable(v.boolean())),
        specifications: v.optional(v.nullable(v.array(CustomFormatSpecificationSchemaSchema))),
      }),
    )
    .output(CustomFormatResourceSchema),
  deleteApiV3CustomformatId: oc
    .route({ method: 'DELETE', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  putApiV3CustomformatBulk: oc
    .route({ method: 'PUT', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema)
    .output(v.array(CustomFormatResourceSchema)),
  deleteApiV3CustomformatBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
    .input(CustomFormatBulkResourceSchema)
    .output(v.any()),
  getApiV3CustomformatSchema: oc
    .route({ method: 'GET', path: '/api/v3/customformat/schema', tags: ['CustomFormat'] })
    .output(v.array(CustomFormatSpecificationSchemaSchema)),
  getApiV3WantedCutoff: oc
    .route({ method: 'GET', path: '/api/v3/wanted/cutoff', tags: ['Cutoff'] })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        monitored: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(MovieResourcePagingResourceSchema),
  getApiV3Delayprofile: oc
    .route({ method: 'GET', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
    .output(v.array(DelayProfileResourceSchema)),
  postApiV3Delayprofile: oc
    .route({
      method: 'POST',
      path: '/api/v3/delayprofile',
      tags: ['DelayProfile'],
      successStatus: 201,
    })
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema),
  getApiV3DelayprofileId: oc
    .route({ method: 'GET', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(DelayProfileResourceSchema),
  putApiV3DelayprofileId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/delayprofile/{id}',
      tags: ['DelayProfile'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        enableUsenet: v.optional(v.boolean()),
        enableTorrent: v.optional(v.boolean()),
        preferredProtocol: v.optional(DownloadProtocolSchema),
        usenetDelay: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        torrentDelay: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        bypassIfHighestQuality: v.optional(v.boolean()),
        bypassIfAboveCustomFormatScore: v.optional(v.boolean()),
        minimumCustomFormatScore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        order: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
      }),
    )
    .output(DelayProfileResourceSchema),
  deleteApiV3DelayprofileId: oc
    .route({ method: 'DELETE', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  putApiV3DelayprofileReorderId: oc
    .route({ method: 'PUT', path: '/api/v3/delayprofile/reorder/{id}', tags: ['DelayProfile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(DelayProfileResourceSchema)),
  getApiV3Diskspace: oc
    .route({ method: 'GET', path: '/api/v3/diskspace', tags: ['DiskSpace'] })
    .output(v.array(DiskSpaceResourceSchema)),
  getApiV3Downloadclient: oc
    .route({ method: 'GET', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
    .output(v.array(DownloadClientResourceSchema)),
  postApiV3Downloadclient: oc
    .route({
      method: 'POST',
      path: '/api/v3/downloadclient',
      tags: ['DownloadClient'],
      successStatus: 201,
    })
    .input(
      v.object({
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
        enable: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        removeCompletedDownloads: v.optional(v.boolean()),
        removeFailedDownloads: v.optional(v.boolean()),
      }),
    )
    .output(DownloadClientResourceSchema),
  getApiV3DownloadclientId: oc
    .route({ method: 'GET', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(DownloadClientResourceSchema),
  putApiV3DownloadclientId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/downloadclient/{id}',
      tags: ['DownloadClient'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
        enable: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        removeCompletedDownloads: v.optional(v.boolean()),
        removeFailedDownloads: v.optional(v.boolean()),
      }),
    )
    .output(DownloadClientResourceSchema),
  deleteApiV3DownloadclientId: oc
    .route({ method: 'DELETE', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  putApiV3DownloadclientBulk: oc
    .route({ method: 'PUT', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema)
    .output(v.array(DownloadClientResourceSchema)),
  deleteApiV3DownloadclientBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
    .input(DownloadClientBulkResourceSchema)
    .output(v.any()),
  getApiV3DownloadclientSchema: oc
    .route({ method: 'GET', path: '/api/v3/downloadclient/schema', tags: ['DownloadClient'] })
    .output(v.array(DownloadClientResourceSchema)),
  postApiV3DownloadclientTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/downloadclient/test',
      tags: ['DownloadClient'],
      successStatus: 204,
    })
    .input(
      v.object({
        forceTest: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
        enable: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        removeCompletedDownloads: v.optional(v.boolean()),
        removeFailedDownloads: v.optional(v.boolean()),
      }),
    ),
  postApiV3DownloadclientTestall: oc
    .route({ method: 'POST', path: '/api/v3/downloadclient/testall', tags: ['DownloadClient'] })
    .output(v.array(ProviderTestAllResultSchema)),
  postApiV3DownloadclientActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/downloadclient/action/{name}',
      tags: ['DownloadClient'],
      successStatus: 201,
    })
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(DownloadClientResourceSchema))),
        enable: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        removeCompletedDownloads: v.optional(v.boolean()),
        removeFailedDownloads: v.optional(v.boolean()),
      }),
    ),
  getApiV3ConfigDownloadclient: oc
    .route({ method: 'GET', path: '/api/v3/config/downloadclient', tags: ['DownloadClientConfig'] })
    .output(DownloadClientConfigResourceSchema),
  getApiV3ConfigDownloadclientId: oc
    .route({
      method: 'GET',
      path: '/api/v3/config/downloadclient/{id}',
      tags: ['DownloadClientConfig'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(DownloadClientConfigResourceSchema),
  putApiV3ConfigDownloadclientId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/downloadclient/{id}',
      tags: ['DownloadClientConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        downloadClientWorkingFolders: v.optional(v.nullable(v.string())),
        enableCompletedDownloadHandling: v.optional(v.boolean()),
        checkForFinishedDownloadInterval: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        autoRedownloadFailed: v.optional(v.boolean()),
        autoRedownloadFailedFromInteractiveSearch: v.optional(v.boolean()),
      }),
    )
    .output(DownloadClientConfigResourceSchema),
  getApiV3Extrafile: oc
    .route({ method: 'GET', path: '/api/v3/extrafile', tags: ['ExtraFile'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(ExtraFileResourceSchema)),
  getApiV3Filesystem: oc
    .route({ method: 'GET', path: '/api/v3/filesystem', tags: ['FileSystem'] })
    .input(
      v.object({
        path: v.optional(v.string()),
        includeFiles: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        allowFoldersWithoutTrailingSlashes: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(FileSystemResultSchema),
  getApiV3FilesystemType: oc
    .route({ method: 'GET', path: '/api/v3/filesystem/type', tags: ['FileSystem'] })
    .input(v.object({ path: v.optional(v.string()) }))
    .output(FileSystemTypeResourceSchema),
  getApiV3FilesystemMediafiles: oc
    .route({ method: 'GET', path: '/api/v3/filesystem/mediafiles', tags: ['FileSystem'] })
    .input(v.object({ path: v.optional(v.string()) }))
    .output(v.array(FileSystemMediaFileResourceSchema)),
  getApiV3Health: oc
    .route({ method: 'GET', path: '/api/v3/health', tags: ['Health'] })
    .output(v.array(HealthResourceSchema)),
  getApiV3History: oc
    .route({ method: 'GET', path: '/api/v3/history', tags: ['History'] })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeMovie: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        downloadId: v.optional(v.string()),
        movieIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
      }),
    )
    .output(HistoryResourcePagingResourceSchema),
  getApiV3HistorySince: oc
    .route({ method: 'GET', path: '/api/v3/history/since', tags: ['History'] })
    .input(
      v.object({
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        eventType: v.optional(MovieHistoryEventTypeSchema),
        includeMovie: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(HistoryResourceSchema)),
  getApiV3HistoryMovie: oc
    .route({ method: 'GET', path: '/api/v3/history/movie', tags: ['History'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        eventType: v.optional(MovieHistoryEventTypeSchema),
        includeMovie: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(HistoryResourceSchema)),
  postApiV3HistoryFailedId: oc
    .route({ method: 'POST', path: '/api/v3/history/failed/{id}', tags: ['History'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  getApiV3ConfigHost: oc
    .route({ method: 'GET', path: '/api/v3/config/host', tags: ['HostConfig'] })
    .output(HostConfigResourceSchema),
  getApiV3ConfigHostId: oc
    .route({ method: 'GET', path: '/api/v3/config/host/{id}', tags: ['HostConfig'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(HostConfigResourceSchema),
  putApiV3ConfigHostId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/host/{id}',
      tags: ['HostConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        bindAddress: v.optional(v.nullable(v.string())),
        port: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sslPort: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        enableSsl: v.optional(v.boolean()),
        launchBrowser: v.optional(v.boolean()),
        authenticationMethod: v.optional(AuthenticationTypeSchema),
        authenticationRequired: v.optional(AuthenticationRequiredTypeSchema),
        allowedHosts: v.optional(v.nullable(v.string())),
        analyticsEnabled: v.optional(v.boolean()),
        username: v.optional(v.nullable(v.string())),
        password: v.optional(v.nullable(v.string())),
        passwordConfirmation: v.optional(v.nullable(v.string())),
        oidcAuthority: v.optional(v.nullable(v.string())),
        oidcClientId: v.optional(v.nullable(v.string())),
        oidcClientSecret: v.optional(v.nullable(v.string())),
        oidcUserIdentifier: v.optional(v.nullable(v.string())),
        oidcScopes: v.optional(v.nullable(v.string())),
        logLevel: v.optional(v.nullable(v.string())),
        logSizeLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        consoleLogLevel: v.optional(v.nullable(v.string())),
        branch: v.optional(v.nullable(v.string())),
        apiKey: v.optional(v.nullable(v.string())),
        sslCertPath: v.optional(v.nullable(v.string())),
        sslKeyPath: v.optional(v.nullable(v.string())),
        sslCertPassword: v.optional(v.nullable(v.string())),
        urlBase: v.optional(v.nullable(v.string())),
        trustedNetworks: v.optional(v.nullable(v.string())),
        instanceName: v.optional(v.nullable(v.string())),
        applicationUrl: v.optional(v.nullable(v.string())),
        updateAutomatically: v.optional(v.boolean()),
        updateMechanism: v.optional(UpdateMechanismSchema),
        updateScriptPath: v.optional(v.nullable(v.string())),
        proxyEnabled: v.optional(v.boolean()),
        proxyType: v.optional(ProxyTypeSchema),
        proxyHostname: v.optional(v.nullable(v.string())),
        proxyPort: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        proxyUsername: v.optional(v.nullable(v.string())),
        proxyPassword: v.optional(v.nullable(v.string())),
        proxyBypassFilter: v.optional(v.nullable(v.string())),
        proxyBypassLocalAddresses: v.optional(v.boolean()),
        certificateValidation: v.optional(CertificateValidationTypeSchema),
        backupFolder: v.optional(v.nullable(v.string())),
        backupInterval: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        backupRetention: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        trustCgnatIpAddresses: v.optional(v.boolean()),
      }),
    )
    .output(HostConfigResourceSchema),
  getApiV3Importlist: oc
    .route({ method: 'GET', path: '/api/v3/importlist', tags: ['ImportList'] })
    .output(v.array(ImportListResourceSchema)),
  postApiV3Importlist: oc
    .route({ method: 'POST', path: '/api/v3/importlist', tags: ['ImportList'], successStatus: 201 })
    .input(
      v.object({
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ImportListResourceSchema))),
        enabled: v.optional(v.boolean()),
        enableAuto: v.optional(v.boolean()),
        monitor: v.optional(MonitorTypesSchema),
        rootFolderPath: v.optional(v.nullable(v.string())),
        qualityProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        searchOnAdd: v.optional(v.boolean()),
        minimumAvailability: v.optional(MovieStatusTypeSchema),
        listType: v.optional(ImportListTypeSchema),
        listOrder: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minRefreshInterval: v.optional(v.string()),
      }),
    )
    .output(ImportListResourceSchema),
  getApiV3ImportlistId: oc
    .route({ method: 'GET', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ImportListResourceSchema),
  putApiV3ImportlistId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/importlist/{id}',
      tags: ['ImportList'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ImportListResourceSchema))),
        enabled: v.optional(v.boolean()),
        enableAuto: v.optional(v.boolean()),
        monitor: v.optional(MonitorTypesSchema),
        rootFolderPath: v.optional(v.nullable(v.string())),
        qualityProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        searchOnAdd: v.optional(v.boolean()),
        minimumAvailability: v.optional(MovieStatusTypeSchema),
        listType: v.optional(ImportListTypeSchema),
        listOrder: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minRefreshInterval: v.optional(v.string()),
      }),
    )
    .output(ImportListResourceSchema),
  deleteApiV3ImportlistId: oc
    .route({ method: 'DELETE', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  putApiV3ImportlistBulk: oc
    .route({ method: 'PUT', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema)
    .output(v.array(ImportListResourceSchema)),
  deleteApiV3ImportlistBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
    .input(ImportListBulkResourceSchema)
    .output(v.any()),
  getApiV3ImportlistSchema: oc
    .route({ method: 'GET', path: '/api/v3/importlist/schema', tags: ['ImportList'] })
    .output(v.array(ImportListResourceSchema)),
  postApiV3ImportlistTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/importlist/test',
      tags: ['ImportList'],
      successStatus: 204,
    })
    .input(
      v.object({
        forceTest: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ImportListResourceSchema))),
        enabled: v.optional(v.boolean()),
        enableAuto: v.optional(v.boolean()),
        monitor: v.optional(MonitorTypesSchema),
        rootFolderPath: v.optional(v.nullable(v.string())),
        qualityProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        searchOnAdd: v.optional(v.boolean()),
        minimumAvailability: v.optional(MovieStatusTypeSchema),
        listType: v.optional(ImportListTypeSchema),
        listOrder: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minRefreshInterval: v.optional(v.string()),
      }),
    ),
  postApiV3ImportlistTestall: oc
    .route({ method: 'POST', path: '/api/v3/importlist/testall', tags: ['ImportList'] })
    .output(v.array(ProviderTestAllResultSchema)),
  postApiV3ImportlistActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/importlist/action/{name}',
      tags: ['ImportList'],
      successStatus: 201,
    })
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ImportListResourceSchema))),
        enabled: v.optional(v.boolean()),
        enableAuto: v.optional(v.boolean()),
        monitor: v.optional(MonitorTypesSchema),
        rootFolderPath: v.optional(v.nullable(v.string())),
        qualityProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        searchOnAdd: v.optional(v.boolean()),
        minimumAvailability: v.optional(MovieStatusTypeSchema),
        listType: v.optional(ImportListTypeSchema),
        listOrder: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minRefreshInterval: v.optional(v.string()),
      }),
    ),
  getApiV3ConfigImportlist: oc
    .route({ method: 'GET', path: '/api/v3/config/importlist', tags: ['ImportListConfig'] })
    .output(ImportListConfigResourceSchema),
  getApiV3ConfigImportlistId: oc
    .route({ method: 'GET', path: '/api/v3/config/importlist/{id}', tags: ['ImportListConfig'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ImportListConfigResourceSchema),
  putApiV3ConfigImportlistId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/importlist/{id}',
      tags: ['ImportListConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(v.object({ id: v.string(), listSyncLevel: v.optional(v.nullable(v.string())) }))
    .output(ImportListConfigResourceSchema),
  getApiV3Exclusions: oc
    .route({
      method: 'GET',
      path: '/api/v3/exclusions',
      tags: ['ImportListExclusion'],
      deprecated: true,
    })
    .output(v.array(ImportListExclusionResourceSchema)),
  postApiV3Exclusions: oc
    .route({
      method: 'POST',
      path: '/api/v3/exclusions',
      tags: ['ImportListExclusion'],
      successStatus: 201,
    })
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema),
  getApiV3ExclusionsPaged: oc
    .route({ method: 'GET', path: '/api/v3/exclusions/paged', tags: ['ImportListExclusion'] })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
      }),
    )
    .output(ImportListExclusionResourcePagingResourceSchema),
  getApiV3ExclusionsId: oc
    .route({ method: 'GET', path: '/api/v3/exclusions/{id}', tags: ['ImportListExclusion'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ImportListExclusionResourceSchema),
  putApiV3ExclusionsId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/exclusions/{id}',
      tags: ['ImportListExclusion'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(ImportListExclusionResourceSchema))),
        tmdbId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        movieTitle: v.optional(v.nullable(v.string())),
        movieYear: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ImportListExclusionResourceSchema),
  deleteApiV3ExclusionsId: oc
    .route({ method: 'DELETE', path: '/api/v3/exclusions/{id}', tags: ['ImportListExclusion'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postApiV3ExclusionsBulk: oc
    .route({ method: 'POST', path: '/api/v3/exclusions/bulk', tags: ['ImportListExclusion'] })
    .input(v.array(ImportListExclusionResourceSchema))
    .output(v.array(ImportListExclusionResourceSchema)),
  deleteApiV3ExclusionsBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/exclusions/bulk', tags: ['ImportListExclusion'] })
    .input(ImportListExclusionBulkResourceSchema)
    .output(v.any()),
  getApiV3ImportlistMovie: oc
    .route({ method: 'GET', path: '/api/v3/importlist/movie', tags: ['ImportListMovies'] })
    .input(
      v.object({
        includeRecommendations: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        includeTrending: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        includePopular: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(ImportListMoviesResourceSchema)),
  postApiV3ImportlistMovie: oc
    .route({ method: 'POST', path: '/api/v3/importlist/movie', tags: ['ImportListMovies'] })
    .input(v.array(MovieResourceSchema))
    .output(v.array(MovieResourceSchema)),
  getApiV3Indexer: oc
    .route({ method: 'GET', path: '/api/v3/indexer', tags: ['Indexer'] })
    .output(v.array(IndexerResourceSchema)),
  postApiV3Indexer: oc
    .route({ method: 'POST', path: '/api/v3/indexer', tags: ['Indexer'], successStatus: 201 })
    .input(
      v.object({
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
        enableRss: v.optional(v.boolean()),
        enableAutomaticSearch: v.optional(v.boolean()),
        enableInteractiveSearch: v.optional(v.boolean()),
        supportsRss: v.optional(v.boolean()),
        supportsSearch: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadClientId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(IndexerResourceSchema),
  getApiV3IndexerId: oc
    .route({ method: 'GET', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(IndexerResourceSchema),
  putApiV3IndexerId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/indexer/{id}',
      tags: ['Indexer'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
        enableRss: v.optional(v.boolean()),
        enableAutomaticSearch: v.optional(v.boolean()),
        enableInteractiveSearch: v.optional(v.boolean()),
        supportsRss: v.optional(v.boolean()),
        supportsSearch: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadClientId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(IndexerResourceSchema),
  deleteApiV3IndexerId: oc
    .route({ method: 'DELETE', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  putApiV3IndexerBulk: oc
    .route({ method: 'PUT', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema)
    .output(v.array(IndexerResourceSchema)),
  deleteApiV3IndexerBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
    .input(IndexerBulkResourceSchema)
    .output(v.any()),
  getApiV3IndexerSchema: oc
    .route({ method: 'GET', path: '/api/v3/indexer/schema', tags: ['Indexer'] })
    .output(v.array(IndexerResourceSchema)),
  postApiV3IndexerTest: oc
    .route({ method: 'POST', path: '/api/v3/indexer/test', tags: ['Indexer'], successStatus: 204 })
    .input(
      v.object({
        forceTest: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
        enableRss: v.optional(v.boolean()),
        enableAutomaticSearch: v.optional(v.boolean()),
        enableInteractiveSearch: v.optional(v.boolean()),
        supportsRss: v.optional(v.boolean()),
        supportsSearch: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadClientId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
  postApiV3IndexerTestall: oc
    .route({ method: 'POST', path: '/api/v3/indexer/testall', tags: ['Indexer'] })
    .output(v.array(ProviderTestAllResultSchema)),
  postApiV3IndexerActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/indexer/action/{name}',
      tags: ['Indexer'],
      successStatus: 201,
    })
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(IndexerResourceSchema))),
        enableRss: v.optional(v.boolean()),
        enableAutomaticSearch: v.optional(v.boolean()),
        enableInteractiveSearch: v.optional(v.boolean()),
        supportsRss: v.optional(v.boolean()),
        supportsSearch: v.optional(v.boolean()),
        protocol: v.optional(DownloadProtocolSchema),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadClientId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
  getApiV3ConfigIndexer: oc
    .route({ method: 'GET', path: '/api/v3/config/indexer', tags: ['IndexerConfig'] })
    .output(IndexerConfigResourceSchema),
  getApiV3ConfigIndexerId: oc
    .route({ method: 'GET', path: '/api/v3/config/indexer/{id}', tags: ['IndexerConfig'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(IndexerConfigResourceSchema),
  putApiV3ConfigIndexerId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/indexer/{id}',
      tags: ['IndexerConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        minimumAge: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maximumSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        retention: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        rssSyncInterval: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        preferIndexerFlags: v.optional(v.boolean()),
        availabilityDelay: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        allowHardcodedSubs: v.optional(v.boolean()),
        whitelistedHardcodedSubs: v.optional(v.nullable(v.string())),
      }),
    )
    .output(IndexerConfigResourceSchema),
  getApiV3Indexerflag: oc
    .route({ method: 'GET', path: '/api/v3/indexerflag', tags: ['IndexerFlag'] })
    .output(v.array(IndexerFlagResourceSchema)),
  getApiV3Language: oc
    .route({ method: 'GET', path: '/api/v3/language', tags: ['Language'] })
    .output(v.array(LanguageResourceSchema)),
  getApiV3LanguageId: oc
    .route({ method: 'GET', path: '/api/v3/language/{id}', tags: ['Language'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(LanguageResourceSchema),
  getApiV3Localization: oc.route({
    method: 'GET',
    path: '/api/v3/localization',
    tags: ['Localization'],
  }),
  getApiV3LocalizationLanguage: oc
    .route({ method: 'GET', path: '/api/v3/localization/language', tags: ['Localization'] })
    .output(LocalizationLanguageResourceSchema),
  getApiV3Log: oc
    .route({ method: 'GET', path: '/api/v3/log', tags: ['Log'] })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        level: v.optional(v.string()),
      }),
    )
    .output(LogResourcePagingResourceSchema),
  getApiV3LogFile: oc
    .route({ method: 'GET', path: '/api/v3/log/file', tags: ['LogFile'] })
    .output(v.array(LogFileResourceSchema)),
  getApiV3LogFileFilename: oc
    .route({ method: 'GET', path: '/api/v3/log/file/{filename}', tags: ['LogFile'] })
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) })),
  getApiV3Manualimport: oc
    .route({ method: 'GET', path: '/api/v3/manualimport', tags: ['ManualImport'] })
    .input(
      v.object({
        folder: v.optional(v.string()),
        downloadId: v.optional(v.string()),
        movieId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        filterExistingFiles: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.array(ManualImportResourceSchema)),
  postApiV3Manualimport: oc
    .route({ method: 'POST', path: '/api/v3/manualimport', tags: ['ManualImport'] })
    .input(v.array(ManualImportReprocessResourceSchema))
    .output(v.array(ManualImportReprocessResourceSchema)),
  getApiV3MediacoverMovieIdFilename: oc
    .route({ method: 'GET', path: '/api/v3/mediacover/{movieId}/{filename}', tags: ['MediaCover'] })
    .input(
      v.object({
        movieId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
      }),
    ),
  getApiV3ConfigMediamanagement: oc
    .route({
      method: 'GET',
      path: '/api/v3/config/mediamanagement',
      tags: ['MediaManagementConfig'],
    })
    .output(MediaManagementConfigResourceSchema),
  getApiV3ConfigMediamanagementId: oc
    .route({
      method: 'GET',
      path: '/api/v3/config/mediamanagement/{id}',
      tags: ['MediaManagementConfig'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MediaManagementConfigResourceSchema),
  putApiV3ConfigMediamanagementId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/mediamanagement/{id}',
      tags: ['MediaManagementConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        autoUnmonitorPreviouslyDownloadedMovies: v.optional(v.boolean()),
        recycleBin: v.optional(v.nullable(v.string())),
        recycleBinCleanupDays: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        downloadPropersAndRepacks: v.optional(ProperDownloadTypesSchema),
        createEmptyMovieFolders: v.optional(v.boolean()),
        deleteEmptyFolders: v.optional(v.boolean()),
        fileDate: v.optional(FileDateTypeSchema),
        rescanAfterRefresh: v.optional(RescanAfterRefreshTypeSchema),
        autoRenameFolders: v.optional(v.boolean()),
        pathsDefaultStatic: v.optional(v.boolean()),
        setPermissionsLinux: v.optional(v.boolean()),
        chmodFolder: v.optional(v.nullable(v.string())),
        chownGroup: v.optional(v.nullable(v.string())),
        skipFreeSpaceCheckWhenImporting: v.optional(v.boolean()),
        minimumFreeSpaceWhenImporting: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        copyUsingHardlinks: v.optional(v.boolean()),
        useScriptImport: v.optional(v.boolean()),
        scriptImportPath: v.optional(v.nullable(v.string())),
        importExtraFiles: v.optional(v.boolean()),
        extraFileExtensions: v.optional(v.nullable(v.string())),
        enableMediaInfo: v.optional(v.boolean()),
      }),
    )
    .output(MediaManagementConfigResourceSchema),
  getApiV3Metadata: oc
    .route({ method: 'GET', path: '/api/v3/metadata', tags: ['Metadata'] })
    .output(v.array(MetadataResourceSchema)),
  postApiV3Metadata: oc
    .route({ method: 'POST', path: '/api/v3/metadata', tags: ['Metadata'], successStatus: 201 })
    .input(
      v.object({
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(MetadataResourceSchema))),
        enable: v.optional(v.boolean()),
      }),
    )
    .output(MetadataResourceSchema),
  getApiV3MetadataId: oc
    .route({ method: 'GET', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MetadataResourceSchema),
  putApiV3MetadataId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/metadata/{id}',
      tags: ['Metadata'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(MetadataResourceSchema))),
        enable: v.optional(v.boolean()),
      }),
    )
    .output(MetadataResourceSchema),
  deleteApiV3MetadataId: oc
    .route({ method: 'DELETE', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  getApiV3MetadataSchema: oc
    .route({ method: 'GET', path: '/api/v3/metadata/schema', tags: ['Metadata'] })
    .output(v.array(MetadataResourceSchema)),
  postApiV3MetadataTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/metadata/test',
      tags: ['Metadata'],
      successStatus: 204,
    })
    .input(
      v.object({
        forceTest: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(MetadataResourceSchema))),
        enable: v.optional(v.boolean()),
      }),
    ),
  postApiV3MetadataTestall: oc
    .route({ method: 'POST', path: '/api/v3/metadata/testall', tags: ['Metadata'] })
    .output(v.array(ProviderTestAllResultSchema)),
  postApiV3MetadataActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/metadata/action/{name}',
      tags: ['Metadata'],
      successStatus: 201,
    })
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(MetadataResourceSchema))),
        enable: v.optional(v.boolean()),
      }),
    ),
  getApiV3ConfigMetadata: oc
    .route({ method: 'GET', path: '/api/v3/config/metadata', tags: ['MetadataConfig'] })
    .output(MetadataConfigResourceSchema),
  getApiV3ConfigMetadataId: oc
    .route({ method: 'GET', path: '/api/v3/config/metadata/{id}', tags: ['MetadataConfig'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MetadataConfigResourceSchema),
  putApiV3ConfigMetadataId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/metadata/{id}',
      tags: ['MetadataConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(v.object({ id: v.string(), certificationCountry: v.optional(TMDbCountryCodeSchema) }))
    .output(MetadataConfigResourceSchema),
  getApiV3WantedMissing: oc
    .route({ method: 'GET', path: '/api/v3/wanted/missing', tags: ['Missing'] })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        monitored: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(MovieResourcePagingResourceSchema),
  getApiV3Movie: oc
    .route({ method: 'GET', path: '/api/v3/movie', tags: ['Movie'] })
    .input(
      v.object({
        tmdbId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        excludeLocalCovers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        languageId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(MovieResourceSchema)),
  postApiV3Movie: oc
    .route({ method: 'POST', path: '/api/v3/movie', tags: ['Movie'], successStatus: 201 })
    .input(MovieResourceSchema)
    .output(MovieResourceSchema),
  getApiV3MovieId: oc
    .route({ method: 'GET', path: '/api/v3/movie/{id}', tags: ['Movie'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MovieResourceSchema),
  putApiV3MovieId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/movie/{id}',
      tags: ['Movie'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        moveFiles: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        originalTitle: v.optional(v.nullable(v.string())),
        originalLanguage: v.optional(LanguageSchema),
        alternateTitles: v.optional(v.nullable(v.array(AlternativeTitleResourceSchema))),
        secondaryYear: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        secondaryYearSourceId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sortTitle: v.optional(v.nullable(v.string())),
        sizeOnDisk: v.optional(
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
        status: v.optional(MovieStatusTypeSchema),
        overview: v.optional(v.nullable(v.string())),
        inCinemas: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        physicalRelease: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        digitalRelease: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        releaseDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        physicalReleaseNote: v.optional(v.nullable(v.string())),
        images: v.optional(v.nullable(v.array(MediaCoverSchema))),
        website: v.optional(v.nullable(v.string())),
        remotePoster: v.optional(v.nullable(v.string())),
        year: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        youTubeTrailerId: v.optional(v.nullable(v.string())),
        studio: v.optional(v.nullable(v.string())),
        path: v.optional(v.nullable(v.string())),
        qualityProfileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        hasFile: v.optional(v.nullable(v.boolean())),
        movieFileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        monitored: v.optional(v.boolean()),
        minimumAvailability: v.optional(MovieStatusTypeSchema),
        isAvailable: v.optional(v.boolean()),
        folderName: v.optional(v.nullable(v.string())),
        runtime: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cleanTitle: v.optional(v.nullable(v.string())),
        imdbId: v.optional(v.nullable(v.string())),
        tmdbId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        titleSlug: v.optional(v.nullable(v.string())),
        rootFolderPath: v.optional(v.nullable(v.string())),
        folder: v.optional(v.nullable(v.string())),
        certification: v.optional(v.nullable(v.string())),
        genres: v.optional(v.nullable(v.array(v.string()))),
        keywords: v.optional(v.nullable(v.array(v.string()))),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        added: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        addOptions: v.optional(AddMovieOptionsSchema),
        ratings: v.optional(RatingsSchema),
        movieFile: v.optional(MovieFileResourceSchema),
        collection: v.optional(MovieCollectionResourceSchema),
        popularity: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        lastSearchTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        statistics: v.optional(MovieStatisticsResourceSchema),
      }),
    )
    .output(MovieResourceSchema),
  deleteApiV3MovieId: oc
    .route({ method: 'DELETE', path: '/api/v3/movie/{id}', tags: ['Movie'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        deleteFiles: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addImportExclusion: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  putApiV3MovieEditor: oc
    .route({ method: 'PUT', path: '/api/v3/movie/editor', tags: ['MovieEditor'] })
    .input(MovieEditorResourceSchema)
    .output(v.array(MovieResourceSchema)),
  deleteApiV3MovieEditor: oc
    .route({ method: 'DELETE', path: '/api/v3/movie/editor', tags: ['MovieEditor'] })
    .input(MovieEditorResourceSchema)
    .output(v.any()),
  getApiV3Moviefile: oc
    .route({ method: 'GET', path: '/api/v3/moviefile', tags: ['MovieFile'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        movieFileIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.array(MovieFileResourceSchema)),
  getApiV3MoviefileId: oc
    .route({ method: 'GET', path: '/api/v3/moviefile/{id}', tags: ['MovieFile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MovieFileResourceSchema),
  putApiV3MoviefileId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/moviefile/{id}',
      tags: ['MovieFile'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        movieId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        relativePath: v.optional(v.nullable(v.string())),
        path: v.optional(v.nullable(v.string())),
        size: v.optional(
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
        dateAdded: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sceneName: v.optional(v.nullable(v.string())),
        releaseGroup: v.optional(v.nullable(v.string())),
        edition: v.optional(v.nullable(v.string())),
        languages: v.optional(v.nullable(v.array(LanguageSchema))),
        quality: v.optional(QualityModelSchema),
        customFormats: v.optional(v.nullable(v.array(CustomFormatResourceSchema))),
        customFormatScore: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        indexerFlags: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        mediaInfo: v.optional(MediaInfoResourceSchema),
        originalFilePath: v.optional(v.nullable(v.string())),
        qualityCutoffNotMet: v.optional(v.boolean()),
      }),
    )
    .output(MovieFileResourceSchema),
  deleteApiV3MoviefileId: oc
    .route({ method: 'DELETE', path: '/api/v3/moviefile/{id}', tags: ['MovieFile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  putApiV3MoviefileEditor: oc
    .route({
      method: 'PUT',
      path: '/api/v3/moviefile/editor',
      tags: ['MovieFile'],
      deprecated: true,
    })
    .input(MovieFileListResourceSchema)
    .output(v.array(MovieFileResourceSchema)),
  putApiV3MoviefileBulk: oc
    .route({ method: 'PUT', path: '/api/v3/moviefile/bulk', tags: ['MovieFile'] })
    .input(v.array(MovieFileResourceSchema))
    .output(v.array(MovieFileResourceSchema)),
  deleteApiV3MoviefileBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/moviefile/bulk', tags: ['MovieFile'] })
    .input(MovieFileListResourceSchema)
    .output(v.any()),
  getApiV3MovieIdFolder: oc
    .route({ method: 'GET', path: '/api/v3/movie/{id}/folder', tags: ['MovieFolder'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MovieFolderResourceSchema),
  postApiV3MovieImport: oc
    .route({ method: 'POST', path: '/api/v3/movie/import', tags: ['MovieImport'] })
    .input(v.array(MovieResourceSchema))
    .output(v.array(MovieResourceSchema)),
  getApiV3MovieLookupTmdb: oc
    .route({ method: 'GET', path: '/api/v3/movie/lookup/tmdb', tags: ['MovieLookup'] })
    .input(
      v.object({
        tmdbId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(MovieResourceSchema),
  getApiV3MovieLookupImdb: oc
    .route({ method: 'GET', path: '/api/v3/movie/lookup/imdb', tags: ['MovieLookup'] })
    .input(v.object({ imdbId: v.optional(v.string()) }))
    .output(MovieResourceSchema),
  getApiV3MovieLookup: oc
    .route({ method: 'GET', path: '/api/v3/movie/lookup', tags: ['MovieLookup'] })
    .input(v.object({ term: v.optional(v.string()) }))
    .output(v.array(MovieResourceSchema)),
  getApiV3ConfigNaming: oc
    .route({ method: 'GET', path: '/api/v3/config/naming', tags: ['NamingConfig'] })
    .output(NamingConfigResourceSchema),
  getApiV3ConfigNamingId: oc
    .route({ method: 'GET', path: '/api/v3/config/naming/{id}', tags: ['NamingConfig'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(NamingConfigResourceSchema),
  putApiV3ConfigNamingId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/naming/{id}',
      tags: ['NamingConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        renameMovies: v.optional(v.boolean()),
        replaceIllegalCharacters: v.optional(v.boolean()),
        colonReplacementFormat: v.optional(ColonReplacementFormatSchema),
        standardMovieFormat: v.optional(v.nullable(v.string())),
        movieFolderFormat: v.optional(v.nullable(v.string())),
      }),
    )
    .output(NamingConfigResourceSchema),
  getApiV3ConfigNamingExamples: oc
    .route({ method: 'GET', path: '/api/v3/config/naming/examples', tags: ['NamingConfig'] })
    .input(
      v.object({
        renameMovies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        replaceIllegalCharacters: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        colonReplacementFormat: v.optional(ColonReplacementFormatSchema),
        standardMovieFormat: v.optional(v.string()),
        movieFolderFormat: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        resourceName: v.optional(v.string()),
      }),
    )
    .output(NamingExampleResourceSchema),
  getApiV3Notification: oc
    .route({ method: 'GET', path: '/api/v3/notification', tags: ['Notification'] })
    .output(v.array(NotificationResourceSchema)),
  postApiV3Notification: oc
    .route({
      method: 'POST',
      path: '/api/v3/notification',
      tags: ['Notification'],
      successStatus: 201,
    })
    .input(
      v.object({
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onGrab: v.optional(v.boolean()),
        onDownload: v.optional(v.boolean()),
        onUpgrade: v.optional(v.boolean()),
        onRename: v.optional(v.boolean()),
        onMovieAdded: v.optional(v.boolean()),
        onMovieDelete: v.optional(v.boolean()),
        onMovieFileDelete: v.optional(v.boolean()),
        onMovieFileDeleteForUpgrade: v.optional(v.boolean()),
        onHealthIssue: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        onHealthRestored: v.optional(v.boolean()),
        onApplicationUpdate: v.optional(v.boolean()),
        onManualInteractionRequired: v.optional(v.boolean()),
        supportsOnGrab: v.optional(v.boolean()),
        supportsOnDownload: v.optional(v.boolean()),
        supportsOnUpgrade: v.optional(v.boolean()),
        supportsOnRename: v.optional(v.boolean()),
        supportsOnMovieAdded: v.optional(v.boolean()),
        supportsOnMovieDelete: v.optional(v.boolean()),
        supportsOnMovieFileDelete: v.optional(v.boolean()),
        supportsOnMovieFileDeleteForUpgrade: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        supportsOnHealthRestored: v.optional(v.boolean()),
        supportsOnApplicationUpdate: v.optional(v.boolean()),
        supportsOnManualInteractionRequired: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .output(NotificationResourceSchema),
  getApiV3NotificationId: oc
    .route({ method: 'GET', path: '/api/v3/notification/{id}', tags: ['Notification'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(NotificationResourceSchema),
  putApiV3NotificationId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/notification/{id}',
      tags: ['Notification'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        forceSave: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onGrab: v.optional(v.boolean()),
        onDownload: v.optional(v.boolean()),
        onUpgrade: v.optional(v.boolean()),
        onRename: v.optional(v.boolean()),
        onMovieAdded: v.optional(v.boolean()),
        onMovieDelete: v.optional(v.boolean()),
        onMovieFileDelete: v.optional(v.boolean()),
        onMovieFileDeleteForUpgrade: v.optional(v.boolean()),
        onHealthIssue: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        onHealthRestored: v.optional(v.boolean()),
        onApplicationUpdate: v.optional(v.boolean()),
        onManualInteractionRequired: v.optional(v.boolean()),
        supportsOnGrab: v.optional(v.boolean()),
        supportsOnDownload: v.optional(v.boolean()),
        supportsOnUpgrade: v.optional(v.boolean()),
        supportsOnRename: v.optional(v.boolean()),
        supportsOnMovieAdded: v.optional(v.boolean()),
        supportsOnMovieDelete: v.optional(v.boolean()),
        supportsOnMovieFileDelete: v.optional(v.boolean()),
        supportsOnMovieFileDeleteForUpgrade: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        supportsOnHealthRestored: v.optional(v.boolean()),
        supportsOnApplicationUpdate: v.optional(v.boolean()),
        supportsOnManualInteractionRequired: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    )
    .output(NotificationResourceSchema),
  deleteApiV3NotificationId: oc
    .route({ method: 'DELETE', path: '/api/v3/notification/{id}', tags: ['Notification'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  getApiV3NotificationSchema: oc
    .route({ method: 'GET', path: '/api/v3/notification/schema', tags: ['Notification'] })
    .output(v.array(NotificationResourceSchema)),
  postApiV3NotificationTest: oc
    .route({
      method: 'POST',
      path: '/api/v3/notification/test',
      tags: ['Notification'],
      successStatus: 204,
    })
    .input(
      v.object({
        forceTest: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onGrab: v.optional(v.boolean()),
        onDownload: v.optional(v.boolean()),
        onUpgrade: v.optional(v.boolean()),
        onRename: v.optional(v.boolean()),
        onMovieAdded: v.optional(v.boolean()),
        onMovieDelete: v.optional(v.boolean()),
        onMovieFileDelete: v.optional(v.boolean()),
        onMovieFileDeleteForUpgrade: v.optional(v.boolean()),
        onHealthIssue: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        onHealthRestored: v.optional(v.boolean()),
        onApplicationUpdate: v.optional(v.boolean()),
        onManualInteractionRequired: v.optional(v.boolean()),
        supportsOnGrab: v.optional(v.boolean()),
        supportsOnDownload: v.optional(v.boolean()),
        supportsOnUpgrade: v.optional(v.boolean()),
        supportsOnRename: v.optional(v.boolean()),
        supportsOnMovieAdded: v.optional(v.boolean()),
        supportsOnMovieDelete: v.optional(v.boolean()),
        supportsOnMovieFileDelete: v.optional(v.boolean()),
        supportsOnMovieFileDeleteForUpgrade: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        supportsOnHealthRestored: v.optional(v.boolean()),
        supportsOnApplicationUpdate: v.optional(v.boolean()),
        supportsOnManualInteractionRequired: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    ),
  postApiV3NotificationTestall: oc
    .route({ method: 'POST', path: '/api/v3/notification/testall', tags: ['Notification'] })
    .output(v.array(ProviderTestAllResultSchema)),
  postApiV3NotificationActionName: oc
    .route({
      method: 'POST',
      path: '/api/v3/notification/action/{name}',
      tags: ['Notification'],
      successStatus: 201,
    })
    .input(
      v.object({
        name: v.string(),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        fields: v.optional(v.nullable(v.array(FieldSchema))),
        implementationName: v.optional(v.nullable(v.string())),
        implementation: v.optional(v.nullable(v.string())),
        configContract: v.optional(v.nullable(v.string())),
        infoLink: v.optional(v.nullable(v.string())),
        message: v.optional(ProviderMessageSchema),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        presets: v.optional(v.nullable(v.array(NotificationResourceSchema))),
        link: v.optional(v.nullable(v.string())),
        onGrab: v.optional(v.boolean()),
        onDownload: v.optional(v.boolean()),
        onUpgrade: v.optional(v.boolean()),
        onRename: v.optional(v.boolean()),
        onMovieAdded: v.optional(v.boolean()),
        onMovieDelete: v.optional(v.boolean()),
        onMovieFileDelete: v.optional(v.boolean()),
        onMovieFileDeleteForUpgrade: v.optional(v.boolean()),
        onHealthIssue: v.optional(v.boolean()),
        includeHealthWarnings: v.optional(v.boolean()),
        onHealthRestored: v.optional(v.boolean()),
        onApplicationUpdate: v.optional(v.boolean()),
        onManualInteractionRequired: v.optional(v.boolean()),
        supportsOnGrab: v.optional(v.boolean()),
        supportsOnDownload: v.optional(v.boolean()),
        supportsOnUpgrade: v.optional(v.boolean()),
        supportsOnRename: v.optional(v.boolean()),
        supportsOnMovieAdded: v.optional(v.boolean()),
        supportsOnMovieDelete: v.optional(v.boolean()),
        supportsOnMovieFileDelete: v.optional(v.boolean()),
        supportsOnMovieFileDeleteForUpgrade: v.optional(v.boolean()),
        supportsOnHealthIssue: v.optional(v.boolean()),
        supportsOnHealthRestored: v.optional(v.boolean()),
        supportsOnApplicationUpdate: v.optional(v.boolean()),
        supportsOnManualInteractionRequired: v.optional(v.boolean()),
        testCommand: v.optional(v.nullable(v.string())),
      }),
    ),
  getApiV3Parse: oc
    .route({ method: 'GET', path: '/api/v3/parse', tags: ['Parse'] })
    .input(v.object({ title: v.optional(v.string()) }))
    .output(ParseResourceSchema),
  getPing: oc.route({ method: 'GET', path: '/ping', tags: ['Ping'] }).output(PingResourceSchema),
  getApiV3QualitydefinitionId: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition/{id}', tags: ['QualityDefinition'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(QualityDefinitionResourceSchema),
  putApiV3QualitydefinitionId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/qualitydefinition/{id}',
      tags: ['QualityDefinition'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        quality: v.optional(QualitySchema),
        title: v.optional(v.nullable(v.string())),
        weight: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minSize: v.optional(v.nullable(v.number())),
        maxSize: v.optional(v.nullable(v.number())),
        preferredSize: v.optional(v.nullable(v.number())),
      }),
    )
    .output(QualityDefinitionResourceSchema),
  getApiV3Qualitydefinition: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition', tags: ['QualityDefinition'] })
    .output(v.array(QualityDefinitionResourceSchema)),
  putApiV3QualitydefinitionUpdate: oc
    .route({ method: 'PUT', path: '/api/v3/qualitydefinition/update', tags: ['QualityDefinition'] })
    .input(v.array(QualityDefinitionResourceSchema))
    .output(v.array(QualityDefinitionResourceSchema)),
  getApiV3QualitydefinitionLimits: oc
    .route({ method: 'GET', path: '/api/v3/qualitydefinition/limits', tags: ['QualityDefinition'] })
    .output(QualityDefinitionLimitsResourceSchema),
  getApiV3Qualityprofile: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
    .output(v.array(QualityProfileResourceSchema)),
  postApiV3Qualityprofile: oc
    .route({
      method: 'POST',
      path: '/api/v3/qualityprofile',
      tags: ['QualityProfile'],
      successStatus: 201,
    })
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema),
  getApiV3QualityprofileId: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(QualityProfileResourceSchema),
  putApiV3QualityprofileId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/qualityprofile/{id}',
      tags: ['QualityProfile'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        upgradeAllowed: v.optional(v.boolean()),
        cutoff: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        items: v.optional(v.nullable(v.array(QualityProfileQualityItemResourceSchema))),
        minFormatScore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cutoffFormatScore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minUpgradeFormatScore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        formatItems: v.optional(v.nullable(v.array(ProfileFormatItemResourceSchema))),
        language: v.optional(LanguageSchema),
      }),
    )
    .output(QualityProfileResourceSchema),
  deleteApiV3QualityprofileId: oc
    .route({ method: 'DELETE', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getApiV3QualityprofileSchema: oc
    .route({ method: 'GET', path: '/api/v3/qualityprofile/schema', tags: ['QualityProfileSchema'] })
    .output(QualityProfileResourceSchema),
  deleteApiV3QueueId: oc
    .route({ method: 'DELETE', path: '/api/v3/queue/{id}', tags: ['Queue'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        removeFromClient: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        blocklist: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        skipRedownload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        changeCategory: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  deleteApiV3QueueBulk: oc
    .route({ method: 'DELETE', path: '/api/v3/queue/bulk', tags: ['Queue'] })
    .input(
      v.object({
        removeFromClient: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        blocklist: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        skipRedownload: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        changeCategory: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        ids: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
  getApiV3Queue: oc
    .route({ method: 'GET', path: '/api/v3/queue', tags: ['Queue'] })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeUnknownMovieItems: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        includeMovie: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        movieIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        protocol: v.optional(DownloadProtocolSchema),
        languages: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueueStatusSchema),
          ),
        ),
      }),
    )
    .output(QueueResourcePagingResourceSchema),
  postApiV3QueueGrabId: oc
    .route({ method: 'POST', path: '/api/v3/queue/grab/{id}', tags: ['QueueAction'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  postApiV3QueueGrabBulk: oc
    .route({ method: 'POST', path: '/api/v3/queue/grab/bulk', tags: ['QueueAction'] })
    .input(QueueBulkResourceSchema)
    .output(v.any()),
  getApiV3QueueDetails: oc
    .route({ method: 'GET', path: '/api/v3/queue/details', tags: ['QueueDetails'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        includeMovie: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(QueueResourceSchema)),
  getApiV3QueueStatus: oc
    .route({ method: 'GET', path: '/api/v3/queue/status', tags: ['QueueStatus'] })
    .output(QueueStatusResourceSchema),
  getApiV3Release: oc
    .route({ method: 'GET', path: '/api/v3/release', tags: ['Release'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(ReleaseResourceSchema)),
  postApiV3Release: oc
    .route({ method: 'POST', path: '/api/v3/release', tags: ['Release'] })
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema),
  getApiV3Releaseprofile: oc
    .route({ method: 'GET', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
    .output(v.array(ReleaseProfileResourceSchema)),
  postApiV3Releaseprofile: oc
    .route({
      method: 'POST',
      path: '/api/v3/releaseprofile',
      tags: ['ReleaseProfile'],
      successStatus: 201,
    })
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema),
  getApiV3ReleaseprofileId: oc
    .route({ method: 'GET', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ReleaseProfileResourceSchema),
  putApiV3ReleaseprofileId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/releaseprofile/{id}',
      tags: ['ReleaseProfile'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        enabled: v.optional(v.boolean()),
        required: v.optional(v.any()),
        ignored: v.optional(v.any()),
        indexerId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        tags: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
      }),
    )
    .output(ReleaseProfileResourceSchema),
  deleteApiV3ReleaseprofileId: oc
    .route({ method: 'DELETE', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postApiV3ReleasePush: oc
    .route({ method: 'POST', path: '/api/v3/release/push', tags: ['ReleasePush'] })
    .input(ReleaseResourceSchema)
    .output(v.array(ReleaseResourceSchema)),
  getApiV3Remotepathmapping: oc
    .route({ method: 'GET', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
    .output(v.array(RemotePathMappingResourceSchema)),
  postApiV3Remotepathmapping: oc
    .route({
      method: 'POST',
      path: '/api/v3/remotepathmapping',
      tags: ['RemotePathMapping'],
      successStatus: 201,
    })
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema),
  getApiV3RemotepathmappingId: oc
    .route({ method: 'GET', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(RemotePathMappingResourceSchema),
  putApiV3RemotepathmappingId: oc
    .route({ method: 'PUT', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
    .input(
      v.object({
        id: v.string(),
        host: v.optional(v.nullable(v.string())),
        remotePath: v.optional(v.nullable(v.string())),
        localPath: v.optional(v.nullable(v.string())),
      }),
    )
    .output(RemotePathMappingResourceSchema),
  deleteApiV3RemotepathmappingId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/remotepathmapping/{id}',
      tags: ['RemotePathMapping'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getApiV3Rename: oc
    .route({ method: 'GET', path: '/api/v3/rename', tags: ['RenameMovie'] })
    .input(
      v.object({
        movieId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.array(RenameMovieResourceSchema)),
  getApiV3Rootfolder: oc
    .route({ method: 'GET', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
    .output(v.array(RootFolderResourceSchema)),
  postApiV3Rootfolder: oc
    .route({ method: 'POST', path: '/api/v3/rootfolder', tags: ['RootFolder'], successStatus: 201 })
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema),
  getApiV3RootfolderId: oc
    .route({ method: 'GET', path: '/api/v3/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(RootFolderResourceSchema),
  deleteApiV3RootfolderId: oc
    .route({ method: 'DELETE', path: '/api/v3/rootfolder/{id}', tags: ['RootFolder'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getLoggedout: oc.route({ method: 'GET', path: '/loggedout', tags: ['StaticResource'] }),
  getContentPath: oc
    .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
    .input(v.object({ path: v.pipe(v.string(), v.regex(/^(?!api\/).*/)) })),
  get: oc
    .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
    .input(v.object({ path: v.string() })),
  getPath: oc
    .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
    .input(v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) })),
  getApiV3SystemStatus: oc
    .route({ method: 'GET', path: '/api/v3/system/status', tags: ['System'] })
    .output(SystemResourceSchema),
  getApiV3SystemRoutes: oc.route({
    method: 'GET',
    path: '/api/v3/system/routes',
    tags: ['System'],
  }),
  getApiV3SystemRoutesDuplicate: oc
    .route({ method: 'GET', path: '/api/v3/system/routes/duplicate', tags: ['System'] })
    .output(v.record(v.string(), v.array(v.string()))),
  postApiV3SystemShutdown: oc
    .route({ method: 'POST', path: '/api/v3/system/shutdown', tags: ['System'] })
    .output(SystemShutdownResourceSchema),
  postApiV3SystemRestart: oc
    .route({ method: 'POST', path: '/api/v3/system/restart', tags: ['System'] })
    .output(SystemRestartResourceSchema),
  getApiV3Tag: oc
    .route({ method: 'GET', path: '/api/v3/tag', tags: ['Tag'] })
    .output(v.array(TagResourceSchema)),
  postApiV3Tag: oc
    .route({ method: 'POST', path: '/api/v3/tag', tags: ['Tag'], successStatus: 201 })
    .input(TagResourceSchema)
    .output(TagResourceSchema),
  getApiV3TagId: oc
    .route({ method: 'GET', path: '/api/v3/tag/{id}', tags: ['Tag'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(TagResourceSchema),
  putApiV3TagId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/tag/{id}',
      tags: ['Tag'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(v.object({ id: v.string(), label: v.optional(v.nullable(v.string())) }))
    .output(TagResourceSchema),
  deleteApiV3TagId: oc.route({ method: 'DELETE', path: '/api/v3/tag/{id}', tags: ['Tag'] }).input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  getApiV3TagDetail: oc
    .route({ method: 'GET', path: '/api/v3/tag/detail', tags: ['TagDetails'] })
    .output(v.array(TagDetailsResourceSchema)),
  getApiV3TagDetailId: oc
    .route({ method: 'GET', path: '/api/v3/tag/detail/{id}', tags: ['TagDetails'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(TagDetailsResourceSchema),
  getApiV3SystemTask: oc
    .route({ method: 'GET', path: '/api/v3/system/task', tags: ['Task'] })
    .output(v.array(TaskResourceSchema)),
  getApiV3SystemTaskId: oc
    .route({ method: 'GET', path: '/api/v3/system/task/{id}', tags: ['Task'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(TaskResourceSchema),
  getApiV3ConfigUiId: oc
    .route({ method: 'GET', path: '/api/v3/config/ui/{id}', tags: ['UiConfig'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(UiConfigResourceSchema),
  putApiV3ConfigUiId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/config/ui/{id}',
      tags: ['UiConfig'],
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      v.object({
        id: v.string(),
        firstDayOfWeek: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        calendarWeekColumnHeader: v.optional(v.nullable(v.string())),
        movieRuntimeFormat: v.optional(MovieRuntimeFormatTypeSchema),
        shortDateFormat: v.optional(v.nullable(v.string())),
        longDateFormat: v.optional(v.nullable(v.string())),
        timeFormat: v.optional(v.nullable(v.string())),
        showRelativeDates: v.optional(v.boolean()),
        enableColorImpairedMode: v.optional(v.boolean()),
        movieInfoLanguage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        uiLanguage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        theme: v.optional(v.nullable(v.string())),
      }),
    )
    .output(UiConfigResourceSchema),
  getApiV3ConfigUi: oc
    .route({ method: 'GET', path: '/api/v3/config/ui', tags: ['UiConfig'] })
    .output(UiConfigResourceSchema),
  getApiV3Update: oc
    .route({ method: 'GET', path: '/api/v3/update', tags: ['Update'] })
    .output(v.array(UpdateResourceSchema)),
  getApiV3LogFileUpdate: oc
    .route({ method: 'GET', path: '/api/v3/log/file/update', tags: ['UpdateLogFile'] })
    .output(v.array(LogFileResourceSchema)),
  getApiV3LogFileUpdateFilename: oc
    .route({ method: 'GET', path: '/api/v3/log/file/update/{filename}', tags: ['UpdateLogFile'] })
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) })),
}
