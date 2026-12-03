import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        assetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        level: ReactionLevelSchema.exactOptional(),
        type: ReactionTypeSchema.exactOptional(),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ActivityResponseDtoSchema)),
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
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        assetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
    .input(z.object({ filename: z.string().regex(/^[a-zA-Z0-9_\-.]+$/) })),
  getAdminIntegrityReport: oc
    .route({
      method: 'GET',
      path: '/admin/integrity/report',
      tags: ['Maintenance (admin)'],
      summary: 'Get integrity report by type',
      description: 'Get all flagged items by integrity report type',
    })
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(9007199254740991),
          )
          .default(500)
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
    .input(z.object({ type: IntegrityReportSchema })),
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
      z.object({ name: z.string(), template: z.string().meta({ description: 'Template name' }) }),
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
      z.object({
        name: EmailTemplateSchema,
        template: z.string().meta({ description: 'Template name' }),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        withDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(UserAdminResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        avatarColor: z.union([UserAvatarColorSchema, z.null()]).exactOptional(),
        email: z
          .email()
          .regex(
            /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
          )
          .meta({ description: 'User email' })
          .exactOptional(),
        isAdmin: z.boolean().meta({ description: 'Grant admin privileges' }).exactOptional(),
        name: z.string().nullable().meta({ description: 'User name' }).exactOptional(),
        password: z.string().meta({ description: 'User password' }).exactOptional(),
        pinCode: z
          .string()
          .regex(/^\d{6}$/)
          .nullable()
          .meta({ description: 'PIN code', examples: ['123456'] })
          .exactOptional(),
        quotaSizeInBytes: z
          .int()
          .min(0)
          .max(9007199254740991)
          .nullable()
          .meta({ description: 'Storage quota in bytes' })
          .exactOptional(),
        shouldChangePassword: z
          .boolean()
          .meta({ description: 'Require password change on next login' })
          .exactOptional(),
        storageLabel: z.string().nullable().meta({ description: 'Storage label' }).exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        force: z
          .boolean()
          .meta({ description: 'Force delete even if user has assets' })
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        from: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        to: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        type: CalendarHeatmapTypeSchema.default('Upload').exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        albums: AlbumsUpdateSchema.exactOptional(),
        avatar: AvatarUpdateSchema.exactOptional(),
        cast: CastUpdateSchema.exactOptional(),
        download: DownloadUpdateSchema.exactOptional(),
        emailNotifications: EmailNotificationsUpdateSchema.exactOptional(),
        folders: FoldersUpdateSchema.exactOptional(),
        memories: MemoriesUpdateSchema.exactOptional(),
        people: PeopleUpdateSchema.exactOptional(),
        purchase: PurchaseUpdateSchema.exactOptional(),
        ratings: RatingsUpdateSchema.exactOptional(),
        recentlyAdded: RecentlyAddedUpdateSchema.exactOptional(),
        sharedLinks: SharedLinksUpdateSchema.exactOptional(),
        tags: TagsUpdateSchema.exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(z.array(SessionResponseDtoSchema)),
  getAdminUsersIdStatistics: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}/statistics',
      tags: ['Users (admin)'],
      summary: 'Retrieve user statistics',
      description: 'Retrieve asset statistics for a specific user.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        isFavorite: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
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
      z.object({
        assetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        isOwned: z.stringbool().exactOptional(),
        isShared: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.array(AlbumResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        albumName: z.string().meta({ description: 'Album name' }).exactOptional(),
        albumThumbnailAssetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'Album thumbnail asset ID' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Album description' })
          .exactOptional(),
        isActivityEnabled: z
          .boolean()
          .meta({ description: 'Enable activity feed' })
          .exactOptional(),
        order: AssetOrderSchema.exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ids: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'IDs to process' }),
      }),
    )
    .output(z.array(BulkIdResponseDtoSchema)),
  deleteAlbumsIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/albums/{id}/assets',
      tags: ['Albums'],
      summary: 'Remove assets from an album',
      description: 'Remove multiple assets from a specific album by its ID.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ids: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'IDs to process' }),
      }),
    )
    .output(z.array(BulkIdResponseDtoSchema)),
  getAlbumsIdMapMarkers: oc
    .route({
      method: 'GET',
      path: '/albums/{id}/map-markers',
      tags: ['Albums'],
      summary: 'Retrieve album map markers',
      description: 'Retrieve map marker information for a specific album by its ID.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    )
    .output(z.array(MapMarkerResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        userId: z.string(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        userId: z.string(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        albumUsers: z
          .array(AlbumUserAddDtoSchema)
          .min(1)
          .meta({ description: 'Album users to add' }),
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
    .output(z.array(ApiKeyResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        name: z.string().meta({ description: 'API key name' }).exactOptional(),
        permissions: z
          .array(PermissionSchema)
          .min(1)
          .meta({ description: 'List of permissions' })
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        assetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        isEdited: z.stringbool().exactOptional(),
        isProgressive: z.stringbool().exactOptional(),
        isTransparent: z.stringbool().exactOptional(),
        type: AssetFileTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(AssetFileResponseDtoSchema)),
  getAssetFilesId: oc
    .route({
      method: 'GET',
      path: '/asset-files/{id}',
      tags: ['Asset files'],
      summary: 'Retrieve an asset file',
      description: 'Returns metadata about a specific asset file.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
    .input(z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }))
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
    .output(z.array(AssetMetadataBulkResponseDtoSchema)),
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
      z.object({
        isFavorite: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        dateTimeOriginal: z
          .string()
          .meta({ description: 'Original date and time' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Asset description' })
          .exactOptional(),
        isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
        latitude: z
          .number()
          .min(-90)
          .max(90)
          .meta({ description: 'Latitude coordinate' })
          .exactOptional(),
        livePhotoVideoId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .nullable()
          .meta({ description: 'Live photo video ID' })
          .exactOptional(),
        longitude: z
          .number()
          .min(-180)
          .max(180)
          .meta({ description: 'Longitude coordinate' })
          .exactOptional(),
        rating: z
          .int()
          .min(-1)
          .max(5)
          .nullable()
          .meta({
            description: 'Rating in range [1-5] (starred), -1 (rejected), or null (unrated)',
          })
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        edits: z
          .array(AssetEditActionItemDtoSchema)
          .min(1)
          .meta({ description: 'List of edit actions to apply (crop, rotate, or mirror)' }),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(z.array(AssetMetadataResponseDtoSchema)),
  putAssetsIdMetadata: oc
    .route({
      method: 'PUT',
      path: '/assets/{id}/metadata',
      tags: ['Assets'],
      summary: 'Update asset metadata',
      description: 'Update or add metadata key-value pairs for the specified asset.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        items: z
          .array(AssetMetadataUpsertItemDtoSchema)
          .meta({ description: 'Metadata items to upsert' }),
      }),
    )
    .output(z.array(AssetMetadataResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        key: z.string(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        key: z.string(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(z.array(AssetOcrResponseDtoSchema)),
  getAssetsIdOriginal: oc
    .route({
      method: 'GET',
      path: '/assets/{id}/original',
      tags: ['Assets'],
      summary: 'Download original asset',
      description: 'Downloads the original file of the specified asset.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        edited: z.stringbool().exactOptional(),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        edited: z.stringbool().exactOptional(),
        key: z.string().exactOptional(),
        size: AssetMediaSizeSchema.exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        sessionId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        sessionId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        variantIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9007199254740991),
        ),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        filename: z.string().regex(/^(init\.mp4|seg_\d+\.m4s)$/),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        sessionId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        variantIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9007199254740991),
        ),
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
    .output(z.array(ClusterGroupRequestResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(z.array(ClusterGroupRequestResponseDtoSchema)),
  putClusterGroupsIdRequests: oc
    .route({
      method: 'PUT',
      path: '/cluster-groups/{id}/requests',
      tags: ['Cluster groups'],
      summary: 'Create a cluster group request',
      description: 'Ask another user to join the cluster group of the current user.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'User to invite into the cluster group' }),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(z.array(UserResponseDtoSchema)),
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
      z.object({
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        archiveName: z
          .string()
          .meta({ description: 'The name of the archive to download, without extension' })
          .exactOptional(),
        assetIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Asset IDs' }),
        edited: z
          .boolean()
          .meta({ description: 'Download edited asset if available' })
          .exactOptional(),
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
      z.object({
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'Album ID to download' })
          .exactOptional(),
        archiveSize: z
          .int()
          .min(1)
          .max(9007199254740991)
          .meta({ description: 'Archive size limit in bytes' })
          .exactOptional(),
        assetIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Asset IDs to download' })
          .exactOptional(),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'User ID to download assets from' })
          .exactOptional(),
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
    .output(z.array(DuplicateResponseDtoSchema)),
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
    .output(z.array(BulkIdResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(z.array(AssetFaceResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        force: z.boolean().meta({ description: 'Force delete even if person has other faces' }),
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
      z.object({
        name: QueueNameSchema,
        command: QueueCommandSchema,
        force: z
          .boolean()
          .meta({ description: 'Force the command execution (if applicable)' })
          .exactOptional(),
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
    .output(z.array(LibraryResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        exclusionPatterns: z
          .array(z.string())
          .max(128)
          .meta({ description: 'Exclusion patterns (max 128)' })
          .exactOptional(),
        importPaths: z
          .array(z.string())
          .max(128)
          .meta({ description: 'Import paths (max 128)' })
          .exactOptional(),
        name: z.string().min(1).meta({ description: 'Library name' }).exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        exclusionPatterns: z
          .array(z.string())
          .max(128)
          .meta({ description: 'Exclusion patterns (max 128)' })
          .exactOptional(),
        importPaths: z
          .array(z.string())
          .max(128)
          .meta({ description: 'Import paths to validate (max 128)' })
          .exactOptional(),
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
      z.object({
        fileCreatedAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        fileCreatedBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        isArchived: z.stringbool().exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        withPartners: z.stringbool().exactOptional(),
        withSharedAlbums: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(MapMarkerResponseDtoSchema)),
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
      z.object({
        lat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        lon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(z.array(MapReverseGeocodeResponseDtoSchema)),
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
      z.object({
        for: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        isSaved: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        isUpcoming: z.stringbool().exactOptional(),
        order: MemorySearchOrderSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .exactOptional(),
        type: MemoryTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(MemoryResponseDtoSchema)),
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
      z.object({
        for: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        isSaved: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        isUpcoming: z.stringbool().exactOptional(),
        order: MemorySearchOrderSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .exactOptional(),
        type: MemoryTypeSchema.exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        isSaved: z.boolean().meta({ description: 'Is memory saved' }).exactOptional(),
        memoryAt: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ description: 'Memory date', examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        seenAt: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Date when memory was seen',
            examples: ['2024-01-01T00:00:00.000Z'],
          })
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ids: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'IDs to process' }),
      }),
    )
    .output(z.array(BulkIdResponseDtoSchema)),
  deleteMemoriesIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/memories/{id}/assets',
      tags: ['Memories'],
      summary: 'Remove assets from a memory',
      description: 'Remove a list of asset IDs from a specific memory.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ids: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'IDs to process' }),
      }),
    )
    .output(z.array(BulkIdResponseDtoSchema)),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      tags: ['Notifications'],
      summary: 'Retrieve notifications',
      description: 'Retrieve a list of notifications.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        level: NotificationLevelSchema.exactOptional(),
        type: NotificationTypeSchema.exactOptional(),
        unread: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(NotificationDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        readAt: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .nullable()
          .meta({
            description: 'Date when notification was read',
            examples: ['2024-01-01T00:00:00.000Z'],
          })
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
    .input(z.object({ direction: PartnerDirectionSchema }))
    .output(z.array(PartnerResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        inTimeline: z.boolean().meta({ description: 'Show partner assets in timeline' }),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PasskeyResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        name: z.string().min(1).nullable().meta({ description: 'Passkey name' }),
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
      z.object({
        closestAssetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        closestPersonId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isHidden: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .default(1)
          .exactOptional(),
        sharedById: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .exactOptional(),
        sharedWithId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(500)
          .exactOptional(),
        withHidden: z.stringbool().exactOptional(),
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
    .output(z.array(BulkIdResponseDtoSchema)),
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
    .output(z.array(BulkIdResponseDtoSchema)),
  getPeopleUsers: oc
    .route({
      method: 'GET',
      path: '/people/users',
      tags: ['People'],
      summary: 'Get people access',
      description: 'Retrieve a list of users and the people to which they have been given access',
    })
    .input(
      z.object({
        direction: SharingDirectionSchema.exactOptional(),
        personId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .exactOptional(),
        role: PersonUserRoleSchema.exactOptional(),
        sharedById: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .exactOptional(),
        sharedWithId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        birthDate: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .nullable()
          .meta({ description: 'Person date of birth' })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
          .nullable()
          .meta({ description: 'Person color (hex)' })
          .exactOptional(),
        featureFaceAssetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'Asset ID used for feature face thumbnail' })
          .exactOptional(),
        isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
        isHidden: z.boolean().meta({ description: 'Person visibility (hidden)' }).exactOptional(),
        name: z.string().nullable().meta({ description: 'Person name' }).exactOptional(),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .meta({ description: 'Restrict the update to the person record of this User ID' })
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        userId: z.string().exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ids: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Person IDs to merge' }),
      }),
    )
    .output(z.array(BulkIdResponseDtoSchema)),
  putPeopleIdReassign: oc
    .route({
      method: 'PUT',
      path: '/people/{id}/reassign',
      tags: ['People'],
      summary: 'Reassign faces',
      description: 'Bulk reassign a list of faces to a different person.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        data: z.array(AssetFaceUpdateItemSchema).meta({ description: 'Face update items' }),
      }),
    )
    .output(z.array(PersonResponseDtoSchema)),
  getPeopleIdStatistics: oc
    .route({
      method: 'GET',
      path: '/people/{id}/statistics',
      tags: ['People'],
      summary: 'Get person statistics',
      description: 'Retrieve statistics about a specific person.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        description: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .output(z.array(PluginResponseDtoSchema)),
  getPluginsMethods: oc
    .route({
      method: 'GET',
      path: '/plugins/methods',
      tags: ['Plugins'],
      summary: 'Retrieve plugin methods',
      description: 'Retrieve a list of plugin methods',
    })
    .input(
      z.object({
        description: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pluginName: z.string().exactOptional(),
        pluginVersion: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trigger: WorkflowTriggerSchema.exactOptional(),
        type: WorkflowTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(PluginMethodResponseDtoSchema)),
  getPluginsTemplates: oc
    .route({
      method: 'GET',
      path: '/plugins/templates',
      tags: ['Plugins'],
      summary: 'Retrieve workflow templates',
      description: 'Retrieve workflow templates provided by installed plugins',
    })
    .output(z.array(PluginTemplateResponseDtoSchema)),
  getPluginsId: oc
    .route({
      method: 'GET',
      path: '/plugins/{id}',
      tags: ['Plugins'],
      summary: 'Retrieve a plugin',
      description: 'Retrieve information about a specific plugin by its ID.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
    .output(z.array(QueueResponseDtoSchema)),
  getQueuesName: oc
    .route({
      method: 'GET',
      path: '/queues/{name}',
      tags: ['Queues'],
      summary: 'Retrieve a queue',
      description: 'Retrieves a specific queue by its name.',
    })
    .input(z.object({ name: QueueNameSchema }))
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
      z.object({
        name: QueueNameSchema,
        isPaused: z.boolean().meta({ description: 'Whether to pause the queue' }).exactOptional(),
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
      z.object({
        name: QueueNameSchema,
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueueJobStatusSchema),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(QueueJobResponseDtoSchema)),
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
      z.object({
        name: QueueNameSchema,
        failed: z
          .boolean()
          .meta({ description: 'If true, will also remove failed jobs from the queue.' })
          .exactOptional(),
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
    .output(z.array(AssetResponseDtoSchema)),
  getSearchExplore: oc
    .route({
      method: 'GET',
      path: '/search/explore',
      tags: ['Search'],
      summary: 'Retrieve explore data',
      description: 'Retrieve data for the explore section, such as popular people and places.',
    })
    .output(z.array(SearchExploreResponseDtoSchema)),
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
      z.object({
        albumIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .uuid()
                .regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
            ),
          )
          .exactOptional(),
        city: z.string().nullable().exactOptional(),
        country: z.string().nullable().exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        isEncoded: z.stringbool().exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isMotion: z.stringbool().exactOptional(),
        isNotInAlbum: z.stringbool().exactOptional(),
        isOffline: z.stringbool().exactOptional(),
        lensModel: z.string().nullable().exactOptional(),
        libraryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .nullable()
          .exactOptional(),
        make: z.string().nullable().exactOptional(),
        minFileSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .exactOptional(),
        model: z.string().nullable().exactOptional(),
        ocr: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .uuid()
                .regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
            ),
          )
          .exactOptional(),
        rating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(5),
              )
              .nullable(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(250)
          .exactOptional(),
        state: z.string().nullable().exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .uuid()
                    .regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                    ),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        takenAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        takenBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        trashedAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        trashedBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        type: AssetTypeEnumSchema.exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withDeleted: z.stringbool().exactOptional(),
        withExif: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(AssetResponseDtoSchema)),
  postSearchMetadata: oc
    .route({
      method: 'POST',
      path: '/search/metadata',
      tags: ['Search'],
      summary: 'Search assets by metadata',
      description: 'Search for assets based on various metadata criteria.',
    })
    .input(
      z.object({
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        albumIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Filter by album IDs', deprecated: true })
          .exactOptional(),
        checksum: z
          .string()
          .meta({ description: 'Filter by file checksum', deprecated: true })
          .exactOptional(),
        city: z
          .string()
          .nullable()
          .meta({ description: 'Filter by city name', deprecated: true })
          .exactOptional(),
        country: z
          .string()
          .nullable()
          .meta({ description: 'Filter by country name', deprecated: true })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Filter by creation date (after)',
            examples: ['2024-01-01T00:00:00.000Z'],
            deprecated: true,
          })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Filter by creation date (before)',
            examples: ['2024-01-01T00:00:00.000Z'],
            deprecated: true,
          })
          .exactOptional(),
        cursor: z
          .string()
          .min(1)
          .meta({ description: 'Cursor for the next page of results' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Filter by description text', deprecated: true })
          .exactOptional(),
        encodedVideoPath: z
          .string()
          .meta({ description: 'Filter by encoded video file path', deprecated: true })
          .exactOptional(),
        filter: SearchFilterSchema.exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'Filter by asset ID', deprecated: true })
          .exactOptional(),
        isEncoded: z
          .boolean()
          .meta({ description: 'Filter by encoded status', deprecated: true })
          .exactOptional(),
        isFavorite: z
          .boolean()
          .meta({ description: 'Filter by favorite status', deprecated: true })
          .exactOptional(),
        isMotion: z
          .boolean()
          .meta({ description: 'Filter by motion photo status', deprecated: true })
          .exactOptional(),
        isNotInAlbum: z
          .boolean()
          .meta({ description: 'Filter assets not in any album', deprecated: true })
          .exactOptional(),
        isOffline: z
          .boolean()
          .meta({ description: 'Filter by offline status', deprecated: true })
          .exactOptional(),
        lensModel: z
          .string()
          .nullable()
          .meta({ description: 'Filter by lens model', deprecated: true })
          .exactOptional(),
        libraryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .nullable()
          .meta({ description: 'Library ID to filter by', deprecated: true })
          .exactOptional(),
        make: z
          .string()
          .nullable()
          .meta({ description: 'Filter by camera make', deprecated: true })
          .exactOptional(),
        model: z
          .string()
          .nullable()
          .meta({ description: 'Filter by camera model', deprecated: true })
          .exactOptional(),
        ocr: z
          .string()
          .meta({ description: 'Filter by OCR text content', deprecated: true })
          .exactOptional(),
        order: AssetOrderSchema.exactOptional(),
        orderBy: SearchOrderSchema.exactOptional(),
        originalFileName: z
          .string()
          .meta({ description: 'Filter by original file name', deprecated: true })
          .exactOptional(),
        originalPath: z
          .string()
          .meta({ description: 'Filter by original file path', deprecated: true })
          .exactOptional(),
        page: z
          .int()
          .min(1)
          .max(9007199254740991)
          .meta({ description: 'Page number', deprecated: true })
          .exactOptional(),
        personIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Filter by person IDs', deprecated: true })
          .exactOptional(),
        previewPath: z
          .string()
          .meta({ description: 'Filter by preview file path', deprecated: true })
          .exactOptional(),
        rating: z
          .int()
          .min(1)
          .max(5)
          .nullable()
          .meta({ description: 'Filter by rating [1-5], or null for unrated', deprecated: true })
          .exactOptional(),
        size: z
          .int()
          .min(1)
          .max(1000)
          .default(250)
          .meta({ description: 'Number of results to return' })
          .exactOptional(),
        state: z
          .string()
          .nullable()
          .meta({ description: 'Filter by state/province name', deprecated: true })
          .exactOptional(),
        tagIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .nullable()
          .meta({ description: 'Filter by tag IDs', deprecated: true })
          .exactOptional(),
        takenAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Filter by taken date (after)',
            examples: ['2024-01-01T00:00:00.000Z'],
            deprecated: true,
          })
          .exactOptional(),
        takenBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Filter by taken date (before)',
            examples: ['2024-01-01T00:00:00.000Z'],
            deprecated: true,
          })
          .exactOptional(),
        thumbnailPath: z
          .string()
          .meta({ description: 'Filter by thumbnail file path', deprecated: true })
          .exactOptional(),
        trashedAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Filter by trash date (after)',
            examples: ['2024-01-01T00:00:00.000Z'],
            deprecated: true,
          })
          .exactOptional(),
        trashedBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Filter by trash date (before)',
            examples: ['2024-01-01T00:00:00.000Z'],
            deprecated: true,
          })
          .exactOptional(),
        type: AssetTypeEnumSchema.exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Filter by update date (after)',
            examples: ['2024-01-01T00:00:00.000Z'],
            deprecated: true,
          })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({
            description: 'Filter by update date (before)',
            examples: ['2024-01-01T00:00:00.000Z'],
            deprecated: true,
          })
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withDeleted: z
          .boolean()
          .meta({ description: 'Include deleted assets', deprecated: true })
          .exactOptional(),
        withExif: z
          .boolean()
          .meta({ description: 'Include EXIF data in response' })
          .exactOptional(),
        withPeople: z
          .boolean()
          .meta({ description: 'Include people data in response' })
          .exactOptional(),
        withStacked: z.boolean().meta({ description: 'Include stacked assets' }).exactOptional(),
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
    .input(z.object({ name: z.string(), withHidden: z.stringbool().exactOptional() }))
    .output(z.array(PersonResponseDtoSchema)),
  getSearchPlaces: oc
    .route({
      method: 'GET',
      path: '/search/places',
      tags: ['Search'],
      summary: 'Search places',
      description: 'Search for places by name.',
    })
    .input(z.object({ name: z.string() }))
    .output(z.array(PlacesResponseDtoSchema)),
  postSearchRandom: oc
    .route({
      method: 'POST',
      path: '/search/random',
      tags: ['Search'],
      summary: 'Search random assets',
      description: 'Retrieve a random selection of assets based on the provided criteria.',
    })
    .input(RandomSearchDtoSchema)
    .output(z.array(AssetResponseDtoSchema)),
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
      z.object({
        country: z.string().exactOptional(),
        includeNull: z.stringbool().exactOptional(),
        lensModel: z.string().exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        state: z.string().exactOptional(),
        type: SearchSuggestionTypeSchema,
      }),
    )
    .output(z.array(z.string())),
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
    .output(z.array(ServerVersionHistoryResponseDtoSchema)),
  getSessions: oc
    .route({
      method: 'GET',
      path: '/sessions',
      tags: ['Sessions'],
      summary: 'Retrieve sessions',
      description: 'Retrieve a list of sessions for the user.',
    })
    .output(z.array(SessionResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        isPendingSyncReset: z
          .boolean()
          .meta({ description: 'Reset pending sync state' })
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SharedLinkResponseDtoSchema)),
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
      z.object({
        key: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        password: z.string().meta({ description: 'Shared link password', examples: ['password'] }),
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
    .input(z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }))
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        allowDownload: z.boolean().meta({ description: 'Allow downloads' }).exactOptional(),
        allowUpload: z.boolean().meta({ description: 'Allow uploads' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Link description' })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .nullable()
          .meta({ description: 'Expiration date', examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        password: z.string().nullable().meta({ description: 'Link password' }).exactOptional(),
        showMetadata: z.boolean().meta({ description: 'Show metadata' }).exactOptional(),
        slug: z.string().nullable().meta({ description: 'Custom URL slug' }).exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        assetIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Asset IDs' }),
      }),
    )
    .output(z.array(AssetIdsResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        assetIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'Asset IDs' }),
      }),
    )
    .output(z.array(AssetIdsResponseDtoSchema)),
  getStacks: oc
    .route({
      method: 'GET',
      path: '/stacks',
      tags: ['Stacks'],
      summary: 'Retrieve stacks',
      description: 'Retrieve a list of stacks.',
    })
    .input(
      z.object({
        primaryAssetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
    )
    .output(z.array(StackResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        primaryAssetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .meta({ description: 'Primary asset ID' })
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        assetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
    .output(z.array(SyncAckDtoSchema)),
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
    .output(z.array(TagResponseDtoSchema)),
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
    .output(z.array(TagResponseDtoSchema)),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        color: z
          .string()
          .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
          .nullable()
          .meta({ description: 'Tag color (hex)' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[^\/]*$/)
          .meta({ description: 'Tag name' })
          .exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ids: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'IDs to process' }),
      }),
    )
    .output(z.array(BulkIdResponseDtoSchema)),
  deleteTagsIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/tags/{id}/assets',
      tags: ['Tags'],
      summary: 'Untag assets',
      description: 'Remove a tag from all the specified assets.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ids: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
          )
          .meta({ description: 'IDs to process' }),
      }),
    )
    .output(z.array(BulkIdResponseDtoSchema)),
  getTimelineBucket: oc
    .route({
      method: 'GET',
      path: '/timeline/bucket',
      tags: ['Timeline'],
      summary: 'Get time bucket',
      description: 'Retrieve a string of all asset ids in a given time bucket.',
    })
    .input(
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        bbox: z
          .string()
          .meta({ examples: ['11.075683,49.416711,11.117589,49.454875'] })
          .exactOptional(),
        hasCoordinates: z.stringbool().exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        key: z.string().exactOptional(),
        order: AssetOrderSchema.exactOptional(),
        orderBy: AssetOrderBySchema.exactOptional(),
        personId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        slug: z.string().exactOptional(),
        tagId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        timeBucket: z.string().meta({ examples: ['2024-01-01T00:00:00.000Z'] }),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withCoordinates: z.stringbool().exactOptional(),
        withPartners: z.stringbool().exactOptional(),
        withStacked: z.stringbool().exactOptional(),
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
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        bbox: z
          .string()
          .meta({ examples: ['11.075683,49.416711,11.117589,49.454875'] })
          .exactOptional(),
        hasCoordinates: z.stringbool().exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        key: z.string().exactOptional(),
        order: AssetOrderSchema.exactOptional(),
        orderBy: AssetOrderBySchema.exactOptional(),
        personId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        slug: z.string().exactOptional(),
        tagId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withCoordinates: z.stringbool().exactOptional(),
        withPartners: z.stringbool().exactOptional(),
        withStacked: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(TimeBucketsResponseDtoSchema)),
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
    .output(z.array(UserResponseDtoSchema)),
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
      z.object({
        from: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        to: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        type: CalendarHeatmapTypeSchema.default('Upload').exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
    .input(z.object({ path: z.string() }))
    .output(z.array(AssetResponseDtoSchema)),
  getViewFolderUniquePaths: oc
    .route({
      method: 'GET',
      path: '/view/folder/unique-paths',
      tags: ['Views'],
      summary: 'Retrieve unique paths',
      description: 'Retrieve a list of unique folder paths from asset original paths.',
    })
    .output(z.array(z.string())),
  getWorkflows: oc
    .route({
      method: 'GET',
      path: '/workflows',
      tags: ['Workflows'],
      summary: 'List all workflows',
      description: 'Retrieve a list of workflows available to the authenticated user.',
    })
    .input(
      z.object({
        description: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        logging: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        trigger: WorkflowTriggerSchema.exactOptional(),
      }),
    )
    .output(z.array(WorkflowResponseDtoSchema)),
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
    .output(z.array(WorkflowTriggerResponseDtoSchema)),
  getWorkflowsId: oc
    .route({
      method: 'GET',
      path: '/workflows/{id}',
      tags: ['Workflows'],
      summary: 'Retrieve a workflow',
      description: 'Retrieve information about a specific workflow by its ID.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Workflow description' })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Workflow enabled' }).exactOptional(),
        logging: z.boolean().meta({ description: 'Workflow logs run results' }).exactOptional(),
        name: z.string().nullable().meta({ description: 'Workflow name' }).exactOptional(),
        steps: z.array(WorkflowStepDtoSchema).exactOptional(),
        trigger: WorkflowTriggerSchema.exactOptional(),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        before: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(9007199254740991),
          )
          .default(50)
          .exactOptional(),
        result: WorkflowResultSchema.exactOptional(),
      }),
    )
    .output(z.array(WorkflowLogEntryDtoSchema)),
  getWorkflowsIdShare: oc
    .route({
      method: 'GET',
      path: '/workflows/{id}/share',
      tags: ['Workflows'],
      summary: 'Retrieve a workflow',
      description: 'Retrieve a workflow details without ids, default values, etc.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(WorkflowShareResponseDtoSchema),
}
