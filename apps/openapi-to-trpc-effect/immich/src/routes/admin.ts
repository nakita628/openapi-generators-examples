import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getAdminConfig: t.procedure.output(Schema.toStandardSchemaV1(AdminConfigDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminConfig: t.procedure
    .input(Schema.toStandardSchemaV1(AdminConfigDtoSchema))
    .output(Schema.toStandardSchemaV1(AdminConfigDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminConfigDefaults: t.procedure
    .output(Schema.toStandardSchemaV1(AdminConfigDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminConfigStorageTemplate: t.procedure
    .output(Schema.toStandardSchemaV1(StorageTemplateOptionsResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminConfigStorageTemplatePreview: t.procedure
    .input(Schema.toStandardSchemaV1(StorageTemplatePreviewDtoSchema))
    .output(Schema.toStandardSchemaV1(StorageTemplatePreviewResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDatabaseBackups: t.procedure
    .output(Schema.toStandardSchemaV1(DatabaseBackupListResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDatabaseBackups: t.procedure
    .input(Schema.toStandardSchemaV1(DatabaseBackupDeleteDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDatabaseBackupsStartRestore: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminDatabaseBackupsUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminDatabaseBackupsFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_\-.]+$/)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(9007199254740991),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
          type: IntegrityReportSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrityReportResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIntegrityReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReportIdFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReportTypeCsv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: IntegrityReportSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegritySummary: t.procedure
    .output(Schema.toStandardSchemaV1(IntegrityReportSummaryResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMaintenance: t.procedure
    .input(Schema.toStandardSchemaV1(SetMaintenanceModeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminMaintenanceDetectInstall: t.procedure
    .output(Schema.toStandardSchemaV1(MaintenanceDetectInstallResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMaintenanceLogin: t.procedure
    .input(Schema.toStandardSchemaV1(MaintenanceLoginDtoSchema))
    .output(Schema.toStandardSchemaV1(MaintenanceAuthDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminMaintenanceStatus: t.procedure
    .output(Schema.toStandardSchemaV1(MaintenanceStatusResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationCreateDtoSchema))
    .output(Schema.toStandardSchemaV1(NotificationDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTemplatesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          template: Schema.String.annotate({ description: 'Template name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTemplatesNamePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: EmailTemplateSchema,
          template: Schema.String.annotate({ description: 'Template name' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTestEmail: t.procedure
    .input(Schema.toStandardSchemaV1(AdminConfigSmtpDtoSchema))
    .output(Schema.toStandardSchemaV1(TestEmailResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          withDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserAdminResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserAdminCreateDtoSchema))
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          avatarColor: Schema.optionalKey(Schema.Union([UserAvatarColorSchema, Schema.Null])),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.isPattern(
                /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
              ),
            ).annotate({ description: 'User email' }),
          ),
          isAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Grant admin privileges' }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'User name' }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ description: 'User password' })),
          pinCode: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d{6}$/))).annotate({
              description: 'PIN code',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          quotaSizeInBytes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9007199254740991),
              ),
            ).annotate({ description: 'Storage quota in bytes' }),
          ),
          shouldChangePassword: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Require password change on next login' }),
          ),
          storageLabel: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Storage label' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          force: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Force delete even if user has assets' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdCalendarHeatmap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          ),
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          ),
          type: CalendarHeatmapTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Upload')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarHeatmapResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPreferencesResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          albums: Schema.optionalKey(AlbumsUpdateSchema),
          avatar: Schema.optionalKey(AvatarUpdateSchema),
          cast: Schema.optionalKey(CastUpdateSchema),
          download: Schema.optionalKey(DownloadUpdateSchema),
          emailNotifications: Schema.optionalKey(EmailNotificationsUpdateSchema),
          folders: Schema.optionalKey(FoldersUpdateSchema),
          memories: Schema.optionalKey(MemoriesUpdateSchema),
          people: Schema.optionalKey(PeopleUpdateSchema),
          purchase: Schema.optionalKey(PurchaseUpdateSchema),
          ratings: Schema.optionalKey(RatingsUpdateSchema),
          recentlyAdded: Schema.optionalKey(RecentlyAddedUpdateSchema),
          sharedLinks: Schema.optionalKey(SharedLinksUpdateSchema),
          tags: Schema.optionalKey(TagsUpdateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPreferencesResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SessionResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          isTrashed: Schema.optionalKey(Schema.Boolean),
          visibility: Schema.optionalKey(AssetVisibilitySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetStatsResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
