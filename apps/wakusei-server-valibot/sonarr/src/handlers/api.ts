import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddSeriesOptionsSchema,
  AlternateTitleResourceSchema,
  ApiInfoResourceSchema,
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
  EpisodeFileListResourceSchema,
  EpisodeFileResourceSchema,
  EpisodeHistoryEventTypeSchema,
  EpisodeResourcePagingResourceSchema,
  EpisodeResourceSchema,
  EpisodeTitleRequiredTypeSchema,
  FieldSchema,
  FileDateTypeSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageProfileItemResourceSchema,
  LanguageProfileResourceSchema,
  LanguageResourceSchema,
  LanguageSchema,
  ListSyncLevelTypeSchema,
  LocalizationLanguageResourceSchema,
  LocalizationResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  NamingConfigResourceSchema,
  NewItemMonitorTypesSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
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
  ReleaseTypeSchema,
  RemotePathMappingResourceSchema,
  RenameEpisodeResourceSchema,
  RescanAfterRefreshTypeSchema,
  RootFolderResourceSchema,
  SeasonPackUpgradeTypeSchema,
  SeasonPassResourceSchema,
  SeasonResourceSchema,
  SeasonTypeResourceSchema,
  SeriesEditorResourceSchema,
  SeriesFolderResourceSchema,
  SeriesResourceSchema,
  SeriesStatisticsResourceSchema,
  SeriesStatusTypeSchema,
  SeriesTranslationResourceSchema,
  SeriesTypesSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagExistingTypeSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
} from '../components'

