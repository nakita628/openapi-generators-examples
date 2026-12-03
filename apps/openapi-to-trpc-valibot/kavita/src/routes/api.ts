import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActivitySnapshotDtoSchema,
  AgeRatingDtoSchema,
  AgeRatingSchema,
  AnnotationDtoSchema,
  AnnotationFilterDtoSchema,
  AnnotationFilterStatementDtoSchema,
  AnnotationSortOptionDtoSchema,
  AppUserCollectionDtoSchema,
  AuditStatusSchema,
  AuditSubjectTypeSchema,
  AuthKeyDtoSchema,
  AuthKeyExpiresAtDtoSchema,
  AuthorityValidationDtoSchema,
  AuthorityValidationResultSchema,
  BookChapterItemSchema,
  BookInfoDtoSchema,
  BookPageLayoutModeSchema,
  BookmarkDtoSchema,
  BookmarkInfoDtoSchema,
  BreakPointSchema,
  BrowseGenreDtoSchema,
  BrowsePersonDtoSchema,
  BrowseTagDtoSchema,
  BulkActionDtoSchema,
  BulkChapterSizeRequestSchema,
  BulkReadingListSizeRequestSchema,
  BulkRemoveBookmarkForSeriesDtoSchema,
  BulkSeriesSizeRequestSchema,
  BulkSetSeriesProfilesSchema,
  BulkUpdateSideNavStreamVisibilityDtoSchema,
  BulkVolumeSizeRequestSchema,
  CancelKavitaPlusLicenseDtoSchema,
  CblFinalizeRequestDtoSchema,
  CblImportSummaryDtoSchema,
  CblReValidateRequestDtoSchema,
  CblRepoBrowseResultDtoSchema,
  CblRepoImportRequestDtoSchema,
  CblSavedFileDtoSchema,
  ChangeEmailOnLicenseDtoSchema,
  ChapterDetailPlusDtoSchema,
  ChapterDtoSchema,
  ChapterInfoDtoSchema,
  ChapterRestoreInfoDtoSchema,
  CheckForFilesInFolderRootsDtoSchema,
  ClientDeviceDtoSchema,
  CollectionTagBulkAddDtoSchema,
  ColorScapeDtoSchema,
  ConfirmEmailDtoSchema,
  ConfirmEmailUpdateDtoSchema,
  ConfirmMigrationEmailDtoSchema,
  ConfirmPasswordResetDtoSchema,
  CopySettingsFromLibraryDtoSchema,
  CreateEmailDeviceDtoSchema,
  CreatePersonalToCDtoSchema,
  CreateReadingListDtoSchema,
  CreateRemapRuleDtoSchema,
  DashboardStreamDtoSchema,
  DateTimeStatCountWithFormatSchema,
  DayOfWeekStatCountSchema,
  DecodeFilterDtoSchema,
  DeleteCollectionsDtoSchema,
  DeleteReadingListsDtoSchema,
  DeleteSeriesDtoSchema,
  DeviceClientBreakdownDtoSchema,
  DirectoryDtoSchema,
  DownloadBookmarkDtoSchema,
  DownloadableSiteThemeDtoSchema,
  EmailDeviceDtoSchema,
  EmailHistoryDtoSchema,
  EmailTestResultDtoSchema,
  EpubFontDtoSchema,
  ExternalCoverResponseDtoSchema,
  ExternalSeriesDetailDtoSchema,
  ExternalSourceDtoSchema,
  FieldMappingsImportResultDtoSchema,
  FileDimensionDtoSchema,
  FileExtensionBreakdownDtoSchema,
  FilterCombinationSchema,
  FilterEntityTypeSchema,
  FolderWatchStatusDtoSchema,
  FontDeleteResultDtoSchema,
  GenreTagDtoSchema,
  GenreTagDtoStatCountSchema,
  GroupedSeriesDtoSchema,
  HourEstimateRangeDtoSchema,
  IFilterDtoSchema,
  ImportFieldMappingsDtoSchema,
  Int32StatCountSchema,
  InviteUserDtoSchema,
  InviteUserResponseSchema,
  JobDtoSchema,
  JumpKeyDtoSchema,
  KavitaLocaleSchema,
  KavitaPlusAuditCategorySchema,
  KavitaPlusAuditEntryDtoSchema,
  KavitaPlusAuditSeriesInfoDtoSchema,
  KavitaPlusAuditStatsDtoSchema,
  KavitaPlusLicenseUsageDtoSchema,
  KavitaPlusMyAuditStatsDtoSchema,
  KavitaPlusProductInfoDtoSchema,
  KavitaPlusProviderHealthSnapshotDtoSchema,
  KavitaPlusRegisterResultDtoSchema,
  KepubifyStatusDtoSchema,
  KoboSyncPointDtoSchema,
  KoreaderProgressUpdateDtoSchema,
  LanguageDtoSchema,
  LayoutModeSchema,
  LibraryDtoSchema,
  LibraryDtoStatCountSchema,
  LibraryTypeSchema,
  LicenseInfoDtoSchema,
  LoginDtoSchema,
  MalStackDtoSchema,
  ManageMatchSeriesDtoSchema,
  MangaFormatStatCountSchema,
  MarkChapterReadDtoSchema,
  MarkMultipleSeriesAsReadDtoSchema,
  MarkReadDtoSchema,
  MarkVolumeReadDtoSchema,
  MarkVolumesReadDtoSchema,
  MatchSeriesDtoSchema,
  MatchSeriesInfoDtoSchema,
  MatchSeriesResultDtoSchema,
  MatchStateOptionSchema,
  MatchedExternalSeriesCountDtoSchema,
  MediaErrorDtoSchema,
  MemberDtoSchema,
  MemberInfoDtoSchema,
  MetadataProviderSchema,
  MetadataSettingsDtoSchema,
  MostReadAuthorsDtoSchema,
  NextExpectedChapterDtoSchema,
  OAuthUpstreamSchema,
  OidcPublicConfigDtoSchema,
  PageSplitOptionSchema,
  ParseBulkRequestDtoSchema,
  ParseBulkResponseDtoSchema,
  ParseResultDtoSchema,
  PdfScrollModeSchema,
  PdfSpreadModeSchema,
  PdfThemeSchema,
  PersonAliasCheckDtoSchema,
  PersonDtoSchema,
  PersonDtoStatCountSchema,
  PersonFilterDtoSchema,
  PersonFilterStatementDtoSchema,
  PersonMergeDtoSchema,
  PersonRoleSchema,
  PersonSortOptionDtoSchema,
  PersonalToCDtoSchema,
  PlusMediaFormatSchema,
  ProfileStatBarDtoSchema,
  ProgressDtoSchema,
  PromoteCollectionsDtoSchema,
  PromoteReadingListsDtoSchema,
  PublicationStatusStatCountSchema,
  QueryContextSchema,
  RatingDtoSchema,
  ReadStatusTransitionRuleSchema,
  ReadTimeByHourDtoSchema,
  ReaderModeSchema,
  ReadingActivityGraphEntryDtoSchema,
  ReadingDirectionSchema,
  ReadingHistoryItemDtoSchema,
  ReadingListDtoSchema,
  ReadingListFilterDtoSchema,
  ReadingListFilterStatementDtoSchema,
  ReadingListInfoDtoSchema,
  ReadingListItemDtoSchema,
  ReadingListSortOptionDtoSchema,
  ReadingListTagDtoSchema,
  ReadingPaceDtoSchema,
  ReadingProfileKindSchema,
  ReadingSessionDtoSchema,
  RefreshSeriesDtoSchema,
  RegisterDtoSchema,
  RelatedSeriesDtoSchema,
  RelationKindSchema,
  RemapRuleDtoSchema,
  RemoveBookmarkForSeriesDtoSchema,
  RenewKavitaPlusLicenseDtoSchema,
  RereadDtoSchema,
  ResetPasswordDtoSchema,
  ReviewScrobbleTargetSchema,
  RotateAuthKeyRequestDtoSchema,
  RunMetadataMappingsRequestDtoSchema,
  ScalingOptionSchema,
  ScanFolderDtoSchema,
  ScrobbleErrorDtoSchema,
  ScrobbleEventDtoSchema,
  ScrobbleEventSortFieldSchema,
  ScrobbleHoldDtoSchema,
  ScrobbleProviderDtoSchema,
  ScrobbleProviderSchema,
  SearchResultGroupDtoSchema,
  SendSeriesToEmailDeviceDtoSchema,
  SendToEmailDeviceDtoSchema,
  SeriesByIdsDtoSchema,
  SeriesDetailDtoSchema,
  SeriesDetailPlusDtoSchema,
  SeriesDtoSchema,
  SeriesDtoStatCountSchema,
  SeriesFilterStatementDtoSchema,
  SeriesFilterV2DtoSchema,
  SeriesMetadataDtoSchema,
  SeriesSortOptionDtoSchema,
  ServerInfoSlimDtoSchema,
  ServerSettingDtoSchema,
  ServerStatisticsDtoSchema,
  SideNavStreamDtoSchema,
  SiteThemeDtoSchema,
  SmartFilterDtoSchema,
  SpreadStatsDtoSchema,
  StandaloneChapterDtoSchema,
  StatBucketDtoSchema,
  StringBreakDownDtoSchema,
  StringStatCountSchema,
  TachiyomiChapterDtoSchema,
  TagDtoSchema,
  TagDtoStatCountSchema,
  TokenRequestDtoSchema,
  TopReadDtoSchema,
  UndoKoboRemoveBookDtoSchema,
  UpdateAgeRestrictionDtoSchema,
  UpdateChapterDtoSchema,
  UpdateClientDeviceNameDtoSchema,
  UpdateDefaultThemeDtoSchema,
  UpdateEmailDeviceDtoSchema,
  UpdateEmailDtoSchema,
  UpdateKepubifyDtoSchema,
  UpdateLibraryDtoSchema,
  UpdateLibraryForUserDtoSchema,
  UpdateLicenseDtoSchema,
  UpdateNotificationDtoSchema,
  UpdatePersonDtoSchema,
  UpdateRatingDtoSchema,
  UpdateReadingListByChapterDtoSchema,
  UpdateReadingListByMultipleDtoSchema,
  UpdateReadingListByMultipleSeriesDtoSchema,
  UpdateReadingListBySeriesDtoSchema,
  UpdateReadingListByVolumeDtoSchema,
  UpdateReadingListDtoSchema,
  UpdateReadingListPositionSchema,
  UpdateRelatedSeriesDtoSchema,
  UpdateScrobbleProviderDtoSchema,
  UpdateSeriesDtoSchema,
  UpdateSeriesForTagDtoSchema,
  UpdateSeriesMetadataDtoSchema,
  UpdateStreamPositionDtoSchema,
  UpdateUserDtoSchema,
  UpdateUserReviewDtoSchema,
  UpdateUsernameRequestDtoSchema,
  UpdateVolumeDtoSchema,
  UpdateWantToReadDtoSchema,
  UploadCoverFileDtoSchema,
  UploadUrlDtoSchema,
  UserDtoSchema,
  UserParamsSchema,
  UserPreferencesDtoSchema,
  UserRatingAndReviewDtoSchema,
  UserReadStatisticsSchema,
  UserReadingProfileDtoSchema,
  UserReviewDtoSchema,
  UserReviewExtendedDtoSchema,
  UserTokenInfoDtoSchema,
  VolumeDtoSchema,
  WritingStyleSchema,
  YearMonthGroupingDtoStatCountSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAccountOidcAuthenticated: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountClearOidcLink: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccount: t.procedure.output(UserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountResetPassword: t.procedure.input(ResetPasswordDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountRegister: t.procedure
    .input(RegisterDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountLogin: t.procedure
    .input(LoginDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountRefreshAccount: t.procedure.output(UserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountRefreshToken: t.procedure
    .input(TokenRequestDtoSchema)
    .output(TokenRequestDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountRoles: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountUpdateUsername: t.procedure
    .input(UpdateUsernameRequestDtoSchema)
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdateEmail: t.procedure
    .input(UpdateEmailDtoSchema)
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdateAgeRestriction: t.procedure
    .input(UpdateAgeRestrictionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdate: t.procedure.input(UpdateUserDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountInviteUrl: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          withBaseUrl: v.boolean(),
        }),
      ),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountInvite: t.procedure
    .input(InviteUserDtoSchema)
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountConfirmEmail: t.procedure
    .input(ConfirmEmailDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountConfirmEmailUpdate: t.procedure.input(ConfirmEmailUpdateDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountConfirmPasswordReset: t.procedure
    .input(ConfirmPasswordResetDtoSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountForgotPassword: t.procedure
    .input(v.partial(v.object({ email: v.string() })))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountEmailConfirmed: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountConfirmMigrationEmail: t.procedure
    .input(ConfirmMigrationEmailDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountResendConfirmationEmail: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountOpdsUrl: t.procedure
    .input(v.partial(v.object({ authKeyName: v.string() })))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountIsEmailValid: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountAuthKeys: t.procedure.output(v.array(AuthKeyDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountRotateAuthKey: t.procedure
    .input(
      v.object({
        authKeyId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        keyLength: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(8),
          v.maxValue(32),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        expiresUtc: v.optional(v.nullable(v.string())),
      }),
    )
    .output(AuthKeyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountCreateAuthKey: t.procedure
    .input(RotateAuthKeyRequestDtoSchema)
    .output(AuthKeyDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountAuthKey: t.procedure
    .input(
      v.partial(
        v.object({
          authKeyId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiActivityCurrent: t.procedure.output(v.array(ReadingSessionDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminExists: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAnnotationAllFiltered: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.nullable(v.string()),
          statements: v.nullable(v.array(AnnotationFilterStatementDtoSchema)),
          combination: FilterCombinationSchema,
          sortOptions: AnnotationSortOptionDtoSchema,
          entityType: FilterEntityTypeSchema,
          limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(AnnotationDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAll: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(AnnotationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAllForSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(AnnotationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAnnotationId: t.procedure
    .input(
      v.object({
        annotationId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AnnotationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationCreate: t.procedure
    .input(AnnotationDtoSchema)
    .output(AnnotationDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationUpdate: t.procedure
    .input(AnnotationDtoSchema)
    .output(AnnotationDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationLike: t.procedure
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationUnlike: t.procedure
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAnnotation: t.procedure
    .input(
      v.partial(
        v.object({
          annotationId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationBulkDelete: t.procedure
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationExportFilter: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.nullable(v.string()),
          statements: v.nullable(v.array(AnnotationFilterStatementDtoSchema)),
          combination: FilterCombinationSchema,
          sortOptions: AnnotationSortOptionDtoSchema,
          entityType: FilterEntityTypeSchema,
          limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationExport: t.procedure
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookInfo: t.procedure
    .input(
      v.object({
        chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BookInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookResources: t.procedure
    .input(
      v.object({
        chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        file: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdChapters: t.procedure
    .input(
      v.object({
        chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.array(BookChapterItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookPage: t.procedure
    .input(
      v.object({
        chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblSync: t.procedure
    .input(
      v.object({
        readingListId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        force: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblFileImport: t.procedure.output(CblSavedFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCblUploadCblFile: t.procedure
    .input(UploadUrlDtoSchema)
    .output(CblSavedFileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRepoImport: t.procedure
    .input(CblRepoImportRequestDtoSchema)
    .output(v.array(CblSavedFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblReValidate: t.procedure
    .input(CblReValidateRequestDtoSchema)
    .output(CblImportSummaryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblFinalizeImport: t.procedure
    .input(CblFinalizeRequestDtoSchema)
    .output(CblImportSummaryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblRemapRules: t.procedure.output(v.array(RemapRuleDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCblRemapRules: t.procedure
    .input(CreateRemapRuleDtoSchema)
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblRemapRulesAll: t.procedure.output(v.array(RemapRuleDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCblRemapRulesIdPromote: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesIdDemote: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        cblSeriesName: v.optional(v.nullable(v.string())),
        seriesId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        volumeId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        chapterId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        cblVolume: v.optional(v.nullable(v.string())),
        cblNumber: v.optional(v.nullable(v.string())),
      }),
    )
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCblRemapRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblBrowse: t.procedure
    .input(v.object({ path: v.optional(v.string(), '') }))
    .output(CblRepoBrowseResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapterRestoreInfo: t.procedure
    .input(
      v.partial(
        v.object({
          syncPointId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ChapterRestoreInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChapterDeleteMultiple: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          chapterIds: v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChapterUpdate: t.procedure
    .input(UpdateChapterDtoSchema)
    .output(ChapterDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapterChapterDetailPlus: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ChapterDetailPlusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollection: t.procedure
    .input(
      v.object({
        ownedOnly: v.optional(v.boolean(), false),
        sortByLastModified: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(AppUserCollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCollection: t.procedure
    .input(
      v.partial(
        v.object({
          tagId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionSingle: t.procedure
    .input(
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(AppUserCollectionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionAllSeries: t.procedure
    .input(
      v.object({
        seriesId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ownedOnly: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(AppUserCollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionNameExists: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionUpdate: t.procedure
    .input(AppUserCollectionDtoSchema)
    .output(AppUserCollectionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionPromoteMultiple: t.procedure.input(PromoteCollectionsDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCollectionDeleteMultiple: t.procedure.input(DeleteCollectionsDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCollectionUpdateForSeries: t.procedure
    .input(CollectionTagBulkAddDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionUpdateSeries: t.procedure.input(UpdateSeriesForTagDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCollectionMalStacks: t.procedure.output(v.array(MalStackDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCollectionImportStack: t.procedure.input(MalStackDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiColorScapeSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeVolume: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapePerson: t.procedure
    .input(
      v.partial(
        v.object({
          personId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeReadingList: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeCollection: t.procedure
    .input(
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceCreate: t.procedure
    .input(CreateEmailDeviceDtoSchema)
    .output(EmailDeviceDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceUpdate: t.procedure
    .input(UpdateEmailDeviceDtoSchema)
    .output(EmailDeviceDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDevice: t.procedure.output(v.array(EmailDeviceDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiDevice: t.procedure
    .input(
      v.partial(
        v.object({
          deviceId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceSendTo: t.procedure.input(SendToEmailDeviceDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDeviceSendSeriesTo: t.procedure.input(SendSeriesToEmailDeviceDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDeviceClientDevices: t.procedure
    .input(v.object({ includeInactive: v.optional(v.boolean(), false) }))
    .output(v.array(ClientDeviceDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeviceClientAllDevices: t.procedure
    .input(v.object({ includeInactive: v.optional(v.boolean(), false) }))
    .output(v.array(ClientDeviceDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDeviceClientDevice: t.procedure
    .input(
      v.partial(
        v.object({
          clientDeviceId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceClientUpdateName: t.procedure.input(UpdateClientDeviceNameDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDownloadVolumeSize: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkVolumeSize: t.procedure
    .input(BulkVolumeSizeRequestSchema)
    .output(
      v.record(
        v.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadChapterSize: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkChapterSize: t.procedure
    .input(BulkChapterSizeRequestSchema)
    .output(
      v.record(
        v.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadSeriesSize: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadReadinglistSize: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkReadinglistSize: t.procedure
    .input(BulkReadingListSizeRequestSchema)
    .output(
      v.record(
        v.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkSeriesSize: t.procedure
    .input(BulkSeriesSizeRequestSchema)
    .output(
      v.record(
        v.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadVolume: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          correlationId: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          correlationId: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          correlationId: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBookmarks: t.procedure.input(DownloadBookmarkDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiEmailAll: t.procedure.output(v.array(EmailHistoryDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilterUpdateSeries: t.procedure.input(SeriesFilterV2DtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilterUpdateReadingList: t.procedure.input(ReadingListFilterDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilterUpdatePerson: t.procedure.input(PersonFilterDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilterUpdateAnnotation: t.procedure.input(AnnotationFilterDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFilter: t.procedure.output(v.array(SmartFilterDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiFilter: t.procedure
    .input(
      v.partial(
        v.object({
          filterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeSeries: t.procedure
    .input(SeriesFilterV2DtoSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeReadingList: t.procedure
    .input(ReadingListFilterDtoSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodePerson: t.procedure
    .input(PersonFilterDtoSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeAnnotation: t.procedure
    .input(AnnotationFilterDtoSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterDecode: t.procedure
    .input(DecodeFilterDtoSchema)
    .output(IFilterDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterRename: t.procedure
    .input(
      v.object({
        filterId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFontAll: t.procedure.output(v.array(EpubFontDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFont: t.procedure
    .input(
      v.partial(
        v.object({
          fontId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFont: t.procedure
    .input(
      v.object({
        fontId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(FontDeleteResultDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFontUpload: t.procedure.output(EpubFontDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFontUploadByUrl: t.procedure
    .input(v.partial(v.object({ url: v.string() })))
    .output(v.array(EpubFontDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealth: t.procedure.output(v.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImageChapterCover: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageLibraryCover: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageVolumeCover: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageSeriesCover: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageCollectionCover: t.procedure
    .input(
      v.partial(
        v.object({
          collectionTagId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageReadinglistCover: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageBookmark: t.procedure
    .input(
      v.object({
        chapterId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageNum: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        imageOffset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageWebLink: t.procedure.input(v.partial(v.object({ url: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImagePublisher: t.procedure
    .input(v.partial(v.object({ publisherName: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImagePersonCover: t.procedure
    .input(
      v.partial(
        v.object({
          personId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageUserCover: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageCoverUpload: t.procedure
    .input(v.partial(v.object({ filename: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ExternalCoverResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalVolume: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ExternalCoverResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalChapter: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ExternalCoverResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKavitaPlusAuditEntries: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          category: KavitaPlusAuditCategorySchema,
          status: AuditStatusSchema,
          subjectType: AuditSubjectTypeSchema,
          provider: ScrobbleProviderSchema,
          userId: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          seriesId: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          fromUtc: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUtc: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          search: v.nullable(v.string()),
        }),
      ),
    )
    .output(v.array(KavitaPlusAuditEntryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditEntriesSeriesSeriesId: t.procedure
    .input(
      v.object({
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(KavitaPlusAuditSeriesInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditStats: t.procedure.output(KavitaPlusAuditStatsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiKavitaPlusAuditMyStats: t.procedure.output(KavitaPlusMyAuditStatsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKavitaPlusAuditMyActivity: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          category: KavitaPlusAuditCategorySchema,
          status: AuditStatusSchema,
          subjectType: AuditSubjectTypeSchema,
          provider: ScrobbleProviderSchema,
          userId: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          seriesId: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          fromUtc: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUtc: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          search: v.nullable(v.string()),
        }),
      ),
    )
    .output(v.array(KavitaPlusAuditEntryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditFailedScrobbleEvents: t.procedure
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ContentBookIdAnnotations: t.procedure
    .input(
      v.object({
        bookId: v.string(),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3ContentBookIdAnnotations: t.procedure
    .input(v.object({ bookId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ContentCheckforchanges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiKoreaderApiKeyUsersAuth: t.procedure.input(v.object({ apiKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiKoreaderApiKeySyncsProgress: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        document: v.optional(v.nullable(v.string())),
        device_id: v.optional(v.nullable(v.string())),
        device: v.optional(v.nullable(v.string())),
        percentage: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        progress: v.optional(v.nullable(v.string())),
        timestamp: v.optional(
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
      }),
    )
    .output(KoreaderProgressUpdateDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKoreaderApiKeySyncsProgressEbookHash: t.procedure
    .input(v.object({ apiKey: v.string(), ebookHash: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryCreate: t.procedure
    .input(UpdateLibraryDtoSchema)
    .output(LibraryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryList: t.procedure
    .input(v.partial(v.object({ path: v.string() })))
    .output(v.array(DirectoryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryHasFilesAtRoot: t.procedure
    .input(CheckForFilesInFolderRootsDtoSchema)
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrary: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(LibraryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryLibraries: t.procedure.output(v.array(LibraryDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLibraryUserLibraries: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(LibraryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryJumpBar: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(JumpKeyDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryGrantAccess: t.procedure
    .input(UpdateLibraryForUserDtoSchema)
    .output(MemberDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScan: t.procedure
    .input(
      v.object({
        libraryId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        force: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryFolderWatchRetry: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(FolderWatchStatusDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryWatchStatus: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(FolderWatchStatusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScanMultiple: t.procedure.input(BulkActionDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLibraryScanAll: t.procedure
    .input(v.object({ force: v.optional(v.boolean(), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryRefreshMetadata: t.procedure
    .input(
      v.object({
        libraryId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        force: v.optional(v.boolean(), true),
        forceColorscape: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryRefreshMetadataMultiple: t.procedure
    .input(
      v.object({
        forceColorscape: v.optional(v.boolean(), true),
        ids: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        force: v.optional(v.nullable(v.boolean())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryCopySettingsFrom: t.procedure
    .input(CopySettingsFromLibraryDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScanFolder: t.procedure.input(ScanFolderDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiLibraryDelete: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibraryDeleteMultiple: t.procedure
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryNameExists: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryUpdate: t.procedure.input(UpdateLibraryDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLibraryMetadataProviders: t.procedure
    .input(v.partial(v.object({ libraryType: LibraryTypeSchema })))
    .output(v.array(MetadataProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryMetadataEnabledLibraries: t.procedure
    .output(v.array(LibraryTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryScrobbleEnabledLibraries: t.procedure
    .output(v.array(LibraryTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryType: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(LibraryTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseValidLicense: t.procedure
    .input(v.object({ forceCheck: v.optional(v.boolean(), false) }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseHasLicense: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseInfo: t.procedure
    .input(v.object({ forceCheck: v.optional(v.boolean(), false) }))
    .output(LicenseInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicense: t.procedure
    .input(UpdateLicenseDtoSchema)
    .output(KavitaPlusRegisterResultDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLicense: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLicenseReset: t.procedure.input(UpdateLicenseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLicenseResendLicense: t.procedure.output(v.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseProviderHealth: t.procedure
    .input(v.object({ forceCheck: v.optional(v.boolean(), false) }))
    .output(v.array(KavitaPlusProviderHealthSnapshotDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseStats: t.procedure.output(KavitaPlusLicenseUsageDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiLicenseCancel: t.procedure.input(CancelKavitaPlusLicenseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseProducts: t.procedure.output(v.array(KavitaPlusProductInfoDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLicenseRenew: t.procedure
    .input(RenewKavitaPlusLicenseDtoSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseChangeEmail: t.procedure
    .input(ChangeEmailOnLicenseDtoSchema)
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocale: t.procedure.output(v.array(KavitaLocaleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiManageSeriesMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          matchStateOption: MatchStateOptionSchema,
          libraryType: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          searchTerm: v.nullable(v.string()),
        }),
      ),
    )
    .output(v.array(ManageMatchSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiManageMatchedSeriesCounts: t.procedure
    .output(MatchedExternalSeriesCountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataGenres: t.procedure
    .input(v.partial(v.object({ libraryIds: v.string(), context: QueryContextSchema })))
    .output(v.array(GenreTagDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMetadataGenresWithCounts: t.procedure
    .input(UserParamsSchema)
    .output(v.array(BrowseGenreDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPeopleByRole: t.procedure
    .input(v.partial(v.object({ role: PersonRoleSchema })))
    .output(v.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPeople: t.procedure
    .input(v.partial(v.object({ libraryIds: v.string() })))
    .output(v.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataTags: t.procedure
    .input(v.partial(v.object({ libraryIds: v.string() })))
    .output(v.array(TagDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataReadinglistTags: t.procedure.output(v.array(ReadingListTagDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMetadataTagsWithCounts: t.procedure
    .input(UserParamsSchema)
    .output(v.array(BrowseTagDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAgeRatings: t.procedure
    .input(v.partial(v.object({ libraryIds: v.string() })))
    .output(v.array(AgeRatingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPublicationStatus: t.procedure
    .input(v.partial(v.object({ libraryIds: v.string() })))
    .output(v.array(AgeRatingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataLanguages: t.procedure
    .input(v.partial(v.object({ libraryIds: v.string() })))
    .output(v.array(LanguageDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAllLanguages: t.procedure.output(v.array(LanguageDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMetadataAllBcp47Languages: t.procedure.output(v.array(LanguageDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMetadataLanguageTitle: t.procedure
    .input(v.partial(v.object({ code: v.string() })))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataSeriesDetailPlus: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          libraryType: LibraryTypeSchema,
        }),
      ),
    )
    .output(SeriesDetailPlusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOAuthStart: t.procedure
    .input(v.partial(v.object({ upstream: OAuthUpstreamSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOAuthCallback: t.procedure
    .input(
      v.partial(
        v.object({
          upstream: OAuthUpstreamSchema,
          token: v.string(),
          apiKey: v.string(),
          refreshToken: v.string(),
          expiresIn: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKey: t.procedure.input(v.object({ apiKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiOpdsApiKey: t.procedure.input(v.object({ apiKey: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOpdsApiKeySmartFiltersFilterId: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        filterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySmartFilters: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyLibraries: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyWantToRead: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyCollections: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collectionId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyReadingList: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyReadingListReadingListId: t.procedure
    .input(
      v.object({
        readingListId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyLibrariesLibraryId: t.procedure
    .input(
      v.object({
        libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyRecentlyAdded: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyRecentlyUpdated: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyOnDeck: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeries: t.procedure
    .input(v.object({ apiKey: v.string(), query: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySearch: t.procedure.input(v.object({ apiKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOpdsApiKeySeriesSeriesId: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeId: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterId: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilename: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        filename: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyImage: t.procedure
    .input(
      v.object({
        apiKey: v.string(),
        libraryId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        seriesId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        volumeId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        chapterId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        saveProgress: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyFavicon: t.procedure.input(v.object({ apiKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPanelsSaveProgress: t.procedure
    .input(
      v.object({
        apiKey: v.optional(v.string()),
        volumeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        chapterId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        pageNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        bookScrollId: v.optional(v.nullable(v.string())),
        koboSpan: v.optional(v.nullable(v.string())),
        lastModifiedUtc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPanelsGetProgress: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          apiKey: v.string(),
        }),
      ),
    )
    .output(ProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerson: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(PersonDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonSearch: t.procedure
    .input(v.partial(v.object({ queryString: v.string() })))
    .output(v.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonRoles: t.procedure
    .input(
      v.partial(
        v.object({
          personId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(PersonRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonAll: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.nullable(v.string()),
          statements: v.nullable(v.array(PersonFilterStatementDtoSchema)),
          combination: FilterCombinationSchema,
          sortOptions: PersonSortOptionDtoSchema,
          entityType: FilterEntityTypeSchema,
          limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(BrowsePersonDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonUpdate: t.procedure
    .input(UpdatePersonDtoSchema)
    .output(PersonDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonCoversdbImage: t.procedure
    .input(
      v.partial(
        v.object({
          personId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonSeriesKnownFor: t.procedure
    .input(
      v.partial(
        v.object({
          personId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonChaptersByRole: t.procedure
    .input(
      v.partial(
        v.object({
          personId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          role: PersonRoleSchema,
        }),
      ),
    )
    .output(v.array(StandaloneChapterDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonMerge: t.procedure
    .input(PersonMergeDtoSchema)
    .output(PersonDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonValidAlias: t.procedure
    .input(PersonAliasCheckDtoSchema)
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPluginAuthenticate: t.procedure
    .input(v.object({ apiKey: v.string(), pluginName: v.string() }))
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginVersion: t.procedure
    .input(v.object({ apiKey: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginAuthkeyExpires: t.procedure.output(AuthKeyExpiresAtDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPluginParse: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          libraryType: LibraryTypeSchema,
        }),
      ),
    )
    .output(ParseResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPluginParseBulk: t.procedure
    .input(ParseBulkRequestDtoSchema)
    .output(ParseBulkResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRatingSeries: t.procedure.input(UpdateRatingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRatingChapter: t.procedure.input(UpdateRatingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRatingOverallSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(RatingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRatingOverallChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(RatingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPdf: t.procedure
    .input(
      v.object({
        chapterId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        apiKey: v.optional(v.string()),
        extractPdf: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderImage: t.procedure
    .input(
      v.object({
        chapterId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        apiKey: v.optional(v.string()),
        extractPdf: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderThumbnail: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          apiKey: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderBookmarkImage: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          apiKey: v.string(),
          page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderFileDimensions: t.procedure
    .input(
      v.object({
        chapterId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        extractPdf: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(FileDimensionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderChapterInfo: t.procedure
    .input(
      v.object({
        chapterId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        extractPdf: v.optional(v.boolean(), false),
        includeDimensions: v.optional(v.boolean(), false),
      }),
    )
    .output(ChapterInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderBookmarkInfo: t.procedure
    .input(
      v.object({
        seriesId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        includeDimensions: v.optional(v.boolean(), true),
      }),
    )
    .output(BookmarkInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkChapterRead: t.procedure.input(MarkChapterReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkRead: t.procedure.input(MarkReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkUnread: t.procedure.input(MarkReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkVolumeUnread: t.procedure.input(MarkVolumeReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkVolumeRead: t.procedure.input(MarkVolumeReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkMultipleRead: t.procedure.input(MarkVolumesReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkMultipleUnread: t.procedure.input(MarkVolumesReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderMarkMultipleSeriesRead: t.procedure
    .input(MarkMultipleSeriesAsReadDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkMultipleSeriesUnread: t.procedure
    .input(MarkMultipleSeriesAsReadDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderGetProgress: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderProgress: t.procedure.input(ProgressDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReaderContinuePoint: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderHasProgress: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderChapterBookmarks: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(BookmarkDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderAllBookmarks: t.procedure
    .input(SeriesFilterV2DtoSchema)
    .output(v.array(BookmarkDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderRemoveBookmarks: t.procedure.input(RemoveBookmarkForSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderBulkRemoveBookmarks: t.procedure
    .input(BulkRemoveBookmarkForSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderVolumeBookmarks: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(BookmarkDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderSeriesBookmarks: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(BookmarkDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderBookmark: t.procedure.input(BookmarkDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReaderUnbookmark: t.procedure.input(BookmarkDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReaderNextChapter: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          currentChapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPrevChapter: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          currentChapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderTimeLeft: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(HourEstimateRangeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderTimeLeftForChapter: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(HourEstimateRangeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPtoc: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(PersonalToCDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReaderPtoc: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          title: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderCreatePtoc: t.procedure.input(CreatePersonalToCDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReaderPromptRereadSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadVolume: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadChapter: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderFirstProgressDate: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingList: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ReadingListDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingList: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListLists: t.procedure
    .input(
      v.object({
        PageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        includePromoted: v.optional(v.boolean(), true),
        sortByLastModified: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(ReadingListDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListAll: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.nullable(v.string()),
          statements: v.nullable(v.array(ReadingListFilterStatementDtoSchema)),
          combination: FilterCombinationSchema,
          sortOptions: ReadingListSortOptionDtoSchema,
          entityType: FilterEntityTypeSchema,
          limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(ReadingListDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListListsForSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ReadingListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListListsForChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ReadingListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListItems: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ReadingListItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdatePosition: t.procedure
    .input(UpdateReadingListPositionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListDeleteItem: t.procedure.input(UpdateReadingListPositionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReadingListRemoveRead: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListCreate: t.procedure
    .input(CreateReadingListDtoSchema)
    .output(ReadingListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdate: t.procedure
    .input(UpdateReadingListDtoSchema)
    .output(ReadingListDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateBySeries: t.procedure
    .input(UpdateReadingListBySeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByMultiple: t.procedure
    .input(UpdateReadingListByMultipleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByMultipleSeries: t.procedure
    .input(UpdateReadingListByMultipleSeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByVolume: t.procedure
    .input(UpdateReadingListByVolumeDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByChapter: t.procedure
    .input(UpdateReadingListByChapterDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListPeople: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          role: PersonRoleSchema,
        }),
      ),
    )
    .output(v.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListAllPeople: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListNextChapter: t.procedure
    .input(
      v.partial(
        v.object({
          currentChapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListPrevChapter: t.procedure
    .input(
      v.partial(
        v.object({
          currentChapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListNameExists: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListPromoteMultiple: t.procedure
    .input(PromoteReadingListsDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListDeleteMultiple: t.procedure.input(DeleteReadingListsDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReadingListInfo: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ReadingListInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListExportAsCbl: t.procedure
    .input(
      v.object({
        readingListId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        asV2: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListRegenerateCover: t.procedure
    .input(
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileAll: t.procedure.output(v.array(UserReadingProfileDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReadingProfileLibraryIdSeriesId: t.procedure
    .input(
      v.object({
        libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        skipImplicit: v.optional(v.boolean()),
        deviceId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(UserReadingProfileDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(UserReadingProfileDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSeries: t.procedure
    .input(
      v.object({
        libraryId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        seriesId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        deviceId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        userId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        kind: v.optional(ReadingProfileKindSchema),
        deviceIds: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        seriesIds: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        libraryIds: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        readingDirection: ReadingDirectionSchema,
        scalingOption: ScalingOptionSchema,
        pageSplitOption: PageSplitOptionSchema,
        readerMode: ReaderModeSchema,
        autoCloseMenu: v.boolean(),
        showScreenHints: v.boolean(),
        emulateBook: v.boolean(),
        layoutMode: LayoutModeSchema,
        backgroundColor: v.pipe(v.string(), v.minCodePoints(1)),
        swipeToPaginate: v.boolean(),
        allowAutomaticWebtoonReaderDetection: v.boolean(),
        widthOverride: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        disableWidthOverride: v.optional(BreakPointSchema),
        bookReaderMargin: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        bookReaderLineSpacing: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        bookReaderFontSize: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        bookReaderFontFamily: v.pipe(v.string(), v.minCodePoints(1)),
        bookReaderTapToPaginate: v.boolean(),
        bookReaderReadingDirection: ReadingDirectionSchema,
        bookReaderWritingStyle: WritingStyleSchema,
        bookReaderThemeName: v.pipe(v.string(), v.minCodePoints(1)),
        bookReaderLayoutMode: BookPageLayoutModeSchema,
        bookReaderImmersiveMode: v.boolean(),
        bookReaderDisableBookmarkIcon: v.boolean(),
        pdfTheme: PdfThemeSchema,
        pdfScrollMode: PdfScrollModeSchema,
        pdfSpreadMode: PdfSpreadModeSchema,
      }),
    )
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileLibrary: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(UserReadingProfileDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileCreate: t.procedure
    .input(UserReadingProfileDtoSchema)
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfilePromote: t.procedure
    .input(
      v.partial(
        v.object({
          profileId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deviceId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileUpdateParent: t.procedure
    .input(
      v.object({
        libraryId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        seriesId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        deviceId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        userId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        kind: v.optional(ReadingProfileKindSchema),
        deviceIds: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        seriesIds: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        libraryIds: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        readingDirection: ReadingDirectionSchema,
        scalingOption: ScalingOptionSchema,
        pageSplitOption: PageSplitOptionSchema,
        readerMode: ReaderModeSchema,
        autoCloseMenu: v.boolean(),
        showScreenHints: v.boolean(),
        emulateBook: v.boolean(),
        layoutMode: LayoutModeSchema,
        backgroundColor: v.pipe(v.string(), v.minCodePoints(1)),
        swipeToPaginate: v.boolean(),
        allowAutomaticWebtoonReaderDetection: v.boolean(),
        widthOverride: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        disableWidthOverride: v.optional(BreakPointSchema),
        bookReaderMargin: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        bookReaderLineSpacing: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        bookReaderFontSize: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        bookReaderFontFamily: v.pipe(v.string(), v.minCodePoints(1)),
        bookReaderTapToPaginate: v.boolean(),
        bookReaderReadingDirection: ReadingDirectionSchema,
        bookReaderWritingStyle: WritingStyleSchema,
        bookReaderThemeName: v.pipe(v.string(), v.minCodePoints(1)),
        bookReaderLayoutMode: BookPageLayoutModeSchema,
        bookReaderImmersiveMode: v.boolean(),
        bookReaderDisableBookmarkIcon: v.boolean(),
        pdfTheme: PdfThemeSchema,
        pdfScrollMode: PdfScrollModeSchema,
        pdfSpreadMode: PdfSpreadModeSchema,
      }),
    )
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfile: t.procedure
    .input(UserReadingProfileDtoSchema)
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfile: t.procedure
    .input(
      v.partial(
        v.object({
          profileId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSeriesSeriesId: t.procedure
    .input(
      v.object({
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.array(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfileSeriesSeriesId: t.procedure
    .input(
      v.object({
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileLibraryLibraryId: t.procedure
    .input(
      v.object({
        libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: v.array(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfileLibraryLibraryId: t.procedure
    .input(
      v.object({
        libraryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileBulk: t.procedure.input(BulkSetSeriesProfilesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReadingProfileSetDevices: t.procedure
    .input(
      v.object({
        profileId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        body: v.array(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReviewSeries: t.procedure
    .input(UpdateUserReviewDtoSchema)
    .output(UserReviewDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReviewSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReviewChapter: t.procedure
    .input(UpdateUserReviewDtoSchema)
    .output(UserReviewDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReviewChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReviewAll: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          rating: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          filterQuery: v.string(),
        }),
      ),
    )
    .output(v.array(UserReviewExtendedDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReviewMySeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(UserRatingAndReviewDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingScrobbleSettings: t.procedure
    .output(v.array(ScrobbleProviderDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingUpdateScrobbleSettings: t.procedure
    .input(
      v.partial(
        v.object({
          provider: ScrobbleProviderSchema,
          progressScrobbling: v.boolean(),
          wantToReadSync: v.boolean(),
          ratingScrobbling: v.boolean(),
          reviewsScrobbling: v.boolean(),
          reviewScrobbleTarget: ReviewScrobbleTargetSchema,
          allLibraries: v.boolean(),
          libraries: v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
          highestAgeRating: AgeRatingSchema,
          inactiveSeriesRule: ReadStatusTransitionRuleSchema,
          droppedSeriesRule: ReadStatusTransitionRuleSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingUpdateUserScrobbleProvider: t.procedure
    .input(UpdateScrobbleProviderDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingGenerateScrobbleEvents: t.procedure
    .input(v.partial(v.object({ scrobbleProvider: ScrobbleProviderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingGenerateScrobbleEventsAll: t.procedure.output(v.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiScrobblingTokenExpired: t.procedure
    .input(v.partial(v.object({ provider: ScrobbleProviderSchema })))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingExpiredTokens: t.procedure.output(v.array(ScrobbleProviderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiScrobblingScrobbleErrors: t.procedure.output(v.array(ScrobbleErrorDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScrobblingClearErrors: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScrobblingScrobbleEvents: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          field: ScrobbleEventSortFieldSchema,
          isDescending: v.boolean(),
          query: v.nullable(v.string()),
          includeReviews: v.boolean(),
        }),
      ),
    )
    .output(v.array(ScrobbleEventDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingHolds: t.procedure.output(v.array(ScrobbleHoldDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiScrobblingHasHold: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingLibraryAllowsScrobbling: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingAddHold: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScrobblingRemoveHold: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingBulkRemoveEvents: t.procedure
    .input(
      v.array(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScrobblingRemoveErrorId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingRetryScrobble: t.procedure
    .input(KavitaPlusAuditEntryDtoSchema)
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingNextScrobbleTime: t.procedure
    .output(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSeriesForMangafile: t.procedure
    .input(
      v.partial(
        v.object({
          mangaFileId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSeriesForChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSearch: t.procedure
    .input(
      v.object({
        queryString: v.optional(v.string()),
        includeChapterAndFiles: v.optional(v.boolean(), true),
      }),
    )
    .output(SearchResultGroupDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchChaptersBySeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ChapterDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesV2: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.nullable(v.string()),
          statements: v.nullable(v.array(SeriesFilterStatementDtoSchema)),
          combination: FilterCombinationSchema,
          sortOptions: SeriesSortOptionDtoSchema,
          entityType: FilterEntityTypeSchema,
          limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesId: t.procedure
    .input(
      v.object({
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSeriesSeriesId: t.procedure
    .input(
      v.object({
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesDeleteMultiple: t.procedure.input(DeleteSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesVolumes: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(VolumeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesVolume: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesChapter: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdate: t.procedure
    .input(UpdateSeriesDtoSchema)
    .output(SeriesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRecentlyAddedV2: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.nullable(v.string()),
          statements: v.nullable(v.array(SeriesFilterStatementDtoSchema)),
          combination: FilterCombinationSchema,
          sortOptions: SeriesSortOptionDtoSchema,
          entityType: FilterEntityTypeSchema,
          limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRecentlyUpdatedSeries: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(GroupedSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesAllV2: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          context: QueryContextSchema,
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.nullable(v.string()),
          statements: v.nullable(v.array(SeriesFilterStatementDtoSchema)),
          combination: FilterCombinationSchema,
          sortOptions: SeriesSortOptionDtoSchema,
          entityType: FilterEntityTypeSchema,
          limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesOnDeck: t.procedure
    .input(
      v.object({
        PageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        libraryId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(v.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRemoveFromOnDeck: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesCurrentlyReading: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRefreshMetadata: t.procedure.input(RefreshSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSeriesScan: t.procedure.input(RefreshSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSeriesAnalyze: t.procedure.input(RefreshSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(SeriesMetadataDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesMetadata: t.procedure.input(UpdateSeriesMetadataDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesSeriesByCollection: t.procedure
    .input(
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesSeriesByIds: t.procedure
    .input(SeriesByIdsDtoSchema)
    .output(v.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesAgeRating: t.procedure
    .input(
      v.partial(
        v.object({
          ageRating: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesDetail: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(SeriesDetailDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesRelated: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          relation: RelationKindSchema,
        }),
      ),
    )
    .output(v.array(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesAllRelated: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(RelatedSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdateRelated: t.procedure.input(UpdateRelatedSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesExternalSeriesDetail: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          aniListId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          malId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          mangaBakaId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          hardcoverId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          recommendedSeriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(ExternalSeriesDetailDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesNextExpected: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(NextExpectedChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesMatch: t.procedure
    .input(MatchSeriesDtoSchema)
    .output(MatchSeriesResultDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdateMatch: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          provider: MetadataProviderSchema,
          malId: v.nullable(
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
          aniListId: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          mangabakaId: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          mangaBakaEditionId: v.nullable(v.string()),
          hardcoverId: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          isStandAlone: v.boolean(),
          cbrId: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          seriesName: v.nullable(v.string()),
          localizedSeriesName: v.nullable(v.string()),
          plusMediaFormat: PlusMediaFormatSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesDontMatch: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          dontMatch: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesMatchInfo: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(MatchSeriesInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesWithAnnotations: t.procedure.output(v.array(SeriesDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerClearCache: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerCleanupWantToRead: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerCleanup: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerBackupDb: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerAnalyzeFiles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerServerInfoSlim: t.procedure.output(ServerInfoSlimDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerConvertMedia: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerLogs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerDebugExport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerDebugExportExportId: t.procedure
    .input(v.object({ exportId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerCheckForUpdates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerCheckUpdate: t.procedure
    .input(v.object({ forceRefresh: v.optional(v.boolean(), false) }))
    .output(UpdateNotificationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerCheckOutOfDate: t.procedure
    .input(v.object({ stableOnly: v.optional(v.boolean(), true) }))
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerChangelog: t.procedure
    .input(
      v.object({
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(v.array(UpdateNotificationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerJobs: t.procedure.output(v.array(JobDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerActivity: t.procedure.output(ActivitySnapshotDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerMediaErrors: t.procedure.output(v.array(MediaErrorDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerMediaErrorsDismiss: t.procedure
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServerMediaErrorsUndismiss: t.procedure
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerMediaErrorsForSeries: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(MediaErrorDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServerClearMediaAlerts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerBustKavitaplusCache: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerSyncThemes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerIsTaskRunning: t.procedure
    .input(v.partial(v.object({ methodName: v.string(), queue: v.string() })))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsBaseUrl: t.procedure.output(v.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettings: t.procedure.output(ServerSettingDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettings: t.procedure
    .input(ServerSettingDtoSchema)
    .output(ServerSettingDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsReset: t.procedure.output(ServerSettingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsResetIpAddresses: t.procedure.output(ServerSettingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsResetBaseUrl: t.procedure.output(ServerSettingDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsIsEmailSetup: t.procedure
    .input(v.object({ forDevice: v.optional(v.boolean(), false) }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsTaskFrequencies: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsLibraryTypes: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsLogLevels: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsOpdsEnabled: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsKoboEnabled: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsKepubifySupported: t.procedure.output(KepubifyStatusDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsKepubify: t.procedure
    .input(UpdateKepubifyDtoSchema)
    .output(KepubifyStatusDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsIsValidCron: t.procedure
    .input(v.partial(v.object({ cronExpression: v.string() })))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsTestEmailUrl: t.procedure.output(EmailTestResultDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsMetadataSettings: t.procedure.output(MetadataSettingsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsMetadataSettings: t.procedure
    .input(MetadataSettingsDtoSchema)
    .output(MetadataSettingsDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsRunMetadataMappings: t.procedure
    .input(RunMetadataMappingsRequestDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsImportFieldMappings: t.procedure
    .input(ImportFieldMappingsDtoSchema)
    .output(FieldMappingsImportResultDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsOidc: t.procedure.output(OidcPublicConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsResetExternalIds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsIsValidAuthority: t.procedure
    .input(AuthorityValidationDtoSchema)
    .output(AuthorityValidationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerStats: t.procedure.output(ServerStatisticsDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsServerCountPublicationStatus: t.procedure
    .output(v.array(PublicationStatusStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerCountMangaFormat: t.procedure
    .output(v.array(MangaFormatStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularDecades: t.procedure.output(v.array(StatBucketDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularLibraries: t.procedure.output(v.array(LibraryDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularSeries: t.procedure.output(v.array(SeriesDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularReadingList: t.procedure.output(v.array(SeriesDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularGenres: t.procedure.output(v.array(GenreTagDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularTags: t.procedure.output(v.array(TagDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularPeople: t.procedure
    .input(v.partial(v.object({ role: PersonRoleSchema })))
    .output(v.array(PersonDtoStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsMostActiveUsers: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        }),
      ),
    )
    .output(v.array(TopReadDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerFileBreakdown: t.procedure
    .output(v.array(FileExtensionBreakdownDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerFileExtension: t.procedure
    .input(v.partial(v.object({ fileExtension: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingCounts: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(DateTimeStatCountWithFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsDayBreakdown: t.procedure
    .input(
      v.object({
        userId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(v.array(DayOfWeekStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPagesPerYear: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(Int32StatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsWordsPerYear: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(Int32StatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsFilesAddedOverTime: t.procedure
    .output(v.array(DateTimeStatCountWithFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsDeviceClientType: t.procedure.output(DeviceClientBreakdownDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsDeviceDeviceType: t.procedure.output(StringStatCountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsReadingActivity: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.record(v.string(), ReadingActivityGraphEntryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingPace: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          booksOnly: v.boolean(),
        }),
      ),
    )
    .output(ReadingPaceDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsGenreBreakdown: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(StringBreakDownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsTagBreakdown: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(StringBreakDownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPageSpread: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(SpreadStatsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsWordSpread: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(SpreadStatsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsFavoriteAuthors: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(MostReadAuthorsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsAvgTimeByHour: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ReadTimeByHourDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadsByMonth: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(YearMonthGroupingDtoStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsTotalReads: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsUserStats: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ProfileStatBarDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsUserRead: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(UserReadStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingHistory: t.procedure
    .input(
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.array(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ReadingHistoryItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingHistorySeriesSeriesId: t.procedure
    .input(
      v.object({
        seriesId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        tzId: v.optional(v.string()),
        PageNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        PageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(ReadingHistoryItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamDashboard: t.procedure
    .input(v.object({ visibleOnly: v.optional(v.boolean(), true) }))
    .output(v.array(DashboardStreamDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamSidenav: t.procedure
    .input(v.object({ visibleOnly: v.optional(v.boolean(), true) }))
    .output(v.array(SideNavStreamDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamExternalSources: t.procedure.output(v.array(ExternalSourceDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiStreamCreateExternalSource: t.procedure
    .input(ExternalSourceDtoSchema)
    .output(ExternalSourceDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateExternalSource: t.procedure
    .input(ExternalSourceDtoSchema)
    .output(ExternalSourceDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamExternalSourceExists: t.procedure
    .input(ExternalSourceDtoSchema)
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamDeleteExternalSource: t.procedure
    .input(
      v.partial(
        v.object({
          externalSourceId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddDashboardStream: t.procedure
    .input(
      v.partial(
        v.object({
          smartFilterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(DashboardStreamDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateDashboardStream: t.procedure.input(DashboardStreamDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiStreamUpdateDashboardPosition: t.procedure
    .input(UpdateStreamPositionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddSidenavStream: t.procedure
    .input(
      v.partial(
        v.object({
          smartFilterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(SideNavStreamDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddSidenavStreamFromExternalSource: t.procedure
    .input(
      v.partial(
        v.object({
          externalSourceId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(SideNavStreamDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateSidenavStream: t.procedure.input(SideNavStreamDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiStreamUpdateSidenavPosition: t.procedure
    .input(UpdateStreamPositionDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamBulkSidenavStreamVisibility: t.procedure
    .input(BulkUpdateSideNavStreamVisibilityDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamSmartFilterSideNavStream: t.procedure
    .input(
      v.partial(
        v.object({
          sideNavStreamId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamSmartFilterDashboardStream: t.procedure
    .input(
      v.partial(
        v.object({
          dashboardStreamId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTachiyomiLatestChapter: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(TachiyomiChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTachiyomiMarkChapterUntilAsRead: t.procedure
    .input(
      v.object({
        seriesId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        chapterNumber: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        generateReadingSessions: v.optional(v.boolean(), true),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTheme: t.procedure.output(v.array(SiteThemeDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiTheme: t.procedure
    .input(
      v.partial(
        v.object({
          themeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(DownloadableSiteThemeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeUpdateDefault: t.procedure.input(UpdateDefaultThemeDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiThemeDownloadContent: t.procedure
    .input(
      v.partial(
        v.object({
          themeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemeBrowse: t.procedure.output(v.array(DownloadableSiteThemeDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiThemeDownloadTheme: t.procedure
    .input(DownloadableSiteThemeDtoSchema)
    .output(SiteThemeDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeUploadTheme: t.procedure.output(SiteThemeDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadUploadByUrl: t.procedure
    .input(UploadUrlDtoSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadChapterCover: t.procedure
    .input(
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadVolumeCover: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadSeriesCover: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadByFile: t.procedure.output(v.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadSeries: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadCollection: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadReadingList: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadChapter: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadVolume: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadLibrary: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadPerson: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadUser: t.procedure.input(UploadCoverFileDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersDeleteUser: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(v.object({ includePending: v.optional(v.boolean(), false) }))
    .output(v.array(MemberDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersProfileInfo: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(MemberInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasProfileShared: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasReadingProgress: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasLibraryAccess: t.procedure
    .input(
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUpdatePreferences: t.procedure
    .input(UserPreferencesDtoSchema)
    .output(UserPreferencesDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersGetPreferences: t.procedure.output(UserPreferencesDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersKoboSyncPoints: t.procedure.output(v.array(KoboSyncPointDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersKoboSyncPoint: t.procedure
    .input(
      v.partial(
        v.object({
          syncPointId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersKoboSyncPointUndoRemoveBooks: t.procedure
    .input(UndoKoboRemoveBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersNames: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersTokens: t.procedure.output(v.array(UserTokenInfoDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVolume: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVolume: t.procedure
    .input(
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVolumeUpdate: t.procedure
    .input(UpdateVolumeDtoSchema)
    .output(VolumeDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVolumeMultiple: t.procedure
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWantToReadV2: t.procedure
    .input(
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          name: v.nullable(v.string()),
          statements: v.nullable(v.array(SeriesFilterStatementDtoSchema)),
          combination: FilterCombinationSchema,
          sortOptions: SeriesSortOptionDtoSchema,
          entityType: FilterEntityTypeSchema,
          limitTo: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWantToRead: t.procedure
    .input(
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWantToReadAddSeries: t.procedure.input(UpdateWantToReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWantToReadRemoveSeries: t.procedure.input(UpdateWantToReadDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
