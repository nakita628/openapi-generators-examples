import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdminConfigDtoSchema,
  AdminConfigSmtpDtoSchema,
  AlbumsUpdateSchema,
  AssetStatsResponseDtoSchema,
  AssetVisibilitySchema,
  AvatarUpdateSchema,
  CalendarHeatmapResponseDtoSchema,
  CalendarHeatmapTypeSchema,
  CastUpdateSchema,
  DatabaseBackupDeleteDtoSchema,
  DatabaseBackupListResponseDtoSchema,
  DownloadUpdateSchema,
  EmailNotificationsUpdateSchema,
  EmailTemplateSchema,
  FoldersUpdateSchema,
  IntegrityReportResponseDtoSchema,
  IntegrityReportSchema,
  IntegrityReportSummaryResponseDtoSchema,
  MaintenanceAuthDtoSchema,
  MaintenanceDetectInstallResponseDtoSchema,
  MaintenanceLoginDtoSchema,
  MaintenanceStatusResponseDtoSchema,
  MemoriesUpdateSchema,
  NotificationCreateDtoSchema,
  NotificationDtoSchema,
  PeopleUpdateSchema,
  PurchaseUpdateSchema,
  RatingsUpdateSchema,
  RecentlyAddedUpdateSchema,
  SessionResponseDtoSchema,
  SetMaintenanceModeDtoSchema,
  SharedLinksUpdateSchema,
  StorageTemplateOptionsResponseDtoSchema,
  StorageTemplatePreviewDtoSchema,
  StorageTemplatePreviewResponseDtoSchema,
  TagsUpdateSchema,
  TemplateResponseDtoSchema,
  TestEmailResponseDtoSchema,
  UserAdminCreateDtoSchema,
  UserAdminResponseDtoSchema,
  UserAvatarColorSchema,
  UserPreferencesResponseDtoSchema,
} from '../components'

