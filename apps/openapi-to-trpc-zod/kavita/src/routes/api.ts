import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApiAccountOidcAuthenticated: t.procedure.output(z.boolean()).query(() => {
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
  getApiAccountRoles: t.procedure.output(z.array(z.string())).query(() => {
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
      z.object({ userId: z.int32().exactOptional(), withBaseUrl: z.boolean().exactOptional() }),
    )
    .output(z.string())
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
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountForgotPassword: t.procedure
    .input(z.object({ email: z.string().exactOptional() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountEmailConfirmed: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountConfirmMigrationEmail: t.procedure
    .input(ConfirmMigrationEmailDtoSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountResendConfirmationEmail: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(InviteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountOpdsUrl: t.procedure
    .input(z.object({ authKeyName: z.string().exactOptional() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountIsEmailValid: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAccountAuthKeys: t.procedure.output(z.array(AuthKeyDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountRotateAuthKey: t.procedure
    .input(
      z.object({
        authKeyId: z.int32().exactOptional(),
        keyLength: z.int32().min(8).max(32),
        name: z.string().min(1),
        expiresUtc: z.string().nullable().exactOptional(),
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
    .input(z.object({ authKeyId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiActivityCurrent: t.procedure.output(z.array(ReadingSessionDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminExists: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAnnotationAllFiltered: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        statements: z.array(AnnotationFilterStatementDtoSchema).nullable().exactOptional(),
        combination: FilterCombinationSchema.exactOptional(),
        sortOptions: AnnotationSortOptionDtoSchema.exactOptional(),
        entityType: FilterEntityTypeSchema.exactOptional(),
        limitTo: z.int32().exactOptional(),
      }),
    )
    .output(z.array(AnnotationDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAll: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(z.array(AnnotationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAllForSeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(AnnotationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnnotationAnnotationId: t.procedure
    .input(z.object({ annotationId: z.int32() }))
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
  postApiAnnotationLike: t.procedure.input(z.array(z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAnnotationUnlike: t.procedure.input(z.array(z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiAnnotation: t.procedure
    .input(z.object({ annotationId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationBulkDelete: t.procedure.input(z.array(z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAnnotationExportFilter: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        statements: z.array(AnnotationFilterStatementDtoSchema).nullable().exactOptional(),
        combination: FilterCombinationSchema.exactOptional(),
        sortOptions: AnnotationSortOptionDtoSchema.exactOptional(),
        entityType: FilterEntityTypeSchema.exactOptional(),
        limitTo: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAnnotationExport: t.procedure.input(z.array(z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBookChapterIdBookInfo: t.procedure
    .input(z.object({ chapterId: z.int32() }))
    .output(BookInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookResources: t.procedure
    .input(z.object({ chapterId: z.int32(), file: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdChapters: t.procedure
    .input(z.object({ chapterId: z.int32() }))
    .output(z.array(BookChapterItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBookChapterIdBookPage: t.procedure
    .input(z.object({ chapterId: z.int32(), page: z.int32().exactOptional() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblSync: t.procedure
    .input(
      z.object({
        readingListId: z.int32().exactOptional(),
        force: z.boolean().default(false).exactOptional(),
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
    .output(z.array(CblSavedFileDtoSchema))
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
  getApiCblRemapRules: t.procedure.output(z.array(RemapRuleDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCblRemapRules: t.procedure
    .input(CreateRemapRuleDtoSchema)
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCblRemapRulesAll: t.procedure.output(z.array(RemapRuleDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCblRemapRulesIdPromote: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesIdDemote: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCblRemapRulesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        cblSeriesName: z.string().nullable().exactOptional(),
        seriesId: z.int32().nullable().exactOptional(),
        volumeId: z.int32().nullable().exactOptional(),
        chapterId: z.int32().nullable().exactOptional(),
        cblVolume: z.string().nullable().exactOptional(),
        cblNumber: z.string().nullable().exactOptional(),
      }),
    )
    .output(RemapRuleDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCblRemapRulesId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCblBrowse: t.procedure
    .input(z.object({ path: z.string().default('').exactOptional() }))
    .output(CblRepoBrowseResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapter: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(ChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiChapter: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiChapterRestoreInfo: t.procedure
    .input(z.object({ syncPointId: z.int32().exactOptional() }))
    .output(z.array(ChapterRestoreInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChapterDeleteMultiple: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        chapterIds: z.array(z.int32()).nullable().exactOptional(),
      }),
    )
    .output(z.boolean())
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
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(ChapterDetailPlusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollection: t.procedure
    .input(
      z.object({
        ownedOnly: z.boolean().default(false).exactOptional(),
        sortByLastModified: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(AppUserCollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCollection: t.procedure
    .input(z.object({ tagId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionSingle: t.procedure
    .input(z.object({ collectionId: z.int32().exactOptional() }))
    .output(AppUserCollectionDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionAllSeries: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        ownedOnly: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(AppUserCollectionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCollectionNameExists: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(z.boolean())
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
  getApiCollectionMalStacks: t.procedure.output(z.array(MalStackDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCollectionImportStack: t.procedure.input(MalStackDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiColorScapeSeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeVolume: t.procedure
    .input(z.object({ volumeId: z.int32().exactOptional() }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeChapter: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapePerson: t.procedure
    .input(z.object({ personId: z.int32().exactOptional() }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeReadingList: t.procedure
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .output(ColorScapeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiColorScapeCollection: t.procedure
    .input(z.object({ collectionId: z.int32().exactOptional() }))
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
  getApiDevice: t.procedure.output(z.array(EmailDeviceDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiDevice: t.procedure
    .input(z.object({ deviceId: z.int32().exactOptional() }))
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
    .input(z.object({ includeInactive: z.boolean().default(false).exactOptional() }))
    .output(z.array(ClientDeviceDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeviceClientAllDevices: t.procedure
    .input(z.object({ includeInactive: z.boolean().default(false).exactOptional() }))
    .output(z.array(ClientDeviceDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDeviceClientDevice: t.procedure
    .input(z.object({ clientDeviceId: z.int32().exactOptional() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDeviceClientUpdateName: t.procedure.input(UpdateClientDeviceNameDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDownloadVolumeSize: t.procedure
    .input(z.object({ volumeId: z.int32().exactOptional() }))
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkVolumeSize: t.procedure
    .input(BulkVolumeSizeRequestSchema)
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadChapterSize: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkChapterSize: t.procedure
    .input(BulkChapterSizeRequestSchema)
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadSeriesSize: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadReadinglistSize: t.procedure
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkReadinglistSize: t.procedure
    .input(BulkReadingListSizeRequestSchema)
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBulkSeriesSize: t.procedure
    .input(BulkSeriesSizeRequestSchema)
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadVolume: t.procedure
    .input(
      z.object({ volumeId: z.int32().exactOptional(), correlationId: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadChapter: t.procedure
    .input(
      z.object({ chapterId: z.int32().exactOptional(), correlationId: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDownloadSeries: t.procedure
    .input(
      z.object({ seriesId: z.int32().exactOptional(), correlationId: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDownloadBookmarks: t.procedure.input(DownloadBookmarkDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiEmailAll: t.procedure.output(z.array(EmailHistoryDtoSchema)).query(() => {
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
  getApiFilter: t.procedure.output(z.array(SmartFilterDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiFilter: t.procedure
    .input(z.object({ filterId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeSeries: t.procedure
    .input(SeriesFilterV2DtoSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeReadingList: t.procedure
    .input(ReadingListFilterDtoSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodePerson: t.procedure
    .input(PersonFilterDtoSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilterEncodeAnnotation: t.procedure
    .input(AnnotationFilterDtoSchema)
    .output(z.string())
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
    .input(z.object({ filterId: z.int32().exactOptional(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFontAll: t.procedure.output(z.array(EpubFontDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFont: t.procedure.input(z.object({ fontId: z.int32().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiFont: t.procedure
    .input(
      z.object({
        fontId: z.int32().exactOptional(),
        force: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ url: z.string().exactOptional() }))
    .output(z.array(EpubFontDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealth: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImageChapterCover: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageLibraryCover: t.procedure
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageVolumeCover: t.procedure
    .input(z.object({ volumeId: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageSeriesCover: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageCollectionCover: t.procedure
    .input(z.object({ collectionTagId: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageReadinglistCover: t.procedure
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageBookmark: t.procedure
    .input(
      z.object({
        chapterId: z.int32().exactOptional(),
        pageNum: z.int32().exactOptional(),
        imageOffset: z.int32().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageWebLink: t.procedure.input(z.object({ url: z.string().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiImagePublisher: t.procedure
    .input(z.object({ publisherName: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImagePersonCover: t.procedure
    .input(z.object({ personId: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageUserCover: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageCoverUpload: t.procedure
    .input(z.object({ filename: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalSeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.array(ExternalCoverResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalVolume: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional(), volumeId: z.int32().exactOptional() }))
    .output(z.array(ExternalCoverResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImageExternalChapter: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional(), chapterId: z.int32().exactOptional() }))
    .output(z.array(ExternalCoverResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKavitaPlusAuditEntries: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        category: KavitaPlusAuditCategorySchema.exactOptional(),
        status: AuditStatusSchema.exactOptional(),
        subjectType: AuditSubjectTypeSchema.exactOptional(),
        provider: ScrobbleProviderSchema.exactOptional(),
        userId: z.int32().nullable().exactOptional(),
        seriesId: z.int32().nullable().exactOptional(),
        fromUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        search: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.array(KavitaPlusAuditEntryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditEntriesSeriesSeriesId: t.procedure
    .input(z.object({ seriesId: z.int32() }))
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
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        category: KavitaPlusAuditCategorySchema.exactOptional(),
        status: AuditStatusSchema.exactOptional(),
        subjectType: AuditSubjectTypeSchema.exactOptional(),
        provider: ScrobbleProviderSchema.exactOptional(),
        userId: z.int32().nullable().exactOptional(),
        seriesId: z.int32().nullable().exactOptional(),
        fromUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toUtc: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        search: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.array(KavitaPlusAuditEntryDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKavitaPlusAuditFailedScrobbleEvents: t.procedure.output(z.int32()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ContentBookIdAnnotations: t.procedure
    .input(z.object({ bookId: z.string(), limit: z.int32().default(100).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3ContentBookIdAnnotations: t.procedure
    .input(z.object({ bookId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ContentCheckforchanges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiKoreaderApiKeyUsersAuth: t.procedure.input(z.object({ apiKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiKoreaderApiKeySyncsProgress: t.procedure
    .input(
      z.object({
        apiKey: z.string(),
        document: z.string().nullable().exactOptional(),
        device_id: z.string().nullable().exactOptional(),
        device: z.string().nullable().exactOptional(),
        percentage: z.float32().exactOptional(),
        progress: z.string().nullable().exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(KoreaderProgressUpdateDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKoreaderApiKeySyncsProgressEbookHash: t.procedure
    .input(z.object({ apiKey: z.string(), ebookHash: z.string() }))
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
    .input(z.object({ path: z.string().exactOptional() }))
    .output(z.array(DirectoryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryHasFilesAtRoot: t.procedure
    .input(CheckForFilesInFolderRootsDtoSchema)
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibrary: t.procedure
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(LibraryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryLibraries: t.procedure.output(z.array(LibraryDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLibraryUserLibraries: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(z.array(LibraryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryJumpBar: t.procedure
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(z.array(JumpKeyDtoSchema))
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
      z.object({
        libraryId: z.int32().exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryFolderWatchRetry: t.procedure
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(FolderWatchStatusDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryWatchStatus: t.procedure
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(FolderWatchStatusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryScanMultiple: t.procedure.input(BulkActionDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLibraryScanAll: t.procedure
    .input(z.object({ force: z.boolean().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryRefreshMetadata: t.procedure
    .input(
      z.object({
        libraryId: z.int32().exactOptional(),
        force: z.boolean().default(true).exactOptional(),
        forceColorscape: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryRefreshMetadataMultiple: t.procedure
    .input(
      z.object({
        forceColorscape: z.boolean().default(true).exactOptional(),
        ids: z.array(z.int32()).nullable().exactOptional(),
        force: z.boolean().nullable().exactOptional(),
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
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLibraryDeleteMultiple: t.procedure.input(z.array(z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLibraryNameExists: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLibraryUpdate: t.procedure.input(UpdateLibraryDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLibraryMetadataProviders: t.procedure
    .input(z.object({ libraryType: LibraryTypeSchema.exactOptional() }))
    .output(z.array(MetadataProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryMetadataEnabledLibraries: t.procedure
    .output(z.array(LibraryTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryScrobbleEnabledLibraries: t.procedure
    .output(z.array(LibraryTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLibraryType: t.procedure
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(LibraryTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseValidLicense: t.procedure
    .input(z.object({ forceCheck: z.boolean().default(false).exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseHasLicense: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseInfo: t.procedure
    .input(z.object({ forceCheck: z.boolean().default(false).exactOptional() }))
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
  postApiLicenseResendLicense: t.procedure.output(z.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseProviderHealth: t.procedure
    .input(z.object({ forceCheck: z.boolean().default(false).exactOptional() }))
    .output(z.array(KavitaPlusProviderHealthSnapshotDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLicenseStats: t.procedure.output(KavitaPlusLicenseUsageDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiLicenseCancel: t.procedure.input(CancelKavitaPlusLicenseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLicenseProducts: t.procedure.output(z.array(KavitaPlusProductInfoDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLicenseRenew: t.procedure
    .input(RenewKavitaPlusLicenseDtoSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLicenseChangeEmail: t.procedure
    .input(ChangeEmailOnLicenseDtoSchema)
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocale: t.procedure.output(z.array(KavitaLocaleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiManageSeriesMetadata: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        matchStateOption: MatchStateOptionSchema.exactOptional(),
        libraryType: z.int32().exactOptional(),
        searchTerm: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.array(ManageMatchSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiManageMatchedSeriesCounts: t.procedure
    .output(MatchedExternalSeriesCountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataGenres: t.procedure
    .input(
      z.object({
        libraryIds: z.string().exactOptional(),
        context: QueryContextSchema.exactOptional(),
      }),
    )
    .output(z.array(GenreTagDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMetadataGenresWithCounts: t.procedure
    .input(UserParamsSchema)
    .output(z.array(BrowseGenreDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPeopleByRole: t.procedure
    .input(z.object({ role: PersonRoleSchema.exactOptional() }))
    .output(z.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPeople: t.procedure
    .input(z.object({ libraryIds: z.string().exactOptional() }))
    .output(z.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataTags: t.procedure
    .input(z.object({ libraryIds: z.string().exactOptional() }))
    .output(z.array(TagDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataReadinglistTags: t.procedure.output(z.array(ReadingListTagDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMetadataTagsWithCounts: t.procedure
    .input(UserParamsSchema)
    .output(z.array(BrowseTagDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAgeRatings: t.procedure
    .input(z.object({ libraryIds: z.string().exactOptional() }))
    .output(z.array(AgeRatingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataPublicationStatus: t.procedure
    .input(z.object({ libraryIds: z.string().exactOptional() }))
    .output(z.array(AgeRatingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataLanguages: t.procedure
    .input(z.object({ libraryIds: z.string().exactOptional() }))
    .output(z.array(LanguageDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataAllLanguages: t.procedure.output(z.array(LanguageDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMetadataAllBcp47Languages: t.procedure.output(z.array(LanguageDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMetadataLanguageTitle: t.procedure
    .input(z.object({ code: z.string().exactOptional() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMetadataSeriesDetailPlus: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        libraryType: LibraryTypeSchema.exactOptional(),
      }),
    )
    .output(SeriesDetailPlusDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOAuthStart: t.procedure
    .input(z.object({ upstream: OAuthUpstreamSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOAuthCallback: t.procedure
    .input(
      z.object({
        upstream: OAuthUpstreamSchema.exactOptional(),
        token: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
        refreshToken: z.string().exactOptional(),
        expiresIn: z.int32().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKey: t.procedure.input(z.object({ apiKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiOpdsApiKey: t.procedure.input(z.object({ apiKey: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOpdsApiKeySmartFiltersFilterId: t.procedure
    .input(
      z.object({
        apiKey: z.string(),
        filterId: z.int32(),
        pageNumber: z.int32().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySmartFilters: t.procedure
    .input(z.object({ apiKey: z.string(), pageNumber: z.int32().default(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyLibraries: t.procedure
    .input(z.object({ apiKey: z.string(), pageNumber: z.int32().default(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyWantToRead: t.procedure
    .input(z.object({ apiKey: z.string(), pageNumber: z.int32().default(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyCollections: t.procedure
    .input(z.object({ apiKey: z.string(), pageNumber: z.int32().default(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collectionId: z.int32(),
        apiKey: z.string(),
        pageNumber: z.int32().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyReadingList: t.procedure
    .input(z.object({ apiKey: z.string(), pageNumber: z.int32().default(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyReadingListReadingListId: t.procedure
    .input(
      z.object({
        readingListId: z.int32(),
        apiKey: z.string(),
        pageNumber: z.int32().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyLibrariesLibraryId: t.procedure
    .input(
      z.object({
        libraryId: z.int32(),
        apiKey: z.string(),
        pageNumber: z.int32().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyRecentlyAdded: t.procedure
    .input(z.object({ apiKey: z.string(), pageNumber: z.int32().default(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyRecentlyUpdated: t.procedure
    .input(z.object({ apiKey: z.string(), pageNumber: z.int32().default(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyOnDeck: t.procedure
    .input(z.object({ apiKey: z.string(), pageNumber: z.int32().default(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeries: t.procedure
    .input(z.object({ apiKey: z.string(), query: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySearch: t.procedure.input(z.object({ apiKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOpdsApiKeySeriesSeriesId: t.procedure
    .input(z.object({ apiKey: z.string(), seriesId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeId: t.procedure
    .input(z.object({ apiKey: z.string(), seriesId: z.int32(), volumeId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterId: t.procedure
    .input(
      z.object({
        apiKey: z.string(),
        seriesId: z.int32(),
        volumeId: z.int32(),
        chapterId: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilename: t.procedure
    .input(
      z.object({
        apiKey: z.string(),
        seriesId: z.int32(),
        volumeId: z.int32(),
        chapterId: z.int32(),
        filename: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyImage: t.procedure
    .input(
      z.object({
        apiKey: z.string(),
        libraryId: z.int32().exactOptional(),
        seriesId: z.int32().exactOptional(),
        volumeId: z.int32().exactOptional(),
        chapterId: z.int32().exactOptional(),
        pageNumber: z.int32().exactOptional(),
        saveProgress: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOpdsApiKeyFavicon: t.procedure.input(z.object({ apiKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPanelsSaveProgress: t.procedure
    .input(
      z.object({
        apiKey: z.string().exactOptional(),
        volumeId: z.int32(),
        chapterId: z.int32(),
        pageNum: z.int32(),
        seriesId: z.int32(),
        libraryId: z.int32(),
        bookScrollId: z.string().nullable().exactOptional(),
        koboSpan: z.string().nullable().exactOptional(),
        lastModifiedUtc: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPanelsGetProgress: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional(), apiKey: z.string().exactOptional() }))
    .output(ProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerson: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(PersonDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonSearch: t.procedure
    .input(z.object({ queryString: z.string().exactOptional() }))
    .output(z.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonRoles: t.procedure
    .input(z.object({ personId: z.int32().exactOptional() }))
    .output(z.array(PersonRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPersonAll: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        statements: z.array(PersonFilterStatementDtoSchema).nullable().exactOptional(),
        combination: FilterCombinationSchema.exactOptional(),
        sortOptions: PersonSortOptionDtoSchema.exactOptional(),
        entityType: FilterEntityTypeSchema.exactOptional(),
        limitTo: z.int32().exactOptional(),
      }),
    )
    .output(z.array(BrowsePersonDtoSchema))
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
    .input(z.object({ personId: z.int32().exactOptional() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonSeriesKnownFor: t.procedure
    .input(z.object({ personId: z.int32().exactOptional() }))
    .output(z.array(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPersonChaptersByRole: t.procedure
    .input(
      z.object({ personId: z.int32().exactOptional(), role: PersonRoleSchema.exactOptional() }),
    )
    .output(z.array(StandaloneChapterDtoSchema))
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
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPluginAuthenticate: t.procedure
    .input(z.object({ apiKey: z.string(), pluginName: z.string() }))
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginVersion: t.procedure
    .input(z.object({ apiKey: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPluginAuthkeyExpires: t.procedure.output(AuthKeyExpiresAtDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPluginParse: t.procedure
    .input(
      z.object({
        name: z.string().min(0).max(1000).exactOptional(),
        libraryType: LibraryTypeSchema.exactOptional(),
      }),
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
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(RatingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRatingOverallChapter: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(RatingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPdf: t.procedure
    .input(
      z.object({
        chapterId: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
        extractPdf: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderImage: t.procedure
    .input(
      z.object({
        chapterId: z.int32().exactOptional(),
        page: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
        extractPdf: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderThumbnail: t.procedure
    .input(
      z.object({
        chapterId: z.int32().exactOptional(),
        pageNum: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderBookmarkImage: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        apiKey: z.string().exactOptional(),
        page: z.int32().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderFileDimensions: t.procedure
    .input(
      z.object({
        chapterId: z.int32().exactOptional(),
        extractPdf: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(FileDimensionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderChapterInfo: t.procedure
    .input(
      z.object({
        chapterId: z.int32().exactOptional(),
        extractPdf: z.boolean().default(false).exactOptional(),
        includeDimensions: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ChapterInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderBookmarkInfo: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        includeDimensions: z.boolean().default(true).exactOptional(),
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
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(ProgressDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderProgress: t.procedure.input(ProgressDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReaderContinuePoint: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(ChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderHasProgress: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderChapterBookmarks: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(z.array(BookmarkDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderAllBookmarks: t.procedure
    .input(SeriesFilterV2DtoSchema)
    .output(z.array(BookmarkDtoSchema))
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
    .input(z.object({ volumeId: z.int32().exactOptional() }))
    .output(z.array(BookmarkDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderSeriesBookmarks: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.array(BookmarkDtoSchema))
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
      z.object({
        seriesId: z.int32().exactOptional(),
        volumeId: z.int32().exactOptional(),
        currentChapterId: z.int32().exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPrevChapter: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        volumeId: z.int32().exactOptional(),
        currentChapterId: z.int32().exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderTimeLeft: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(HourEstimateRangeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderTimeLeftForChapter: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional(), chapterId: z.int32().exactOptional() }))
    .output(HourEstimateRangeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPtoc: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(z.array(PersonalToCDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReaderPtoc: t.procedure
    .input(
      z.object({
        chapterId: z.int32().exactOptional(),
        pageNum: z.int32().exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReaderCreatePtoc: t.procedure.input(CreatePersonalToCDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReaderPromptRereadSeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional(), libraryId: z.int32().exactOptional() }))
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadVolume: t.procedure
    .input(
      z.object({
        libraryId: z.int32().exactOptional(),
        seriesId: z.int32().exactOptional(),
        volumeId: z.int32().exactOptional(),
      }),
    )
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderPromptRereadChapter: t.procedure
    .input(
      z.object({
        libraryId: z.int32().exactOptional(),
        seriesId: z.int32().exactOptional(),
        chapterId: z.int32().exactOptional(),
      }),
    )
    .output(RereadDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReaderFirstProgressDate: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(z.iso.datetime({ offset: true }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingList: t.procedure
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .output(ReadingListDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingList: t.procedure
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListLists: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        includePromoted: z.boolean().default(true).exactOptional(),
        sortByLastModified: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(ReadingListDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListAll: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        statements: z.array(ReadingListFilterStatementDtoSchema).nullable().exactOptional(),
        combination: FilterCombinationSchema.exactOptional(),
        sortOptions: ReadingListSortOptionDtoSchema.exactOptional(),
        entityType: FilterEntityTypeSchema.exactOptional(),
        limitTo: z.int32().exactOptional(),
      }),
    )
    .output(z.array(ReadingListDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListListsForSeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.array(ReadingListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListListsForChapter: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(z.array(ReadingListDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListItems: t.procedure
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .output(z.array(ReadingListItemDtoSchema))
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
    .input(z.object({ readingListId: z.int32().exactOptional() }))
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
      z.object({
        readingListId: z.int32().exactOptional(),
        role: PersonRoleSchema.exactOptional(),
      }),
    )
    .output(z.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListAllPeople: t.procedure
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .output(z.array(PersonDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListNextChapter: t.procedure
    .input(
      z.object({
        currentChapterId: z.int32().exactOptional(),
        readingListId: z.int32().exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListPrevChapter: t.procedure
    .input(
      z.object({
        currentChapterId: z.int32().exactOptional(),
        readingListId: z.int32().exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingListNameExists: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(z.boolean())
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
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .output(ReadingListInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListExportAsCbl: t.procedure
    .input(
      z.object({
        readingListId: z.int32().exactOptional(),
        asV2: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingListRegenerateCover: t.procedure
    .input(z.object({ readingListId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileAll: t.procedure.output(z.array(UserReadingProfileDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReadingProfileLibraryIdSeriesId: t.procedure
    .input(
      z.object({
        libraryId: z.int32(),
        seriesId: z.int32(),
        skipImplicit: z.boolean().exactOptional(),
        deviceId: z.int32().exactOptional(),
      }),
    )
    .output(UserReadingProfileDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadingProfileSeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.array(UserReadingProfileDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSeries: t.procedure
    .input(
      z.object({
        libraryId: z.int32().exactOptional(),
        seriesId: z.int32().exactOptional(),
        deviceId: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        userId: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        kind: ReadingProfileKindSchema.exactOptional(),
        deviceIds: z.array(z.int32()).nullable().exactOptional(),
        seriesIds: z.array(z.int32()).nullable().exactOptional(),
        libraryIds: z.array(z.int32()).nullable().exactOptional(),
        readingDirection: ReadingDirectionSchema,
        scalingOption: ScalingOptionSchema,
        pageSplitOption: PageSplitOptionSchema,
        readerMode: ReaderModeSchema,
        autoCloseMenu: z.boolean(),
        showScreenHints: z.boolean(),
        emulateBook: z.boolean(),
        layoutMode: LayoutModeSchema,
        backgroundColor: z.string().min(1),
        swipeToPaginate: z.boolean(),
        allowAutomaticWebtoonReaderDetection: z.boolean(),
        widthOverride: z.int32().nullable().exactOptional(),
        disableWidthOverride: BreakPointSchema.exactOptional(),
        bookReaderMargin: z.int32(),
        bookReaderLineSpacing: z.int32(),
        bookReaderFontSize: z.int32(),
        bookReaderFontFamily: z.string().min(1),
        bookReaderTapToPaginate: z.boolean(),
        bookReaderReadingDirection: ReadingDirectionSchema,
        bookReaderWritingStyle: WritingStyleSchema,
        bookReaderThemeName: z.string().min(1),
        bookReaderLayoutMode: BookPageLayoutModeSchema,
        bookReaderImmersiveMode: z.boolean(),
        bookReaderDisableBookmarkIcon: z.boolean(),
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
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(z.array(UserReadingProfileDtoSchema))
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
    .input(z.object({ profileId: z.int32().exactOptional(), deviceId: z.int32().exactOptional() }))
    .output(UserReadingProfileDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileUpdateParent: t.procedure
    .input(
      z.object({
        libraryId: z.int32().exactOptional(),
        seriesId: z.int32().exactOptional(),
        deviceId: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        userId: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        kind: ReadingProfileKindSchema.exactOptional(),
        deviceIds: z.array(z.int32()).nullable().exactOptional(),
        seriesIds: z.array(z.int32()).nullable().exactOptional(),
        libraryIds: z.array(z.int32()).nullable().exactOptional(),
        readingDirection: ReadingDirectionSchema,
        scalingOption: ScalingOptionSchema,
        pageSplitOption: PageSplitOptionSchema,
        readerMode: ReaderModeSchema,
        autoCloseMenu: z.boolean(),
        showScreenHints: z.boolean(),
        emulateBook: z.boolean(),
        layoutMode: LayoutModeSchema,
        backgroundColor: z.string().min(1),
        swipeToPaginate: z.boolean(),
        allowAutomaticWebtoonReaderDetection: z.boolean(),
        widthOverride: z.int32().nullable().exactOptional(),
        disableWidthOverride: BreakPointSchema.exactOptional(),
        bookReaderMargin: z.int32(),
        bookReaderLineSpacing: z.int32(),
        bookReaderFontSize: z.int32(),
        bookReaderFontFamily: z.string().min(1),
        bookReaderTapToPaginate: z.boolean(),
        bookReaderReadingDirection: ReadingDirectionSchema,
        bookReaderWritingStyle: WritingStyleSchema,
        bookReaderThemeName: z.string().min(1),
        bookReaderLayoutMode: BookPageLayoutModeSchema,
        bookReaderImmersiveMode: z.boolean(),
        bookReaderDisableBookmarkIcon: z.boolean(),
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
    .input(z.object({ profileId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileSeriesSeriesId: t.procedure
    .input(z.object({ seriesId: z.int32(), body: z.array(z.int32()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfileSeriesSeriesId: t.procedure
    .input(z.object({ seriesId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileLibraryLibraryId: t.procedure
    .input(z.object({ libraryId: z.int32(), body: z.array(z.int32()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReadingProfileLibraryLibraryId: t.procedure
    .input(z.object({ libraryId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReadingProfileBulk: t.procedure.input(BulkSetSeriesProfilesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReadingProfileSetDevices: t.procedure
    .input(z.object({ profileId: z.int32().exactOptional(), body: z.array(z.int32()) }))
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
    .input(z.object({ seriesId: z.int32().exactOptional() }))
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
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReviewAll: t.procedure
    .input(
      z.object({
        userId: z.int32().exactOptional(),
        rating: z.float32().exactOptional(),
        filterQuery: z.string().exactOptional(),
      }),
    )
    .output(z.array(UserReviewExtendedDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReviewMySeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(UserRatingAndReviewDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingScrobbleSettings: t.procedure
    .output(z.array(ScrobbleProviderDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingUpdateScrobbleSettings: t.procedure
    .input(
      z.object({
        provider: ScrobbleProviderSchema.exactOptional(),
        progressScrobbling: z.boolean().exactOptional(),
        wantToReadSync: z.boolean().exactOptional(),
        ratingScrobbling: z.boolean().exactOptional(),
        reviewsScrobbling: z.boolean().exactOptional(),
        reviewScrobbleTarget: ReviewScrobbleTargetSchema.exactOptional(),
        allLibraries: z.boolean().exactOptional(),
        libraries: z.array(z.int32()).nullable().exactOptional(),
        highestAgeRating: AgeRatingSchema.exactOptional(),
        inactiveSeriesRule: ReadStatusTransitionRuleSchema.exactOptional(),
        droppedSeriesRule: ReadStatusTransitionRuleSchema.exactOptional(),
      }),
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
    .input(z.object({ scrobbleProvider: ScrobbleProviderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingGenerateScrobbleEventsAll: t.procedure.output(z.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiScrobblingTokenExpired: t.procedure
    .input(z.object({ provider: ScrobbleProviderSchema.exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingExpiredTokens: t.procedure.output(z.array(ScrobbleProviderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiScrobblingScrobbleErrors: t.procedure.output(z.array(ScrobbleErrorDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScrobblingClearErrors: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScrobblingScrobbleEvents: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        field: ScrobbleEventSortFieldSchema.exactOptional(),
        isDescending: z.boolean().exactOptional(),
        query: z.string().nullable().exactOptional(),
        includeReviews: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ScrobbleEventDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingHolds: t.procedure.output(z.array(ScrobbleHoldDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiScrobblingHasHold: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingLibraryAllowsScrobbling: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingAddHold: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScrobblingRemoveHold: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiScrobblingBulkRemoveEvents: t.procedure
    .input(
      z.array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiScrobblingRemoveErrorId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiScrobblingRetryScrobble: t.procedure
    .input(KavitaPlusAuditEntryDtoSchema)
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiScrobblingNextScrobbleTime: t.procedure
    .output(z.iso.datetime({ offset: true }).nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSeriesForMangafile: t.procedure
    .input(z.object({ mangaFileId: z.int32().exactOptional() }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSeriesForChapter: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSearch: t.procedure
    .input(
      z.object({
        queryString: z.string().exactOptional(),
        includeChapterAndFiles: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(SearchResultGroupDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchChaptersBySeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.array(ChapterDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesV2: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        statements: z.array(SeriesFilterStatementDtoSchema).nullable().exactOptional(),
        combination: FilterCombinationSchema.exactOptional(),
        sortOptions: SeriesSortOptionDtoSchema.exactOptional(),
        entityType: FilterEntityTypeSchema.exactOptional(),
        limitTo: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesId: t.procedure
    .input(z.object({ seriesId: z.int32() }))
    .output(SeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSeriesSeriesId: t.procedure
    .input(z.object({ seriesId: z.int32() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesDeleteMultiple: t.procedure.input(DeleteSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesVolumes: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.array(VolumeDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesVolume: t.procedure
    .input(z.object({ volumeId: z.int32().exactOptional() }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesChapter: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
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
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        statements: z.array(SeriesFilterStatementDtoSchema).nullable().exactOptional(),
        combination: FilterCombinationSchema.exactOptional(),
        sortOptions: SeriesSortOptionDtoSchema.exactOptional(),
        entityType: FilterEntityTypeSchema.exactOptional(),
        limitTo: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRecentlyUpdatedSeries: t.procedure
    .input(z.object({ PageNumber: z.int32().exactOptional(), PageSize: z.int32().exactOptional() }))
    .output(z.array(GroupedSeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesAllV2: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        userId: z.int32().exactOptional(),
        context: QueryContextSchema.exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        statements: z.array(SeriesFilterStatementDtoSchema).nullable().exactOptional(),
        combination: FilterCombinationSchema.exactOptional(),
        sortOptions: SeriesSortOptionDtoSchema.exactOptional(),
        entityType: FilterEntityTypeSchema.exactOptional(),
        limitTo: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesOnDeck: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        libraryId: z.int32().default(0).exactOptional(),
      }),
    )
    .output(z.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesRemoveFromOnDeck: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesCurrentlyReading: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SeriesDtoSchema))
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
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(SeriesMetadataDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesMetadata: t.procedure.input(UpdateSeriesMetadataDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesSeriesByCollection: t.procedure
    .input(
      z.object({
        collectionId: z.int32().exactOptional(),
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesSeriesByIds: t.procedure
    .input(SeriesByIdsDtoSchema)
    .output(z.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesAgeRating: t.procedure
    .input(z.object({ ageRating: z.int32().exactOptional() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesDetail: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(SeriesDetailDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesRelated: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        relation: RelationKindSchema.exactOptional(),
      }),
    )
    .output(z.array(SeriesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesAllRelated: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(RelatedSeriesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesUpdateRelated: t.procedure.input(UpdateRelatedSeriesDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeriesExternalSeriesDetail: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        aniListId: z.int32().exactOptional(),
        malId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        mangaBakaId: z.int32().exactOptional(),
        hardcoverId: z.int32().exactOptional(),
        recommendedSeriesId: z.int32().exactOptional(),
      }),
    )
    .output(ExternalSeriesDetailDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesNextExpected: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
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
      z.object({
        seriesId: z.int32().exactOptional(),
        provider: MetadataProviderSchema.exactOptional(),
        malId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        aniListId: z.int32().nullable().exactOptional(),
        mangabakaId: z.int32().nullable().exactOptional(),
        mangaBakaEditionId: z.string().nullable().exactOptional(),
        hardcoverId: z.int32().nullable().exactOptional(),
        isStandAlone: z.boolean().exactOptional(),
        cbrId: z.int32().nullable().exactOptional(),
        seriesName: z.string().nullable().exactOptional(),
        localizedSeriesName: z.string().nullable().exactOptional(),
        plusMediaFormat: PlusMediaFormatSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSeriesDontMatch: t.procedure
    .input(
      z.object({ seriesId: z.int32().exactOptional(), dontMatch: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesMatchInfo: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(MatchSeriesInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesSeriesWithAnnotations: t.procedure.output(z.array(SeriesDtoSchema)).query(() => {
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
    .input(z.object({ exportId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerCheckForUpdates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerCheckUpdate: t.procedure
    .input(z.object({ forceRefresh: z.boolean().default(false).exactOptional() }))
    .output(UpdateNotificationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerCheckOutOfDate: t.procedure
    .input(z.object({ stableOnly: z.boolean().default(true).exactOptional() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerChangelog: t.procedure
    .input(z.object({ count: z.int32().default(0).exactOptional() }))
    .output(z.array(UpdateNotificationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerJobs: t.procedure.output(z.array(JobDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerActivity: t.procedure.output(ActivitySnapshotDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerMediaErrors: t.procedure.output(z.array(MediaErrorDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerMediaErrorsDismiss: t.procedure.input(z.array(z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiServerMediaErrorsUndismiss: t.procedure.input(z.array(z.int32())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerMediaErrorsForSeries: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.array(MediaErrorDtoSchema))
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
    .input(z.object({ methodName: z.string().exactOptional(), queue: z.string().exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsBaseUrl: t.procedure.output(z.string()).query(() => {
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
    .input(z.object({ forDevice: z.boolean().default(false).exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsTaskFrequencies: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsLibraryTypes: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsLogLevels: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsOpdsEnabled: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSettingsKoboEnabled: t.procedure.output(z.boolean()).query(() => {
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
    .input(z.object({ cronExpression: z.string().exactOptional() }))
    .output(z.boolean())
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
    .output(z.array(PublicationStatusStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerCountMangaFormat: t.procedure
    .output(z.array(MangaFormatStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPopularDecades: t.procedure.output(z.array(StatBucketDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularLibraries: t.procedure.output(z.array(LibraryDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularSeries: t.procedure.output(z.array(SeriesDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularReadingList: t.procedure.output(z.array(SeriesDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularGenres: t.procedure.output(z.array(GenreTagDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularTags: t.procedure.output(z.array(TagDtoStatCountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiStatsPopularPeople: t.procedure
    .input(z.object({ role: PersonRoleSchema.exactOptional() }))
    .output(z.array(PersonDtoStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsMostActiveUsers: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
      }),
    )
    .output(z.array(TopReadDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerFileBreakdown: t.procedure
    .output(z.array(FileExtensionBreakdownDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsServerFileExtension: t.procedure
    .input(z.object({ fileExtension: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingCounts: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(z.array(DateTimeStatCountWithFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsDayBreakdown: t.procedure
    .input(z.object({ userId: z.int32().default(0).exactOptional() }))
    .output(z.array(DayOfWeekStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPagesPerYear: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(z.array(Int32StatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsWordsPerYear: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(z.array(Int32StatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsFilesAddedOverTime: t.procedure
    .output(z.array(DateTimeStatCountWithFormatSchema))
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
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
        year: z.int32().exactOptional(),
      }),
    )
    .output(z.record(z.string(), ReadingActivityGraphEntryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingPace: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
        year: z.int32().exactOptional(),
        booksOnly: z.boolean().exactOptional(),
      }),
    )
    .output(ReadingPaceDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsGenreBreakdown: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(StringBreakDownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsTagBreakdown: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(StringBreakDownDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsPageSpread: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(SpreadStatsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsWordSpread: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(SpreadStatsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsFavoriteAuthors: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(MostReadAuthorsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsAvgTimeByHour: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(ReadTimeByHourDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadsByMonth: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(z.array(YearMonthGroupingDtoStatCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsTotalReads: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsUserStats: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        userId: z.int32().exactOptional(),
      }),
    )
    .output(ProfileStatBarDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsUserRead: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(UserReadStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingHistory: t.procedure
    .input(
      z.object({
        StartDate: z.iso.datetime({ offset: true }).exactOptional(),
        TimeZoneId: z.string().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        Libraries: z.array(z.int32()).exactOptional(),
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
      }),
    )
    .output(z.array(ReadingHistoryItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatsReadingHistorySeriesSeriesId: t.procedure
    .input(
      z.object({
        seriesId: z.int32(),
        tzId: z.string().exactOptional(),
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
      }),
    )
    .output(z.array(ReadingHistoryItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamDashboard: t.procedure
    .input(z.object({ visibleOnly: z.boolean().default(true).exactOptional() }))
    .output(z.array(DashboardStreamDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamSidenav: t.procedure
    .input(z.object({ visibleOnly: z.boolean().default(true).exactOptional() }))
    .output(z.array(SideNavStreamDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStreamExternalSources: t.procedure.output(z.array(ExternalSourceDtoSchema)).query(() => {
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
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamDeleteExternalSource: t.procedure
    .input(z.object({ externalSourceId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddDashboardStream: t.procedure
    .input(z.object({ smartFilterId: z.int32().exactOptional() }))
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
    .input(z.object({ smartFilterId: z.int32().exactOptional() }))
    .output(SideNavStreamDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStreamAddSidenavStreamFromExternalSource: t.procedure
    .input(z.object({ externalSourceId: z.int32().exactOptional() }))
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
    .input(z.object({ sideNavStreamId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStreamSmartFilterDashboardStream: t.procedure
    .input(z.object({ dashboardStreamId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTachiyomiLatestChapter: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(TachiyomiChapterDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTachiyomiMarkChapterUntilAsRead: t.procedure
    .input(
      z.object({
        seriesId: z.int32().exactOptional(),
        chapterNumber: z.float32().exactOptional(),
        generateReadingSessions: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTheme: t.procedure.output(z.array(SiteThemeDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiTheme: t.procedure
    .input(z.object({ themeId: z.int32().exactOptional() }))
    .output(z.array(DownloadableSiteThemeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeUpdateDefault: t.procedure.input(UpdateDefaultThemeDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiThemeDownloadContent: t.procedure
    .input(z.object({ themeId: z.int32().exactOptional() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemeBrowse: t.procedure.output(z.array(DownloadableSiteThemeDtoSchema)).query(() => {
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
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadChapterCover: t.procedure
    .input(z.object({ chapterId: z.int32().exactOptional() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadVolumeCover: t.procedure
    .input(z.object({ volumeId: z.int32().exactOptional() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadSeriesCover: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadByFile: t.procedure.output(z.string()).mutation(() => {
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
    .input(z.object({ userId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(z.object({ includePending: z.boolean().default(false).exactOptional() }))
    .output(z.array(MemberDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersProfileInfo: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(MemberInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasProfileShared: t.procedure
    .input(z.object({ userId: z.int32().exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasReadingProgress: t.procedure
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersHasLibraryAccess: t.procedure
    .input(z.object({ libraryId: z.int32().exactOptional() }))
    .output(z.boolean())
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
  getApiUsersKoboSyncPoints: t.procedure.output(z.array(KoboSyncPointDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUsersKoboSyncPoint: t.procedure
    .input(z.object({ syncPointId: z.int32().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersKoboSyncPointUndoRemoveBooks: t.procedure
    .input(UndoKoboRemoveBookDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersNames: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersTokens: t.procedure.output(z.array(UserTokenInfoDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVolume: t.procedure
    .input(z.object({ volumeId: z.int32().exactOptional() }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVolume: t.procedure
    .input(z.object({ volumeId: z.int32().exactOptional() }))
    .output(z.boolean())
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
    .input(z.array(z.int32()))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWantToReadV2: t.procedure
    .input(
      z.object({
        PageNumber: z.int32().exactOptional(),
        PageSize: z.int32().exactOptional(),
        userId: z.int32().exactOptional(),
        id: z.int32().exactOptional(),
        name: z.string().nullable().exactOptional(),
        statements: z.array(SeriesFilterStatementDtoSchema).nullable().exactOptional(),
        combination: FilterCombinationSchema.exactOptional(),
        sortOptions: SeriesSortOptionDtoSchema.exactOptional(),
        entityType: FilterEntityTypeSchema.exactOptional(),
        limitTo: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SeriesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWantToRead: t.procedure
    .input(z.object({ seriesId: z.int32().exactOptional() }))
    .output(z.boolean())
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