export const getApi = os
  .route({ method: 'GET', path: '/api', tags: ['ApiInfo'] })
  .output(ApiInfoResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Autotagging = os
  .route({ method: 'GET', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
  .output(v.array(AutoTaggingResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Autotagging = os
  .route({ method: 'POST', path: '/api/v3/autotagging', tags: ['AutoTagging'] })
  .input(AutoTaggingResourceSchema)
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AutotaggingId = os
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
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3AutotaggingId = os
  .route({ method: 'PUT', path: '/api/v3/autotagging/{id}', tags: ['AutoTagging'] })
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
  .output(AutoTaggingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AutotaggingId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AutotaggingSchema = os
  .route({ method: 'GET', path: '/api/v3/autotagging/schema', tags: ['AutoTagging'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemBackup = os
  .route({ method: 'GET', path: '/api/v3/system/backup', tags: ['Backup'] })
  .output(v.array(BackupResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3SystemBackupId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemBackupRestoreId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemBackupRestoreUpload = os
  .route({ method: 'POST', path: '/api/v3/system/backup/restore/upload', tags: ['Backup'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Blocklist = os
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
      seriesIds: v.optional(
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
  .output(BlocklistResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3BlocklistId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3BlocklistBulk = os
  .route({ method: 'DELETE', path: '/api/v3/blocklist/bulk', tags: ['Blocklist'] })
  .input(BlocklistBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Calendar = os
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
      includeSeries: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeEpisodeFile: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeEpisodeImages: v.optional(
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
  .output(v.array(EpisodeResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CalendarId = os
  .route({ method: 'GET', path: '/api/v3/calendar/{id}', tags: ['Calendar'] })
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
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Command = os
  .route({ method: 'GET', path: '/api/v3/command', tags: ['Command'] })
  .output(v.array(CommandResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Command = os
  .route({ method: 'POST', path: '/api/v3/command', tags: ['Command'] })
  .input(CommandResourceSchema)
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CommandId = os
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
  .output(CommandResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CommandId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Customfilter = os
  .route({ method: 'GET', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
  .output(v.array(CustomFilterResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Customfilter = os
  .route({ method: 'POST', path: '/api/v3/customfilter', tags: ['CustomFilter'] })
  .input(CustomFilterResourceSchema)
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomfilterId = os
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
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3CustomfilterId = os
  .route({ method: 'PUT', path: '/api/v3/customfilter/{id}', tags: ['CustomFilter'] })
  .input(
    v.object({
      id: v.string(),
      type: v.optional(v.nullable(v.string())),
      label: v.optional(v.nullable(v.string())),
      filters: v.optional(v.nullable(v.array(v.record(v.string(), v.any())))),
    }),
  )
  .output(CustomFilterResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomfilterId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Customformat = os
  .route({ method: 'GET', path: '/api/v3/customformat', tags: ['CustomFormat'] })
  .output(v.array(CustomFormatResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Customformat = os
  .route({ method: 'POST', path: '/api/v3/customformat', tags: ['CustomFormat'] })
  .input(CustomFormatResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomformatId = os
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
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3CustomformatId = os
  .route({ method: 'PUT', path: '/api/v3/customformat/{id}', tags: ['CustomFormat'] })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.nullable(v.string())),
      includeCustomFormatWhenRenaming: v.optional(v.nullable(v.boolean())),
      specifications: v.optional(v.nullable(v.array(CustomFormatSpecificationSchemaSchema))),
    }),
  )
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomformatId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3CustomformatBulk = os
  .route({ method: 'PUT', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .output(CustomFormatResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3CustomformatBulk = os
  .route({ method: 'DELETE', path: '/api/v3/customformat/bulk', tags: ['CustomFormat'] })
  .input(CustomFormatBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3CustomformatSchema = os
  .route({ method: 'GET', path: '/api/v3/customformat/schema', tags: ['CustomFormat'] })
  .output(v.array(CustomFormatSpecificationSchemaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedCutoff = os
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
      includeSeries: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeEpisodeFile: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeImages: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .output(EpisodeResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedCutoffId = os
  .route({ method: 'GET', path: '/api/v3/wanted/cutoff/{id}', tags: ['Cutoff'] })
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
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Delayprofile = os
  .route({ method: 'GET', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
  .output(v.array(DelayProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Delayprofile = os
  .route({ method: 'POST', path: '/api/v3/delayprofile', tags: ['DelayProfile'] })
  .input(DelayProfileResourceSchema)
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DelayprofileId = os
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
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3DelayprofileId = os
  .route({ method: 'PUT', path: '/api/v3/delayprofile/{id}', tags: ['DelayProfile'] })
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
  .output(DelayProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DelayprofileId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3DelayprofileReorderId = os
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
  .output(v.array(DelayProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Diskspace = os
  .route({ method: 'GET', path: '/api/v3/diskspace', tags: ['DiskSpace'] })
  .output(v.array(DiskSpaceResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Downloadclient = os
  .route({ method: 'GET', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
  .output(v.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Downloadclient = os
  .route({ method: 'POST', path: '/api/v3/downloadclient', tags: ['DownloadClient'] })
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
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DownloadclientId = os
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
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3DownloadclientId = os
  .route({ method: 'PUT', path: '/api/v3/downloadclient/{id}', tags: ['DownloadClient'] })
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
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DownloadclientId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3DownloadclientBulk = os
  .route({ method: 'PUT', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .output(DownloadClientResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3DownloadclientBulk = os
  .route({ method: 'DELETE', path: '/api/v3/downloadclient/bulk', tags: ['DownloadClient'] })
  .input(DownloadClientBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3DownloadclientSchema = os
  .route({ method: 'GET', path: '/api/v3/downloadclient/schema', tags: ['DownloadClient'] })
  .output(v.array(DownloadClientResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientTest = os
  .route({ method: 'POST', path: '/api/v3/downloadclient/test', tags: ['DownloadClient'] })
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientTestall = os
  .route({ method: 'POST', path: '/api/v3/downloadclient/testall', tags: ['DownloadClient'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3DownloadclientActionName = os
  .route({ method: 'POST', path: '/api/v3/downloadclient/action/{name}', tags: ['DownloadClient'] })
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigDownloadclient = os
  .route({ method: 'GET', path: '/api/v3/config/downloadclient', tags: ['DownloadClientConfig'] })
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigDownloadclientId = os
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
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigDownloadclientId = os
  .route({
    method: 'PUT',
    path: '/api/v3/config/downloadclient/{id}',
    tags: ['DownloadClientConfig'],
  })
  .input(
    v.object({
      id: v.string(),
      downloadClientWorkingFolders: v.optional(v.nullable(v.string())),
      enableCompletedDownloadHandling: v.optional(v.boolean()),
      autoRedownloadFailed: v.optional(v.boolean()),
      autoRedownloadFailedFromInteractiveSearch: v.optional(v.boolean()),
    }),
  )
  .output(DownloadClientConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Episode = os
  .route({ method: 'GET', path: '/api/v3/episode', tags: ['Episode'] })
  .input(
    v.object({
      seriesId: v.optional(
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
      seasonNumber: v.optional(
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
      episodeIds: v.optional(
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
      episodeFileId: v.optional(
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
      includeSeries: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeEpisodeFile: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeImages: v.optional(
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
  .output(v.array(EpisodeResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3EpisodeId = os
  .route({ method: 'GET', path: '/api/v3/episode/{id}', tags: ['Episode'] })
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
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodeId = os
  .route({ method: 'PUT', path: '/api/v3/episode/{id}', tags: ['Episode'] })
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
      seriesId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      tvdbId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      episodeFileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      seasonNumber: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      episodeNumber: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      title: v.optional(v.nullable(v.string())),
      airDate: v.optional(v.nullable(v.string())),
      airDateUtc: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
      runtime: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      finaleType: v.optional(v.nullable(v.string())),
      overview: v.optional(v.nullable(v.string())),
      episodeFile: v.optional(EpisodeFileResourceSchema),
      hasFile: v.optional(v.boolean()),
      monitored: v.optional(v.boolean()),
      absoluteEpisodeNumber: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      sceneAbsoluteEpisodeNumber: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      sceneEpisodeNumber: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      sceneSeasonNumber: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      unverifiedSceneNumbering: v.optional(v.boolean()),
      series: v.optional(SeriesResourceSchema),
      images: v.optional(v.nullable(v.array(MediaCoverSchema))),
    }),
  )
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodeMonitor = os
  .route({ method: 'PUT', path: '/api/v3/episode/monitor', tags: ['Episode'] })
  .input(
    v.object({
      includeImages: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      episodeIds: v.optional(
        v.nullable(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
      ),
      monitored: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Episodefile = os
  .route({ method: 'GET', path: '/api/v3/episodefile', tags: ['EpisodeFile'] })
  .input(
    v.object({
      seriesId: v.optional(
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
      episodeFileIds: v.optional(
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
  .output(v.array(EpisodeFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3EpisodefileId = os
  .route({ method: 'GET', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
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
  .output(EpisodeFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodefileId = os
  .route({ method: 'PUT', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
  .input(
    v.object({
      id: v.string(),
      seriesId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      seasonNumber: v.optional(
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
      languages: v.optional(v.nullable(v.array(LanguageSchema))),
      quality: v.optional(QualityModelSchema),
      customFormats: v.optional(v.nullable(v.array(CustomFormatResourceSchema))),
      customFormatScore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      indexerFlags: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      releaseType: v.optional(ReleaseTypeSchema),
      mediaInfo: v.optional(MediaInfoResourceSchema),
      qualityCutoffNotMet: v.optional(v.boolean()),
    }),
  )
  .output(EpisodeFileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3EpisodefileId = os
  .route({ method: 'DELETE', path: '/api/v3/episodefile/{id}', tags: ['EpisodeFile'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodefileEditor = os
  .route({
    method: 'PUT',
    path: '/api/v3/episodefile/editor',
    tags: ['EpisodeFile'],
    deprecated: true,
  })
  .input(EpisodeFileListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3EpisodefileBulk = os
  .route({ method: 'PUT', path: '/api/v3/episodefile/bulk', tags: ['EpisodeFile'] })
  .input(v.array(EpisodeFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3EpisodefileBulk = os
  .route({ method: 'DELETE', path: '/api/v3/episodefile/bulk', tags: ['EpisodeFile'] })
  .input(EpisodeFileListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Filesystem = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3FilesystemType = os
  .route({ method: 'GET', path: '/api/v3/filesystem/type', tags: ['FileSystem'] })
  .input(v.object({ path: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3FilesystemMediafiles = os
  .route({ method: 'GET', path: '/api/v3/filesystem/mediafiles', tags: ['FileSystem'] })
  .input(v.object({ path: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Health = os
  .route({ method: 'GET', path: '/api/v3/health', tags: ['Health'] })
  .output(v.array(HealthResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3History = os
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
      includeSeries: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      includeEpisode: v.optional(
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
      episodeId: v.optional(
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
      downloadId: v.optional(v.string()),
      seriesIds: v.optional(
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
  .output(HistoryResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3HistorySince = os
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
      eventType: v.optional(EpisodeHistoryEventTypeSchema),
      includeSeries: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeEpisode: v.optional(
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
  .output(v.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3HistorySeries = os
  .route({ method: 'GET', path: '/api/v3/history/series', tags: ['History'] })
  .input(
    v.object({
      seriesId: v.optional(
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
      seasonNumber: v.optional(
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
      eventType: v.optional(EpisodeHistoryEventTypeSchema),
      includeSeries: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeEpisode: v.optional(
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
  .output(v.array(HistoryResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3HistoryFailedId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigHost = os
  .route({ method: 'GET', path: '/api/v3/config/host', tags: ['HostConfig'] })
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigHostId = os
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
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigHostId = os
  .route({ method: 'PUT', path: '/api/v3/config/host/{id}', tags: ['HostConfig'] })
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
  .output(HostConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Importlist = os
  .route({ method: 'GET', path: '/api/v3/importlist', tags: ['ImportList'] })
  .output(v.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Importlist = os
  .route({ method: 'POST', path: '/api/v3/importlist', tags: ['ImportList'] })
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
      enableAutomaticAdd: v.optional(v.boolean()),
      searchForMissingEpisodes: v.optional(v.boolean()),
      shouldMonitor: v.optional(MonitorTypesSchema),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      rootFolderPath: v.optional(v.nullable(v.string())),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      seriesType: v.optional(SeriesTypesSchema),
      language: v.optional(LanguageSchema),
      seasonFolder: v.optional(v.boolean()),
      listType: v.optional(ImportListTypeSchema),
      listOrder: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minRefreshInterval: v.optional(v.string()),
      tagExisting: v.optional(TagExistingTypeSchema),
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistId = os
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
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ImportlistId = os
  .route({ method: 'PUT', path: '/api/v3/importlist/{id}', tags: ['ImportList'] })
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
      enableAutomaticAdd: v.optional(v.boolean()),
      searchForMissingEpisodes: v.optional(v.boolean()),
      shouldMonitor: v.optional(MonitorTypesSchema),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      rootFolderPath: v.optional(v.nullable(v.string())),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      seriesType: v.optional(SeriesTypesSchema),
      language: v.optional(LanguageSchema),
      seasonFolder: v.optional(v.boolean()),
      listType: v.optional(ImportListTypeSchema),
      listOrder: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minRefreshInterval: v.optional(v.string()),
      tagExisting: v.optional(TagExistingTypeSchema),
    }),
  )
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ImportlistBulk = os
  .route({ method: 'PUT', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .output(ImportListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistBulk = os
  .route({ method: 'DELETE', path: '/api/v3/importlist/bulk', tags: ['ImportList'] })
  .input(ImportListBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistSchema = os
  .route({ method: 'GET', path: '/api/v3/importlist/schema', tags: ['ImportList'] })
  .output(v.array(ImportListResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistTest = os
  .route({ method: 'POST', path: '/api/v3/importlist/test', tags: ['ImportList'] })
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
      enableAutomaticAdd: v.optional(v.boolean()),
      searchForMissingEpisodes: v.optional(v.boolean()),
      shouldMonitor: v.optional(MonitorTypesSchema),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      rootFolderPath: v.optional(v.nullable(v.string())),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      seriesType: v.optional(SeriesTypesSchema),
      language: v.optional(LanguageSchema),
      seasonFolder: v.optional(v.boolean()),
      listType: v.optional(ImportListTypeSchema),
      listOrder: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minRefreshInterval: v.optional(v.string()),
      tagExisting: v.optional(TagExistingTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistTestall = os
  .route({ method: 'POST', path: '/api/v3/importlist/testall', tags: ['ImportList'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ImportlistActionName = os
  .route({ method: 'POST', path: '/api/v3/importlist/action/{name}', tags: ['ImportList'] })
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
      enableAutomaticAdd: v.optional(v.boolean()),
      searchForMissingEpisodes: v.optional(v.boolean()),
      shouldMonitor: v.optional(MonitorTypesSchema),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      rootFolderPath: v.optional(v.nullable(v.string())),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      seriesType: v.optional(SeriesTypesSchema),
      language: v.optional(LanguageSchema),
      seasonFolder: v.optional(v.boolean()),
      listType: v.optional(ImportListTypeSchema),
      listOrder: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minRefreshInterval: v.optional(v.string()),
      tagExisting: v.optional(TagExistingTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigImportlist = os
  .route({ method: 'GET', path: '/api/v3/config/importlist', tags: ['ImportListConfig'] })
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigImportlistId = os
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
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigImportlistId = os
  .route({ method: 'PUT', path: '/api/v3/config/importlist/{id}', tags: ['ImportListConfig'] })
  .input(
    v.object({
      id: v.string(),
      listSyncLevel: v.optional(ListSyncLevelTypeSchema),
      listSyncTag: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(ImportListConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Importlistexclusion = os
  .route({
    method: 'GET',
    path: '/api/v3/importlistexclusion',
    tags: ['ImportListExclusion'],
    deprecated: true,
  })
  .output(v.array(ImportListExclusionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Importlistexclusion = os
  .route({ method: 'POST', path: '/api/v3/importlistexclusion', tags: ['ImportListExclusion'] })
  .input(ImportListExclusionResourceSchema)
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistexclusionPaged = os
  .route({
    method: 'GET',
    path: '/api/v3/importlistexclusion/paged',
    tags: ['ImportListExclusion'],
  })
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
  .output(ImportListExclusionResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ImportlistexclusionId = os
  .route({ method: 'GET', path: '/api/v3/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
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
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ImportlistexclusionId = os
  .route({ method: 'PUT', path: '/api/v3/importlistexclusion/{id}', tags: ['ImportListExclusion'] })
  .input(
    v.object({
      id: v.string(),
      tvdbId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      title: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ImportListExclusionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistexclusionId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/importlistexclusion/{id}',
    tags: ['ImportListExclusion'],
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ImportlistexclusionBulk = os
  .route({
    method: 'DELETE',
    path: '/api/v3/importlistexclusion/bulk',
    tags: ['ImportListExclusion'],
  })
  .input(ImportListExclusionBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Indexer = os
  .route({ method: 'GET', path: '/api/v3/indexer', tags: ['Indexer'] })
  .output(v.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Indexer = os
  .route({ method: 'POST', path: '/api/v3/indexer', tags: ['Indexer'] })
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
      seasonSearchMaximumSingleEpisodeAge: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadClientId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3IndexerId = os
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
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3IndexerId = os
  .route({ method: 'PUT', path: '/api/v3/indexer/{id}', tags: ['Indexer'] })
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
      seasonSearchMaximumSingleEpisodeAge: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadClientId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3IndexerId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3IndexerBulk = os
  .route({ method: 'PUT', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .output(IndexerResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3IndexerBulk = os
  .route({ method: 'DELETE', path: '/api/v3/indexer/bulk', tags: ['Indexer'] })
  .input(IndexerBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3IndexerSchema = os
  .route({ method: 'GET', path: '/api/v3/indexer/schema', tags: ['Indexer'] })
  .output(v.array(IndexerResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerTest = os
  .route({ method: 'POST', path: '/api/v3/indexer/test', tags: ['Indexer'] })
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
      seasonSearchMaximumSingleEpisodeAge: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadClientId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerTestall = os
  .route({ method: 'POST', path: '/api/v3/indexer/testall', tags: ['Indexer'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3IndexerActionName = os
  .route({ method: 'POST', path: '/api/v3/indexer/action/{name}', tags: ['Indexer'] })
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
      seasonSearchMaximumSingleEpisodeAge: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadClientId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigIndexer = os
  .route({ method: 'GET', path: '/api/v3/config/indexer', tags: ['IndexerConfig'] })
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigIndexerId = os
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
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigIndexerId = os
  .route({ method: 'PUT', path: '/api/v3/config/indexer/{id}', tags: ['IndexerConfig'] })
  .input(
    v.object({
      id: v.string(),
      minimumAge: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      retention: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      maximumSize: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      rssSyncInterval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(IndexerConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Indexerflag = os
  .route({ method: 'GET', path: '/api/v3/indexerflag', tags: ['IndexerFlag'] })
  .output(v.array(IndexerFlagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Language = os
  .route({ method: 'GET', path: '/api/v3/language', tags: ['Language'] })
  .output(v.array(LanguageResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LanguageId = os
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
  .output(LanguageResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Languageprofile = os
  .route({
    method: 'GET',
    path: '/api/v3/languageprofile',
    tags: ['LanguageProfile'],
    deprecated: true,
  })
  .output(v.array(LanguageProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Languageprofile = os
  .route({
    method: 'POST',
    path: '/api/v3/languageprofile',
    tags: ['LanguageProfile'],
    deprecated: true,
  })
  .input(LanguageProfileResourceSchema)
  .output(LanguageProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LanguageprofileId = os
  .route({ method: 'GET', path: '/api/v3/languageprofile/{id}', tags: ['LanguageProfile'] })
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
  .output(LanguageProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3LanguageprofileId = os
  .route({
    method: 'PUT',
    path: '/api/v3/languageprofile/{id}',
    tags: ['LanguageProfile'],
    deprecated: true,
  })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.nullable(v.string())),
      upgradeAllowed: v.optional(v.boolean()),
      cutoff: v.optional(LanguageSchema),
      languages: v.optional(v.nullable(v.array(LanguageProfileItemResourceSchema))),
    }),
  )
  .output(LanguageProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3LanguageprofileId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/languageprofile/{id}',
    tags: ['LanguageProfile'],
    deprecated: true,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LanguageprofileSchema = os
  .route({
    method: 'GET',
    path: '/api/v3/languageprofile/schema',
    tags: ['LanguageProfileSchema'],
    deprecated: true,
  })
  .output(LanguageProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Localization = os
  .route({ method: 'GET', path: '/api/v3/localization', tags: ['Localization'] })
  .output(LocalizationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LocalizationLanguage = os
  .route({ method: 'GET', path: '/api/v3/localization/language', tags: ['Localization'] })
  .output(LocalizationLanguageResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LocalizationId = os
  .route({ method: 'GET', path: '/api/v3/localization/{id}', tags: ['Localization'] })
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
  .output(LocalizationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Log = os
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
  .output(LogResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFile = os
  .route({ method: 'GET', path: '/api/v3/log/file', tags: ['LogFile'] })
  .output(v.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileFilename = os
  .route({ method: 'GET', path: '/api/v3/log/file/{filename}', tags: ['LogFile'] })
  .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Manualimport = os
  .route({ method: 'GET', path: '/api/v3/manualimport', tags: ['ManualImport'] })
  .input(
    v.object({
      folder: v.optional(v.string()),
      downloadId: v.optional(v.string()),
      seriesId: v.optional(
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
      seasonNumber: v.optional(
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
  .output(v.array(ManualImportResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Manualimport = os
  .route({ method: 'POST', path: '/api/v3/manualimport', tags: ['ManualImport'] })
  .input(v.array(ManualImportReprocessResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MediacoverSeriesIdFilename = os
  .route({ method: 'GET', path: '/api/v3/mediacover/{seriesId}/{filename}', tags: ['MediaCover'] })
  .input(
    v.object({
      seriesId: v.pipe(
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigMediamanagement = os
  .route({ method: 'GET', path: '/api/v3/config/mediamanagement', tags: ['MediaManagementConfig'] })
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigMediamanagementId = os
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
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigMediamanagementId = os
  .route({
    method: 'PUT',
    path: '/api/v3/config/mediamanagement/{id}',
    tags: ['MediaManagementConfig'],
  })
  .input(
    v.object({
      id: v.string(),
      autoUnmonitorPreviouslyDownloadedEpisodes: v.optional(v.boolean()),
      recycleBin: v.optional(v.nullable(v.string())),
      recycleBinCleanupDays: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      downloadPropersAndRepacks: v.optional(ProperDownloadTypesSchema),
      createEmptySeriesFolders: v.optional(v.boolean()),
      deleteEmptyFolders: v.optional(v.boolean()),
      fileDate: v.optional(FileDateTypeSchema),
      rescanAfterRefresh: v.optional(RescanAfterRefreshTypeSchema),
      setPermissionsLinux: v.optional(v.boolean()),
      chmodFolder: v.optional(v.nullable(v.string())),
      chownGroup: v.optional(v.nullable(v.string())),
      episodeTitleRequired: v.optional(EpisodeTitleRequiredTypeSchema),
      skipFreeSpaceCheckWhenGrabbing: v.optional(v.boolean()),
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
      userRejectedExtensions: v.optional(v.nullable(v.string())),
      seasonPackUpgrade: v.optional(SeasonPackUpgradeTypeSchema),
      seasonPackUpgradeThreshold: v.optional(v.number()),
    }),
  )
  .output(MediaManagementConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Metadata = os
  .route({ method: 'GET', path: '/api/v3/metadata', tags: ['Metadata'] })
  .output(v.array(MetadataResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Metadata = os
  .route({ method: 'POST', path: '/api/v3/metadata', tags: ['Metadata'] })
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
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MetadataId = os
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
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3MetadataId = os
  .route({ method: 'PUT', path: '/api/v3/metadata/{id}', tags: ['Metadata'] })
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
  .output(MetadataResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3MetadataId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3MetadataSchema = os
  .route({ method: 'GET', path: '/api/v3/metadata/schema', tags: ['Metadata'] })
  .output(v.array(MetadataResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataTest = os
  .route({ method: 'POST', path: '/api/v3/metadata/test', tags: ['Metadata'] })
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataTestall = os
  .route({ method: 'POST', path: '/api/v3/metadata/testall', tags: ['Metadata'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3MetadataActionName = os
  .route({ method: 'POST', path: '/api/v3/metadata/action/{name}', tags: ['Metadata'] })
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedMissing = os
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
      includeSeries: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeImages: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .output(EpisodeResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3WantedMissingId = os
  .route({ method: 'GET', path: '/api/v3/wanted/missing/{id}', tags: ['Missing'] })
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
  .output(EpisodeResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNaming = os
  .route({ method: 'GET', path: '/api/v3/config/naming', tags: ['NamingConfig'] })
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNamingId = os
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
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigNamingId = os
  .route({ method: 'PUT', path: '/api/v3/config/naming/{id}', tags: ['NamingConfig'] })
  .input(
    v.object({
      id: v.string(),
      renameEpisodes: v.optional(v.boolean()),
      replaceIllegalCharacters: v.optional(v.boolean()),
      colonReplacementFormat: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      customColonReplacementFormat: v.optional(v.nullable(v.string())),
      multiEpisodeStyle: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      standardEpisodeFormat: v.optional(v.nullable(v.string())),
      dailyEpisodeFormat: v.optional(v.nullable(v.string())),
      animeEpisodeFormat: v.optional(v.nullable(v.string())),
      seriesFolderFormat: v.optional(v.nullable(v.string())),
      seasonFolderFormat: v.optional(v.nullable(v.string())),
      specialsFolderFormat: v.optional(v.nullable(v.string())),
    }),
  )
  .output(NamingConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigNamingExamples = os
  .route({ method: 'GET', path: '/api/v3/config/naming/examples', tags: ['NamingConfig'] })
  .input(
    v.object({
      renameEpisodes: v.optional(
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
      colonReplacementFormat: v.optional(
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
      customColonReplacementFormat: v.optional(v.string()),
      multiEpisodeStyle: v.optional(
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
      standardEpisodeFormat: v.optional(v.string()),
      dailyEpisodeFormat: v.optional(v.string()),
      animeEpisodeFormat: v.optional(v.string()),
      seriesFolderFormat: v.optional(v.string()),
      seasonFolderFormat: v.optional(v.string()),
      specialsFolderFormat: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Notification = os
  .route({ method: 'GET', path: '/api/v3/notification', tags: ['Notification'] })
  .output(v.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Notification = os
  .route({ method: 'POST', path: '/api/v3/notification', tags: ['Notification'] })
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
      onImportComplete: v.optional(v.boolean()),
      onRename: v.optional(v.boolean()),
      onSeriesAdd: v.optional(v.boolean()),
      onSeriesDelete: v.optional(v.boolean()),
      onEpisodeFileDelete: v.optional(v.boolean()),
      onEpisodeFileDeleteForUpgrade: v.optional(v.boolean()),
      onHealthIssue: v.optional(v.boolean()),
      includeHealthWarnings: v.optional(v.boolean()),
      onHealthRestored: v.optional(v.boolean()),
      onApplicationUpdate: v.optional(v.boolean()),
      onManualInteractionRequired: v.optional(v.boolean()),
      supportsOnGrab: v.optional(v.boolean()),
      supportsOnDownload: v.optional(v.boolean()),
      supportsOnUpgrade: v.optional(v.boolean()),
      supportsOnImportComplete: v.optional(v.boolean()),
      supportsOnRename: v.optional(v.boolean()),
      supportsOnSeriesAdd: v.optional(v.boolean()),
      supportsOnSeriesDelete: v.optional(v.boolean()),
      supportsOnEpisodeFileDelete: v.optional(v.boolean()),
      supportsOnEpisodeFileDeleteForUpgrade: v.optional(v.boolean()),
      supportsOnHealthIssue: v.optional(v.boolean()),
      supportsOnHealthRestored: v.optional(v.boolean()),
      supportsOnApplicationUpdate: v.optional(v.boolean()),
      supportsOnManualInteractionRequired: v.optional(v.boolean()),
      testCommand: v.optional(v.nullable(v.string())),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotificationId = os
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
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3NotificationId = os
  .route({ method: 'PUT', path: '/api/v3/notification/{id}', tags: ['Notification'] })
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
      onImportComplete: v.optional(v.boolean()),
      onRename: v.optional(v.boolean()),
      onSeriesAdd: v.optional(v.boolean()),
      onSeriesDelete: v.optional(v.boolean()),
      onEpisodeFileDelete: v.optional(v.boolean()),
      onEpisodeFileDeleteForUpgrade: v.optional(v.boolean()),
      onHealthIssue: v.optional(v.boolean()),
      includeHealthWarnings: v.optional(v.boolean()),
      onHealthRestored: v.optional(v.boolean()),
      onApplicationUpdate: v.optional(v.boolean()),
      onManualInteractionRequired: v.optional(v.boolean()),
      supportsOnGrab: v.optional(v.boolean()),
      supportsOnDownload: v.optional(v.boolean()),
      supportsOnUpgrade: v.optional(v.boolean()),
      supportsOnImportComplete: v.optional(v.boolean()),
      supportsOnRename: v.optional(v.boolean()),
      supportsOnSeriesAdd: v.optional(v.boolean()),
      supportsOnSeriesDelete: v.optional(v.boolean()),
      supportsOnEpisodeFileDelete: v.optional(v.boolean()),
      supportsOnEpisodeFileDeleteForUpgrade: v.optional(v.boolean()),
      supportsOnHealthIssue: v.optional(v.boolean()),
      supportsOnHealthRestored: v.optional(v.boolean()),
      supportsOnApplicationUpdate: v.optional(v.boolean()),
      supportsOnManualInteractionRequired: v.optional(v.boolean()),
      testCommand: v.optional(v.nullable(v.string())),
    }),
  )
  .output(NotificationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3NotificationId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3NotificationSchema = os
  .route({ method: 'GET', path: '/api/v3/notification/schema', tags: ['Notification'] })
  .output(v.array(NotificationResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationTest = os
  .route({ method: 'POST', path: '/api/v3/notification/test', tags: ['Notification'] })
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
      onImportComplete: v.optional(v.boolean()),
      onRename: v.optional(v.boolean()),
      onSeriesAdd: v.optional(v.boolean()),
      onSeriesDelete: v.optional(v.boolean()),
      onEpisodeFileDelete: v.optional(v.boolean()),
      onEpisodeFileDeleteForUpgrade: v.optional(v.boolean()),
      onHealthIssue: v.optional(v.boolean()),
      includeHealthWarnings: v.optional(v.boolean()),
      onHealthRestored: v.optional(v.boolean()),
      onApplicationUpdate: v.optional(v.boolean()),
      onManualInteractionRequired: v.optional(v.boolean()),
      supportsOnGrab: v.optional(v.boolean()),
      supportsOnDownload: v.optional(v.boolean()),
      supportsOnUpgrade: v.optional(v.boolean()),
      supportsOnImportComplete: v.optional(v.boolean()),
      supportsOnRename: v.optional(v.boolean()),
      supportsOnSeriesAdd: v.optional(v.boolean()),
      supportsOnSeriesDelete: v.optional(v.boolean()),
      supportsOnEpisodeFileDelete: v.optional(v.boolean()),
      supportsOnEpisodeFileDeleteForUpgrade: v.optional(v.boolean()),
      supportsOnHealthIssue: v.optional(v.boolean()),
      supportsOnHealthRestored: v.optional(v.boolean()),
      supportsOnApplicationUpdate: v.optional(v.boolean()),
      supportsOnManualInteractionRequired: v.optional(v.boolean()),
      testCommand: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationTestall = os
  .route({ method: 'POST', path: '/api/v3/notification/testall', tags: ['Notification'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3NotificationActionName = os
  .route({ method: 'POST', path: '/api/v3/notification/action/{name}', tags: ['Notification'] })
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
      onImportComplete: v.optional(v.boolean()),
      onRename: v.optional(v.boolean()),
      onSeriesAdd: v.optional(v.boolean()),
      onSeriesDelete: v.optional(v.boolean()),
      onEpisodeFileDelete: v.optional(v.boolean()),
      onEpisodeFileDeleteForUpgrade: v.optional(v.boolean()),
      onHealthIssue: v.optional(v.boolean()),
      includeHealthWarnings: v.optional(v.boolean()),
      onHealthRestored: v.optional(v.boolean()),
      onApplicationUpdate: v.optional(v.boolean()),
      onManualInteractionRequired: v.optional(v.boolean()),
      supportsOnGrab: v.optional(v.boolean()),
      supportsOnDownload: v.optional(v.boolean()),
      supportsOnUpgrade: v.optional(v.boolean()),
      supportsOnImportComplete: v.optional(v.boolean()),
      supportsOnRename: v.optional(v.boolean()),
      supportsOnSeriesAdd: v.optional(v.boolean()),
      supportsOnSeriesDelete: v.optional(v.boolean()),
      supportsOnEpisodeFileDelete: v.optional(v.boolean()),
      supportsOnEpisodeFileDeleteForUpgrade: v.optional(v.boolean()),
      supportsOnHealthIssue: v.optional(v.boolean()),
      supportsOnHealthRestored: v.optional(v.boolean()),
      supportsOnApplicationUpdate: v.optional(v.boolean()),
      supportsOnManualInteractionRequired: v.optional(v.boolean()),
      testCommand: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Parse = os
  .route({ method: 'GET', path: '/api/v3/parse', tags: ['Parse'] })
  .input(v.object({ title: v.optional(v.string()), path: v.optional(v.string()) }))
  .output(ParseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualitydefinitionId = os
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
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3QualitydefinitionId = os
  .route({ method: 'PUT', path: '/api/v3/qualitydefinition/{id}', tags: ['QualityDefinition'] })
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
  .output(QualityDefinitionResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Qualitydefinition = os
  .route({ method: 'GET', path: '/api/v3/qualitydefinition', tags: ['QualityDefinition'] })
  .output(v.array(QualityDefinitionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3QualitydefinitionUpdate = os
  .route({ method: 'PUT', path: '/api/v3/qualitydefinition/update', tags: ['QualityDefinition'] })
  .input(v.array(QualityDefinitionResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualitydefinitionLimits = os
  .route({ method: 'GET', path: '/api/v3/qualitydefinition/limits', tags: ['QualityDefinition'] })
  .output(QualityDefinitionLimitsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Qualityprofile = os
  .route({ method: 'GET', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
  .output(v.array(QualityProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Qualityprofile = os
  .route({ method: 'POST', path: '/api/v3/qualityprofile', tags: ['QualityProfile'] })
  .input(QualityProfileResourceSchema)
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualityprofileId = os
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
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3QualityprofileId = os
  .route({ method: 'PUT', path: '/api/v3/qualityprofile/{id}', tags: ['QualityProfile'] })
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
    }),
  )
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3QualityprofileId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QualityprofileSchema = os
  .route({ method: 'GET', path: '/api/v3/qualityprofile/schema', tags: ['QualityProfileSchema'] })
  .output(QualityProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3QueueId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3QueueBulk = os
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Queue = os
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
      includeUnknownSeriesItems: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeSeries: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeEpisode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      seriesIds: v.optional(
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
  .output(QueueResourcePagingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3QueueGrabId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3QueueGrabBulk = os
  .route({ method: 'POST', path: '/api/v3/queue/grab/bulk', tags: ['QueueAction'] })
  .input(QueueBulkResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QueueDetails = os
  .route({ method: 'GET', path: '/api/v3/queue/details', tags: ['QueueDetails'] })
  .input(
    v.object({
      seriesId: v.optional(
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
      episodeIds: v.optional(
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
      includeSeries: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeEpisode: v.optional(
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
  .output(v.array(QueueResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3QueueStatus = os
  .route({ method: 'GET', path: '/api/v3/queue/status', tags: ['QueueStatus'] })
  .output(QueueStatusResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Release = os
  .route({ method: 'GET', path: '/api/v3/release', tags: ['Release'] })
  .input(
    v.object({
      seriesId: v.optional(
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
      episodeId: v.optional(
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
      seasonNumber: v.optional(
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
  .output(v.array(ReleaseResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Release = os
  .route({ method: 'POST', path: '/api/v3/release', tags: ['Release'] })
  .input(ReleaseResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Releaseprofile = os
  .route({ method: 'GET', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
  .output(v.array(ReleaseProfileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Releaseprofile = os
  .route({ method: 'POST', path: '/api/v3/releaseprofile', tags: ['ReleaseProfile'] })
  .input(ReleaseProfileResourceSchema)
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ReleaseprofileId = os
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
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ReleaseprofileId = os
  .route({ method: 'PUT', path: '/api/v3/releaseprofile/{id}', tags: ['ReleaseProfile'] })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.nullable(v.string())),
      enabled: v.optional(v.boolean()),
      required: v.optional(v.any()),
      ignored: v.optional(v.any()),
      airDateRestriction: v.optional(v.boolean()),
      airDateGracePeriod: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      allowSeasonPackWithoutAllEpisodesAired: v.optional(v.boolean()),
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
      excludedTags: v.optional(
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
  .output(ReleaseProfileResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3ReleaseprofileId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3ReleasePush = os
  .route({ method: 'POST', path: '/api/v3/release/push', tags: ['ReleasePush'] })
  .input(ReleaseResourceSchema)
  .output(v.array(ReleaseResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Remotepathmapping = os
  .route({ method: 'GET', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
  .output(v.array(RemotePathMappingResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Remotepathmapping = os
  .route({ method: 'POST', path: '/api/v3/remotepathmapping', tags: ['RemotePathMapping'] })
  .input(RemotePathMappingResourceSchema)
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3RemotepathmappingId = os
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
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3RemotepathmappingId = os
  .route({ method: 'PUT', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
  .input(
    v.object({
      id: v.string(),
      host: v.optional(v.nullable(v.string())),
      remotePath: v.optional(v.nullable(v.string())),
      localPath: v.optional(v.nullable(v.string())),
    }),
  )
  .output(RemotePathMappingResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3RemotepathmappingId = os
  .route({ method: 'DELETE', path: '/api/v3/remotepathmapping/{id}', tags: ['RemotePathMapping'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Rename = os
  .route({ method: 'GET', path: '/api/v3/rename', tags: ['RenameEpisode'] })
  .input(
    v.object({
      seriesId: v.optional(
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
      seasonNumber: v.optional(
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
  .output(v.array(RenameEpisodeResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3RenameBulk = os
  .route({ method: 'GET', path: '/api/v3/rename/bulk', tags: ['RenameEpisode'] })
  .input(
    v.object({
      seriesIds: v.optional(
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
  .output(v.array(RenameEpisodeResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Rootfolder = os
  .route({ method: 'GET', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
  .output(v.array(RootFolderResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Rootfolder = os
  .route({ method: 'POST', path: '/api/v3/rootfolder', tags: ['RootFolder'] })
  .input(RootFolderResourceSchema)
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3RootfolderId = os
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
  .output(RootFolderResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3RootfolderId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Seasonpass = os
  .route({ method: 'POST', path: '/api/v3/seasonpass', tags: ['SeasonPass'] })
  .input(SeasonPassResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Series = os
  .route({ method: 'GET', path: '/api/v3/series', tags: ['Series'] })
  .input(
    v.object({
      tvdbId: v.optional(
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
      includeSeasonImages: v.optional(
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
  .output(v.array(SeriesResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Series = os
  .route({ method: 'POST', path: '/api/v3/series', tags: ['Series'] })
  .input(SeriesResourceSchema)
  .output(SeriesResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SeriesId = os
  .route({ method: 'GET', path: '/api/v3/series/{id}', tags: ['Series'] })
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
      includeSeasonImages: v.optional(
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
  .output(SeriesResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3SeriesId = os
  .route({ method: 'PUT', path: '/api/v3/series/{id}', tags: ['Series'] })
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
      alternateTitles: v.optional(v.nullable(v.array(AlternateTitleResourceSchema))),
      sortTitle: v.optional(v.nullable(v.string())),
      status: v.optional(SeriesStatusTypeSchema),
      ended: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      profileName: v.optional(v.nullable(v.string())),
      overview: v.optional(v.nullable(v.string())),
      nextAiring: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      previousAiring: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      network: v.optional(v.nullable(v.string())),
      airTime: v.optional(v.nullable(v.string())),
      images: v.optional(v.nullable(v.array(MediaCoverSchema))),
      language: v.optional(LanguageSchema),
      originalLanguage: v.optional(LanguageSchema),
      remotePoster: v.optional(v.nullable(v.string())),
      seasonType: v.optional(v.nullable(v.string())),
      seasons: v.optional(v.nullable(v.array(SeasonResourceSchema))),
      seasonTypes: v.optional(v.nullable(v.array(SeasonTypeResourceSchema))),
      translations: v.optional(v.nullable(v.array(SeriesTranslationResourceSchema))),
      year: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      path: v.optional(v.nullable(v.string())),
      pendingPath: v.optional(v.nullable(v.string())),
      qualityProfileId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      seasonFolder: v.optional(v.boolean()),
      monitored: v.optional(v.boolean()),
      monitorNewItems: v.optional(NewItemMonitorTypesSchema),
      useSceneNumbering: v.optional(v.boolean()),
      runtime: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      tvdbId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      tvRageId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      tvMazeId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      tmdbId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      firstAired: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      lastAired: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      seriesType: v.optional(SeriesTypesSchema),
      cleanTitle: v.optional(v.nullable(v.string())),
      originalTitle: v.optional(v.nullable(v.string())),
      cleanOriginalTitle: v.optional(v.nullable(v.string())),
      imdbId: v.optional(v.nullable(v.string())),
      titleSlug: v.optional(v.nullable(v.string())),
      rootFolderPath: v.optional(v.nullable(v.string())),
      folder: v.optional(v.nullable(v.string())),
      folders: v.optional(v.nullable(v.array(SeriesFolderResourceSchema))),
      certification: v.optional(v.nullable(v.string())),
      genres: v.optional(v.nullable(v.array(v.string()))),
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
      addOptions: v.optional(AddSeriesOptionsSchema),
      ratings: v.optional(RatingsSchema),
      statistics: v.optional(SeriesStatisticsResourceSchema),
      episodesChanged: v.optional(v.nullable(v.boolean())),
      languageProfileId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ deprecated: true, readOnly: true }),
        ),
      ),
    }),
  )
  .output(SeriesResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3SeriesId = os
  .route({ method: 'DELETE', path: '/api/v3/series/{id}', tags: ['Series'] })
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
      addImportListExclusion: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3SeriesEditor = os
  .route({ method: 'PUT', path: '/api/v3/series/editor', tags: ['SeriesEditor'] })
  .input(SeriesEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3SeriesEditor = os
  .route({ method: 'DELETE', path: '/api/v3/series/editor', tags: ['SeriesEditor'] })
  .input(SeriesEditorResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SeriesIdFolder = os
  .route({ method: 'GET', path: '/api/v3/series/{id}/folder', tags: ['SeriesFolder'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SeriesImport = os
  .route({ method: 'POST', path: '/api/v3/series/import', tags: ['SeriesImport'] })
  .input(v.array(SeriesResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SeriesLookup = os
  .route({ method: 'GET', path: '/api/v3/series/lookup', tags: ['SeriesLookup'] })
  .input(
    v.object({
      term: v.optional(v.string()),
      language: v.optional(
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
  .output(v.array(SeriesResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemStatus = os
  .route({ method: 'GET', path: '/api/v3/system/status', tags: ['System'] })
  .output(SystemResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemRoutes = os
  .route({ method: 'GET', path: '/api/v3/system/routes', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemRoutesDuplicate = os
  .route({ method: 'GET', path: '/api/v3/system/routes/duplicate', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemShutdown = os
  .route({ method: 'POST', path: '/api/v3/system/shutdown', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3SystemRestart = os
  .route({ method: 'POST', path: '/api/v3/system/restart', tags: ['System'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Tag = os
  .route({ method: 'GET', path: '/api/v3/tag', tags: ['Tag'] })
  .output(v.array(TagResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3Tag = os
  .route({ method: 'POST', path: '/api/v3/tag', tags: ['Tag'] })
  .input(TagResourceSchema)
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3TagId = os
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
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3TagId = os
  .route({ method: 'PUT', path: '/api/v3/tag/{id}', tags: ['Tag'] })
  .input(v.object({ id: v.string(), label: v.optional(v.nullable(v.string())) }))
  .output(TagResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3TagId = os
  .route({ method: 'DELETE', path: '/api/v3/tag/{id}', tags: ['Tag'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3TagDetail = os
  .route({ method: 'GET', path: '/api/v3/tag/detail', tags: ['TagDetails'] })
  .output(v.array(TagDetailsResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3TagDetailId = os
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
  .output(TagDetailsResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemTask = os
  .route({ method: 'GET', path: '/api/v3/system/task', tags: ['Task'] })
  .output(v.array(TaskResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3SystemTaskId = os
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
  .output(TaskResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigUiId = os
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
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3ConfigUiId = os
  .route({ method: 'PUT', path: '/api/v3/config/ui/{id}', tags: ['UiConfig'] })
  .input(
    v.object({
      id: v.string(),
      firstDayOfWeek: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      calendarWeekColumnHeader: v.optional(v.nullable(v.string())),
      shortDateFormat: v.optional(v.nullable(v.string())),
      longDateFormat: v.optional(v.nullable(v.string())),
      timeFormat: v.optional(v.nullable(v.string())),
      timeZone: v.optional(v.nullable(v.string())),
      showRelativeDates: v.optional(v.boolean()),
      enableColorImpairedMode: v.optional(v.boolean()),
      theme: v.optional(v.nullable(v.string())),
      uiLanguage: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3ConfigUi = os
  .route({ method: 'GET', path: '/api/v3/config/ui', tags: ['UiConfig'] })
  .output(UiConfigResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3Update = os
  .route({ method: 'GET', path: '/api/v3/update', tags: ['Update'] })
  .output(v.array(UpdateResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileUpdate = os
  .route({ method: 'GET', path: '/api/v3/log/file/update', tags: ['UpdateLogFile'] })
  .output(v.array(LogFileResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3LogFileUpdateFilename = os
  .route({ method: 'GET', path: '/api/v3/log/file/update/{filename}', tags: ['UpdateLogFile'] })
  .input(v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
