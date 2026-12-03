import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActivityCreateDtoSchema,
  ActivityResponseDtoSchema,
  ActivityStatisticsResponseDtoSchema,
  AdminConfigDtoSchema,
  AdminConfigSmtpDtoSchema,
  AdminOnboardingUpdateDtoSchema,
  AlbumResponseDtoSchema,
  AlbumStatisticsResponseDtoSchema,
  AlbumUserAddDtoSchema,
  AlbumUserRoleSchema,
  AlbumsAddAssetsDtoSchema,
  AlbumsAddAssetsResponseDtoSchema,
  AlbumsUpdateSchema,
  ApiKeyCreateDtoSchema,
  ApiKeyCreateResponseDtoSchema,
  ApiKeyResponseDtoSchema,
  AssetBulkDeleteDtoSchema,
  AssetBulkUpdateDtoSchema,
  AssetBulkUploadCheckDtoSchema,
  AssetBulkUploadCheckResponseDtoSchema,
  AssetCopyDtoSchema,
  AssetEditActionItemDtoSchema,
  AssetEditsResponseDtoSchema,
  AssetFaceCreateDtoSchema,
  AssetFaceResponseDtoSchema,
  AssetFaceUpdateItemSchema,
  AssetFileResponseDtoSchema,
  AssetFileTypeSchema,
  AssetIdsResponseDtoSchema,
  AssetJobsDtoSchema,
  AssetMediaResponseDtoSchema,
  AssetMediaSizeSchema,
  AssetMetadataBulkDeleteDtoSchema,
  AssetMetadataBulkResponseDtoSchema,
  AssetMetadataBulkUpsertDtoSchema,
  AssetMetadataResponseDtoSchema,
  AssetMetadataUpsertItemDtoSchema,
  AssetOcrResponseDtoSchema,
  AssetOrderBySchema,
  AssetOrderSchema,
  AssetResponseDtoSchema,
  AssetStatsResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  AuthCodeCreateDtoSchema,
  AuthCodeExchangeDtoSchema,
  AuthCodeResponseDtoSchema,
  AuthStatusResponseDtoSchema,
  AvatarUpdateSchema,
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  CalendarHeatmapResponseDtoSchema,
  CalendarHeatmapTypeSchema,
  CastUpdateSchema,
  ChangePasswordDtoSchema,
  ClusterGroupRequestResponseDtoSchema,
  CreateAlbumDtoSchema,
  CreateLibraryDtoSchema,
  CreateProfileImageResponseDtoSchema,
  DatabaseBackupDeleteDtoSchema,
  DatabaseBackupListResponseDtoSchema,
  DownloadResponseDtoSchema,
  DownloadUpdateSchema,
  DuplicateResolveDtoSchema,
  DuplicateResponseDtoSchema,
  EmailNotificationsUpdateSchema,
  EmailTemplateSchema,
  FoldersUpdateSchema,
  IntegrityReportResponseDtoSchema,
  IntegrityReportSchema,
  IntegrityReportSummaryResponseDtoSchema,
  JobCreateDtoSchema,
  LibraryResponseDtoSchema,
  LibraryStatsResponseDtoSchema,
  LicenseKeyDtoSchema,
  LoginCredentialDtoSchema,
  LoginResponseDtoSchema,
  LogoutResponseDtoSchema,
  MaintenanceAuthDtoSchema,
  MaintenanceDetectInstallResponseDtoSchema,
  MaintenanceLoginDtoSchema,
  MaintenanceStatusResponseDtoSchema,
  MapMarkerResponseDtoSchema,
  MapReverseGeocodeResponseDtoSchema,
  MemoriesUpdateSchema,
  MemoryCreateDtoSchema,
  MemoryResponseDtoSchema,
  MemorySearchOrderSchema,
  MemoryStatisticsResponseDtoSchema,
  MemoryTypeSchema,
  MergePersonDtoSchema,
  NotificationCreateDtoSchema,
  NotificationDeleteAllDtoSchema,
  NotificationDtoSchema,
  NotificationLevelSchema,
  NotificationTypeSchema,
  NotificationUpdateAllDtoSchema,
  OAuthAuthorizeResponseDtoSchema,
  OAuthCallbackDtoSchema,
  OAuthConfigDtoSchema,
  OnboardingDtoSchema,
  OnboardingResponseDtoSchema,
  PartnerCreateDtoSchema,
  PartnerDirectionSchema,
  PartnerResponseDtoSchema,
  PasskeyAuthenticationFinishDtoSchema,
  PasskeyAuthenticationOptionsDtoSchema,
  PasskeyRegistrationFinishDtoSchema,
  PasskeyRegistrationOptionsDtoSchema,
  PasskeyResponseDtoSchema,
  PeopleDeleteDtoSchema,
  PeopleResponseDtoSchema,
  PeopleUpdateDtoSchema,
  PeopleUpdateSchema,
  PeopleUsersUpsertDtoSchema,
  PermissionSchema,
  PersonCreateDtoSchema,
  PersonResponseDtoSchema,
  PersonStatisticsResponseDtoSchema,
  PersonUserRoleSchema,
  PersonUsersDeleteDtoSchema,
  PersonUsersResponseDtoSchema,
  PinCodeChangeDtoSchema,
  PinCodeResetDtoSchema,
  PinCodeSetupDtoSchema,
  PlacesResponseDtoSchema,
  PluginMethodResponseDtoSchema,
  PluginResponseDtoSchema,
  PluginTemplateResponseDtoSchema,
  PublicConfigDtoSchema,
  PurchaseUpdateSchema,
  QueueCommandSchema,
  QueueJobResponseDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
  QueueResponseLegacyDtoSchema,
  QueuesResponseLegacyDtoSchema,
  RandomSearchDtoSchema,
  RatingsUpdateSchema,
  ReactionLevelSchema,
  ReactionTypeSchema,
  RecentlyAddedUpdateSchema,
  ReverseGeocodingStateResponseDtoSchema,
  SearchExploreResponseDtoSchema,
  SearchFilterSchema,
  SearchOrderSchema,
  SearchResponseDtoSchema,
  SearchStatisticsResponseDtoSchema,
  SearchSuggestionTypeSchema,
  ServerAboutResponseDtoSchema,
  ServerApkLinksDtoSchema,
  ServerConfigDtoSchema,
  ServerFeaturesDtoSchema,
  ServerMediaTypesResponseDtoSchema,
  ServerPingResponseSchema,
  ServerStatsResponseDtoSchema,
  ServerStorageResponseDtoSchema,
  ServerVersionHistoryResponseDtoSchema,
  ServerVersionResponseDtoSchema,
  SessionCreateDtoSchema,
  SessionCreateResponseDtoSchema,
  SessionResponseDtoSchema,
  SessionUnlockDtoSchema,
  SetMaintenanceModeDtoSchema,
  SharedLinkCreateDtoSchema,
  SharedLinkResponseDtoSchema,
  SharedLinksUpdateSchema,
  SharingDirectionSchema,
  SignUpDtoSchema,
  SmartSearchDtoSchema,
  StackCreateDtoSchema,
  StackResponseDtoSchema,
  StatisticsSearchDtoSchema,
  StorageTemplateOptionsResponseDtoSchema,
  StorageTemplatePreviewDtoSchema,
  StorageTemplatePreviewResponseDtoSchema,
  SyncAckDeleteDtoSchema,
  SyncAckDtoSchema,
  SyncAckSetDtoSchema,
  SyncStreamDtoSchema,
  SystemConfigTemplateStorageOptionDtoSchema,
  TagBulkAssetsDtoSchema,
  TagBulkAssetsResponseDtoSchema,
  TagCreateDtoSchema,
  TagResponseDtoSchema,
  TagUpsertDtoSchema,
  TagsUpdateSchema,
  TemplateResponseDtoSchema,
  TestEmailResponseDtoSchema,
  TimeBucketAssetResponseDtoSchema,
  TimeBucketsResponseDtoSchema,
  TrashResponseDtoSchema,
  UserAdminCreateDtoSchema,
  UserAdminResponseDtoSchema,
  UserAvatarColorSchema,
  UserConfigDtoSchema,
  UserLicenseSchema,
  UserPreferencesResponseDtoSchema,
  UserPreferencesUpdateDtoSchema,
  UserResponseDtoSchema,
  UserUpdateMeDtoSchema,
  ValidateAccessTokenResponseDtoSchema,
  ValidateLibraryResponseDtoSchema,
  VersionCheckStateResponseDtoSchema,
  WorkflowCreateDtoSchema,
  WorkflowLogEntryDtoSchema,
  WorkflowResponseDtoSchema,
  WorkflowResultSchema,
  WorkflowShareResponseDtoSchema,
  WorkflowStepDtoSchema,
  WorkflowTriggerResponseDtoSchema,
  WorkflowTriggerSchema,
  WorkflowTypeSchema,
} from './components'

