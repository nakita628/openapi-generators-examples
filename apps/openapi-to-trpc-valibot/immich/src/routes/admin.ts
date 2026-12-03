import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminAuthUnlinkAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfig: t.procedure.output(AdminConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminConfig: t.procedure
    .input(AdminConfigDtoSchema)
    .output(AdminConfigDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminConfigDefaults: t.procedure.output(AdminConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfigStorageTemplate: t.procedure
    .output(StorageTemplateOptionsResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminConfigStorageTemplatePreview: t.procedure
    .input(StorageTemplatePreviewDtoSchema)
    .output(StorageTemplatePreviewResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDatabaseBackups: t.procedure.output(DatabaseBackupListResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminDatabaseBackups: t.procedure.input(DatabaseBackupDeleteDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminDatabaseBackupsStartRestore: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminDatabaseBackupsUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminDatabaseBackupsFilename: t.procedure
    .input(v.object({ filename: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]+$/)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReport: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          500,
        ),
        type: IntegrityReportSchema,
      }),
    )
    .output(IntegrityReportResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIntegrityReportId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReportIdFile: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReportTypeCsv: t.procedure
    .input(v.object({ type: IntegrityReportSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegritySummary: t.procedure
    .output(IntegrityReportSummaryResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMaintenance: t.procedure.input(SetMaintenanceModeDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminMaintenanceDetectInstall: t.procedure
    .output(MaintenanceDetectInstallResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMaintenanceLogin: t.procedure
    .input(MaintenanceLoginDtoSchema)
    .output(MaintenanceAuthDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminMaintenanceStatus: t.procedure.output(MaintenanceStatusResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminNotifications: t.procedure
    .input(NotificationCreateDtoSchema)
    .output(NotificationDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTemplatesName: t.procedure
    .input(
      v.object({ name: v.string(), template: v.pipe(v.string(), v.description('Template name')) }),
    )
    .output(TemplateResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTemplatesNamePreview: t.procedure
    .input(
      v.object({
        name: EmailTemplateSchema,
        template: v.pipe(v.string(), v.description('Template name')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTestEmail: t.procedure
    .input(AdminConfigSmtpDtoSchema)
    .output(TestEmailResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(
      v.partial(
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
          withDeleted: v.boolean(),
        }),
      ),
    )
    .output(v.array(UserAdminResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsers: t.procedure
    .input(UserAdminCreateDtoSchema)
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersId: t.procedure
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
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersId: t.procedure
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
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdCalendarHeatmap: t.procedure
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
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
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
        type: v.optional(CalendarHeatmapTypeSchema, 'Upload'),
      }),
    )
    .output(CalendarHeatmapResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdPreferences: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdPreferences: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersIdRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdSessions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdStatistics: t.procedure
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
        isFavorite: v.optional(v.boolean()),
        isTrashed: v.optional(v.boolean()),
        visibility: v.optional(AssetVisibilitySchema),
      }),
    )
    .output(AssetStatsResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
