import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  getApiAccountOidcAuthenticated: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountClearOidcLink: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccount: t.procedure.output(Schema.toStandardSchemaV1(UserDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ResetPasswordDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountRegister: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterDtoSchema))
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountLogin: t.procedure
    .input(Schema.toStandardSchemaV1(LoginDtoSchema))
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountRefreshAccount: t.procedure
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountRefreshToken: t.procedure
    .input(Schema.toStandardSchemaV1(TokenRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(TokenRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountRoles: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdateUsername: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUsernameRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(InviteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdateEmail: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEmailDtoSchema))
    .output(Schema.toStandardSchemaV1(InviteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdateAgeRestriction: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAgeRestrictionDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountInviteUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          withBaseUrl: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountInvite: t.procedure
    .input(Schema.toStandardSchemaV1(InviteUserDtoSchema))
    .output(Schema.toStandardSchemaV1(InviteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountConfirmEmail: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmEmailDtoSchema))
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountConfirmEmailUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmEmailUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountConfirmPasswordReset: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmPasswordResetDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountForgotPassword: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountEmailConfirmed: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountConfirmMigrationEmail: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmMigrationEmailDtoSchema))
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountResendConfirmationEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InviteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountOpdsUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ authKeyName: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountIsEmailValid: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountAuthKeys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AuthKeyDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountRotateAuthKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authKeyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          keyLength: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(8),
            Schema.isLessThanOrEqualTo(32),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          expiresUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthKeyDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountCreateAuthKey: t.procedure
    .input(Schema.toStandardSchemaV1(RotateAuthKeyRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(AuthKeyDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountAuthKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiActivityCurrent: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingSessionDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminExists: t.procedure.output(Schema.toStandardSchemaV1(Schema.Boolean)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAnnotationAllFiltered: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          statements: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AnnotationFilterStatementDtoSchema)),
          ),
          combination: Schema.optionalKey(FilterCombinationSchema),
          sortOptions: Schema.optionalKey(AnnotationSortOptionDtoSchema),
          entityType: Schema.optionalKey(FilterEntityTypeSchema),
          limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AnnotationDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AnnotationDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAllForSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAnnotationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ annotationId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationCreate: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationDtoSchema))
    .output(Schema.toStandardSchemaV1(AnnotationDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationDtoSchema))
    .output(Schema.toStandardSchemaV1(AnnotationDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationLike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationUnlike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAnnotation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ annotationId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationBulkDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationExportFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          statements: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AnnotationFilterStatementDtoSchema)),
          ),
          combination: Schema.optionalKey(FilterCombinationSchema),
          sortOptions: Schema.optionalKey(AnnotationSortOptionDtoSchema),
          entityType: Schema.optionalKey(FilterEntityTypeSchema),
          limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.Number.check(Schema.isInt32()),
          file: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdChapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BookChapterItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.Number.check(Schema.isInt32()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblFileImport: t.procedure
    .output(Schema.toStandardSchemaV1(CblSavedFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblUploadCblFile: t.procedure
    .input(Schema.toStandardSchemaV1(UploadUrlDtoSchema))
    .output(Schema.toStandardSchemaV1(CblSavedFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRepoImport: t.procedure
    .input(Schema.toStandardSchemaV1(CblRepoImportRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(CblSavedFileDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblReValidate: t.procedure
    .input(Schema.toStandardSchemaV1(CblReValidateRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(CblImportSummaryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblFinalizeImport: t.procedure
    .input(Schema.toStandardSchemaV1(CblFinalizeRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(CblImportSummaryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblRemapRules: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RemapRuleDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRules: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRemapRuleDtoSchema))
    .output(Schema.toStandardSchemaV1(RemapRuleDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblRemapRulesAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RemapRuleDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesIdPromote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(RemapRuleDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesIdDemote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(RemapRuleDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          cblSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          volumeId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          chapterId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          cblVolume: Schema.optionalKey(Schema.NullOr(Schema.String)),
          cblNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemapRuleDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCblRemapRulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblBrowse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CblRepoBrowseResultDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapterRestoreInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ syncPointId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChapterRestoreInfoDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChapterDeleteMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          chapterIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChapterUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateChapterDtoSchema))
    .output(Schema.toStandardSchemaV1(ChapterDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapterChapterDetailPlus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterDetailPlusDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownedOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sortByLastModified: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AppUserCollectionDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tagId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionSingle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppUserCollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionAllSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ownedOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AppUserCollectionDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionNameExists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(AppUserCollectionDtoSchema))
    .output(Schema.toStandardSchemaV1(AppUserCollectionDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionPromoteMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(PromoteCollectionsDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionDeleteMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCollectionsDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionUpdateForSeries: t.procedure
    .input(Schema.toStandardSchemaV1(CollectionTagBulkAddDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionUpdateSeries: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSeriesForTagDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionMalStacks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MalStackDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCollectionImportStack: t.procedure
    .input(Schema.toStandardSchemaV1(MalStackDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ColorScapeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ColorScapeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ColorScapeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapePerson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ personId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ColorScapeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeReadingList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ColorScapeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ColorScapeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEmailDeviceDtoSchema))
    .output(Schema.toStandardSchemaV1(EmailDeviceDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEmailDeviceDtoSchema))
    .output(Schema.toStandardSchemaV1(EmailDeviceDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDevice: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EmailDeviceDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceSendTo: t.procedure
    .input(Schema.toStandardSchemaV1(SendToEmailDeviceDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceSendSeriesTo: t.procedure
    .input(Schema.toStandardSchemaV1(SendSeriesToEmailDeviceDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeviceClientDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeInactive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientDeviceDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeviceClientAllDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeInactive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientDeviceDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDeviceClientDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientDeviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceClientUpdateName: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateClientDeviceNameDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadVolumeSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkVolumeSize: t.procedure
    .input(Schema.toStandardSchemaV1(BulkVolumeSizeRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadChapterSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkChapterSize: t.procedure
    .input(Schema.toStandardSchemaV1(BulkChapterSizeRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadSeriesSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadReadinglistSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkReadinglistSize: t.procedure
    .input(Schema.toStandardSchemaV1(BulkReadingListSizeRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkSeriesSize: t.procedure
    .input(Schema.toStandardSchemaV1(BulkSeriesSizeRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          correlationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          correlationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          correlationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBookmarks: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadBookmarkDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EmailHistoryDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterUpdateSeries: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterUpdateReadingList: t.procedure
    .input(Schema.toStandardSchemaV1(ReadingListFilterDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterUpdatePerson: t.procedure
    .input(Schema.toStandardSchemaV1(PersonFilterDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterUpdateAnnotation: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationFilterDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFilter: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SmartFilterDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeSeries: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeReadingList: t.procedure
    .input(Schema.toStandardSchemaV1(ReadingListFilterDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodePerson: t.procedure
    .input(Schema.toStandardSchemaV1(PersonFilterDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeAnnotation: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationFilterDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterDecode: t.procedure
    .input(Schema.toStandardSchemaV1(DecodeFilterDtoSchema))
    .output(Schema.toStandardSchemaV1(IFilterDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFontAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EpubFontDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFont: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fontId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFont: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fontId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FontDeleteResultDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFontUpload: t.procedure
    .output(Schema.toStandardSchemaV1(EpubFontDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFontUploadByUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EpubFontDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealth: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImageChapterCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageLibraryCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageVolumeCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageSeriesCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageCollectionCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionTagId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageReadinglistCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageBookmark: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageNum: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          imageOffset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageWebLink: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImagePublisher: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ publisherName: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImagePersonCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ personId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageUserCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageCoverUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalCoverResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalCoverResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalCoverResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKavitaPlusAuditEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          category: Schema.optionalKey(KavitaPlusAuditCategorySchema),
          status: Schema.optionalKey(AuditStatusSchema),
          subjectType: Schema.optionalKey(AuditSubjectTypeSchema),
          provider: Schema.optionalKey(ScrobbleProviderSchema),
          userId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          fromUtc: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toUtc: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KavitaPlusAuditEntryDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditEntriesSeriesSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(KavitaPlusAuditSeriesInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditStats: t.procedure
    .output(Schema.toStandardSchemaV1(KavitaPlusAuditStatsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditMyStats: t.procedure
    .output(Schema.toStandardSchemaV1(KavitaPlusMyAuditStatsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKavitaPlusAuditMyActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          category: Schema.optionalKey(KavitaPlusAuditCategorySchema),
          status: Schema.optionalKey(AuditStatusSchema),
          subjectType: Schema.optionalKey(AuditSubjectTypeSchema),
          provider: Schema.optionalKey(ScrobbleProviderSchema),
          userId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          seriesId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          fromUtc: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toUtc: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KavitaPlusAuditEntryDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditFailedScrobbleEvents: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ContentBookIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.String,
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3ContentBookIdAnnotations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ContentCheckforchanges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiKoreaderApiKeyUsersAuth: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKoreaderApiKeySyncsProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          document: Schema.optionalKey(Schema.NullOr(Schema.String)),
          device_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          device: Schema.optionalKey(Schema.NullOr(Schema.String)),
          percentage: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          progress: Schema.optionalKey(Schema.NullOr(Schema.String)),
          timestamp: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KoreaderProgressUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKoreaderApiKeySyncsProgressEbookHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String, ebookHash: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryCreate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLibraryDtoSchema))
    .output(Schema.toStandardSchemaV1(LibraryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DirectoryDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryHasFilesAtRoot: t.procedure
    .input(Schema.toStandardSchemaV1(CheckForFilesInFolderRootsDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibraryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryLibraries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LibraryDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryUserLibraries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LibraryDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryJumpBar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JumpKeyDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryGrantAccess: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLibraryForUserDtoSchema))
    .output(Schema.toStandardSchemaV1(MemberDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryFolderWatchRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderWatchStatusDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryWatchStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderWatchStatusDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScanMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(BulkActionDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScanAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryRefreshMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          forceColorscape: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryRefreshMetadataMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceColorscape: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          force: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryCopySettingsFrom: t.procedure
    .input(Schema.toStandardSchemaV1(CopySettingsFromLibraryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScanFolder: t.procedure
    .input(Schema.toStandardSchemaV1(ScanFolderDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibraryDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibraryDeleteMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryNameExists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLibraryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryMetadataProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryType: Schema.optionalKey(LibraryTypeSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MetadataProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryMetadataEnabledLibraries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LibraryTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryScrobbleEnabledLibraries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LibraryTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibraryTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseValidLicense: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCheck: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseHasLicense: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCheck: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicense: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLicenseDtoSchema))
    .output(Schema.toStandardSchemaV1(KavitaPlusRegisterResultDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLicense: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLicenseReset: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLicenseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseResendLicense: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseProviderHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCheck: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KavitaPlusProviderHealthSnapshotDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseStats: t.procedure
    .output(Schema.toStandardSchemaV1(KavitaPlusLicenseUsageDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLicenseCancel: t.procedure
    .input(Schema.toStandardSchemaV1(CancelKavitaPlusLicenseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseProducts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(KavitaPlusProductInfoDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseRenew: t.procedure
    .input(Schema.toStandardSchemaV1(RenewKavitaPlusLicenseDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseChangeEmail: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeEmailOnLicenseDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocale: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(KavitaLocaleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiManageSeriesMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchStateOption: Schema.optionalKey(MatchStateOptionSchema),
          libraryType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchTerm: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ManageMatchSeriesDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiManageMatchedSeriesCounts: t.procedure
    .output(Schema.toStandardSchemaV1(MatchedExternalSeriesCountDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataGenres: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryIds: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(QueryContextSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GenreTagDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMetadataGenresWithCounts: t.procedure
    .input(Schema.toStandardSchemaV1(UserParamsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(BrowseGenreDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPeopleByRole: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ role: Schema.optionalKey(PersonRoleSchema) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataReadinglistTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingListTagDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMetadataTagsWithCounts: t.procedure
    .input(Schema.toStandardSchemaV1(UserParamsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(BrowseTagDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAgeRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AgeRatingDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPublicationStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AgeRatingDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LanguageDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAllLanguages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LanguageDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAllBcp47Languages: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LanguageDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataLanguageTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataSeriesDetailPlus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          libraryType: Schema.optionalKey(LibraryTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesDetailPlusDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOAuthStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ upstream: Schema.optionalKey(OAuthUpstreamSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOAuthCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upstream: Schema.optionalKey(OAuthUpstreamSchema),
          token: Schema.optionalKey(Schema.String),
          apiKey: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
          expiresIn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOpdsApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySmartFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          filterId: Schema.Number.check(Schema.isInt32()),
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySmartFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyLibraries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyWantToRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.Number.check(Schema.isInt32()),
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyReadingList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyReadingListReadingListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.Number.check(Schema.isInt32()),
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyLibrariesLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.Number.check(Schema.isInt32()),
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyRecentlyAdded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyRecentlyUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyOnDeck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          pageNumber: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiKey: Schema.String, query: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiKey: Schema.String, seriesId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          seriesId: Schema.Number.check(Schema.isInt32()),
          volumeId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          seriesId: Schema.Number.check(Schema.isInt32()),
          volumeId: Schema.Number.check(Schema.isInt32()),
          chapterId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          seriesId: Schema.Number.check(Schema.isInt32()),
          volumeId: Schema.Number.check(Schema.isInt32()),
          chapterId: Schema.Number.check(Schema.isInt32()),
          filename: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          saveProgress: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyFavicon: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPanelsSaveProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.optionalKey(Schema.String),
          volumeId: Schema.Number.check(Schema.isInt32()),
          chapterId: Schema.Number.check(Schema.isInt32()),
          pageNum: Schema.Number.check(Schema.isInt32()),
          seriesId: Schema.Number.check(Schema.isInt32()),
          libraryId: Schema.Number.check(Schema.isInt32()),
          bookScrollId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          koboSpan: Schema.optionalKey(Schema.NullOr(Schema.String)),
          lastModifiedUtc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPanelsGetProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProgressDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ queryString: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ personId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          statements: Schema.optionalKey(
            Schema.NullOr(Schema.Array(PersonFilterStatementDtoSchema)),
          ),
          combination: Schema.optionalKey(FilterCombinationSchema),
          sortOptions: Schema.optionalKey(PersonSortOptionDtoSchema),
          entityType: Schema.optionalKey(FilterEntityTypeSchema),
          limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BrowsePersonDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePersonDtoSchema))
    .output(Schema.toStandardSchemaV1(PersonDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonCoversdbImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ personId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonSeriesKnownFor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ personId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonChaptersByRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          role: Schema.optionalKey(PersonRoleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(StandaloneChapterDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonMerge: t.procedure
    .input(Schema.toStandardSchemaV1(PersonMergeDtoSchema))
    .output(Schema.toStandardSchemaV1(PersonDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonValidAlias: t.procedure
    .input(Schema.toStandardSchemaV1(PersonAliasCheckDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPluginAuthenticate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiKey: Schema.String, pluginName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginVersion: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginAuthkeyExpires: t.procedure
    .output(Schema.toStandardSchemaV1(AuthKeyExpiresAtDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginParse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          libraryType: Schema.optionalKey(LibraryTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParseResultDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPluginParseBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ParseBulkRequestDtoSchema))
    .output(Schema.toStandardSchemaV1(ParseBulkResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRatingSeries: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRatingDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRatingChapter: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRatingDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRatingOverallSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RatingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRatingOverallChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RatingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
          extractPdf: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
          extractPdf: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageNum: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderBookmarkImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderFileDimensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          extractPdf: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileDimensionDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderChapterInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          extractPdf: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeDimensions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderBookmarkInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includeDimensions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkChapterRead: t.procedure
    .input(Schema.toStandardSchemaV1(MarkChapterReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkRead: t.procedure
    .input(Schema.toStandardSchemaV1(MarkReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkUnread: t.procedure
    .input(Schema.toStandardSchemaV1(MarkReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkVolumeUnread: t.procedure
    .input(Schema.toStandardSchemaV1(MarkVolumeReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkVolumeRead: t.procedure
    .input(Schema.toStandardSchemaV1(MarkVolumeReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkMultipleRead: t.procedure
    .input(Schema.toStandardSchemaV1(MarkVolumesReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkMultipleUnread: t.procedure
    .input(Schema.toStandardSchemaV1(MarkVolumesReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkMultipleSeriesRead: t.procedure
    .input(Schema.toStandardSchemaV1(MarkMultipleSeriesAsReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderMarkMultipleSeriesUnread: t.procedure
    .input(Schema.toStandardSchemaV1(MarkMultipleSeriesAsReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderGetProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProgressDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderProgress: t.procedure
    .input(Schema.toStandardSchemaV1(ProgressDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderContinuePoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderHasProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderChapterBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BookmarkDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderAllBookmarks: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(BookmarkDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderRemoveBookmarks: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveBookmarkForSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderBulkRemoveBookmarks: t.procedure
    .input(Schema.toStandardSchemaV1(BulkRemoveBookmarkForSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderVolumeBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BookmarkDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderSeriesBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BookmarkDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderBookmark: t.procedure
    .input(Schema.toStandardSchemaV1(BookmarkDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderUnbookmark: t.procedure
    .input(Schema.toStandardSchemaV1(BookmarkDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderNextChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          currentChapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPrevChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          currentChapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderTimeLeft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HourEstimateRangeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderTimeLeftForChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HourEstimateRangeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPtoc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonalToCDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReaderPtoc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageNum: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderCreatePtoc: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePersonalToCDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RereadDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RereadDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RereadDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderFirstProgressDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReadingListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          includePromoted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sortByLastModified: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingListDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          statements: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ReadingListFilterStatementDtoSchema)),
          ),
          combination: Schema.optionalKey(FilterCombinationSchema),
          sortOptions: Schema.optionalKey(ReadingListSortOptionDtoSchema),
          entityType: Schema.optionalKey(FilterEntityTypeSchema),
          limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingListDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListListsForSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingListDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListListsForChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingListDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingListItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdatePosition: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReadingListPositionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListDeleteItem: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReadingListPositionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListRemoveRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateReadingListDtoSchema))
    .output(Schema.toStandardSchemaV1(ReadingListDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReadingListDtoSchema))
    .output(Schema.toStandardSchemaV1(ReadingListDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateBySeries: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReadingListBySeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReadingListByMultipleDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByMultipleSeries: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReadingListByMultipleSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByVolume: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReadingListByVolumeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListUpdateByChapter: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReadingListByChapterDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListPeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          role: Schema.optionalKey(PersonRoleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListAllPeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListNextChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentChapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListPrevChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentChapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListNameExists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListPromoteMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(PromoteReadingListsDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListDeleteMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReadingListsDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReadingListInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListExportAsCbl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          asV2: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListRegenerateCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ readingListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserReadingProfileDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileLibraryIdSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.Number.check(Schema.isInt32()),
          seriesId: Schema.Number.check(Schema.isInt32()),
          skipImplicit: Schema.optionalKey(Schema.Boolean),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserReadingProfileDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserReadingProfileDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          kind: Schema.optionalKey(ReadingProfileKindSchema),
          deviceIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          seriesIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          libraryIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          readingDirection: ReadingDirectionSchema,
          scalingOption: ScalingOptionSchema,
          pageSplitOption: PageSplitOptionSchema,
          readerMode: ReaderModeSchema,
          autoCloseMenu: Schema.Boolean,
          showScreenHints: Schema.Boolean,
          emulateBook: Schema.Boolean,
          layoutMode: LayoutModeSchema,
          backgroundColor: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          swipeToPaginate: Schema.Boolean,
          allowAutomaticWebtoonReaderDetection: Schema.Boolean,
          widthOverride: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          disableWidthOverride: Schema.optionalKey(BreakPointSchema),
          bookReaderMargin: Schema.Number.check(Schema.isInt32()),
          bookReaderLineSpacing: Schema.Number.check(Schema.isInt32()),
          bookReaderFontSize: Schema.Number.check(Schema.isInt32()),
          bookReaderFontFamily: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          bookReaderTapToPaginate: Schema.Boolean,
          bookReaderReadingDirection: ReadingDirectionSchema,
          bookReaderWritingStyle: WritingStyleSchema,
          bookReaderThemeName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          bookReaderLayoutMode: BookPageLayoutModeSchema,
          bookReaderImmersiveMode: Schema.Boolean,
          bookReaderDisableBookmarkIcon: Schema.Boolean,
          pdfTheme: PdfThemeSchema,
          pdfScrollMode: PdfScrollModeSchema,
          pdfSpreadMode: PdfSpreadModeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserReadingProfileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileLibrary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserReadingProfileDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileCreate: t.procedure
    .input(Schema.toStandardSchemaV1(UserReadingProfileDtoSchema))
    .output(Schema.toStandardSchemaV1(UserReadingProfileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfilePromote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserReadingProfileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileUpdateParent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          kind: Schema.optionalKey(ReadingProfileKindSchema),
          deviceIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          seriesIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          libraryIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          readingDirection: ReadingDirectionSchema,
          scalingOption: ScalingOptionSchema,
          pageSplitOption: PageSplitOptionSchema,
          readerMode: ReaderModeSchema,
          autoCloseMenu: Schema.Boolean,
          showScreenHints: Schema.Boolean,
          emulateBook: Schema.Boolean,
          layoutMode: LayoutModeSchema,
          backgroundColor: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          swipeToPaginate: Schema.Boolean,
          allowAutomaticWebtoonReaderDetection: Schema.Boolean,
          widthOverride: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          disableWidthOverride: Schema.optionalKey(BreakPointSchema),
          bookReaderMargin: Schema.Number.check(Schema.isInt32()),
          bookReaderLineSpacing: Schema.Number.check(Schema.isInt32()),
          bookReaderFontSize: Schema.Number.check(Schema.isInt32()),
          bookReaderFontFamily: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          bookReaderTapToPaginate: Schema.Boolean,
          bookReaderReadingDirection: ReadingDirectionSchema,
          bookReaderWritingStyle: WritingStyleSchema,
          bookReaderThemeName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          bookReaderLayoutMode: BookPageLayoutModeSchema,
          bookReaderImmersiveMode: Schema.Boolean,
          bookReaderDisableBookmarkIcon: Schema.Boolean,
          pdfTheme: PdfThemeSchema,
          pdfScrollMode: PdfScrollModeSchema,
          pdfSpreadMode: PdfSpreadModeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserReadingProfileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UserReadingProfileDtoSchema))
    .output(Schema.toStandardSchemaV1(UserReadingProfileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSeriesSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfileSeriesSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileLibraryLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.Number.check(Schema.isInt32()),
          body: Schema.Array(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfileLibraryLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BulkSetSeriesProfilesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSetDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          body: Schema.Array(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReviewSeries: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserReviewDtoSchema))
    .output(Schema.toStandardSchemaV1(UserReviewDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReviewSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReviewChapter: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserReviewDtoSchema))
    .output(Schema.toStandardSchemaV1(UserReviewDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReviewChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReviewAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rating: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          filterQuery: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserReviewExtendedDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReviewMySeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRatingAndReviewDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingScrobbleSettings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ScrobbleProviderDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingUpdateScrobbleSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(ScrobbleProviderSchema),
          progressScrobbling: Schema.optionalKey(Schema.Boolean),
          wantToReadSync: Schema.optionalKey(Schema.Boolean),
          ratingScrobbling: Schema.optionalKey(Schema.Boolean),
          reviewsScrobbling: Schema.optionalKey(Schema.Boolean),
          reviewScrobbleTarget: Schema.optionalKey(ReviewScrobbleTargetSchema),
          allLibraries: Schema.optionalKey(Schema.Boolean),
          libraries: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          highestAgeRating: Schema.optionalKey(AgeRatingSchema),
          inactiveSeriesRule: Schema.optionalKey(ReadStatusTransitionRuleSchema),
          droppedSeriesRule: Schema.optionalKey(ReadStatusTransitionRuleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingUpdateUserScrobbleProvider: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateScrobbleProviderDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingGenerateScrobbleEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scrobbleProvider: Schema.optionalKey(ScrobbleProviderSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingGenerateScrobbleEventsAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingTokenExpired: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ provider: Schema.optionalKey(ScrobbleProviderSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingExpiredTokens: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ScrobbleProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingScrobbleErrors: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ScrobbleErrorDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingClearErrors: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScrobblingScrobbleEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          field: Schema.optionalKey(ScrobbleEventSortFieldSchema),
          isDescending: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(Schema.NullOr(Schema.String)),
          includeReviews: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScrobbleEventDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingHolds: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ScrobbleHoldDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingHasHold: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingLibraryAllowsScrobbling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingAddHold: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScrobblingRemoveHold: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingBulkRemoveEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScrobblingRemoveErrorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingRetryScrobble: t.procedure
    .input(Schema.toStandardSchemaV1(KavitaPlusAuditEntryDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingNextScrobbleTime: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSeriesForMangafile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mangaFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSeriesForChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queryString: Schema.optionalKey(Schema.String),
          includeChapterAndFiles: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultGroupDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchChaptersBySeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChapterDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          statements: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SeriesFilterStatementDtoSchema)),
          ),
          combination: Schema.optionalKey(FilterCombinationSchema),
          sortOptions: Schema.optionalKey(SeriesSortOptionDtoSchema),
          entityType: Schema.optionalKey(FilterEntityTypeSchema),
          limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSeriesSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ seriesId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesDeleteMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VolumeDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSeriesDtoSchema))
    .output(Schema.toStandardSchemaV1(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRecentlyAddedV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          statements: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SeriesFilterStatementDtoSchema)),
          ),
          combination: Schema.optionalKey(FilterCombinationSchema),
          sortOptions: Schema.optionalKey(SeriesSortOptionDtoSchema),
          entityType: Schema.optionalKey(FilterEntityTypeSchema),
          limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRecentlyUpdatedSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupedSeriesDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesAllV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          context: Schema.optionalKey(QueryContextSchema),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          statements: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SeriesFilterStatementDtoSchema)),
          ),
          combination: Schema.optionalKey(FilterCombinationSchema),
          sortOptions: Schema.optionalKey(SeriesSortOptionDtoSchema),
          entityType: Schema.optionalKey(FilterEntityTypeSchema),
          limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesOnDeck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          libraryId: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRemoveFromOnDeck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesCurrentlyReading: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRefreshMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesScan: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesAnalyze: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesMetadataDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSeriesMetadataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesByCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesSeriesByIds: t.procedure
    .input(Schema.toStandardSchemaV1(SeriesByIdsDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesAgeRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ageRating: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesDetail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeriesDetailDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          relation: Schema.optionalKey(RelationKindSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesAllRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelatedSeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdateRelated: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRelatedSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesExternalSeriesDetail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          aniListId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          malId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          mangaBakaId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          hardcoverId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          recommendedSeriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalSeriesDetailDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesNextExpected: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NextExpectedChapterDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesMatch: t.procedure
    .input(Schema.toStandardSchemaV1(MatchSeriesDtoSchema))
    .output(Schema.toStandardSchemaV1(MatchSeriesResultDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdateMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          provider: Schema.optionalKey(MetadataProviderSchema),
          malId: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          aniListId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          mangabakaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          mangaBakaEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          hardcoverId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          isStandAlone: Schema.optionalKey(Schema.Boolean),
          cbrId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          seriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          localizedSeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          plusMediaFormat: Schema.optionalKey(PlusMediaFormatSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesDontMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          dontMatch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesMatchInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MatchSeriesInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesWithAnnotations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .query(() => {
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
  getApiServerServerInfoSlim: t.procedure
    .output(Schema.toStandardSchemaV1(ServerInfoSlimDtoSchema))
    .query(() => {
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerCheckForUpdates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerCheckUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceRefresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateNotificationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerCheckOutOfDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stableOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerChangelog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UpdateNotificationDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerJobs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(JobDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerActivity: t.procedure
    .output(Schema.toStandardSchemaV1(ActivitySnapshotDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerMediaErrors: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaErrorDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServerMediaErrorsDismiss: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiServerMediaErrorsUndismiss: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerMediaErrorsForSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaErrorDtoSchema)))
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          methodName: Schema.optionalKey(Schema.String),
          queue: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsBaseUrl: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettings: t.procedure
    .output(Schema.toStandardSchemaV1(ServerSettingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettings: t.procedure
    .input(Schema.toStandardSchemaV1(ServerSettingDtoSchema))
    .output(Schema.toStandardSchemaV1(ServerSettingDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsReset: t.procedure
    .output(Schema.toStandardSchemaV1(ServerSettingDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsResetIpAddresses: t.procedure
    .output(Schema.toStandardSchemaV1(ServerSettingDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsResetBaseUrl: t.procedure
    .output(Schema.toStandardSchemaV1(ServerSettingDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsIsEmailSetup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forDevice: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsTaskFrequencies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsLibraryTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsLogLevels: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsOpdsEnabled: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsKoboEnabled: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsKepubifySupported: t.procedure
    .output(Schema.toStandardSchemaV1(KepubifyStatusDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsKepubify: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateKepubifyDtoSchema))
    .output(Schema.toStandardSchemaV1(KepubifyStatusDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsIsValidCron: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cronExpression: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsTestEmailUrl: t.procedure
    .output(Schema.toStandardSchemaV1(EmailTestResultDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsMetadataSettings: t.procedure
    .output(Schema.toStandardSchemaV1(MetadataSettingsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsMetadataSettings: t.procedure
    .input(Schema.toStandardSchemaV1(MetadataSettingsDtoSchema))
    .output(Schema.toStandardSchemaV1(MetadataSettingsDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsRunMetadataMappings: t.procedure
    .input(Schema.toStandardSchemaV1(RunMetadataMappingsRequestDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsImportFieldMappings: t.procedure
    .input(Schema.toStandardSchemaV1(ImportFieldMappingsDtoSchema))
    .output(Schema.toStandardSchemaV1(FieldMappingsImportResultDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsOidc: t.procedure
    .output(Schema.toStandardSchemaV1(OidcPublicConfigDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsResetExternalIds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSettingsIsValidAuthority: t.procedure
    .input(Schema.toStandardSchemaV1(AuthorityValidationDtoSchema))
    .output(Schema.toStandardSchemaV1(AuthorityValidationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerStats: t.procedure
    .output(Schema.toStandardSchemaV1(ServerStatisticsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerCountPublicationStatus: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PublicationStatusStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerCountMangaFormat: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MangaFormatStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularDecades: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(StatBucketDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularLibraries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LibraryDtoStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularSeries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularReadingList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularGenres: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(GenreTagDtoStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TagDtoStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularPeople: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ role: Schema.optionalKey(PersonRoleSchema) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonDtoStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsMostActiveUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TopReadDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerFileBreakdown: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FileExtensionBreakdownDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerFileExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fileExtension: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DateTimeStatCountWithFormatSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsDayBreakdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DayOfWeekStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPagesPerYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Int32StatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsWordsPerYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Int32StatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsFilesAddedOverTime: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DateTimeStatCountWithFormatSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsDeviceClientType: t.procedure
    .output(Schema.toStandardSchemaV1(DeviceClientBreakdownDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsDeviceDeviceType: t.procedure
    .output(Schema.toStandardSchemaV1(StringStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, ReadingActivityGraphEntryDtoSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingPace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          booksOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReadingPaceDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsGenreBreakdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringBreakDownDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsTagBreakdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringBreakDownDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPageSpread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpreadStatsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsWordSpread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpreadStatsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsFavoriteAuthors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MostReadAuthorsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsAvgTimeByHour: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReadTimeByHourDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadsByMonth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(YearMonthGroupingDtoStatCountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsTotalReads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsUserStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileStatBarDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsUserRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserReadStatisticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingHistoryItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingHistorySeriesSeriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.Number.check(Schema.isInt32()),
          tzId: Schema.optionalKey(Schema.String),
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReadingHistoryItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamDashboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visibleOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DashboardStreamDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamSidenav: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visibleOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SideNavStreamDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamExternalSources: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalSourceDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamCreateExternalSource: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalSourceDtoSchema))
    .output(Schema.toStandardSchemaV1(ExternalSourceDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateExternalSource: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalSourceDtoSchema))
    .output(Schema.toStandardSchemaV1(ExternalSourceDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamExternalSourceExists: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalSourceDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamDeleteExternalSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalSourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddDashboardStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ smartFilterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardStreamDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateDashboardStream: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardStreamDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateDashboardPosition: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStreamPositionDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddSidenavStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ smartFilterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SideNavStreamDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddSidenavStreamFromExternalSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalSourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SideNavStreamDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateSidenavStream: t.procedure
    .input(Schema.toStandardSchemaV1(SideNavStreamDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamUpdateSidenavPosition: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStreamPositionDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamBulkSidenavStreamVisibility: t.procedure
    .input(Schema.toStandardSchemaV1(BulkUpdateSideNavStreamVisibilityDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamSmartFilterSideNavStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sideNavStreamId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamSmartFilterDashboardStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardStreamId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTachiyomiLatestChapter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TachiyomiChapterDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTachiyomiMarkChapterUntilAsRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          chapterNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          generateReadingSessions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTheme: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SiteThemeDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ themeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadableSiteThemeDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeUpdateDefault: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDefaultThemeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemeDownloadContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ themeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemeBrowse: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DownloadableSiteThemeDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeDownloadTheme: t.procedure
    .input(Schema.toStandardSchemaV1(DownloadableSiteThemeDtoSchema))
    .output(Schema.toStandardSchemaV1(SiteThemeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeUploadTheme: t.procedure
    .output(Schema.toStandardSchemaV1(SiteThemeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadByUrl: t.procedure
    .input(Schema.toStandardSchemaV1(UploadUrlDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadChapterCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadVolumeCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadSeriesCover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadByFile: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadSeries: t.procedure
    .input(Schema.toStandardSchemaV1(UploadCoverFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadCollection: t.procedure
    .input(Schema.toStandardSchemaV1(UploadCoverFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadReadingList: t.procedure
    .input(Schema.toStandardSchemaV1(UploadCoverFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadChapter: t.procedure
    .input(Schema.toStandardSchemaV1(UploadCoverFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadVolume: t.procedure
    .input(Schema.toStandardSchemaV1(UploadCoverFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadLibrary: t.procedure
    .input(Schema.toStandardSchemaV1(UploadCoverFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadPerson: t.procedure
    .input(Schema.toStandardSchemaV1(UploadCoverFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUser: t.procedure
    .input(Schema.toStandardSchemaV1(UploadCoverFileDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersDeleteUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includePending: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersProfileInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasProfileShared: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasReadingProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasLibraryAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ libraryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUpdatePreferences: t.procedure
    .input(Schema.toStandardSchemaV1(UserPreferencesDtoSchema))
    .output(Schema.toStandardSchemaV1(UserPreferencesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersGetPreferences: t.procedure
    .output(Schema.toStandardSchemaV1(UserPreferencesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersKoboSyncPoints: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(KoboSyncPointDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersKoboSyncPoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ syncPointId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersKoboSyncPointUndoRemoveBooks: t.procedure
    .input(Schema.toStandardSchemaV1(UndoKoboRemoveBookDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersNames: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersTokens: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserTokenInfoDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VolumeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ volumeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVolumeUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVolumeDtoSchema))
    .output(Schema.toStandardSchemaV1(VolumeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVolumeMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWantToReadV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          statements: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SeriesFilterStatementDtoSchema)),
          ),
          combination: Schema.optionalKey(FilterCombinationSchema),
          sortOptions: Schema.optionalKey(SeriesSortOptionDtoSchema),
          entityType: Schema.optionalKey(FilterEntityTypeSchema),
          limitTo: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SeriesDtoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWantToRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWantToReadAddSeries: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWantToReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWantToReadRemoveSeries: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWantToReadDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