export const postAdminAuthUnlinkAll = os
  .route({
    method: 'POST',
    path: '/admin/auth/unlink-all',
    tags: ['Authentication (admin)'],
    summary: 'Unlink all OAuth accounts',
    description: 'Unlinks all OAuth accounts associated with user accounts in the system.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminConfig = os
  .route({
    method: 'GET',
    path: '/admin/config',
    tags: ['Config (admin)'],
    summary: 'Get the admin configuration',
    description: 'Retrieve admin configuration.',
  })
  .output(AdminConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminConfig = os
  .route({
    method: 'PUT',
    path: '/admin/config',
    tags: ['Config (admin)'],
    summary: 'Update the system configuration',
    description: 'Update the system configuration with a new system configuration.',
  })
  .input(AdminConfigDtoSchema)
  .output(AdminConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminConfigDefaults = os
  .route({
    method: 'GET',
    path: '/admin/config/defaults',
    tags: ['Config (admin)'],
    summary: 'Get the system configuration defaults',
    description: 'Retrieve the default value of every system configuration property.',
  })
  .output(AdminConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminConfigStorageTemplate = os
  .route({
    method: 'GET',
    path: '/admin/config/storage-template',
    tags: ['Config (admin)'],
    summary: 'Get storage template options',
    description:
      'Retrieve the storage template variables and the preset templates, each with an example path.',
  })
  .output(StorageTemplateOptionsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminConfigStorageTemplatePreview = os
  .route({
    method: 'POST',
    path: '/admin/config/storage-template/preview',
    tags: ['Config (admin)'],
    summary: 'Preview a storage template',
    description: 'Render an example path from the provided storage template.',
  })
  .input(StorageTemplatePreviewDtoSchema)
  .output(StorageTemplatePreviewResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDatabaseBackups = os
  .route({
    method: 'GET',
    path: '/admin/database-backups',
    tags: ['Database Backups (admin)'],
    summary: 'List database backups',
    description: 'Get the list of the successful and failed backups',
  })
  .output(DatabaseBackupListResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDatabaseBackups = os
  .route({
    method: 'DELETE',
    path: '/admin/database-backups',
    tags: ['Database Backups (admin)'],
    summary: 'Delete database backup',
    description: 'Delete a backup by its filename',
  })
  .input(DatabaseBackupDeleteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDatabaseBackupsStartRestore = os
  .route({
    method: 'POST',
    path: '/admin/database-backups/start-restore',
    tags: ['Database Backups (admin)'],
    summary: 'Start database backup restore flow',
    description:
      'Put Immich into maintenance mode to restore a backup (Immich must not be configured)',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDatabaseBackupsUpload = os
  .route({
    method: 'POST',
    path: '/admin/database-backups/upload',
    tags: ['Database Backups (admin)'],
    summary: 'Upload database backup',
    description: 'Uploads .sql/.sql.gz file to restore backup from',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDatabaseBackupsFilename = os
  .route({
    method: 'GET',
    path: '/admin/database-backups/{filename}',
    tags: ['Database Backups (admin)'],
    summary: 'Download database backup',
    description: 'Downloads the database backup file',
  })
  .input(v.object({ filename: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]+$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminIntegrityReport = os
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
  .output(IntegrityReportResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminIntegrityReportId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminIntegrityReportIdFile = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminIntegrityReportTypeCsv = os
  .route({
    method: 'GET',
    path: '/admin/integrity/report/{type}/csv',
    tags: ['Maintenance (admin)'],
    summary: 'Export integrity report by type as CSV',
    description: 'Get all integrity report entries for a given type as a CSV',
  })
  .input(v.object({ type: IntegrityReportSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminIntegritySummary = os
  .route({
    method: 'GET',
    path: '/admin/integrity/summary',
    tags: ['Maintenance (admin)'],
    summary: 'Get integrity report summary',
    description: 'Get a count of the items flagged in each integrity report',
  })
  .output(IntegrityReportSummaryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminMaintenance = os
  .route({
    method: 'POST',
    path: '/admin/maintenance',
    tags: ['Maintenance (admin)'],
    summary: 'Set maintenance mode',
    description: 'Put Immich into or take it out of maintenance mode',
    successStatus: 201,
  })
  .input(SetMaintenanceModeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminMaintenanceDetectInstall = os
  .route({
    method: 'GET',
    path: '/admin/maintenance/detect-install',
    tags: ['Maintenance (admin)'],
    summary: 'Detect existing install',
    description: 'Collect integrity checks and other heuristics about local data.',
  })
  .output(MaintenanceDetectInstallResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminMaintenanceLogin = os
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
  .output(MaintenanceAuthDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminMaintenanceStatus = os
  .route({
    method: 'GET',
    path: '/admin/maintenance/status',
    tags: ['Maintenance (admin)'],
    summary: 'Get maintenance mode status',
    description: 'Fetch information about the currently running maintenance action.',
  })
  .output(MaintenanceStatusResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminNotifications = os
  .route({
    method: 'POST',
    path: '/admin/notifications',
    tags: ['Notifications (admin)'],
    summary: 'Create a notification',
    description: 'Create a new notification for a specific user.',
    successStatus: 201,
  })
  .input(NotificationCreateDtoSchema)
  .output(NotificationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminNotificationsTemplatesName = os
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
  .output(TemplateResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminNotificationsTemplatesNamePreview = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminNotificationsTestEmail = os
  .route({
    method: 'POST',
    path: '/admin/notifications/test-email',
    tags: ['Notifications (admin)'],
    summary: 'Send test email',
    description: 'Send a test email using the provided SMTP configuration.',
  })
  .input(AdminConfigSmtpDtoSchema)
  .output(TestEmailResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsers = os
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
  .output(v.array(UserAdminResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsers = os
  .route({
    method: 'POST',
    path: '/admin/users',
    tags: ['Users (admin)'],
    summary: 'Create a user',
    description: 'Create a new user.',
    successStatus: 201,
  })
  .input(UserAdminCreateDtoSchema)
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersId = os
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
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersId = os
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
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991))),
          v.description('Storage quota in bytes'),
        ),
      ),
      shouldChangePassword: v.optional(
        v.pipe(v.boolean(), v.description('Require password change on next login')),
      ),
      storageLabel: v.optional(v.pipe(v.nullable(v.string()), v.description('Storage label'))),
    }),
  )
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminUsersId = os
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
      force: v.optional(v.pipe(v.boolean(), v.description('Force delete even if user has assets'))),
    }),
  )
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersIdCalendarHeatmap = os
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
  .output(CalendarHeatmapResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersIdPreferences = os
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
  .output(UserPreferencesResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminUsersIdPreferences = os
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
  .output(UserPreferencesResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminUsersIdRestore = os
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
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersIdSessions = os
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
  .output(v.array(SessionResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminUsersIdStatistics = os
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
  .output(AssetStatsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
