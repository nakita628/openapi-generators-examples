import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ filename: z.string().regex(/^[a-zA-Z0-9_\-.]+$/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReport: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.int().gt(0).max(9007199254740991).default(500).exactOptional(),
        type: IntegrityReportSchema,
      }),
    )
    .output(IntegrityReportResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIntegrityReportId: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReportIdFile: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReportTypeCsv: t.procedure
    .input(z.object({ type: IntegrityReportSchema }))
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
      z.object({ name: z.string(), template: z.string().meta({ description: 'Template name' }) }),
    )
    .output(TemplateResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTemplatesNamePreview: t.procedure
    .input(
      z.object({
        name: EmailTemplateSchema,
        template: z.string().meta({ description: 'Template name' }),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        withDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(UserAdminResponseDtoSchema))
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(UserAdminResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersId: t.procedure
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
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersId: t.procedure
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
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdCalendarHeatmap: t.procedure
    .input(
      z.object({
        from: z.iso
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
          ),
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
    .output(CalendarHeatmapResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdPreferences: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(UserPreferencesResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdPreferences: t.procedure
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
    .output(UserPreferencesResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersIdRestore: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdSessions: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(z.array(SessionResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdStatistics: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        isFavorite: z.boolean().exactOptional(),
        isTrashed: z.boolean().exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
      }),
    )
    .output(AssetStatsResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