export const contract = {
  getActivities: oc
    .route({
      method: 'GET',
      path: '/activities',
      tags: ['Activities'],
      summary: 'List all activities',
      description:
        'Returns a list of activities for the selected asset or album. The activities are returned in sorted order, with the oldest activities appearing first.',
    })
    .input(
      v.object({
        albumId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        level: v.optional(ReactionLevelSchema),
        type: v.optional(ReactionTypeSchema),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(ActivityResponseDtoSchema)),
  postActivities: oc
    .route({
      method: 'POST',
      path: '/activities',
      tags: ['Activities'],
      summary: 'Create an activity',
      description: 'Create a like or a comment for an album, or an asset in an album.',
      successStatus: 201,
    })
    .input(ActivityCreateDtoSchema)
    .output(ActivityResponseDtoSchema),
  getActivitiesStatistics: oc
    .route({
      method: 'GET',
      path: '/activities/statistics',
      tags: ['Activities'],
      summary: 'Retrieve activity statistics',
      description:
        'Returns the number of likes and comments for a given album or asset in an album.',
    })
    .input(
      v.object({
        albumId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      }),
    )
    .output(ActivityStatisticsResponseDtoSchema),
  deleteActivitiesId: oc
    .route({
      method: 'DELETE',
      path: '/activities/{id}',
      tags: ['Activities'],
      summary: 'Delete an activity',
      description: 'Removes a like or comment from a given album or asset in an album.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postAdminAuthUnlinkAll: oc.route({
    method: 'POST',
    path: '/admin/auth/unlink-all',
    tags: ['Authentication (admin)'],
    summary: 'Unlink all OAuth accounts',
    description: 'Unlinks all OAuth accounts associated with user accounts in the system.',
    successStatus: 204,
  }),
  getAdminConfig: oc
    .route({
      method: 'GET',
      path: '/admin/config',
      tags: ['Config (admin)'],
      summary: 'Get the admin configuration',
      description: 'Retrieve admin configuration.',
    })
    .output(AdminConfigDtoSchema),
  putAdminConfig: oc
    .route({
      method: 'PUT',
      path: '/admin/config',
      tags: ['Config (admin)'],
      summary: 'Update the system configuration',
      description: 'Update the system configuration with a new system configuration.',
    })
    .input(AdminConfigDtoSchema)
    .output(AdminConfigDtoSchema),
  getAdminConfigDefaults: oc
    .route({
      method: 'GET',
      path: '/admin/config/defaults',
      tags: ['Config (admin)'],
      summary: 'Get the system configuration defaults',
      description: 'Retrieve the default value of every system configuration property.',
    })
    .output(AdminConfigDtoSchema),
  getAdminConfigStorageTemplate: oc
    .route({
      method: 'GET',
      path: '/admin/config/storage-template',
      tags: ['Config (admin)'],
      summary: 'Get storage template options',
      description:
        'Retrieve the storage template variables and the preset templates, each with an example path.',
    })
    .output(StorageTemplateOptionsResponseDtoSchema),
  postAdminConfigStorageTemplatePreview: oc
    .route({
      method: 'POST',
      path: '/admin/config/storage-template/preview',
      tags: ['Config (admin)'],
      summary: 'Preview a storage template',
      description: 'Render an example path from the provided storage template.',
    })
    .input(StorageTemplatePreviewDtoSchema)
    .output(StorageTemplatePreviewResponseDtoSchema),
  getAdminDatabaseBackups: oc
    .route({
      method: 'GET',
      path: '/admin/database-backups',
      tags: ['Database Backups (admin)'],
      summary: 'List database backups',
      description: 'Get the list of the successful and failed backups',
    })
    .output(DatabaseBackupListResponseDtoSchema),
  deleteAdminDatabaseBackups: oc
    .route({
      method: 'DELETE',
      path: '/admin/database-backups',
      tags: ['Database Backups (admin)'],
      summary: 'Delete database backup',
      description: 'Delete a backup by its filename',
    })
    .input(DatabaseBackupDeleteDtoSchema),
  postAdminDatabaseBackupsStartRestore: oc.route({
    method: 'POST',
    path: '/admin/database-backups/start-restore',
    tags: ['Database Backups (admin)'],
    summary: 'Start database backup restore flow',
    description:
      'Put Immich into maintenance mode to restore a backup (Immich must not be configured)',
    successStatus: 201,
  }),
  postAdminDatabaseBackupsUpload: oc.route({
    method: 'POST',
    path: '/admin/database-backups/upload',
    tags: ['Database Backups (admin)'],
    summary: 'Upload database backup',
    description: 'Uploads .sql/.sql.gz file to restore backup from',
    successStatus: 201,
  }),
  getAdminDatabaseBackupsFilename: oc
    .route({
      method: 'GET',
      path: '/admin/database-backups/{filename}',
      tags: ['Database Backups (admin)'],
      summary: 'Download database backup',
      description: 'Downloads the database backup file',
    })
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]+$/)) })),
  getAdminIntegrityReport: oc
    .route({
      method: 'GET',
      path: '/admin/integrity/report',
      tags: ['Maintenance (admin)'],
      summary: 'Get integrity report by type',
      description: 'Get all flagged items by integrity report type',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(9007199254740991),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        type: IntegrityReportSchema,
      }),
    )
    .output(IntegrityReportResponseDtoSchema),
  deleteAdminIntegrityReportId: oc
    .route({
      method: 'DELETE',
      path: '/admin/integrity/report/{id}',
      tags: ['Maintenance (admin)'],
      summary: 'Delete integrity report item',
      description:
        'Delete a given report item and perform corresponding deletion (e.g. trash asset, delete file)',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getAdminIntegrityReportIdFile: oc
    .route({
      method: 'GET',
      path: '/admin/integrity/report/{id}/file',
      tags: ['Maintenance (admin)'],
      summary: 'Download flagged file',
      description: 'Download the untracked/broken file if one exists',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getAdminIntegrityReportTypeCsv: oc
    .route({
      method: 'GET',
      path: '/admin/integrity/report/{type}/csv',
      tags: ['Maintenance (admin)'],
      summary: 'Export integrity report by type as CSV',
      description: 'Get all integrity report entries for a given type as a CSV',
    })
    .input(v.object({ type: IntegrityReportSchema })),
  getAdminIntegritySummary: oc
    .route({
      method: 'GET',
      path: '/admin/integrity/summary',
      tags: ['Maintenance (admin)'],
      summary: 'Get integrity report summary',
      description: 'Get a count of the items flagged in each integrity report',
    })
    .output(IntegrityReportSummaryResponseDtoSchema),
  postAdminMaintenance: oc
    .route({
      method: 'POST',
      path: '/admin/maintenance',
      tags: ['Maintenance (admin)'],
      summary: 'Set maintenance mode',
      description: 'Put Immich into or take it out of maintenance mode',
      successStatus: 201,
    })
    .input(SetMaintenanceModeDtoSchema),
  getAdminMaintenanceDetectInstall: oc
    .route({
      method: 'GET',
      path: '/admin/maintenance/detect-install',
      tags: ['Maintenance (admin)'],
      summary: 'Detect existing install',
      description: 'Collect integrity checks and other heuristics about local data.',
    })
    .output(MaintenanceDetectInstallResponseDtoSchema),
  postAdminMaintenanceLogin: oc
    .route({
      method: 'POST',
      path: '/admin/maintenance/login',
      tags: ['Maintenance (admin)'],
      summary: 'Log into maintenance mode',
      description:
        'Login with maintenance token or cookie to receive current information and perform further actions.',
      successStatus: 201,
    })
    .input(MaintenanceLoginDtoSchema)
    .output(MaintenanceAuthDtoSchema),
  getAdminMaintenanceStatus: oc
    .route({
      method: 'GET',
      path: '/admin/maintenance/status',
      tags: ['Maintenance (admin)'],
      summary: 'Get maintenance mode status',
      description: 'Fetch information about the currently running maintenance action.',
    })
    .output(MaintenanceStatusResponseDtoSchema),
  postAdminNotifications: oc
    .route({
      method: 'POST',
      path: '/admin/notifications',
      tags: ['Notifications (admin)'],
      summary: 'Create a notification',
      description: 'Create a new notification for a specific user.',
      successStatus: 201,
    })
    .input(NotificationCreateDtoSchema)
    .output(NotificationDtoSchema),
  postAdminNotificationsTemplatesName: oc
    .route({
      method: 'POST',
      path: '/admin/notifications/templates/{name}',
      tags: ['Notifications (admin)', 'Deprecated'],
      summary: 'Render email template',
      description: 'Retrieve a preview of the provided email template.',
      deprecated: true,
    })
    .input(
      v.object({ name: v.string(), template: v.pipe(v.string(), v.description('Template name')) }),
    )
    .output(TemplateResponseDtoSchema),
  postAdminNotificationsTemplatesNamePreview: oc
    .route({
      method: 'POST',
      path: '/admin/notifications/templates/{name}/preview',
      tags: ['Notifications (admin)'],
      summary: 'Preview email template',
      description: 'Render the provided email template as an HTML document.',
    })
    .input(
      v.object({
        name: EmailTemplateSchema,
        template: v.pipe(v.string(), v.description('Template name')),
      }),
    ),
  postAdminNotificationsTestEmail: oc
    .route({
      method: 'POST',
      path: '/admin/notifications/test-email',
      tags: ['Notifications (admin)'],
      summary: 'Send test email',
      description: 'Send a test email using the provided SMTP configuration.',
    })
    .input(AdminConfigSmtpDtoSchema)
    .output(TestEmailResponseDtoSchema),
  getAdminUsers: oc
    .route({
      method: 'GET',
      path: '/admin/users',
      tags: ['Users (admin)'],
      summary: 'Search users',
      description: 'Search for users.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        withDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(UserAdminResponseDtoSchema)),
  postAdminUsers: oc
    .route({
      method: 'POST',
      path: '/admin/users',
      tags: ['Users (admin)'],
      summary: 'Create a user',
      description: 'Create a new user.',
      successStatus: 201,
    })
    .input(UserAdminCreateDtoSchema)
    .output(UserAdminResponseDtoSchema),
  getAdminUsersId: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}',
      tags: ['Users (admin)'],
      summary: 'Retrieve a user',
      description: 'Retrieve  a specific user by their ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(UserAdminResponseDtoSchema),
  putAdminUsersId: oc
    .route({
      method: 'PUT',
      path: '/admin/users/{id}',
      tags: ['Users (admin)'],
      summary: 'Update a user',
      description: 'Update an existing user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        avatarColor: v.optional(v.union([UserAvatarColorSchema, v.null()])),
        email: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.email(),
              v.regex(
                /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
              ),
            ),
            v.description('User email'),
          ),
        ),
        isAdmin: v.optional(v.pipe(v.boolean(), v.description('Grant admin privileges'))),
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('User name'))),
        password: v.optional(v.pipe(v.string(), v.description('User password'))),
        pinCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d{6}$/))),
            v.description('PIN code'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        quotaSizeInBytes: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
            ),
            v.description('Storage quota in bytes'),
          ),
        ),
        shouldChangePassword: v.optional(
          v.pipe(v.boolean(), v.description('Require password change on next login')),
        ),
        storageLabel: v.optional(v.pipe(v.nullable(v.string()), v.description('Storage label'))),
      }),
    )
    .output(UserAdminResponseDtoSchema),
  deleteAdminUsersId: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/{id}',
      tags: ['Users (admin)'],
      summary: 'Delete a user',
      description: 'Delete a user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        force: v.optional(
          v.pipe(v.boolean(), v.description('Force delete even if user has assets')),
        ),
      }),
    )
    .output(UserAdminResponseDtoSchema),
  getAdminUsersIdCalendarHeatmap: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}/calendar-heatmap',
      tags: ['Users (admin)'],
      summary: 'Retrieve calendar heatmap activity',
      description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        type: v.optional(v.optional(CalendarHeatmapTypeSchema, 'Upload')),
      }),
    )
    .output(CalendarHeatmapResponseDtoSchema),
  getAdminUsersIdPreferences: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}/preferences',
      tags: ['Users (admin)'],
      summary: 'Retrieve user preferences',
      description: 'Retrieve the preferences of a specific user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(UserPreferencesResponseDtoSchema),
  putAdminUsersIdPreferences: oc
    .route({
      method: 'PUT',
      path: '/admin/users/{id}/preferences',
      tags: ['Users (admin)'],
      summary: 'Update user preferences',
      description: 'Update the preferences of a specific user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        albums: v.optional(AlbumsUpdateSchema),
        avatar: v.optional(AvatarUpdateSchema),
        cast: v.optional(CastUpdateSchema),
        download: v.optional(DownloadUpdateSchema),
        emailNotifications: v.optional(EmailNotificationsUpdateSchema),
        folders: v.optional(FoldersUpdateSchema),
        memories: v.optional(MemoriesUpdateSchema),
        people: v.optional(PeopleUpdateSchema),
        purchase: v.optional(PurchaseUpdateSchema),
        ratings: v.optional(RatingsUpdateSchema),
        recentlyAdded: v.optional(RecentlyAddedUpdateSchema),
        sharedLinks: v.optional(SharedLinksUpdateSchema),
        tags: v.optional(TagsUpdateSchema),
      }),
    )
    .output(UserPreferencesResponseDtoSchema),
  postAdminUsersIdRestore: oc
    .route({
      method: 'POST',
      path: '/admin/users/{id}/restore',
      tags: ['Users (admin)'],
      summary: 'Restore a deleted user',
      description: 'Restore a previously deleted user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(UserAdminResponseDtoSchema),
  getAdminUsersIdSessions: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}/sessions',
      tags: ['Users (admin)'],
      summary: 'Retrieve user sessions',
      description: 'Retrieve all sessions for a specific user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(SessionResponseDtoSchema)),
  getAdminUsersIdStatistics: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}/statistics',
      tags: ['Users (admin)'],
      summary: 'Retrieve user statistics',
      description: 'Retrieve asset statistics for a specific user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isTrashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        visibility: v.optional(AssetVisibilitySchema),
      }),
    )
    .output(AssetStatsResponseDtoSchema),
  getAlbums: oc
    .route({
      method: 'GET',
      path: '/albums',
      tags: ['Albums'],
      summary: 'List all albums',
      description: 'Retrieve a list of albums available to the authenticated user.',
    })
    .input(
      v.object({
        assetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        isOwned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isShared: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(v.array(AlbumResponseDtoSchema)),
  postAlbums: oc
    .route({
      method: 'POST',
      path: '/albums',
      tags: ['Albums'],
      summary: 'Create an album',
      description:
        'Create a new album. The album can also be created with initial users and assets.',
      successStatus: 201,
    })
    .input(CreateAlbumDtoSchema)
    .output(AlbumResponseDtoSchema),
  putAlbumsAssets: oc
    .route({
      method: 'PUT',
      path: '/albums/assets',
      tags: ['Albums'],
      summary: 'Add assets to albums',
      description: 'Send a list of asset IDs and album IDs to add each asset to each album.',
    })
    .input(AlbumsAddAssetsDtoSchema)
    .output(AlbumsAddAssetsResponseDtoSchema),
  getAlbumsStatistics: oc
    .route({
      method: 'GET',
      path: '/albums/statistics',
      tags: ['Albums'],
      summary: 'Retrieve album statistics',
      description: 'Returns statistics about the albums available to the authenticated user.',
    })
    .output(AlbumStatisticsResponseDtoSchema),
  getAlbumsId: oc
    .route({
      method: 'GET',
      path: '/albums/{id}',
      tags: ['Albums'],
      summary: 'Retrieve an album',
      description: 'Retrieve information about a specific album by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    )
    .output(AlbumResponseDtoSchema),
  deleteAlbumsId: oc
    .route({
      method: 'DELETE',
      path: '/albums/{id}',
      tags: ['Albums'],
      summary: 'Delete an album',
      description:
        'Delete a specific album by its ID. Note the album is initially trashed and then immediately scheduled for deletion, but relies on a background job to complete the process.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  patchAlbumsId: oc
    .route({
      method: 'PATCH',
      path: '/albums/{id}',
      tags: ['Albums'],
      summary: 'Update an album',
      description:
        'Update the information of a specific album by its ID. This endpoint can be used to update the album name, description, sort order, etc. However, it is not used to add or remove assets or users from the album.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        albumName: v.optional(v.pipe(v.string(), v.description('Album name'))),
        albumThumbnailAssetId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
            v.description('Album thumbnail asset ID'),
          ),
        ),
        description: v.optional(v.pipe(v.nullable(v.string()), v.description('Album description'))),
        isActivityEnabled: v.optional(v.pipe(v.boolean(), v.description('Enable activity feed'))),
        order: v.optional(AssetOrderSchema),
      }),
    )
    .output(AlbumResponseDtoSchema),
  putAlbumsIdAssets: oc
    .route({
      method: 'PUT',
      path: '/albums/{id}/assets',
      tags: ['Albums'],
      summary: 'Add assets to an album',
      description: 'Add multiple assets to a specific album by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('IDs to process'),
        ),
      }),
    )
    .output(v.array(BulkIdResponseDtoSchema)),
  deleteAlbumsIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/albums/{id}/assets',
      tags: ['Albums'],
      summary: 'Remove assets from an album',
      description: 'Remove multiple assets from a specific album by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('IDs to process'),
        ),
      }),
    )
    .output(v.array(BulkIdResponseDtoSchema)),
  getAlbumsIdMapMarkers: oc
    .route({
      method: 'GET',
      path: '/albums/{id}/map-markers',
      tags: ['Albums'],
      summary: 'Retrieve album map markers',
      description: 'Retrieve map marker information for a specific album by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    )
    .output(v.array(MapMarkerResponseDtoSchema)),
  putAlbumsIdUserUserId: oc
    .route({
      method: 'PUT',
      path: '/albums/{id}/user/{userId}',
      tags: ['Albums'],
      summary: 'Update user role',
      description: 'Change the role for a specific user in a specific album.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        userId: v.string(),
        role: AlbumUserRoleSchema,
      }),
    ),
  deleteAlbumsIdUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/albums/{id}/user/{userId}',
      tags: ['Albums'],
      summary: 'Remove user from album',
      description: 'Remove a user from an album. Use an ID of "me" to leave a shared album.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        userId: v.string(),
      }),
    ),
  putAlbumsIdUsers: oc
    .route({
      method: 'PUT',
      path: '/albums/{id}/users',
      tags: ['Albums'],
      summary: 'Share album with users',
      description:
        'Share an album with multiple users. Each user can be given a specific role in the album.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        albumUsers: v.pipe(
          v.pipe(v.array(AlbumUserAddDtoSchema), v.minLength(1)),
          v.description('Album users to add'),
        ),
      }),
    )
    .output(AlbumResponseDtoSchema),
  getApiKeys: oc
    .route({
      method: 'GET',
      path: '/api-keys',
      tags: ['API keys'],
      summary: 'List all API keys',
      description: 'Retrieve all API keys of the current user.',
    })
    .output(v.array(ApiKeyResponseDtoSchema)),
  postApiKeys: oc
    .route({
      method: 'POST',
      path: '/api-keys',
      tags: ['API keys'],
      summary: 'Create an API key',
      description: 'Creates a new API key. It will be limited to the permissions specified.',
      successStatus: 201,
    })
    .input(ApiKeyCreateDtoSchema)
    .output(ApiKeyCreateResponseDtoSchema),
  getApiKeysMe: oc
    .route({
      method: 'GET',
      path: '/api-keys/me',
      tags: ['API keys'],
      summary: 'Retrieve the current API key',
      description: 'Retrieve the API key that is used to access this endpoint.',
    })
    .output(ApiKeyResponseDtoSchema),
  getApiKeysId: oc
    .route({
      method: 'GET',
      path: '/api-keys/{id}',
      tags: ['API keys'],
      summary: 'Retrieve an API key',
      description: 'Retrieve an API key by its ID. The current user must own this API key.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ApiKeyResponseDtoSchema),
  putApiKeysId: oc
    .route({
      method: 'PUT',
      path: '/api-keys/{id}',
      tags: ['API keys'],
      summary: 'Update an API key',
      description:
        'Updates the name and permissions of an API key by its ID. The current user must own this API key.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('API key name'))),
        permissions: v.optional(
          v.pipe(
            v.pipe(v.array(PermissionSchema), v.minLength(1)),
            v.description('List of permissions'),
          ),
        ),
      }),
    )
    .output(ApiKeyResponseDtoSchema),
  deleteApiKeysId: oc
    .route({
      method: 'DELETE',
      path: '/api-keys/{id}',
      tags: ['API keys'],
      summary: 'Delete an API key',
      description:
        'Deletes an API key identified by its ID. The current user must own this API key.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postApiKeysIdRotate: oc
    .route({
      method: 'POST',
      path: '/api-keys/{id}/rotate',
      tags: ['API keys'],
      summary: 'Rotate an API key',
      description:
        'Generates a new secret for an API key, immediately invalidating the previous one. The current user must own this API key.',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ApiKeyCreateResponseDtoSchema),
  getAssetFiles: oc
    .route({
      method: 'GET',
      path: '/asset-files',
      tags: ['Asset files'],
      summary: 'Search asset files',
      description: 'Returns all matching asset files.',
    })
    .input(
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        isEdited: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isProgressive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isTransparent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        type: v.optional(AssetFileTypeSchema),
      }),
    )
    .output(v.array(AssetFileResponseDtoSchema)),
  getAssetFilesId: oc
    .route({
      method: 'GET',
      path: '/asset-files/{id}',
      tags: ['Asset files'],
      summary: 'Retrieve an asset file',
      description: 'Returns metadata about a specific asset file.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(AssetFileResponseDtoSchema),
  deleteAssetFilesId: oc
    .route({
      method: 'DELETE',
      path: '/asset-files/{id}',
      tags: ['Asset files'],
      summary: 'Delete an asset file',
      description: 'Delete a file and remove it from the database.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getAssetFilesIdDownload: oc
    .route({
      method: 'GET',
      path: '/asset-files/{id}/download',
      tags: ['Asset files'],
      summary: 'Download an asset file',
      description: 'Serve the contents of a specific asset file.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postAssets: oc
    .route({
      method: 'POST',
      path: '/assets',
      tags: ['Assets'],
      summary: 'Upload asset',
      description: 'Uploads a new asset to the server.',
      successDescription: 'Asset is a duplicate',
    })
    .input(v.object({ key: v.optional(v.string()), slug: v.optional(v.string()) }))
    .output(AssetMediaResponseDtoSchema),
  putAssets: oc
    .route({
      method: 'PUT',
      path: '/assets',
      tags: ['Assets'],
      summary: 'Update assets',
      description: 'Updates multiple assets at the same time.',
      successStatus: 204,
    })
    .input(AssetBulkUpdateDtoSchema),
  deleteAssets: oc
    .route({
      method: 'DELETE',
      path: '/assets',
      tags: ['Assets'],
      summary: 'Delete assets',
      description: 'Deletes multiple assets at the same time.',
      successStatus: 204,
    })
    .input(AssetBulkDeleteDtoSchema),
  postAssetsBulkUploadCheck: oc
    .route({
      method: 'POST',
      path: '/assets/bulk-upload-check',
      tags: ['Assets'],
      summary: 'Check bulk upload',
      description:
        'Determine which assets have already been uploaded to the server based on their SHA1 checksums.',
    })
    .input(AssetBulkUploadCheckDtoSchema)
    .output(AssetBulkUploadCheckResponseDtoSchema),
  putAssetsCopy: oc
    .route({
      method: 'PUT',
      path: '/assets/copy',
      tags: ['Assets'],
      summary: 'Copy asset',
      description: 'Copy asset information like albums, tags, etc. from one asset to another.',
      successStatus: 204,
    })
    .input(AssetCopyDtoSchema),
  postAssetsJobs: oc
    .route({
      method: 'POST',
      path: '/assets/jobs',
      tags: ['Assets'],
      summary: 'Run an asset job',
      description: 'Run a specific job on a set of assets.',
      successStatus: 204,
    })
    .input(AssetJobsDtoSchema),
  putAssetsMetadata: oc
    .route({
      method: 'PUT',
      path: '/assets/metadata',
      tags: ['Assets'],
      summary: 'Upsert asset metadata',
      description: 'Upsert metadata key-value pairs for multiple assets.',
    })
    .input(AssetMetadataBulkUpsertDtoSchema)
    .output(v.array(AssetMetadataBulkResponseDtoSchema)),
  deleteAssetsMetadata: oc
    .route({
      method: 'DELETE',
      path: '/assets/metadata',
      tags: ['Assets'],
      summary: 'Delete asset metadata',
      description: 'Delete metadata key-value pairs for multiple assets.',
      successStatus: 204,
    })
    .input(AssetMetadataBulkDeleteDtoSchema),
  getAssetsStatistics: oc
    .route({
      method: 'GET',
      path: '/assets/statistics',
      tags: ['Assets'],
      summary: 'Get asset statistics',
      description: 'Retrieve various statistics about the assets owned by the authenticated user.',
    })
    .input(
      v.object({
        isFavorite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isTrashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        visibility: v.optional(AssetVisibilitySchema),
      }),
    )
    .output(AssetStatsResponseDtoSchema),
  getAssetsId: oc
    .route({
      method: 'GET',
      path: '/assets/{id}',
      tags: ['Assets'],
      summary: 'Retrieve an asset',
      description: 'Retrieve detailed information about a specific asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    )
    .output(AssetResponseDtoSchema),
  putAssetsId: oc
    .route({
      method: 'PUT',
      path: '/assets/{id}',
      tags: ['Assets'],
      summary: 'Update an asset',
      description: 'Update information of a specific asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        dateTimeOriginal: v.optional(v.pipe(v.string(), v.description('Original date and time'))),
        description: v.optional(v.pipe(v.nullable(v.string()), v.description('Asset description'))),
        isFavorite: v.optional(v.pipe(v.boolean(), v.description('Mark as favorite'))),
        latitude: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
            v.description('Latitude coordinate'),
          ),
        ),
        livePhotoVideoId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
            v.description('Live photo video ID'),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
            v.description('Longitude coordinate'),
          ),
        ),
        rating: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(5))),
            v.description('Rating in range [1-5] (starred), -1 (rejected), or null (unrated)'),
          ),
        ),
        visibility: v.optional(AssetVisibilitySchema),
      }),
    )
    .output(AssetResponseDtoSchema),
  getAssetsIdEdits: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/edits',
      tags: ['Assets'],
      summary: 'Retrieve edits for an existing asset',
      description:
        'Retrieve a series of edit actions (crop, rotate, mirror) associated with the specified asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(AssetEditsResponseDtoSchema),
  putAssetsIdEdits: oc
    .route({
      method: 'PUT',
      path: '/assets/{id}/edits',
      tags: ['Assets'],
      summary: 'Apply edits to an existing asset',
      description: 'Apply a series of edit actions (crop, rotate, mirror) to the specified asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        edits: v.pipe(
          v.pipe(v.array(AssetEditActionItemDtoSchema), v.minLength(1)),
          v.description('List of edit actions to apply (crop, rotate, or mirror)'),
        ),
      }),
    )
    .output(AssetEditsResponseDtoSchema),
  deleteAssetsIdEdits: oc
    .route({
      method: 'DELETE',
      path: '/assets/{id}/edits',
      tags: ['Assets'],
      summary: 'Remove edits from an existing asset',
      description:
        'Removes all edit actions (crop, rotate, mirror) associated with the specified asset.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getAssetsIdMetadata: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/metadata',
      tags: ['Assets'],
      summary: 'Get asset metadata',
      description: 'Retrieve all metadata key-value pairs associated with the specified asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(AssetMetadataResponseDtoSchema)),
  putAssetsIdMetadata: oc
    .route({
      method: 'PUT',
      path: '/assets/{id}/metadata',
      tags: ['Assets'],
      summary: 'Update asset metadata',
      description: 'Update or add metadata key-value pairs for the specified asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        items: v.pipe(
          v.array(AssetMetadataUpsertItemDtoSchema),
          v.description('Metadata items to upsert'),
        ),
      }),
    )
    .output(v.array(AssetMetadataResponseDtoSchema)),
  getAssetsIdMetadataKey: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/metadata/{key}',
      tags: ['Assets'],
      summary: 'Retrieve asset metadata by key',
      description:
        'Retrieve the value of a specific metadata key associated with the specified asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        key: v.string(),
      }),
    )
    .output(AssetMetadataResponseDtoSchema),
  deleteAssetsIdMetadataKey: oc
    .route({
      method: 'DELETE',
      path: '/assets/{id}/metadata/{key}',
      tags: ['Assets'],
      summary: 'Delete asset metadata by key',
      description: 'Delete a specific metadata key-value pair associated with the specified asset.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        key: v.string(),
      }),
    ),
  getAssetsIdOcr: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/ocr',
      tags: ['Assets'],
      summary: 'Retrieve asset OCR data',
      description:
        'Retrieve all OCR (Optical Character Recognition) data associated with the specified asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(AssetOcrResponseDtoSchema)),
  getAssetsIdOriginal: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/original',
      tags: ['Assets'],
      summary: 'Download original asset',
      description: 'Downloads the original file of the specified asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        edited: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    ),
  getAssetsIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/thumbnail',
      tags: ['Assets'],
      summary: 'View asset thumbnail',
      description:
        'Retrieve the thumbnail image for the specified asset. Viewing the fullsize thumbnail might redirect to downloadAsset, which requires a different permission.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        edited: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        key: v.optional(v.string()),
        size: v.optional(AssetMediaSizeSchema),
        slug: v.optional(v.string()),
      }),
    ),
  getAssetsIdVideoPlayback: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/video/playback',
      tags: ['Assets'],
      summary: 'Play asset video',
      description:
        'Streams the video file for the specified asset. This endpoint also supports byte range requests.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    ),
  getAssetsIdVideoStreamMainM3u8: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/video/stream/main.m3u8',
      tags: ['Assets'],
      summary: 'Get HLS main playlist',
      description: 'Returns an HLS main playlist with all available variants for the asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    ),
  deleteAssetsIdVideoStreamSessionId: oc
    .route({
      method: 'DELETE',
      path: '/assets/{id}/video/stream/{sessionId}',
      tags: ['Assets'],
      summary: 'End HLS streaming session',
      description: 'Releases server resources for the streaming session.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        sessionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    ),
  getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/video/stream/{sessionId}/{variantIndex}/playlist.m3u8',
      tags: ['Assets'],
      summary: 'Get HLS media playlist',
      description: 'Returns an HLS media playlist for one variant of the streaming session.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        sessionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        variantIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9007199254740991),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    ),
  getAssetsIdVideoStreamSessionIdVariantIndexFilename: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/video/stream/{sessionId}/{variantIndex}/{filename}',
      tags: ['Assets'],
      summary: 'Get HLS segment or init file',
      description: 'Streams an HLS init segment (init.mp4) or media segment (seg_N.m4s).',
    })
    .input(
      v.object({
        filename: v.pipe(v.string(), v.regex(/^(init\.mp4|seg_\d+\.m4s)$/)),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        sessionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        variantIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9007199254740991),
        ),
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
      }),
    ),
  postAuthAdminSignUp: oc
    .route({
      method: 'POST',
      path: '/auth/admin-sign-up',
      tags: ['Authentication'],
      summary: 'Register admin',
      description: 'Create the first admin user in the system.',
      successStatus: 201,
    })
    .input(SignUpDtoSchema)
    .output(UserAdminResponseDtoSchema),
  postAuthChangePassword: oc
    .route({
      method: 'POST',
      path: '/auth/change-password',
      tags: ['Authentication'],
      summary: 'Change password',
      description: 'Change the password of the current user.',
    })
    .input(ChangePasswordDtoSchema)
    .output(UserAdminResponseDtoSchema),
  postAuthCode: oc
    .route({
      method: 'POST',
      path: '/auth/code',
      tags: ['Authentication'],
      summary: 'Create app login code',
      description: 'Create a one-time code that the mobile app exchanges for a session.',
      successStatus: 201,
    })
    .input(AuthCodeCreateDtoSchema)
    .output(AuthCodeResponseDtoSchema),
  postAuthExchange: oc
    .route({
      method: 'POST',
      path: '/auth/exchange',
      tags: ['Authentication'],
      summary: 'Exchange app login code',
      description: 'Exchange a one-time code and its code verifier for a session.',
      successStatus: 201,
    })
    .input(AuthCodeExchangeDtoSchema)
    .output(LoginResponseDtoSchema),
  postAuthLogin: oc
    .route({
      method: 'POST',
      path: '/auth/login',
      tags: ['Authentication'],
      summary: 'Login',
      description: 'Login with username and password and receive a session token.',
      successStatus: 201,
    })
    .input(LoginCredentialDtoSchema)
    .output(LoginResponseDtoSchema),
  postAuthLogout: oc
    .route({
      method: 'POST',
      path: '/auth/logout',
      tags: ['Authentication'],
      summary: 'Logout',
      description: 'Logout the current user and invalidate the session token.',
    })
    .output(LogoutResponseDtoSchema),
  postAuthPinCode: oc
    .route({
      method: 'POST',
      path: '/auth/pin-code',
      tags: ['Authentication'],
      summary: 'Setup pin code',
      description: 'Setup a new pin code for the current user.',
      successStatus: 204,
    })
    .input(PinCodeSetupDtoSchema),
  putAuthPinCode: oc
    .route({
      method: 'PUT',
      path: '/auth/pin-code',
      tags: ['Authentication'],
      summary: 'Change pin code',
      description: 'Change the pin code for the current user.',
      successStatus: 204,
    })
    .input(PinCodeChangeDtoSchema),
  deleteAuthPinCode: oc
    .route({
      method: 'DELETE',
      path: '/auth/pin-code',
      tags: ['Authentication'],
      summary: 'Reset pin code',
      description: 'Reset the pin code for the current user by providing the account password',
      successStatus: 204,
    })
    .input(PinCodeResetDtoSchema),
  postAuthSessionLock: oc.route({
    method: 'POST',
    path: '/auth/session/lock',
    tags: ['Authentication'],
    summary: 'Lock auth session',
    description: 'Remove elevated access to locked assets from the current session.',
    successStatus: 204,
  }),
  postAuthSessionUnlock: oc
    .route({
      method: 'POST',
      path: '/auth/session/unlock',
      tags: ['Authentication'],
      summary: 'Unlock auth session',
      description:
        'Temporarily grant the session elevated access to locked assets by providing the correct PIN code.',
      successStatus: 204,
    })
    .input(SessionUnlockDtoSchema),
  getAuthStatus: oc
    .route({
      method: 'GET',
      path: '/auth/status',
      tags: ['Authentication'],
      summary: 'Retrieve auth status',
      description:
        'Get information about the current session, including whether the user has a password, and if the session can access locked assets.',
    })
    .output(AuthStatusResponseDtoSchema),
  postAuthValidateToken: oc
    .route({
      method: 'POST',
      path: '/auth/validateToken',
      tags: ['Authentication'],
      summary: 'Validate access token',
      description: 'Validate the current authorization method is still valid.',
    })
    .output(ValidateAccessTokenResponseDtoSchema),
  getClusterGroupsRequests: oc
    .route({
      method: 'GET',
      path: '/cluster-groups/requests',
      tags: ['Cluster groups'],
      summary: 'Retrieve cluster group requests',
      description: 'Retrieve the pending requests for the current user to join a cluster group.',
    })
    .output(v.array(ClusterGroupRequestResponseDtoSchema)),
  deleteClusterGroupsRequestsId: oc
    .route({
      method: 'DELETE',
      path: '/cluster-groups/requests/{id}',
      tags: ['Cluster groups'],
      summary: 'Decline a cluster group request',
      description: 'Delete a pending request to join a cluster group.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postClusterGroupsRequestsIdAccept: oc
    .route({
      method: 'POST',
      path: '/cluster-groups/requests/{id}/accept',
      tags: ['Cluster groups'],
      summary: 'Accept a cluster group request',
      description: 'Join the cluster group the request was created for.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postClusterGroupsIdLeave: oc
    .route({
      method: 'POST',
      path: '/cluster-groups/{id}/leave',
      tags: ['Cluster groups'],
      summary: 'Leave a cluster group',
      description: 'Move the current user into a new cluster group of their own.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postClusterGroupsIdRegeneratePeople: oc
    .route({
      method: 'POST',
      path: '/cluster-groups/{id}/regenerate-people',
      tags: ['Cluster groups'],
      summary: 'Regenerate people of users in cluster group',
      description: 'Forcefully re-run facial recognition for all faces of users in this group.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getClusterGroupsIdRequests: oc
    .route({
      method: 'GET',
      path: '/cluster-groups/{id}/requests',
      tags: ['Cluster groups'],
      summary: 'Retrieve the requests sent by a cluster group',
      description: 'Retrieve the pending requests for other users to join the cluster group.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(ClusterGroupRequestResponseDtoSchema)),
  putClusterGroupsIdRequests: oc
    .route({
      method: 'PUT',
      path: '/cluster-groups/{id}/requests',
      tags: ['Cluster groups'],
      summary: 'Create a cluster group request',
      description: 'Ask another user to join the cluster group of the current user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          v.description('User to invite into the cluster group'),
        ),
      }),
    )
    .output(ClusterGroupRequestResponseDtoSchema),
  getClusterGroupsIdUsers: oc
    .route({
      method: 'GET',
      path: '/cluster-groups/{id}/users',
      tags: ['Cluster groups'],
      summary: 'Retrieve the users of a cluster group',
      description: 'Retrieve the users that are a member of the cluster group.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(UserResponseDtoSchema)),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Config (user)'],
      summary: 'Get the configuration with user visibility',
      description:
        'Retrieve the system configuration properties that are visible to logged in users.',
    })
    .output(UserConfigDtoSchema),
  getConfigDefaults: oc
    .route({
      method: 'GET',
      path: '/config/defaults',
      tags: ['Config (user)'],
      summary: 'Get the default configuration with user visibility',
      description:
        'Retrieve the default value of the configuration properties that are visible to logged in users.',
    })
    .output(UserConfigDtoSchema),
  postDownloadArchive: oc
    .route({
      method: 'POST',
      path: '/download/archive',
      tags: ['Download'],
      summary: 'Download asset archive',
      description:
        'Download a ZIP archive containing the specified assets. The assets must have been previously requested via the "getDownloadInfo" endpoint.',
    })
    .input(
      v.object({
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
        archiveName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the archive to download, without extension'),
          ),
        ),
        assetIds: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('Asset IDs'),
        ),
        edited: v.optional(
          v.pipe(v.boolean(), v.description('Download edited asset if available')),
        ),
      }),
    ),
  postDownloadInfo: oc
    .route({
      method: 'POST',
      path: '/download/info',
      tags: ['Download'],
      summary: 'Retrieve download information',
      description:
        'Retrieve information about how to request a download for the specified assets or album. The response includes groups of assets that can be downloaded together.',
      successStatus: 201,
    })
    .input(
      v.object({
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
        albumId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
            v.description('Album ID to download'),
          ),
        ),
        archiveSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
            v.description('Archive size limit in bytes'),
          ),
        ),
        assetIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
            v.description('Asset IDs to download'),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
            v.description('User ID to download assets from'),
          ),
        ),
      }),
    )
    .output(DownloadResponseDtoSchema),
  getDuplicates: oc
    .route({
      method: 'GET',
      path: '/duplicates',
      tags: ['Duplicates'],
      summary: 'Retrieve duplicates',
      description: 'Retrieve a list of duplicate assets available to the authenticated user.',
    })
    .output(v.array(DuplicateResponseDtoSchema)),
  deleteDuplicates: oc
    .route({
      method: 'DELETE',
      path: '/duplicates',
      tags: ['Duplicates'],
      summary: 'Delete duplicates',
      description: 'Delete multiple duplicate assets specified by their IDs.',
      successStatus: 204,
    })
    .input(BulkIdsDtoSchema),
  postDuplicatesResolve: oc
    .route({
      method: 'POST',
      path: '/duplicates/resolve',
      tags: ['Duplicates'],
      summary: 'Resolve duplicate groups',
      description:
        'Resolve duplicate groups by synchronizing metadata across assets and deleting/trashing duplicates.',
    })
    .input(DuplicateResolveDtoSchema)
    .output(v.array(BulkIdResponseDtoSchema)),
  deleteDuplicatesId: oc
    .route({
      method: 'DELETE',
      path: '/duplicates/{id}',
      tags: ['Duplicates'],
      summary: 'Dismiss a duplicate group',
      description:
        'Dismiss a duplicate group by its ID, unlinking all assets in the group without deleting them.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getFaces: oc
    .route({
      method: 'GET',
      path: '/faces',
      tags: ['Faces'],
      summary: 'Retrieve faces for asset',
      description: 'Retrieve all faces belonging to an asset.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(AssetFaceResponseDtoSchema)),
  postFaces: oc
    .route({
      method: 'POST',
      path: '/faces',
      tags: ['Faces'],
      summary: 'Create a face',
      description:
        'Create a new face that has not been discovered by facial recognition. The content of the bounding box is considered a face.',
      successStatus: 201,
    })
    .input(AssetFaceCreateDtoSchema),
  putFacesId: oc
    .route({
      method: 'PUT',
      path: '/faces/{id}',
      tags: ['Faces'],
      summary: 'Re-assign a face to another person',
      description:
        'Re-assign the face provided in the body to the person identified by the id in the path parameter.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(PersonResponseDtoSchema),
  deleteFacesId: oc
    .route({
      method: 'DELETE',
      path: '/faces/{id}',
      tags: ['Faces'],
      summary: 'Delete a face',
      description: 'Delete a face identified by the id. Optionally can be force deleted.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        force: v.pipe(v.boolean(), v.description('Force delete even if person has other faces')),
      }),
    ),
  getJobs: oc
    .route({
      method: 'GET',
      path: '/jobs',
      tags: ['Jobs', 'Deprecated'],
      summary: 'Retrieve queue counts and status',
      description: 'Retrieve the counts of the current queue, as well as the current status.',
      deprecated: true,
    })
    .output(QueuesResponseLegacyDtoSchema),
  postJobs: oc
    .route({
      method: 'POST',
      path: '/jobs',
      tags: ['Jobs'],
      summary: 'Create a manual job',
      description:
        'Run a specific job. Most jobs are queued automatically, but this endpoint allows for manual creation of a handful of jobs, including various cleanup tasks, as well as creating a new database backup.',
      successStatus: 204,
    })
    .input(JobCreateDtoSchema),
  putJobsName: oc
    .route({
      method: 'PUT',
      path: '/jobs/{name}',
      tags: ['Jobs', 'Deprecated'],
      summary: 'Run jobs',
      description:
        'Queue all assets for a specific job type. Defaults to only queueing assets that have not yet been processed, but the force command can be used to re-process all assets.',
      deprecated: true,
    })
    .input(
      v.object({
        name: QueueNameSchema,
        command: QueueCommandSchema,
        force: v.optional(
          v.pipe(v.boolean(), v.description('Force the command execution (if applicable)')),
        ),
      }),
    )
    .output(QueueResponseLegacyDtoSchema),
  getLibraries: oc
    .route({
      method: 'GET',
      path: '/libraries',
      tags: ['Libraries'],
      summary: 'Retrieve libraries',
      description: 'Retrieve a list of external libraries.',
    })
    .output(v.array(LibraryResponseDtoSchema)),
  postLibraries: oc
    .route({
      method: 'POST',
      path: '/libraries',
      tags: ['Libraries'],
      summary: 'Create a library',
      description: 'Create a new external library.',
      successStatus: 201,
    })
    .input(CreateLibraryDtoSchema)
    .output(LibraryResponseDtoSchema),
  getLibrariesId: oc
    .route({
      method: 'GET',
      path: '/libraries/{id}',
      tags: ['Libraries'],
      summary: 'Retrieve a library',
      description: 'Retrieve an external library by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(LibraryResponseDtoSchema),
  putLibrariesId: oc
    .route({
      method: 'PUT',
      path: '/libraries/{id}',
      tags: ['Libraries'],
      summary: 'Update a library',
      description: 'Update an existing external library.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        exclusionPatterns: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description('Exclusion patterns (max 128)'),
          ),
        ),
        importPaths: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description('Import paths (max 128)'),
          ),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Library name')),
        ),
      }),
    )
    .output(LibraryResponseDtoSchema),
  deleteLibrariesId: oc
    .route({
      method: 'DELETE',
      path: '/libraries/{id}',
      tags: ['Libraries'],
      summary: 'Delete a library',
      description: 'Delete an external library by its ID.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postLibrariesIdScan: oc
    .route({
      method: 'POST',
      path: '/libraries/{id}/scan',
      tags: ['Libraries'],
      summary: 'Scan a library',
      description: 'Queue a scan for the external library to find and import new assets.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getLibrariesIdStatistics: oc
    .route({
      method: 'GET',
      path: '/libraries/{id}/statistics',
      tags: ['Libraries'],
      summary: 'Retrieve library statistics',
      description:
        'Retrieve statistics for a specific external library, including number of videos, images, and storage usage.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(LibraryStatsResponseDtoSchema),
  postLibrariesIdValidate: oc
    .route({
      method: 'POST',
      path: '/libraries/{id}/validate',
      tags: ['Libraries'],
      summary: 'Validate library settings',
      description: 'Validate the settings of an external library.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        exclusionPatterns: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description('Exclusion patterns (max 128)'),
          ),
        ),
        importPaths: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description('Import paths to validate (max 128)'),
          ),
        ),
      }),
    )
    .output(ValidateLibraryResponseDtoSchema),
  getMapMarkers: oc
    .route({
      method: 'GET',
      path: '/map/markers',
      tags: ['Map'],
      summary: 'Retrieve map markers',
      description:
        'Retrieve a list of latitude and longitude coordinates for every asset with location data.',
    })
    .input(
      v.object({
        fileCreatedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        fileCreatedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        isArchived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withPartners: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withSharedAlbums: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(MapMarkerResponseDtoSchema)),
  getMapReverseGeocode: oc
    .route({
      method: 'GET',
      path: '/map/reverse-geocode',
      tags: ['Map'],
      summary: 'Reverse geocode coordinates',
      description:
        'Retrieve location information (e.g., city, country) for given latitude and longitude coordinates.',
    })
    .input(
      v.object({
        lat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        lon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(v.array(MapReverseGeocodeResponseDtoSchema)),
  getMemories: oc
    .route({
      method: 'GET',
      path: '/memories',
      tags: ['Memories'],
      summary: 'Retrieve memories',
      description:
        'Retrieve a list of memories. Memories are sorted descending by creation date by default, although they can also be sorted in ascending order, or randomly.',
    })
    .input(
      v.object({
        for: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        isSaved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isTrashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isUpcoming: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        order: v.optional(MemorySearchOrderSchema),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(9007199254740991),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(9007199254740991),
          ),
        ),
        type: v.optional(MemoryTypeSchema),
      }),
    )
    .output(v.array(MemoryResponseDtoSchema)),
  postMemories: oc
    .route({
      method: 'POST',
      path: '/memories',
      tags: ['Memories'],
      summary: 'Create a memory',
      description:
        'Create a new memory by providing a name, description, and a list of asset IDs to include in the memory.',
      successStatus: 201,
    })
    .input(MemoryCreateDtoSchema)
    .output(MemoryResponseDtoSchema),
  getMemoriesStatistics: oc
    .route({
      method: 'GET',
      path: '/memories/statistics',
      tags: ['Memories'],
      summary: 'Retrieve memories statistics',
      description:
        'Retrieve statistics about memories, such as total count and other relevant metrics.',
    })
    .input(
      v.object({
        for: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        isSaved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isTrashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isUpcoming: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        order: v.optional(MemorySearchOrderSchema),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(9007199254740991),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(9007199254740991),
          ),
        ),
        type: v.optional(MemoryTypeSchema),
      }),
    )
    .output(MemoryStatisticsResponseDtoSchema),
  getMemoriesId: oc
    .route({
      method: 'GET',
      path: '/memories/{id}',
      tags: ['Memories'],
      summary: 'Retrieve a memory',
      description: 'Retrieve a specific memory by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(MemoryResponseDtoSchema),
  putMemoriesId: oc
    .route({
      method: 'PUT',
      path: '/memories/{id}',
      tags: ['Memories'],
      summary: 'Update a memory',
      description: 'Update an existing memory by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        isSaved: v.optional(v.pipe(v.boolean(), v.description('Is memory saved'))),
        memoryAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Memory date'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        seenAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date when memory was seen'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
      }),
    )
    .output(MemoryResponseDtoSchema),
  deleteMemoriesId: oc
    .route({
      method: 'DELETE',
      path: '/memories/{id}',
      tags: ['Memories'],
      summary: 'Delete a memory',
      description: 'Delete a specific memory by its ID.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  putMemoriesIdAssets: oc
    .route({
      method: 'PUT',
      path: '/memories/{id}/assets',
      tags: ['Memories'],
      summary: 'Add assets to a memory',
      description: 'Add a list of asset IDs to a specific memory.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('IDs to process'),
        ),
      }),
    )
    .output(v.array(BulkIdResponseDtoSchema)),
  deleteMemoriesIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/memories/{id}/assets',
      tags: ['Memories'],
      summary: 'Remove assets from a memory',
      description: 'Remove a list of asset IDs from a specific memory.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('IDs to process'),
        ),
      }),
    )
    .output(v.array(BulkIdResponseDtoSchema)),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      tags: ['Notifications'],
      summary: 'Retrieve notifications',
      description: 'Retrieve a list of notifications.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        level: v.optional(NotificationLevelSchema),
        type: v.optional(NotificationTypeSchema),
        unread: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(NotificationDtoSchema)),
  putNotifications: oc
    .route({
      method: 'PUT',
      path: '/notifications',
      tags: ['Notifications'],
      summary: 'Update notifications',
      description:
        'Update a list of notifications. Allows to bulk-set the read status of notifications.',
      successStatus: 204,
    })
    .input(NotificationUpdateAllDtoSchema),
  deleteNotifications: oc
    .route({
      method: 'DELETE',
      path: '/notifications',
      tags: ['Notifications'],
      summary: 'Delete notifications',
      description: 'Delete a list of notifications at once.',
      successStatus: 204,
    })
    .input(NotificationDeleteAllDtoSchema),
  getNotificationsId: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}',
      tags: ['Notifications'],
      summary: 'Get a notification',
      description: 'Retrieve a specific notification identified by id.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(NotificationDtoSchema),
  putNotificationsId: oc
    .route({
      method: 'PUT',
      path: '/notifications/{id}',
      tags: ['Notifications'],
      summary: 'Update a notification',
      description: 'Update a specific notification to set its read status.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        readAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Date when notification was read'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
      }),
    )
    .output(NotificationDtoSchema),
  deleteNotificationsId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/{id}',
      tags: ['Notifications'],
      summary: 'Delete a notification',
      description: 'Delete a specific notification.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postOauthAuthorize: oc
    .route({
      method: 'POST',
      path: '/oauth/authorize',
      tags: ['Authentication'],
      summary: 'Start OAuth',
      description: 'Initiate the OAuth authorization process.',
      successStatus: 201,
    })
    .input(OAuthConfigDtoSchema)
    .output(OAuthAuthorizeResponseDtoSchema),
  postOauthBackchannelLogout: oc.route({
    method: 'POST',
    path: '/oauth/backchannel-logout',
    tags: ['Authentication'],
    summary: 'Backchannel OAuth logout',
    description:
      'Logout the OAuth account and invalidate the session specified by the sid claim or all sessions if the sid claim is not present.',
  }),
  postOauthCallback: oc
    .route({
      method: 'POST',
      path: '/oauth/callback',
      tags: ['Authentication'],
      summary: 'Finish OAuth',
      description:
        'Complete the OAuth authorization process by exchanging the authorization code for a session token.',
      successStatus: 201,
    })
    .input(OAuthCallbackDtoSchema)
    .output(LoginResponseDtoSchema),
  postOauthLink: oc
    .route({
      method: 'POST',
      path: '/oauth/link',
      tags: ['Authentication'],
      summary: 'Link OAuth account',
      description: 'Link an OAuth account to the authenticated user.',
    })
    .input(OAuthCallbackDtoSchema)
    .output(UserAdminResponseDtoSchema),
  getOauthMobileRedirect: oc.route({
    method: 'GET',
    path: '/oauth/mobile-redirect',
    tags: ['Authentication'],
    summary: 'Redirect OAuth to mobile',
    description:
      'Requests to this URL are automatically forwarded to the mobile app, and is used in some cases for OAuth redirecting.',
  }),
  postOauthUnlink: oc
    .route({
      method: 'POST',
      path: '/oauth/unlink',
      tags: ['Authentication'],
      summary: 'Unlink OAuth account',
      description: 'Unlink the OAuth account from the authenticated user.',
    })
    .output(UserAdminResponseDtoSchema),
  getPartners: oc
    .route({
      method: 'GET',
      path: '/partners',
      tags: ['Partners'],
      summary: 'Retrieve partners',
      description: 'Retrieve a list of partners with whom assets are shared.',
    })
    .input(v.object({ direction: PartnerDirectionSchema }))
    .output(v.array(PartnerResponseDtoSchema)),
  postPartners: oc
    .route({
      method: 'POST',
      path: '/partners',
      tags: ['Partners'],
      summary: 'Create a partner',
      description: 'Create a new partner to share assets with.',
      successStatus: 201,
    })
    .input(PartnerCreateDtoSchema)
    .output(PartnerResponseDtoSchema),
  putPartnersId: oc
    .route({
      method: 'PUT',
      path: '/partners/{id}',
      tags: ['Partners'],
      summary: 'Update a partner',
      description: "Specify whether a partner's assets should appear in the user's timeline.",
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        inTimeline: v.pipe(v.boolean(), v.description('Show partner assets in timeline')),
      }),
    )
    .output(PartnerResponseDtoSchema),
  deletePartnersId: oc
    .route({
      method: 'DELETE',
      path: '/partners/{id}',
      tags: ['Partners'],
      summary: 'Remove a partner',
      description: 'Stop sharing assets with a partner.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getPasskeys: oc
    .route({
      method: 'GET',
      path: '/passkeys',
      tags: ['Passkeys'],
      summary: 'Search passkeys',
      description: 'Search the passkeys of the current user.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(PasskeyResponseDtoSchema)),
  postPasskeysAuthenticationFinish: oc
    .route({
      method: 'POST',
      path: '/passkeys/authentication/finish',
      tags: ['Passkeys'],
      summary: 'Finish passkey authentication',
      description: 'Verify the response from the authenticator and receive a session token.',
      successStatus: 201,
    })
    .input(PasskeyAuthenticationFinishDtoSchema)
    .output(LoginResponseDtoSchema),
  postPasskeysAuthenticationStart: oc
    .route({
      method: 'POST',
      path: '/passkeys/authentication/start',
      tags: ['Passkeys'],
      summary: 'Start passkey authentication',
      description: 'Generate the options used by the browser to sign in with a passkey.',
    })
    .output(PasskeyAuthenticationOptionsDtoSchema),
  postPasskeysRegistrationFinish: oc
    .route({
      method: 'POST',
      path: '/passkeys/registration/finish',
      tags: ['Passkeys'],
      summary: 'Finish passkey registration',
      description:
        'Verify the response from the authenticator and save the new passkey for the current user.',
      successStatus: 201,
    })
    .input(PasskeyRegistrationFinishDtoSchema)
    .output(PasskeyResponseDtoSchema),
  postPasskeysRegistrationStart: oc
    .route({
      method: 'POST',
      path: '/passkeys/registration/start',
      tags: ['Passkeys'],
      summary: 'Start passkey registration',
      description:
        'Generate the options used by the browser to create a new passkey for the current user.',
    })
    .output(PasskeyRegistrationOptionsDtoSchema),
  getPasskeysId: oc
    .route({
      method: 'GET',
      path: '/passkeys/{id}',
      tags: ['Passkeys'],
      summary: 'Retrieve a passkey',
      description: 'Retrieve a passkey by its ID. The current user must own this passkey.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(PasskeyResponseDtoSchema),
  deletePasskeysId: oc
    .route({
      method: 'DELETE',
      path: '/passkeys/{id}',
      tags: ['Passkeys'],
      summary: 'Delete a passkey',
      description: 'Delete a passkey by its ID. The current user must own this passkey.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  patchPasskeysId: oc
    .route({
      method: 'PATCH',
      path: '/passkeys/{id}',
      tags: ['Passkeys'],
      summary: 'Update a passkey',
      description:
        'Update the name of a passkey by its ID. The current user must own this passkey.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        name: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('Passkey name'),
        ),
      }),
    )
    .output(PasskeyResponseDtoSchema),
  getPeople: oc
    .route({
      method: 'GET',
      path: '/people',
      tags: ['People'],
      summary: 'Get all people',
      description: 'Retrieve a list of all people.',
    })
    .input(
      v.object({
        closestAssetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        closestPersonId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isHidden: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(9007199254740991),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        sharedById: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        sharedWithId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        withHidden: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PeopleResponseDtoSchema),
  postPeople: oc
    .route({
      method: 'POST',
      path: '/people',
      tags: ['People'],
      summary: 'Create a person',
      description: 'Create a new person that can have multiple faces assigned to them.',
      successStatus: 201,
    })
    .input(PersonCreateDtoSchema)
    .output(PersonResponseDtoSchema),
  putPeople: oc
    .route({
      method: 'PUT',
      path: '/people',
      tags: ['People'],
      summary: 'Update people',
      description: 'Bulk update multiple people at once.',
    })
    .input(PeopleUpdateDtoSchema)
    .output(v.array(BulkIdResponseDtoSchema)),
  deletePeople: oc
    .route({
      method: 'DELETE',
      path: '/people',
      tags: ['People'],
      summary: 'Delete people',
      description: 'Bulk delete a list of people at once.',
      successStatus: 204,
    })
    .input(PeopleDeleteDtoSchema),
  postPeopleMerge: oc
    .route({
      method: 'POST',
      path: '/people/merge',
      tags: ['People'],
      summary: 'Merge people',
      description:
        'Merge an ordered list of people together into a single person. The final name and birth date are always the first defined value, following the order. Also automatically merges people for other users in the cluster group, skipping people that would result in overriding a previously set name or birth date.',
    })
    .input(MergePersonDtoSchema)
    .output(v.array(BulkIdResponseDtoSchema)),
  getPeopleUsers: oc
    .route({
      method: 'GET',
      path: '/people/users',
      tags: ['People'],
      summary: 'Get people access',
      description: 'Retrieve a list of users and the people to which they have been given access',
    })
    .input(
      v.object({
        direction: v.optional(SharingDirectionSchema),
        personId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        role: v.optional(PersonUserRoleSchema),
        sharedById: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        sharedWithId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(PersonUsersResponseDtoSchema),
  putPeopleUsers: oc
    .route({
      method: 'PUT',
      path: '/people/users',
      tags: ['People'],
      summary: 'Upsert user access',
      description: 'Give users access to people',
    })
    .input(PeopleUsersUpsertDtoSchema),
  deletePeopleUsers: oc
    .route({
      method: 'DELETE',
      path: '/people/users',
      tags: ['People'],
      summary: 'Remove users from people',
      description: 'Remove user access to people',
    })
    .input(PersonUsersDeleteDtoSchema),
  getPeopleId: oc
    .route({
      method: 'GET',
      path: '/people/{id}',
      tags: ['People'],
      summary: 'Get a person',
      description: 'Retrieve a person by id.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(PersonResponseDtoSchema),
  putPeopleId: oc
    .route({
      method: 'PUT',
      path: '/people/{id}',
      tags: ['People'],
      summary: 'Update person',
      description: 'Update an individual person.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        birthDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Person date of birth'),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
              ),
            ),
            v.description('Person color (hex)'),
          ),
        ),
        featureFaceAssetId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
            v.description('Asset ID used for feature face thumbnail'),
          ),
        ),
        isFavorite: v.optional(v.pipe(v.boolean(), v.description('Mark as favorite'))),
        isHidden: v.optional(v.pipe(v.boolean(), v.description('Person visibility (hidden)'))),
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('Person name'))),
        userId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Restrict the update to the person record of this User ID'),
          ),
        ),
      }),
    )
    .output(PersonResponseDtoSchema),
  deletePeopleId: oc
    .route({
      method: 'DELETE',
      path: '/people/{id}',
      tags: ['People'],
      summary: 'Delete person',
      description: 'Delete an individual person.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        userId: v.optional(v.string()),
      }),
    ),
  postPeopleIdMerge: oc
    .route({
      method: 'POST',
      path: '/people/{id}/merge',
      tags: ['People', 'Deprecated'],
      summary: 'Merge people',
      description: 'Merge a list of people into the person specified in the path parameter.',
      deprecated: true,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('Person IDs to merge'),
        ),
      }),
    )
    .output(v.array(BulkIdResponseDtoSchema)),
  putPeopleIdReassign: oc
    .route({
      method: 'PUT',
      path: '/people/{id}/reassign',
      tags: ['People'],
      summary: 'Reassign faces',
      description: 'Bulk reassign a list of faces to a different person.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        data: v.pipe(v.array(AssetFaceUpdateItemSchema), v.description('Face update items')),
      }),
    )
    .output(v.array(PersonResponseDtoSchema)),
  getPeopleIdStatistics: oc
    .route({
      method: 'GET',
      path: '/people/{id}/statistics',
      tags: ['People'],
      summary: 'Get person statistics',
      description: 'Retrieve statistics about a specific person.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(PersonStatisticsResponseDtoSchema),
  getPeopleIdThumbnail: oc
    .route({
      method: 'GET',
      path: '/people/{id}/thumbnail',
      tags: ['People'],
      summary: 'Get person thumbnail',
      description: 'Retrieve the thumbnail file for a person.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getPlugins: oc
    .route({
      method: 'GET',
      path: '/plugins',
      tags: ['Plugins'],
      summary: 'List all plugins',
      description: 'Retrieve a list of plugins available to the authenticated user.',
    })
    .input(
      v.object({
        description: v.optional(v.string()),
        enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        name: v.optional(v.string()),
        title: v.optional(v.string()),
        version: v.optional(v.string()),
      }),
    )
    .output(v.array(PluginResponseDtoSchema)),
  getPluginsMethods: oc
    .route({
      method: 'GET',
      path: '/plugins/methods',
      tags: ['Plugins'],
      summary: 'Retrieve plugin methods',
      description: 'Retrieve a list of plugin methods',
    })
    .input(
      v.object({
        description: v.optional(v.string()),
        enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        name: v.optional(v.string()),
        pluginName: v.optional(v.string()),
        pluginVersion: v.optional(v.string()),
        title: v.optional(v.string()),
        trigger: v.optional(WorkflowTriggerSchema),
        type: v.optional(WorkflowTypeSchema),
      }),
    )
    .output(v.array(PluginMethodResponseDtoSchema)),
  getPluginsTemplates: oc
    .route({
      method: 'GET',
      path: '/plugins/templates',
      tags: ['Plugins'],
      summary: 'Retrieve workflow templates',
      description: 'Retrieve workflow templates provided by installed plugins',
    })
    .output(v.array(PluginTemplateResponseDtoSchema)),
  getPluginsId: oc
    .route({
      method: 'GET',
      path: '/plugins/{id}',
      tags: ['Plugins'],
      summary: 'Retrieve a plugin',
      description: 'Retrieve information about a specific plugin by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(PluginResponseDtoSchema),
  getPublicConfig: oc
    .route({
      method: 'GET',
      path: '/public/config',
      tags: ['Config (public)'],
      summary: 'Get the public configuration',
      description: 'Retrieve the system configuration properties that are visible to everyone.',
    })
    .output(PublicConfigDtoSchema),
  getPublicConfigDefaults: oc
    .route({
      method: 'GET',
      path: '/public/config/defaults',
      tags: ['Config (public)'],
      summary: 'Get the public configuration defaults',
      description:
        'Retrieve the default value of the configuration properties that are visible to everyone.',
    })
    .output(PublicConfigDtoSchema),
  getQueues: oc
    .route({
      method: 'GET',
      path: '/queues',
      tags: ['Queues'],
      summary: 'List all queues',
      description: 'Retrieves a list of queues.',
    })
    .output(v.array(QueueResponseDtoSchema)),
  getQueuesName: oc
    .route({
      method: 'GET',
      path: '/queues/{name}',
      tags: ['Queues'],
      summary: 'Retrieve a queue',
      description: 'Retrieves a specific queue by its name.',
    })
    .input(v.object({ name: QueueNameSchema }))
    .output(QueueResponseDtoSchema),
  putQueuesName: oc
    .route({
      method: 'PUT',
      path: '/queues/{name}',
      tags: ['Queues'],
      summary: 'Update a queue',
      description: 'Change the paused status of a specific queue.',
    })
    .input(
      v.object({
        name: QueueNameSchema,
        isPaused: v.optional(v.pipe(v.boolean(), v.description('Whether to pause the queue'))),
      }),
    )
    .output(QueueResponseDtoSchema),
  getQueuesNameJobs: oc
    .route({
      method: 'GET',
      path: '/queues/{name}/jobs',
      tags: ['Queues'],
      summary: 'Retrieve queue jobs',
      description: 'Retrieves a list of queue jobs from the specified queue.',
    })
    .input(
      v.object({
        name: QueueNameSchema,
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueueJobStatusSchema),
          ),
        ),
      }),
    )
    .output(v.array(QueueJobResponseDtoSchema)),
  deleteQueuesNameJobs: oc
    .route({
      method: 'DELETE',
      path: '/queues/{name}/jobs',
      tags: ['Queues'],
      summary: 'Empty a queue',
      description: 'Removes all jobs from the specified queue.',
      successStatus: 204,
    })
    .input(
      v.object({
        name: QueueNameSchema,
        failed: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, will also remove failed jobs from the queue.'),
          ),
        ),
      }),
    ),
  getSearchCities: oc
    .route({
      method: 'GET',
      path: '/search/cities',
      tags: ['Search'],
      summary: 'Retrieve assets by city',
      description:
        'Retrieve a list of assets with each asset belonging to a different city. This endpoint is used on the places pages to show a single thumbnail for each city the user has assets in.',
    })
    .output(v.array(AssetResponseDtoSchema)),
  getSearchExplore: oc
    .route({
      method: 'GET',
      path: '/search/explore',
      tags: ['Search'],
      summary: 'Retrieve explore data',
      description: 'Retrieve data for the explore section, such as popular people and places.',
    })
    .output(v.array(SearchExploreResponseDtoSchema)),
  postSearchLargeAssets: oc
    .route({
      method: 'POST',
      path: '/search/large-assets',
      tags: ['Search', 'Deprecated'],
      summary: 'Search large assets',
      description: 'Search for assets that are considered large based on specified criteria.',
      deprecated: true,
    })
    .input(
      v.object({
        albumIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
          ),
        ),
        city: v.optional(v.nullable(v.string())),
        country: v.optional(v.nullable(v.string())),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        isEncoded: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isMotion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isNotInAlbum: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isOffline: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lensModel: v.optional(v.nullable(v.string())),
        libraryId: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        ),
        make: v.optional(v.nullable(v.string())),
        minFileSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9007199254740991),
          ),
        ),
        model: v.optional(v.nullable(v.string())),
        ocr: v.optional(v.string()),
        personIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
          ),
        ),
        rating: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(5),
              ),
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '250',
            ),
            v.metadata({ default: 250 }),
          ),
        ),
        state: v.optional(v.nullable(v.string())),
        tagIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        takenAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        takenBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        trashedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        trashedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        type: v.optional(AssetTypeEnumSchema),
        updatedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        visibility: v.optional(AssetVisibilitySchema),
        withDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withExif: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(AssetResponseDtoSchema)),
  postSearchMetadata: oc
    .route({
      method: 'POST',
      path: '/search/metadata',
      tags: ['Search'],
      summary: 'Search assets by metadata',
      description: 'Search for assets based on various metadata criteria.',
    })
    .input(
      v.object({
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
        albumIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
            v.description('Filter by album IDs'),
            v.metadata({ deprecated: true }),
          ),
        ),
        checksum: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by file checksum'),
            v.metadata({ deprecated: true }),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter by city name'),
            v.metadata({ deprecated: true }),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter by country name'),
            v.metadata({ deprecated: true }),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter by creation date (after)'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter by creation date (before)'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Cursor for the next page of results'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by description text'),
            v.metadata({ deprecated: true }),
          ),
        ),
        encodedVideoPath: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by encoded video file path'),
            v.metadata({ deprecated: true }),
          ),
        ),
        filter: v.optional(SearchFilterSchema),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
            v.description('Filter by asset ID'),
            v.metadata({ deprecated: true }),
          ),
        ),
        isEncoded: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Filter by encoded status'),
            v.metadata({ deprecated: true }),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Filter by favorite status'),
            v.metadata({ deprecated: true }),
          ),
        ),
        isMotion: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Filter by motion photo status'),
            v.metadata({ deprecated: true }),
          ),
        ),
        isNotInAlbum: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Filter assets not in any album'),
            v.metadata({ deprecated: true }),
          ),
        ),
        isOffline: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Filter by offline status'),
            v.metadata({ deprecated: true }),
          ),
        ),
        lensModel: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter by lens model'),
            v.metadata({ deprecated: true }),
          ),
        ),
        libraryId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
            v.description('Library ID to filter by'),
            v.metadata({ deprecated: true }),
          ),
        ),
        make: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter by camera make'),
            v.metadata({ deprecated: true }),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter by camera model'),
            v.metadata({ deprecated: true }),
          ),
        ),
        ocr: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by OCR text content'),
            v.metadata({ deprecated: true }),
          ),
        ),
        order: v.optional(AssetOrderSchema),
        orderBy: v.optional(SearchOrderSchema),
        originalFileName: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by original file name'),
            v.metadata({ deprecated: true }),
          ),
        ),
        originalPath: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by original file path'),
            v.metadata({ deprecated: true }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
            v.description('Page number'),
            v.metadata({ deprecated: true }),
          ),
        ),
        personIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
              ),
            ),
            v.description('Filter by person IDs'),
            v.metadata({ deprecated: true }),
          ),
        ),
        previewPath: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by preview file path'),
            v.metadata({ deprecated: true }),
          ),
        ),
        rating: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5))),
            v.description('Filter by rating [1-5], or null for unrated'),
            v.metadata({ deprecated: true }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 250),
            v.description('Number of results to return'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter by state/province name'),
            v.metadata({ deprecated: true }),
          ),
        ),
        tagIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                  ),
                ),
              ),
            ),
            v.description('Filter by tag IDs'),
            v.metadata({ deprecated: true }),
          ),
        ),
        takenAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter by taken date (after)'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
          ),
        ),
        takenBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter by taken date (before)'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
          ),
        ),
        thumbnailPath: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by thumbnail file path'),
            v.metadata({ deprecated: true }),
          ),
        ),
        trashedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter by trash date (after)'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
          ),
        ),
        trashedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter by trash date (before)'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
          ),
        ),
        type: v.optional(AssetTypeEnumSchema),
        updatedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter by update date (after)'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter by update date (before)'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'], deprecated: true }),
          ),
        ),
        visibility: v.optional(AssetVisibilitySchema),
        withDeleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Include deleted assets'),
            v.metadata({ deprecated: true }),
          ),
        ),
        withExif: v.optional(v.pipe(v.boolean(), v.description('Include EXIF data in response'))),
        withPeople: v.optional(
          v.pipe(v.boolean(), v.description('Include people data in response')),
        ),
        withStacked: v.optional(v.pipe(v.boolean(), v.description('Include stacked assets'))),
      }),
    )
    .output(SearchResponseDtoSchema),
  getSearchPerson: oc
    .route({
      method: 'GET',
      path: '/search/person',
      tags: ['Search'],
      summary: 'Search people',
      description: 'Search for people by name.',
    })
    .input(
      v.object({
        name: v.string(),
        withHidden: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(PersonResponseDtoSchema)),
  getSearchPlaces: oc
    .route({
      method: 'GET',
      path: '/search/places',
      tags: ['Search'],
      summary: 'Search places',
      description: 'Search for places by name.',
    })
    .input(v.object({ name: v.string() }))
    .output(v.array(PlacesResponseDtoSchema)),
  postSearchRandom: oc
    .route({
      method: 'POST',
      path: '/search/random',
      tags: ['Search'],
      summary: 'Search random assets',
      description: 'Retrieve a random selection of assets based on the provided criteria.',
    })
    .input(RandomSearchDtoSchema)
    .output(v.array(AssetResponseDtoSchema)),
  postSearchSmart: oc
    .route({
      method: 'POST',
      path: '/search/smart',
      tags: ['Search'],
      summary: 'Smart asset search',
      description:
        'Perform a smart search for assets by using machine learning vectors to determine relevance.',
    })
    .input(SmartSearchDtoSchema)
    .output(SearchResponseDtoSchema),
  postSearchStatistics: oc
    .route({
      method: 'POST',
      path: '/search/statistics',
      tags: ['Search'],
      summary: 'Search asset statistics',
      description:
        'Retrieve statistical data about assets based on search criteria, such as the total matching count.',
    })
    .input(StatisticsSearchDtoSchema)
    .output(SearchStatisticsResponseDtoSchema),
  getSearchSuggestions: oc
    .route({
      method: 'GET',
      path: '/search/suggestions',
      tags: ['Search'],
      summary: 'Retrieve search suggestions',
      description:
        'Retrieve search suggestions based on partial input. This endpoint is used for typeahead search features.',
    })
    .input(
      v.object({
        country: v.optional(v.string()),
        includeNull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lensModel: v.optional(v.string()),
        make: v.optional(v.string()),
        model: v.optional(v.string()),
        state: v.optional(v.string()),
        type: SearchSuggestionTypeSchema,
      }),
    )
    .output(v.array(v.string())),
  getServerAbout: oc
    .route({
      method: 'GET',
      path: '/server/about',
      tags: ['Server'],
      summary: 'Get server information',
      description: 'Retrieve a list of information about the server.',
    })
    .output(ServerAboutResponseDtoSchema),
  getServerApkLinks: oc
    .route({
      method: 'GET',
      path: '/server/apk-links',
      tags: ['Server'],
      summary: 'Get APK links',
      description: 'Retrieve links to the APKs for the current server version.',
    })
    .output(ServerApkLinksDtoSchema),
  getServerConfig: oc
    .route({
      method: 'GET',
      path: '/server/config',
      tags: ['Server', 'Deprecated'],
      summary: 'Get config',
      description: 'Retrieve the current server configuration.',
      deprecated: true,
    })
    .output(ServerConfigDtoSchema),
  getServerFeatures: oc
    .route({
      method: 'GET',
      path: '/server/features',
      tags: ['Server', 'Deprecated'],
      summary: 'Get features',
      description: 'Retrieve available features supported by this server.',
      deprecated: true,
    })
    .output(ServerFeaturesDtoSchema),
  getServerLicense: oc
    .route({
      method: 'GET',
      path: '/server/license',
      tags: ['Server'],
      summary: 'Get product key',
      description:
        'Retrieve information about whether the server currently has a product key registered.',
    })
    .output(UserLicenseSchema),
  putServerLicense: oc
    .route({
      method: 'PUT',
      path: '/server/license',
      tags: ['Server'],
      summary: 'Set server product key',
      description: 'Validate and set the server product key if successful.',
    })
    .input(LicenseKeyDtoSchema)
    .output(UserLicenseSchema),
  deleteServerLicense: oc.route({
    method: 'DELETE',
    path: '/server/license',
    tags: ['Server'],
    summary: 'Delete server product key',
    description: 'Delete the currently set server product key.',
    successStatus: 204,
  }),
  getServerMediaTypes: oc
    .route({
      method: 'GET',
      path: '/server/media-types',
      tags: ['Server'],
      summary: 'Get supported media types',
      description: 'Retrieve all media types supported by the server.',
    })
    .output(ServerMediaTypesResponseDtoSchema),
  getServerPing: oc
    .route({
      method: 'GET',
      path: '/server/ping',
      tags: ['Server'],
      summary: 'Ping',
      description: 'Pong',
    })
    .output(ServerPingResponseSchema),
  getServerStatistics: oc
    .route({
      method: 'GET',
      path: '/server/statistics',
      tags: ['Server'],
      summary: 'Get statistics',
      description: 'Retrieve statistics about the entire Immich instance such as asset counts.',
    })
    .output(ServerStatsResponseDtoSchema),
  getServerStorage: oc
    .route({
      method: 'GET',
      path: '/server/storage',
      tags: ['Server'],
      summary: 'Get storage',
      description: 'Retrieve the current storage utilization information of the server.',
    })
    .output(ServerStorageResponseDtoSchema),
  getServerVersion: oc
    .route({
      method: 'GET',
      path: '/server/version',
      tags: ['Server'],
      summary: 'Get server version',
      description: 'Retrieve the current server version in semantic versioning (semver) format.',
    })
    .output(ServerVersionResponseDtoSchema),
  getServerVersionCheck: oc
    .route({
      method: 'GET',
      path: '/server/version-check',
      tags: ['Server'],
      summary: 'Get version check status',
      description: 'Retrieve information about the last time the version check ran.',
    })
    .output(VersionCheckStateResponseDtoSchema),
  getServerVersionHistory: oc
    .route({
      method: 'GET',
      path: '/server/version-history',
      tags: ['Server'],
      summary: 'Get version history',
      description: 'Retrieve a list of past versions the server has been on.',
    })
    .output(v.array(ServerVersionHistoryResponseDtoSchema)),
  getSessions: oc
    .route({
      method: 'GET',
      path: '/sessions',
      tags: ['Sessions'],
      summary: 'Retrieve sessions',
      description: 'Retrieve a list of sessions for the user.',
    })
    .output(v.array(SessionResponseDtoSchema)),
  postSessions: oc
    .route({
      method: 'POST',
      path: '/sessions',
      tags: ['Sessions'],
      summary: 'Create a session',
      description:
        'Create a session as a child to the current session. This endpoint is used for casting.',
      successStatus: 201,
    })
    .input(SessionCreateDtoSchema)
    .output(SessionCreateResponseDtoSchema),
  deleteSessions: oc.route({
    method: 'DELETE',
    path: '/sessions',
    tags: ['Sessions'],
    summary: 'Delete all sessions',
    description: 'Delete all sessions for the user. This will not delete the current session.',
    successStatus: 204,
  }),
  putSessionsId: oc
    .route({
      method: 'PUT',
      path: '/sessions/{id}',
      tags: ['Sessions'],
      summary: 'Update a session',
      description: 'Update a specific session identified by id.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        isPendingSyncReset: v.optional(
          v.pipe(v.boolean(), v.description('Reset pending sync state')),
        ),
      }),
    )
    .output(SessionResponseDtoSchema),
  deleteSessionsId: oc
    .route({
      method: 'DELETE',
      path: '/sessions/{id}',
      tags: ['Sessions'],
      summary: 'Delete a session',
      description: 'Delete a specific session by id.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postSessionsIdLock: oc
    .route({
      method: 'POST',
      path: '/sessions/{id}/lock',
      tags: ['Sessions'],
      summary: 'Lock a session',
      description: 'Lock a specific session by id.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getSharedLinks: oc
    .route({
      method: 'GET',
      path: '/shared-links',
      tags: ['Shared links'],
      summary: 'Retrieve all shared links',
      description: 'Retrieve a list of all shared links.',
    })
    .input(
      v.object({
        albumId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(SharedLinkResponseDtoSchema)),
  postSharedLinks: oc
    .route({
      method: 'POST',
      path: '/shared-links',
      tags: ['Shared links'],
      summary: 'Create a shared link',
      description: 'Create a new shared link.',
      successStatus: 201,
    })
    .input(SharedLinkCreateDtoSchema)
    .output(SharedLinkResponseDtoSchema),
  postSharedLinksLogin: oc
    .route({
      method: 'POST',
      path: '/shared-links/login',
      tags: ['Shared links'],
      summary: 'Shared link login',
      description: 'Login to a password protected shared link',
      successStatus: 201,
    })
    .input(
      v.object({
        key: v.optional(v.string()),
        slug: v.optional(v.string()),
        password: v.pipe(
          v.string(),
          v.description('Shared link password'),
          v.metadata({ examples: ['password'] }),
        ),
      }),
    )
    .output(SharedLinkResponseDtoSchema),
  getSharedLinksMe: oc
    .route({
      method: 'GET',
      path: '/shared-links/me',
      tags: ['Shared links'],
      summary: 'Retrieve current shared link',
      description: 'Retrieve the current shared link associated with authentication method.',
    })
    .input(v.object({ key: v.optional(v.string()), slug: v.optional(v.string()) }))
    .output(SharedLinkResponseDtoSchema),
  getSharedLinksId: oc
    .route({
      method: 'GET',
      path: '/shared-links/{id}',
      tags: ['Shared links'],
      summary: 'Retrieve a shared link',
      description: 'Retrieve a specific shared link by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(SharedLinkResponseDtoSchema),
  deleteSharedLinksId: oc
    .route({
      method: 'DELETE',
      path: '/shared-links/{id}',
      tags: ['Shared links'],
      summary: 'Delete a shared link',
      description: 'Delete a specific shared link by its ID.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  patchSharedLinksId: oc
    .route({
      method: 'PATCH',
      path: '/shared-links/{id}',
      tags: ['Shared links'],
      summary: 'Update a shared link',
      description: 'Update an existing shared link by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        allowDownload: v.optional(v.pipe(v.boolean(), v.description('Allow downloads'))),
        allowUpload: v.optional(v.pipe(v.boolean(), v.description('Allow uploads'))),
        description: v.optional(v.pipe(v.nullable(v.string()), v.description('Link description'))),
        expiresAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Expiration date'),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        password: v.optional(v.pipe(v.nullable(v.string()), v.description('Link password'))),
        showMetadata: v.optional(v.pipe(v.boolean(), v.description('Show metadata'))),
        slug: v.optional(v.pipe(v.nullable(v.string()), v.description('Custom URL slug'))),
      }),
    )
    .output(SharedLinkResponseDtoSchema),
  putSharedLinksIdAssets: oc
    .route({
      method: 'PUT',
      path: '/shared-links/{id}/assets',
      tags: ['Shared links'],
      summary: 'Add assets to a shared link',
      description:
        'Add assets to a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        assetIds: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('Asset IDs'),
        ),
      }),
    )
    .output(v.array(AssetIdsResponseDtoSchema)),
  deleteSharedLinksIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/shared-links/{id}/assets',
      tags: ['Shared links'],
      summary: 'Remove assets from a shared link',
      description:
        'Remove assets from a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        assetIds: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('Asset IDs'),
        ),
      }),
    )
    .output(v.array(AssetIdsResponseDtoSchema)),
  getStacks: oc
    .route({
      method: 'GET',
      path: '/stacks',
      tags: ['Stacks'],
      summary: 'Retrieve stacks',
      description: 'Retrieve a list of stacks.',
    })
    .input(
      v.object({
        primaryAssetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(StackResponseDtoSchema)),
  postStacks: oc
    .route({
      method: 'POST',
      path: '/stacks',
      tags: ['Stacks'],
      summary: 'Create a stack',
      description:
        'Create a new stack by providing a name and a list of asset IDs to include in the stack. If any of the provided asset IDs are primary assets of an existing stack, the existing stack will be merged into the newly created stack.',
      successStatus: 201,
    })
    .input(StackCreateDtoSchema)
    .output(StackResponseDtoSchema),
  deleteStacks: oc
    .route({
      method: 'DELETE',
      path: '/stacks',
      tags: ['Stacks'],
      summary: 'Delete stacks',
      description: 'Delete multiple stacks by providing a list of stack IDs.',
      successStatus: 204,
    })
    .input(BulkIdsDtoSchema),
  getStacksId: oc
    .route({
      method: 'GET',
      path: '/stacks/{id}',
      tags: ['Stacks'],
      summary: 'Retrieve a stack',
      description: 'Retrieve a specific stack by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(StackResponseDtoSchema),
  putStacksId: oc
    .route({
      method: 'PUT',
      path: '/stacks/{id}',
      tags: ['Stacks'],
      summary: 'Update a stack',
      description: 'Update an existing stack by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        primaryAssetId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
            v.description('Primary asset ID'),
          ),
        ),
      }),
    )
    .output(StackResponseDtoSchema),
  deleteStacksId: oc
    .route({
      method: 'DELETE',
      path: '/stacks/{id}',
      tags: ['Stacks'],
      summary: 'Delete a stack',
      description: 'Delete a specific stack by its ID.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  deleteStacksIdAssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/stacks/{id}/assets/{assetId}',
      tags: ['Stacks'],
      summary: 'Remove an asset from a stack',
      description: 'Remove a specific asset from a stack by providing the stack ID and asset ID.',
      successStatus: 204,
    })
    .input(
      v.object({
        assetId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getSyncAck: oc
    .route({
      method: 'GET',
      path: '/sync/ack',
      tags: ['Sync'],
      summary: 'Retrieve acknowledgements',
      description: 'Retrieve the synchronization acknowledgments for the current session.',
    })
    .output(v.array(SyncAckDtoSchema)),
  postSyncAck: oc
    .route({
      method: 'POST',
      path: '/sync/ack',
      tags: ['Sync'],
      summary: 'Acknowledge changes',
      description:
        'Send a list of synchronization acknowledgements to confirm that the latest changes have been received.',
      successStatus: 204,
    })
    .input(SyncAckSetDtoSchema),
  deleteSyncAck: oc
    .route({
      method: 'DELETE',
      path: '/sync/ack',
      tags: ['Sync'],
      summary: 'Delete acknowledgements',
      description: 'Delete specific synchronization acknowledgments.',
      successStatus: 204,
    })
    .input(SyncAckDeleteDtoSchema),
  postSyncStream: oc
    .route({
      method: 'POST',
      path: '/sync/stream',
      tags: ['Sync'],
      summary: 'Stream sync changes',
      description:
        'Retrieve a JSON lines streamed response of changes for synchronization. This endpoint is used by the mobile app to efficiently stay up to date with changes.',
    })
    .input(SyncStreamDtoSchema),
  getSystemConfig: oc
    .route({
      method: 'GET',
      path: '/system-config',
      tags: ['System config', 'Deprecated'],
      summary: 'Get system configuration',
      description: 'Retrieve the current system configuration.',
      deprecated: true,
    })
    .output(AdminConfigDtoSchema),
  putSystemConfig: oc
    .route({
      method: 'PUT',
      path: '/system-config',
      tags: ['System config', 'Deprecated'],
      summary: 'Update system configuration',
      description: 'Update the system configuration with a new system configuration.',
      deprecated: true,
    })
    .input(AdminConfigDtoSchema)
    .output(AdminConfigDtoSchema),
  getSystemConfigDefaults: oc
    .route({
      method: 'GET',
      path: '/system-config/defaults',
      tags: ['System config', 'Deprecated'],
      summary: 'Get system configuration defaults',
      description: 'Retrieve the default values for the system configuration.',
      deprecated: true,
    })
    .output(AdminConfigDtoSchema),
  getSystemConfigStorageTemplateOptions: oc
    .route({
      method: 'GET',
      path: '/system-config/storage-template-options',
      tags: ['System config', 'Deprecated'],
      summary: 'Get storage template options',
      description: 'Retrieve exemplary storage template options.',
      deprecated: true,
    })
    .output(SystemConfigTemplateStorageOptionDtoSchema),
  getSystemMetadataAdminOnboarding: oc
    .route({
      method: 'GET',
      path: '/system-metadata/admin-onboarding',
      tags: ['System metadata'],
      summary: 'Retrieve admin onboarding',
      description: 'Retrieve the current admin onboarding status.',
    })
    .output(AdminOnboardingUpdateDtoSchema),
  postSystemMetadataAdminOnboarding: oc
    .route({
      method: 'POST',
      path: '/system-metadata/admin-onboarding',
      tags: ['System metadata'],
      summary: 'Update admin onboarding',
      description: 'Update the admin onboarding status.',
      successStatus: 204,
    })
    .input(AdminOnboardingUpdateDtoSchema),
  getSystemMetadataReverseGeocodingState: oc
    .route({
      method: 'GET',
      path: '/system-metadata/reverse-geocoding-state',
      tags: ['System metadata'],
      summary: 'Retrieve reverse geocoding state',
      description: 'Retrieve the current state of the reverse geocoding import.',
    })
    .output(ReverseGeocodingStateResponseDtoSchema),
  getSystemMetadataVersionCheckState: oc
    .route({
      method: 'GET',
      path: '/system-metadata/version-check-state',
      tags: ['System metadata'],
      summary: 'Retrieve version check state',
      description: 'Retrieve the current state of the version check process.',
    })
    .output(VersionCheckStateResponseDtoSchema),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Retrieve tags',
      description: 'Retrieve a list of all tags.',
    })
    .output(v.array(TagResponseDtoSchema)),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Create a tag',
      description: 'Create a new tag by providing a name and optional color.',
      successStatus: 201,
    })
    .input(TagCreateDtoSchema)
    .output(TagResponseDtoSchema),
  putTags: oc
    .route({
      method: 'PUT',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Upsert tags',
      description: 'Create or update multiple tags in a single request.',
    })
    .input(TagUpsertDtoSchema)
    .output(v.array(TagResponseDtoSchema)),
  putTagsAssets: oc
    .route({
      method: 'PUT',
      path: '/tags/assets',
      tags: ['Tags'],
      summary: 'Tag assets',
      description: 'Add multiple tags to multiple assets in a single request.',
    })
    .input(TagBulkAssetsDtoSchema)
    .output(TagBulkAssetsResponseDtoSchema),
  getTagsId: oc
    .route({
      method: 'GET',
      path: '/tags/{id}',
      tags: ['Tags'],
      summary: 'Retrieve a tag',
      description: 'Retrieve a specific tag by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(TagResponseDtoSchema),
  putTagsId: oc
    .route({
      method: 'PUT',
      path: '/tags/{id}',
      tags: ['Tags'],
      summary: 'Update a tag',
      description: 'Update an existing tag identified by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/),
              ),
            ),
            v.description('Tag color (hex)'),
          ),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.regex(/^[^\/]*$/)), v.description('Tag name')),
        ),
      }),
    )
    .output(TagResponseDtoSchema),
  deleteTagsId: oc
    .route({
      method: 'DELETE',
      path: '/tags/{id}',
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: 'Delete a specific tag by its ID.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  putTagsIdAssets: oc
    .route({
      method: 'PUT',
      path: '/tags/{id}/assets',
      tags: ['Tags'],
      summary: 'Tag assets',
      description: 'Add a tag to all the specified assets.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('IDs to process'),
        ),
      }),
    )
    .output(v.array(BulkIdResponseDtoSchema)),
  deleteTagsIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/tags/{id}/assets',
      tags: ['Tags'],
      summary: 'Untag assets',
      description: 'Remove a tag from all the specified assets.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          v.description('IDs to process'),
        ),
      }),
    )
    .output(v.array(BulkIdResponseDtoSchema)),
  getTimelineBucket: oc
    .route({
      method: 'GET',
      path: '/timeline/bucket',
      tags: ['Timeline'],
      summary: 'Get time bucket',
      description: 'Retrieve a string of all asset ids in a given time bucket.',
    })
    .input(
      v.object({
        albumId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        bbox: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['11.075683,49.416711,11.117589,49.454875'] })),
        ),
        hasCoordinates: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isTrashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        key: v.optional(v.string()),
        order: v.optional(AssetOrderSchema),
        orderBy: v.optional(AssetOrderBySchema),
        personId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        slug: v.optional(v.string()),
        tagId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        timeBucket: v.pipe(v.string(), v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] })),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        visibility: v.optional(AssetVisibilitySchema),
        withCoordinates: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withPartners: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withStacked: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(TimeBucketAssetResponseDtoSchema),
  getTimelineBuckets: oc
    .route({
      method: 'GET',
      path: '/timeline/buckets',
      tags: ['Timeline'],
      summary: 'Get time buckets',
      description: 'Retrieve a list of all minimal time buckets.',
    })
    .input(
      v.object({
        albumId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        bbox: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['11.075683,49.416711,11.117589,49.454875'] })),
        ),
        hasCoordinates: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isTrashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        key: v.optional(v.string()),
        order: v.optional(AssetOrderSchema),
        orderBy: v.optional(AssetOrderBySchema),
        personId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        slug: v.optional(v.string()),
        tagId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        visibility: v.optional(AssetVisibilitySchema),
        withCoordinates: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withPartners: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        withStacked: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(TimeBucketsResponseDtoSchema)),
  postTrashEmpty: oc
    .route({
      method: 'POST',
      path: '/trash/empty',
      tags: ['Trash'],
      summary: 'Empty trash',
      description: 'Permanently delete all items in the trash.',
    })
    .output(TrashResponseDtoSchema),
  postTrashRestore: oc
    .route({
      method: 'POST',
      path: '/trash/restore',
      tags: ['Trash'],
      summary: 'Restore trash',
      description: 'Restore all items in the trash.',
    })
    .output(TrashResponseDtoSchema),
  postTrashRestoreAssets: oc
    .route({
      method: 'POST',
      path: '/trash/restore/assets',
      tags: ['Trash'],
      summary: 'Restore assets',
      description: 'Restore specific assets from the trash.',
    })
    .input(BulkIdsDtoSchema)
    .output(TrashResponseDtoSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Get all users',
      description: 'Retrieve a list of all users on the server.',
    })
    .output(v.array(UserResponseDtoSchema)),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Get current user',
      description: 'Retrieve information about the user making the API request.',
    })
    .output(UserAdminResponseDtoSchema),
  putUsersMe: oc
    .route({
      method: 'PUT',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Update current user',
      description: 'Update the current user making the API request.',
    })
    .input(UserUpdateMeDtoSchema)
    .output(UserAdminResponseDtoSchema),
  getUsersMeCalendarHeatmap: oc
    .route({
      method: 'GET',
      path: '/users/me/calendar-heatmap',
      tags: ['Users'],
      summary: 'Retrieve calendar heatmap activity',
      description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
    })
    .input(
      v.object({
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        type: v.optional(v.optional(CalendarHeatmapTypeSchema, 'Upload')),
      }),
    )
    .output(CalendarHeatmapResponseDtoSchema),
  getUsersMeLicense: oc
    .route({
      method: 'GET',
      path: '/users/me/license',
      tags: ['Users'],
      summary: 'Retrieve user product key',
      description:
        'Retrieve information about whether the current user has a registered product key.',
    })
    .output(UserLicenseSchema),
  putUsersMeLicense: oc
    .route({
      method: 'PUT',
      path: '/users/me/license',
      tags: ['Users'],
      summary: 'Set user product key',
      description: 'Register a product key for the current user.',
    })
    .input(LicenseKeyDtoSchema)
    .output(UserLicenseSchema),
  deleteUsersMeLicense: oc.route({
    method: 'DELETE',
    path: '/users/me/license',
    tags: ['Users'],
    summary: 'Delete user product key',
    description: 'Delete the registered product key for the current user.',
    successStatus: 204,
  }),
  getUsersMeOnboarding: oc
    .route({
      method: 'GET',
      path: '/users/me/onboarding',
      tags: ['Users'],
      summary: 'Retrieve user onboarding',
      description: 'Retrieve the onboarding status of the current user.',
    })
    .output(OnboardingResponseDtoSchema),
  putUsersMeOnboarding: oc
    .route({
      method: 'PUT',
      path: '/users/me/onboarding',
      tags: ['Users'],
      summary: 'Update user onboarding',
      description: 'Update the onboarding status of the current user.',
    })
    .input(OnboardingDtoSchema)
    .output(OnboardingResponseDtoSchema),
  deleteUsersMeOnboarding: oc.route({
    method: 'DELETE',
    path: '/users/me/onboarding',
    tags: ['Users'],
    summary: 'Delete user onboarding',
    description: 'Delete the onboarding status of the current user.',
    successStatus: 204,
  }),
  getUsersMePreferences: oc
    .route({
      method: 'GET',
      path: '/users/me/preferences',
      tags: ['Users'],
      summary: 'Get my preferences',
      description: 'Retrieve the preferences for the current user.',
    })
    .output(UserPreferencesResponseDtoSchema),
  putUsersMePreferences: oc
    .route({
      method: 'PUT',
      path: '/users/me/preferences',
      tags: ['Users'],
      summary: 'Update my preferences',
      description: 'Update the preferences of the current user.',
    })
    .input(UserPreferencesUpdateDtoSchema)
    .output(UserPreferencesResponseDtoSchema),
  postUsersProfileImage: oc
    .route({
      method: 'POST',
      path: '/users/profile-image',
      tags: ['Users'],
      summary: 'Create user profile image',
      description: 'Upload and set a new profile image for the current user.',
      successStatus: 201,
    })
    .output(CreateProfileImageResponseDtoSchema),
  deleteUsersProfileImage: oc.route({
    method: 'DELETE',
    path: '/users/profile-image',
    tags: ['Users'],
    summary: 'Delete user profile image',
    description: 'Delete the profile image of the current user.',
    successStatus: 204,
  }),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Retrieve a specific user by their ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(UserResponseDtoSchema),
  getUsersIdProfileImage: oc
    .route({
      method: 'GET',
      path: '/users/{id}/profile-image',
      tags: ['Users'],
      summary: 'Retrieve user profile image',
      description: 'Retrieve the profile image file for a user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getViewFolder: oc
    .route({
      method: 'GET',
      path: '/view/folder',
      tags: ['Views'],
      summary: 'Retrieve assets by original path',
      description: 'Retrieve assets that are children of a specific folder.',
    })
    .input(v.object({ path: v.string() }))
    .output(v.array(AssetResponseDtoSchema)),
  getViewFolderUniquePaths: oc
    .route({
      method: 'GET',
      path: '/view/folder/unique-paths',
      tags: ['Views'],
      summary: 'Retrieve unique paths',
      description: 'Retrieve a list of unique folder paths from asset original paths.',
    })
    .output(v.array(v.string())),
  getWorkflows: oc
    .route({
      method: 'GET',
      path: '/workflows',
      tags: ['Workflows'],
      summary: 'List all workflows',
      description: 'Retrieve a list of workflows available to the authenticated user.',
    })
    .input(
      v.object({
        description: v.optional(v.string()),
        enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.optional(v.string()),
        trigger: v.optional(WorkflowTriggerSchema),
      }),
    )
    .output(v.array(WorkflowResponseDtoSchema)),
  postWorkflows: oc
    .route({
      method: 'POST',
      path: '/workflows',
      tags: ['Workflows'],
      summary: 'Create a workflow',
      description:
        'Create a new workflow, the workflow can also be created with empty filters and actions.',
      successStatus: 201,
    })
    .input(WorkflowCreateDtoSchema)
    .output(WorkflowResponseDtoSchema),
  getWorkflowsTriggers: oc
    .route({
      method: 'GET',
      path: '/workflows/triggers',
      tags: ['Workflows'],
      summary: 'List all workflow triggers',
      description: 'Retrieve a list of all available workflow triggers.',
    })
    .output(v.array(WorkflowTriggerResponseDtoSchema)),
  getWorkflowsId: oc
    .route({
      method: 'GET',
      path: '/workflows/{id}',
      tags: ['Workflows'],
      summary: 'Retrieve a workflow',
      description: 'Retrieve information about a specific workflow by its ID.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(WorkflowResponseDtoSchema),
  putWorkflowsId: oc
    .route({
      method: 'PUT',
      path: '/workflows/{id}',
      tags: ['Workflows'],
      summary: 'Update a workflow',
      description:
        'Update the information of a specific workflow by its ID. This endpoint can be used to update the workflow name, description, trigger type, filters and actions order, etc.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Workflow description')),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Workflow enabled'))),
        logging: v.optional(v.pipe(v.boolean(), v.description('Workflow logs run results'))),
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('Workflow name'))),
        steps: v.optional(v.array(WorkflowStepDtoSchema)),
        trigger: v.optional(WorkflowTriggerSchema),
      }),
    )
    .output(WorkflowResponseDtoSchema),
  deleteWorkflowsId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{id}',
      tags: ['Workflows'],
      summary: 'Delete a workflow',
      description: 'Delete a workflow by its ID.',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getWorkflowsIdLogs: oc
    .route({
      method: 'GET',
      path: '/workflows/{id}/logs',
      tags: ['Workflows'],
      summary: 'Retrieve workflow logs',
      description: 'Retrieve logs of a workflows runs by ID',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(9007199254740991),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        result: v.optional(WorkflowResultSchema),
      }),
    )
    .output(v.array(WorkflowLogEntryDtoSchema)),
  getWorkflowsIdShare: oc
    .route({
      method: 'GET',
      path: '/workflows/{id}/share',
      tags: ['Workflows'],
      summary: 'Retrieve a workflow',
      description: 'Retrieve a workflow details without ids, default values, etc.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(WorkflowShareResponseDtoSchema),
}
