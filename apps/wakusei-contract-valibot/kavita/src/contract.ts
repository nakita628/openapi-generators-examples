import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiAccountOidcAuthenticated: oc
    .route({
      method: 'GET',
      path: '/api/Account/oidc-authenticated',
      tags: ['Account'],
      summary:
        'Returns true if OIDC authentication cookies are present and the Kavita.Server.Extensions.IdentityServiceExtensions.OpenIdConnect\nscheme has been registered',
      description: 'Makes no guarantee about their validity',
    })
    .output(v.boolean()),
  postApiAccountClearOidcLink: oc.route({
    method: 'POST',
    path: '/api/Account/clear-oidc-link',
    tags: ['Account'],
    summary:
      'Remove the OIDC link for the authenticated user. This action will also remove the authentication cookie.\nThe caller should take note and redirect to login if no other authentication is currently present (I.e. JWT)',
  }),
  getApiAccount: oc
    .route({
      method: 'GET',
      path: '/api/Account',
      tags: ['Account'],
      summary: 'Returns the current user, as it would from login',
      description: 'Does not return tokens for the user',
    })
    .output(UserDtoSchema),
  postApiAccountResetPassword: oc
    .route({
      method: 'POST',
      path: '/api/Account/reset-password',
      tags: ['Account'],
      summary: "Update a user's password",
    })
    .input(ResetPasswordDtoSchema),
  postApiAccountRegister: oc
    .route({
      method: 'POST',
      path: '/api/Account/register',
      tags: ['Account'],
      summary:
        'Register the first user (admin) on the server. Will not do anything if an admin is already confirmed',
    })
    .input(RegisterDtoSchema)
    .output(UserDtoSchema),
  postApiAccountLogin: oc
    .route({
      method: 'POST',
      path: '/api/Account/login',
      tags: ['Account'],
      summary: 'Perform a login. Will send JWT Token of the logged in user back.',
    })
    .input(LoginDtoSchema)
    .output(UserDtoSchema),
  getApiAccountRefreshAccount: oc
    .route({
      method: 'GET',
      path: '/api/Account/refresh-account',
      tags: ['Account'],
      summary: 'Returns an up-to-date user account',
    })
    .output(UserDtoSchema),
  postApiAccountRefreshToken: oc
    .route({
      method: 'POST',
      path: '/api/Account/refresh-token',
      tags: ['Account'],
      summary: "Refreshes the user's JWT token",
    })
    .input(TokenRequestDtoSchema)
    .output(TokenRequestDtoSchema),
  getApiAccountRoles: oc
    .route({
      method: 'GET',
      path: '/api/Account/roles',
      tags: ['Account'],
      summary: 'Get All Roles back. See Kavita.Models.Constants.PolicyConstants',
    })
    .output(v.array(v.string())),
  postApiAccountUpdateUsername: oc
    .route({
      method: 'POST',
      path: '/api/Account/update/username',
      tags: ['Account'],
      summary: "Initiates the flow to update a user's username.",
    })
    .input(UpdateUsernameRequestDtoSchema)
    .output(InviteUserResponseSchema),
  postApiAccountUpdateEmail: oc
    .route({
      method: 'POST',
      path: '/api/Account/update/email',
      tags: ['Account'],
      summary:
        "Initiates the flow to update a user's email address.\n            \nIf email is not setup, then the email address is not changed in this API. A confirmation link is sent/dumped which will\nvalidate the email. It must be confirmed for the email to update.",
    })
    .input(UpdateEmailDtoSchema)
    .output(InviteUserResponseSchema),
  postApiAccountUpdateAgeRestriction: oc
    .route({
      method: 'POST',
      path: '/api/Account/update/age-restriction',
      tags: ['Account'],
      summary: 'Change the Age Rating restriction for the user',
    })
    .input(UpdateAgeRestrictionDtoSchema),
  postApiAccountUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Account/update',
      tags: ['Account'],
      summary:
        'Update the user account. This can only affect Username, Email (will require confirming), Roles, and Library access.',
      description:
        "Users who's Kavita.Models.Entities.User.AppUser.IdentityProvider is not Kavita.Models.Entities.Enums.IdentityProvider.Kavita cannot be edited if Kavita.Models.DTOs.Settings.OidcConfigDto.SyncUserSettings is true",
    })
    .input(UpdateUserDtoSchema),
  getApiAccountInviteUrl: oc
    .route({
      method: 'GET',
      path: '/api/Account/invite-url',
      tags: ['Account'],
      summary:
        'Requests the Invite Url for the AppUserId. Will return error if user is already validated.',
    })
    .input(
      v.object({
        userId: v.optional(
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
        withBaseUrl: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.string()),
  postApiAccountInvite: oc
    .route({
      method: 'POST',
      path: '/api/Account/invite',
      tags: ['Account'],
      summary:
        'Invites a user to the server. Will generate a setup link for continuing setup. If email is not setup, a link will be presented to user to continue setup.',
    })
    .input(InviteUserDtoSchema)
    .output(InviteUserResponseSchema),
  postApiAccountConfirmEmail: oc
    .route({
      method: 'POST',
      path: '/api/Account/confirm-email',
      tags: ['Account'],
      summary: 'Last step in authentication flow, confirms the email token for email',
    })
    .input(ConfirmEmailDtoSchema)
    .output(UserDtoSchema),
  postApiAccountConfirmEmailUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Account/confirm-email-update',
      tags: ['Account'],
      summary:
        'Final step in email update change. Given a confirmation token and the email, this will finish the email change.',
      description: 'This will force connected clients to re-authenticate',
    })
    .input(ConfirmEmailUpdateDtoSchema),
  postApiAccountConfirmPasswordReset: oc
    .route({ method: 'POST', path: '/api/Account/confirm-password-reset', tags: ['Account'] })
    .input(ConfirmPasswordResetDtoSchema)
    .output(v.string()),
  postApiAccountForgotPassword: oc
    .route({
      method: 'POST',
      path: '/api/Account/forgot-password',
      tags: ['Account'],
      summary:
        'Will send user a link to update their password to their email or prompt them if not accessible',
    })
    .input(v.object({ email: v.optional(v.string()) }))
    .output(v.string()),
  getApiAccountEmailConfirmed: oc
    .route({ method: 'GET', path: '/api/Account/email-confirmed', tags: ['Account'] })
    .output(v.boolean()),
  postApiAccountConfirmMigrationEmail: oc
    .route({ method: 'POST', path: '/api/Account/confirm-migration-email', tags: ['Account'] })
    .input(ConfirmMigrationEmailDtoSchema)
    .output(UserDtoSchema),
  postApiAccountResendConfirmationEmail: oc
    .route({
      method: 'POST',
      path: '/api/Account/resend-confirmation-email',
      tags: ['Account'],
      summary: 'Resend an invite to a user already invited',
    })
    .input(
      v.object({
        userId: v.optional(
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
    .output(InviteUserResponseSchema),
  getApiAccountOpdsUrl: oc
    .route({
      method: 'GET',
      path: '/api/Account/opds-url',
      tags: ['Account'],
      summary: 'Returns the OPDS url for this user',
    })
    .input(v.object({ authKeyName: v.optional(v.string()) }))
    .output(v.string()),
  getApiAccountIsEmailValid: oc
    .route({
      method: 'GET',
      path: '/api/Account/is-email-valid',
      tags: ['Account'],
      summary: "Is the user's current email valid or not",
    })
    .output(v.boolean()),
  getApiAccountAuthKeys: oc
    .route({
      method: 'GET',
      path: '/api/Account/auth-keys',
      tags: ['Account'],
      summary: 'Returns all Auth Keys with the account',
    })
    .output(v.array(AuthKeyDtoSchema)),
  postApiAccountRotateAuthKey: oc
    .route({
      method: 'POST',
      path: '/api/Account/rotate-auth-key',
      tags: ['Account'],
      summary: 'Rotate the Auth Key',
    })
    .input(
      v.object({
        authKeyId: v.optional(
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
    .output(AuthKeyDtoSchema),
  postApiAccountCreateAuthKey: oc
    .route({
      method: 'POST',
      path: '/api/Account/create-auth-key',
      tags: ['Account'],
      summary: 'Creates a new Auth Key for a user.',
    })
    .input(RotateAuthKeyRequestDtoSchema)
    .output(AuthKeyDtoSchema),
  deleteApiAccountAuthKey: oc
    .route({
      method: 'DELETE',
      path: '/api/Account/auth-key',
      tags: ['Account'],
      summary: 'Delete the Auth Key',
    })
    .input(
      v.object({
        authKeyId: v.optional(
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
    ),
  getApiActivityCurrent: oc
    .route({
      method: 'GET',
      path: '/api/Activity/current',
      tags: ['Activity'],
      summary: 'Returns active reading sessions on the Server',
    })
    .output(v.array(ReadingSessionDtoSchema)),
  getApiAdminExists: oc
    .route({
      method: 'GET',
      path: '/api/Admin/exists',
      tags: ['Admin'],
      summary:
        'Checks if an admin exists on the system. This is essentially a check to validate if the system has been set up.',
    })
    .output(v.boolean()),
  postApiAnnotationAllFiltered: oc
    .route({
      method: 'POST',
      path: '/api/Annotation/all-filtered',
      tags: ['Annotation'],
      summary: 'Returns a list of annotations for browsing',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        statements: v.optional(v.nullable(v.array(AnnotationFilterStatementDtoSchema))),
        combination: v.optional(FilterCombinationSchema),
        sortOptions: v.optional(AnnotationSortOptionDtoSchema),
        entityType: v.optional(FilterEntityTypeSchema),
        limitTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(AnnotationDtoSchema)),
  getApiAnnotationAll: oc
    .route({
      method: 'GET',
      path: '/api/Annotation/all',
      tags: ['Annotation'],
      summary: 'Returns the annotations for the given chapter',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(v.array(AnnotationDtoSchema)),
  getApiAnnotationAllForSeries: oc
    .route({
      method: 'GET',
      path: '/api/Annotation/all-for-series',
      tags: ['Annotation'],
      summary: 'Returns all annotations by Series',
    })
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
      }),
    )
    .output(AnnotationDtoSchema),
  getApiAnnotationAnnotationId: oc
    .route({
      method: 'GET',
      path: '/api/Annotation/{annotationId}',
      tags: ['Annotation'],
      summary: 'Returns the Annotation by Id. User must have access to annotation.',
    })
    .input(
      v.object({
        annotationId: v.pipe(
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
    .output(AnnotationDtoSchema),
  postApiAnnotationCreate: oc
    .route({
      method: 'POST',
      path: '/api/Annotation/create',
      tags: ['Annotation'],
      summary: 'Create a new Annotation for the user against a Chapter',
    })
    .input(AnnotationDtoSchema)
    .output(AnnotationDtoSchema),
  postApiAnnotationUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Annotation/update',
      tags: ['Annotation'],
      summary:
        'Update the modifiable fields (Spoiler, highlight slot, and comment) for an annotation',
    })
    .input(AnnotationDtoSchema)
    .output(AnnotationDtoSchema),
  postApiAnnotationLike: oc
    .route({
      method: 'POST',
      path: '/api/Annotation/like',
      tags: ['Annotation'],
      summary:
        'Adds a like for the currently authenticated user if not already from the annotations with given ids',
    })
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  postApiAnnotationUnlike: oc
    .route({
      method: 'POST',
      path: '/api/Annotation/unlike',
      tags: ['Annotation'],
      summary:
        'Removes likes for the currently authenticated user if present from the annotations with given ids',
    })
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  deleteApiAnnotation: oc
    .route({
      method: 'DELETE',
      path: '/api/Annotation',
      tags: ['Annotation'],
      summary: 'Delete the annotation for the user',
    })
    .input(
      v.object({
        annotationId: v.optional(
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
    ),
  postApiAnnotationBulkDelete: oc
    .route({
      method: 'POST',
      path: '/api/Annotation/bulk-delete',
      tags: ['Annotation'],
      summary:
        'Removes annotations in bulk. Requires every annotation to be owned by the authenticated user',
    })
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  postApiAnnotationExportFilter: oc
    .route({
      method: 'POST',
      path: '/api/Annotation/export-filter',
      tags: ['Annotation'],
      summary: 'Exports annotations for the given users',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        statements: v.optional(v.nullable(v.array(AnnotationFilterStatementDtoSchema))),
        combination: v.optional(FilterCombinationSchema),
        sortOptions: v.optional(AnnotationSortOptionDtoSchema),
        entityType: v.optional(FilterEntityTypeSchema),
        limitTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
  postApiAnnotationExport: oc
    .route({
      method: 'POST',
      path: '/api/Annotation/export',
      tags: ['Annotation'],
      summary: 'Exports Annotations for the User',
    })
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  getApiBookChapterIdBookInfo: oc
    .route({
      method: 'GET',
      path: '/api/Book/{chapterId}/book-info',
      tags: ['Book'],
      summary: 'Retrieves information for the PDF and Epub reader. This will cache the file.',
      description: 'This only applies to Epub or PDF files',
    })
    .input(
      v.object({
        chapterId: v.pipe(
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
    .output(BookInfoDtoSchema),
  getApiBookChapterIdBookResources: oc
    .route({
      method: 'GET',
      path: '/api/Book/{chapterId}/book-resources',
      tags: ['Book'],
      summary: 'This is an entry point to fetch resources from within an epub chapter/book.',
    })
    .input(
      v.object({
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        file: v.optional(v.string()),
      }),
    ),
  getApiBookChapterIdChapters: oc
    .route({
      method: 'GET',
      path: '/api/Book/{chapterId}/chapters',
      tags: ['Book'],
      summary:
        'This will return a list of mappings from ID -> page num. ID will be the xhtml key and page num will be the reading order\nthis is used to rewrite anchors in the book text so that we always load properly in our reader.',
      description: 'This is essentially building the table of contents',
    })
    .input(
      v.object({
        chapterId: v.pipe(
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
    .output(v.array(BookChapterItemSchema)),
  getApiBookChapterIdBookPage: oc
    .route({
      method: 'GET',
      path: '/api/Book/{chapterId}/book-page',
      tags: ['Book'],
      summary:
        'This returns a single page within the epub book. All html will be rewritten to be scoped within our reader,\nall css is scoped, etc.',
    })
    .input(
      v.object({
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page: v.optional(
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
    .output(v.string()),
  postApiCblSync: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/sync',
      tags: ['Cbl'],
      summary:
        'Enqueues the Reading List to be synced on a background thread. UI will be informed from Kavita.Models.DTOs.SignalR.MessageFactory.ReadingListUpdated event',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
        force: v.optional(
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
    ),
  postApiCblFileImport: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/file-import',
      tags: ['Cbl'],
      summary: 'Saves an uploaded CBL file to disk without importing. Returns the saved file info.',
    })
    .output(CblSavedFileDtoSchema),
  postApiCblUploadCblFile: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/upload-cbl-file',
      tags: ['Cbl'],
      summary: 'Downloads a CBL file from a URL and saves it to disk without importing.',
    })
    .input(UploadUrlDtoSchema)
    .output(CblSavedFileDtoSchema),
  postApiCblRepoImport: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/repo-import',
      tags: ['Cbl'],
      summary:
        'Downloads selected CBL files from the GitHub repo and saves them to disk without importing.',
    })
    .input(CblRepoImportRequestDtoSchema)
    .output(v.array(CblSavedFileDtoSchema)),
  postApiCblReValidate: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/re-validate',
      tags: ['Cbl'],
      summary:
        'Validates an already-saved CBL file on disk. Called by the import modal after remap rule changes.',
    })
    .input(CblReValidateRequestDtoSchema)
    .output(CblImportSummaryDtoSchema),
  postApiCblFinalizeImport: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/finalize-import',
      tags: ['Cbl'],
      summary: 'Finalizes the import of a saved CBL file with user decisions',
    })
    .input(CblFinalizeRequestDtoSchema)
    .output(CblImportSummaryDtoSchema),
  getApiCblRemapRules: oc
    .route({
      method: 'GET',
      path: '/api/Cbl/remap-rules',
      tags: ['Cbl'],
      summary:
        'Returns all remap rules accessible to the current user (own rules + global/admin rules).',
    })
    .output(v.array(RemapRuleDtoSchema)),
  postApiCblRemapRules: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/remap-rules',
      tags: ['Cbl'],
      summary:
        'Creates a new remap rule, or updates an existing one if a rule with the same\nCBL matching key (normalized name + volume + number) already exists for this user.\nWhen no explicit VolumeId is provided, attempts to auto-resolve a matching volume\non the target series from the CBL volume string.',
    })
    .input(CreateRemapRuleDtoSchema)
    .output(RemapRuleDtoSchema),
  getApiCblRemapRulesAll: oc
    .route({
      method: 'GET',
      path: '/api/Cbl/remap-rules/all',
      tags: ['Cbl'],
      summary: 'Returns all rules across all users',
    })
    .output(v.array(RemapRuleDtoSchema)),
  postApiCblRemapRulesIdPromote: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/remap-rules/{id}/promote',
      tags: ['Cbl'],
      summary: 'Promotes a remap rule to global scope. Admin-only.',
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
    .output(RemapRuleDtoSchema),
  postApiCblRemapRulesIdDemote: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/remap-rules/{id}/demote',
      tags: ['Cbl'],
      summary: 'Demotes a global remap rule back to user-scoped. Admin-only.',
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
    .output(RemapRuleDtoSchema),
  postApiCblRemapRulesId: oc
    .route({
      method: 'POST',
      path: '/api/Cbl/remap-rules/{id}',
      tags: ['Cbl'],
      summary: 'Updates a remap rule with issue-level detail (volume/chapter).',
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
    .output(RemapRuleDtoSchema),
  deleteApiCblRemapRulesId: oc
    .route({
      method: 'DELETE',
      path: '/api/Cbl/remap-rules/{id}',
      tags: ['Cbl'],
      summary: 'Deletes a remap rule. Users can only delete their own rules.',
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
    ),
  getApiCblBrowse: oc
    .route({
      method: 'GET',
      path: '/api/Cbl/browse',
      tags: ['Cbl'],
      summary: 'Provides the browse CBL Repo interface. Requires Download role.',
    })
    .input(v.object({ path: v.optional(v.optional(v.string(), '')) }))
    .output(CblRepoBrowseResultDtoSchema),
  getApiChapter: oc
    .route({
      method: 'GET',
      path: '/api/Chapter',
      tags: ['Chapter'],
      summary: 'Gets a single chapter',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(ChapterDtoSchema),
  deleteApiChapter: oc
    .route({
      method: 'DELETE',
      path: '/api/Chapter',
      tags: ['Chapter'],
      summary: 'Removes a Chapter',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(v.boolean()),
  getApiChapterRestoreInfo: oc
    .route({
      method: 'GET',
      path: '/api/Chapter/restore-info',
      tags: ['Chapter'],
      summary: 'Returns information to restore chapters in the Kobo Sync UI',
    })
    .input(
      v.object({
        syncPointId: v.optional(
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
    .output(v.array(ChapterRestoreInfoDtoSchema)),
  postApiChapterDeleteMultiple: oc
    .route({
      method: 'POST',
      path: '/api/Chapter/delete-multiple',
      tags: ['Chapter'],
      summary: 'Deletes multiple chapters and any volumes with no leftover chapters',
    })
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
        chapterIds: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
      }),
    )
    .output(v.boolean()),
  postApiChapterUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Chapter/update',
      tags: ['Chapter'],
      summary: 'Update chapter metadata',
    })
    .input(UpdateChapterDtoSchema)
    .output(ChapterDtoSchema),
  getApiChapterChapterDetailPlus: oc
    .route({
      method: 'GET',
      path: '/api/Chapter/chapter-detail-plus',
      tags: ['Chapter'],
      summary: 'Returns Ratings and Reviews for an individual Chapter',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(ChapterDetailPlusDtoSchema),
  getApiCollection: oc
    .route({
      method: 'GET',
      path: '/api/Collection',
      tags: ['Collection'],
      summary: 'Returns all Collection tags for a given User',
    })
    .input(
      v.object({
        ownedOnly: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sortByLastModified: v.optional(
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
    .output(v.array(AppUserCollectionDtoSchema)),
  deleteApiCollection: oc
    .route({
      method: 'DELETE',
      path: '/api/Collection',
      tags: ['Collection'],
      summary: 'Removes the collection tag from the user',
    })
    .input(
      v.object({
        tagId: v.optional(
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
    ),
  getApiCollectionSingle: oc
    .route({
      method: 'GET',
      path: '/api/Collection/single',
      tags: ['Collection'],
      summary: 'Returns a single Collection tag by Id for a given user',
    })
    .input(
      v.object({
        collectionId: v.optional(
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
    .output(AppUserCollectionDtoSchema),
  getApiCollectionAllSeries: oc
    .route({
      method: 'GET',
      path: '/api/Collection/all-series',
      tags: ['Collection'],
      summary:
        'Returns all collections that contain the Series for the user with the option to allow for promoted collections (non-user owned)',
    })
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
        ownedOnly: v.optional(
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
    .output(v.array(AppUserCollectionDtoSchema)),
  getApiCollectionNameExists: oc
    .route({
      method: 'GET',
      path: '/api/Collection/name-exists',
      tags: ['Collection'],
      summary: 'Checks if a collection exists with the name',
    })
    .input(v.object({ name: v.optional(v.string()) }))
    .output(v.boolean()),
  postApiCollectionUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Collection/update',
      tags: ['Collection'],
      summary:
        'Updates an existing tag with a new title, promotion status, and summary.\n<remarks>UI does not contain controls to update title</remarks>',
    })
    .input(AppUserCollectionDtoSchema)
    .output(AppUserCollectionDtoSchema),
  postApiCollectionPromoteMultiple: oc
    .route({
      method: 'POST',
      path: '/api/Collection/promote-multiple',
      tags: ['Collection'],
      summary:
        "Promote/UnPromote multiple collections in one go. Will only update the authenticated user's collections and will only work if the user has promotion role",
    })
    .input(PromoteCollectionsDtoSchema),
  postApiCollectionDeleteMultiple: oc
    .route({
      method: 'POST',
      path: '/api/Collection/delete-multiple',
      tags: ['Collection'],
      summary: 'Delete multiple collections in one go',
    })
    .input(DeleteCollectionsDtoSchema),
  postApiCollectionUpdateForSeries: oc
    .route({
      method: 'POST',
      path: '/api/Collection/update-for-series',
      tags: ['Collection'],
      summary: 'Adds multiple series to a collection. If tag id is 0, this will create a new tag.',
    })
    .input(CollectionTagBulkAddDtoSchema),
  postApiCollectionUpdateSeries: oc
    .route({
      method: 'POST',
      path: '/api/Collection/update-series',
      tags: ['Collection'],
      summary:
        'For a given tag, update the summary if summary has changed and remove a set of series from the tag.',
    })
    .input(UpdateSeriesForTagDtoSchema),
  getApiCollectionMalStacks: oc
    .route({
      method: 'GET',
      path: '/api/Collection/mal-stacks',
      tags: ['Collection'],
      summary:
        'For the authenticated user, if they have an active Kavita+ subscription and a MAL username on record,\nfetch their Mal interest stacks (including restacks)',
    })
    .output(v.array(MalStackDtoSchema)),
  postApiCollectionImportStack: oc
    .route({
      method: 'POST',
      path: '/api/Collection/import-stack',
      tags: ['Collection'],
      summary: 'Imports a MAL Stack into Kavita',
    })
    .input(MalStackDtoSchema),
  getApiColorScapeSeries: oc
    .route({
      method: 'GET',
      path: '/api/ColorScape/series',
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a series',
    })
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
      }),
    )
    .output(ColorScapeDtoSchema),
  getApiColorScapeVolume: oc
    .route({
      method: 'GET',
      path: '/api/ColorScape/volume',
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a volume',
    })
    .input(
      v.object({
        volumeId: v.optional(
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
    .output(ColorScapeDtoSchema),
  getApiColorScapeChapter: oc
    .route({
      method: 'GET',
      path: '/api/ColorScape/chapter',
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a chapter',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(ColorScapeDtoSchema),
  getApiColorScapePerson: oc
    .route({
      method: 'GET',
      path: '/api/ColorScape/person',
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a person',
    })
    .input(
      v.object({
        personId: v.optional(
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
    .output(ColorScapeDtoSchema),
  getApiColorScapeReadingList: oc
    .route({
      method: 'GET',
      path: '/api/ColorScape/reading-list',
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a reading list',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    .output(ColorScapeDtoSchema),
  getApiColorScapeCollection: oc
    .route({
      method: 'GET',
      path: '/api/ColorScape/collection',
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a collection',
    })
    .input(
      v.object({
        collectionId: v.optional(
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
    .output(ColorScapeDtoSchema),
  postApiDeviceCreate: oc
    .route({
      method: 'POST',
      path: '/api/Device/create',
      tags: ['Device'],
      summary: 'Creates a new Device',
    })
    .input(CreateEmailDeviceDtoSchema)
    .output(EmailDeviceDtoSchema),
  postApiDeviceUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Device/update',
      tags: ['Device'],
      summary: 'Updates an existing Device',
    })
    .input(UpdateEmailDeviceDtoSchema)
    .output(EmailDeviceDtoSchema),
  getApiDevice: oc
    .route({ method: 'GET', path: '/api/Device', tags: ['Device'] })
    .output(v.array(EmailDeviceDtoSchema)),
  deleteApiDevice: oc
    .route({
      method: 'DELETE',
      path: '/api/Device',
      tags: ['Device'],
      summary: 'Deletes the device from the user',
    })
    .input(
      v.object({
        deviceId: v.optional(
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
    ),
  postApiDeviceSendTo: oc
    .route({
      method: 'POST',
      path: '/api/Device/send-to',
      tags: ['Device'],
      summary: "Sends a collection of chapters to the user's device",
    })
    .input(SendToEmailDeviceDtoSchema),
  postApiDeviceSendSeriesTo: oc
    .route({
      method: 'POST',
      path: '/api/Device/send-series-to',
      tags: ['Device'],
      summary: 'Attempts to send a whole series to a device.',
    })
    .input(SendSeriesToEmailDeviceDtoSchema),
  getApiDeviceClientDevices: oc
    .route({
      method: 'GET',
      path: '/api/Device/client/devices',
      tags: ['Device'],
      summary: 'Get my client devices',
    })
    .input(
      v.object({
        includeInactive: v.optional(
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
    .output(v.array(ClientDeviceDtoSchema)),
  getApiDeviceClientAllDevices: oc
    .route({
      method: 'GET',
      path: '/api/Device/client/all-devices',
      tags: ['Device'],
      summary: 'Get All user client devices',
    })
    .input(
      v.object({
        includeInactive: v.optional(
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
    .output(v.array(ClientDeviceDtoSchema)),
  deleteApiDeviceClientDevice: oc
    .route({
      method: 'DELETE',
      path: '/api/Device/client/device',
      tags: ['Device'],
      summary: 'Removes the client device from DB',
    })
    .input(
      v.object({
        clientDeviceId: v.optional(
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
    .output(v.boolean()),
  postApiDeviceClientUpdateName: oc
    .route({
      method: 'POST',
      path: '/api/Device/client/update-name',
      tags: ['Device'],
      summary: 'Update the friendly name of the Device',
    })
    .input(UpdateClientDeviceNameDtoSchema),
  getApiDownloadVolumeSize: oc
    .route({
      method: 'GET',
      path: '/api/Download/volume-size',
      tags: ['Download'],
      summary: 'For a given volume, return the size in bytes',
    })
    .input(
      v.object({
        volumeId: v.optional(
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
    ),
  postApiDownloadBulkVolumeSize: oc
    .route({
      method: 'POST',
      path: '/api/Download/bulk-volume-size',
      tags: ['Download'],
      summary: 'For a set of volumes, return the size in bytes',
    })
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
    ),
  getApiDownloadChapterSize: oc
    .route({
      method: 'GET',
      path: '/api/Download/chapter-size',
      tags: ['Download'],
      summary: 'For a given chapter, return the size in bytes',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    ),
  postApiDownloadBulkChapterSize: oc
    .route({
      method: 'POST',
      path: '/api/Download/bulk-chapter-size',
      tags: ['Download'],
      summary: 'For a set of chapters, return the size in bytes',
    })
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
    ),
  getApiDownloadSeriesSize: oc
    .route({
      method: 'GET',
      path: '/api/Download/series-size',
      tags: ['Download'],
      summary: 'For a series, return the size in bytes',
    })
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
      }),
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
    ),
  getApiDownloadReadinglistSize: oc
    .route({
      method: 'GET',
      path: '/api/Download/readinglist-size',
      tags: ['Download'],
      summary:
        'Returns the filesize for all items of a reading list that the requesting user has access to',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    ),
  postApiDownloadBulkReadinglistSize: oc
    .route({
      method: 'POST',
      path: '/api/Download/bulk-readinglist-size',
      tags: ['Download'],
      summary: 'Returns the mapping of readinglist -> size',
    })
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
    ),
  postApiDownloadBulkSeriesSize: oc
    .route({
      method: 'POST',
      path: '/api/Download/bulk-series-size',
      tags: ['Download'],
      summary: 'For a set of series, return the size in bytes',
    })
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
    ),
  getApiDownloadVolume: oc
    .route({
      method: 'GET',
      path: '/api/Download/volume',
      tags: ['Download'],
      summary:
        'Downloads all chapters within a volume. If the chapters are multiple zips, they will all be zipped up.',
    })
    .input(
      v.object({
        volumeId: v.optional(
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
        correlationId: v.optional(v.string()),
      }),
    ),
  getApiDownloadChapter: oc
    .route({
      method: 'GET',
      path: '/api/Download/chapter',
      tags: ['Download'],
      summary:
        'Returns the zip for a single chapter. If the chapter contains multiple files, they will be zipped.',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        correlationId: v.optional(v.string()),
      }),
    ),
  getApiDownloadSeries: oc
    .route({ method: 'GET', path: '/api/Download/series', tags: ['Download'] })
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
        correlationId: v.optional(v.string()),
      }),
    ),
  postApiDownloadBookmarks: oc
    .route({
      method: 'POST',
      path: '/api/Download/bookmarks',
      tags: ['Download'],
      summary: 'Downloads all bookmarks in a zip for',
    })
    .input(DownloadBookmarkDtoSchema),
  getApiEmailAll: oc
    .route({ method: 'GET', path: '/api/Email/all', tags: ['Email'] })
    .output(v.array(EmailHistoryDtoSchema)),
  postApiFilterUpdateSeries: oc
    .route({
      method: 'POST',
      path: '/api/Filter/update/series',
      tags: ['Filter'],
      summary: 'Creates or Updates the Series filter',
    })
    .input(SeriesFilterV2DtoSchema),
  postApiFilterUpdateReadingList: oc
    .route({
      method: 'POST',
      path: '/api/Filter/update/reading-list',
      tags: ['Filter'],
      summary: 'Creates or Updates the Reading List filter',
    })
    .input(ReadingListFilterDtoSchema),
  postApiFilterUpdatePerson: oc
    .route({
      method: 'POST',
      path: '/api/Filter/update/person',
      tags: ['Filter'],
      summary: 'Creates or Updates the Person filter',
    })
    .input(PersonFilterDtoSchema),
  postApiFilterUpdateAnnotation: oc
    .route({
      method: 'POST',
      path: '/api/Filter/update/annotation',
      tags: ['Filter'],
      summary: 'Creates or Updates the Reading List filter',
    })
    .input(AnnotationFilterDtoSchema),
  getApiFilter: oc
    .route({
      method: 'GET',
      path: '/api/Filter',
      tags: ['Filter'],
      summary: 'All Smart Filters for the authenticated user',
    })
    .output(v.array(SmartFilterDtoSchema)),
  deleteApiFilter: oc
    .route({
      method: 'DELETE',
      path: '/api/Filter',
      tags: ['Filter'],
      summary: 'Delete the smart filter for the authenticated user',
      description: 'User must not be in Kavita.Models.Constants.PolicyConstants.ReadOnlyRole',
    })
    .input(
      v.object({
        filterId: v.optional(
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
    ),
  postApiFilterEncodeSeries: oc
    .route({
      method: 'POST',
      path: '/api/Filter/encode/series',
      tags: ['Filter'],
      summary: 'Encode a Series filter',
    })
    .input(SeriesFilterV2DtoSchema)
    .output(v.string()),
  postApiFilterEncodeReadingList: oc
    .route({
      method: 'POST',
      path: '/api/Filter/encode/reading-list',
      tags: ['Filter'],
      summary: 'Encode a Reading List filter',
    })
    .input(ReadingListFilterDtoSchema)
    .output(v.string()),
  postApiFilterEncodePerson: oc
    .route({
      method: 'POST',
      path: '/api/Filter/encode/person',
      tags: ['Filter'],
      summary: 'Encode a Person Filter',
    })
    .input(PersonFilterDtoSchema)
    .output(v.string()),
  postApiFilterEncodeAnnotation: oc
    .route({
      method: 'POST',
      path: '/api/Filter/encode/annotation',
      tags: ['Filter'],
      summary: 'Encode an Annotation Filter',
    })
    .input(AnnotationFilterDtoSchema)
    .output(v.string()),
  postApiFilterDecode: oc
    .route({
      method: 'POST',
      path: '/api/Filter/decode',
      tags: ['Filter'],
      summary: 'Decodes the Filter',
      description:
        'Decoded filter will always have the same shape of Kavita.Models.DTOs.Filtering.v2.IFilterDto`2.\n            The concrete class is driven by `EntityType`.\n            Classes: Kavita.Models.DTOs.Filtering.v2.Requests.SeriesFilterV2Dto, Kavita.Models.DTOs.Filtering.v2.Requests.PersonFilterDto, Kavita.Models.DTOs.Filtering.v2.Requests.AnnotationFilterDto, Kavita.Models.DTOs.Filtering.v2.Requests.ReadingListFilterDto',
    })
    .input(DecodeFilterDtoSchema)
    .output(IFilterDtoSchema),
  postApiFilterRename: oc
    .route({
      method: 'POST',
      path: '/api/Filter/rename',
      tags: ['Filter'],
      summary: 'Rename a Smart Filter given the filterId and new name',
    })
    .input(
      v.object({
        filterId: v.optional(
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
        name: v.string(),
      }),
    ),
  getApiFontAll: oc
    .route({ method: 'GET', path: '/api/Font/all', tags: ['Font'], summary: 'List out the fonts' })
    .output(v.array(EpubFontDtoSchema)),
  getApiFont: oc
    .route({ method: 'GET', path: '/api/Font', tags: ['Font'], summary: 'Returns a font file' })
    .input(
      v.object({
        fontId: v.optional(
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
    ),
  deleteApiFont: oc
    .route({
      method: 'DELETE',
      path: '/api/Font',
      tags: ['Font'],
      summary:
        'Removes a font family from the system. The family is validated for in-use server side and only removed when\nit is not selected by a user, or when force is true.',
    })
    .input(
      v.object({
        fontId: v.optional(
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
        force: v.optional(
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
    .output(FontDeleteResultDtoSchema),
  postApiFontUpload: oc
    .route({ method: 'POST', path: '/api/Font/upload', tags: ['Font'], summary: 'Manual upload' })
    .output(EpubFontDtoSchema),
  postApiFontUploadByUrl: oc
    .route({ method: 'POST', path: '/api/Font/upload-by-url', tags: ['Font'] })
    .input(v.object({ url: v.optional(v.string()) }))
    .output(v.array(EpubFontDtoSchema)),
  getApiHealth: oc
    .route({
      method: 'GET',
      path: '/api/Health',
      tags: ['Health'],
      summary: 'No-op method that just returns Ok. Used for health checks in Docker containers.',
    })
    .output(v.string()),
  getApiImageChapterCover: oc
    .route({
      method: 'GET',
      path: '/api/Image/chapter-cover',
      tags: ['Image'],
      summary: 'Returns cover image for Chapter',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    ),
  getApiImageLibraryCover: oc
    .route({
      method: 'GET',
      path: '/api/Image/library-cover',
      tags: ['Image'],
      summary: 'Returns cover image for Library',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    ),
  getApiImageVolumeCover: oc
    .route({
      method: 'GET',
      path: '/api/Image/volume-cover',
      tags: ['Image'],
      summary: 'Returns cover image for Volume',
    })
    .input(
      v.object({
        volumeId: v.optional(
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
    ),
  getApiImageSeriesCover: oc
    .route({
      method: 'GET',
      path: '/api/Image/series-cover',
      tags: ['Image'],
      summary: 'Returns cover image for Series',
    })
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
      }),
    ),
  getApiImageCollectionCover: oc
    .route({
      method: 'GET',
      path: '/api/Image/collection-cover',
      tags: ['Image'],
      summary: 'Returns cover image for Collection',
    })
    .input(
      v.object({
        collectionTagId: v.optional(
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
    ),
  getApiImageReadinglistCover: oc
    .route({
      method: 'GET',
      path: '/api/Image/readinglist-cover',
      tags: ['Image'],
      summary: 'Returns cover image for a Reading List',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    ),
  getApiImageBookmark: oc
    .route({
      method: 'GET',
      path: '/api/Image/bookmark',
      tags: ['Image'],
      summary: 'Returns image for a given bookmark page',
      description:
        'This request is served unauthenticated, but user must be passed via api key to validate',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        pageNum: v.optional(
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
        imageOffset: v.optional(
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    ),
  getApiImageWebLink: oc
    .route({
      method: 'GET',
      path: '/api/Image/web-link',
      tags: ['Image'],
      summary: 'Returns the image associated with a web-link',
    })
    .input(v.object({ url: v.optional(v.string()) })),
  getApiImagePublisher: oc
    .route({
      method: 'GET',
      path: '/api/Image/publisher',
      tags: ['Image'],
      summary: 'Returns the image associated with a publisher',
    })
    .input(v.object({ publisherName: v.optional(v.string()) })),
  getApiImagePersonCover: oc
    .route({
      method: 'GET',
      path: '/api/Image/person-cover',
      tags: ['Image'],
      summary: 'Returns cover image for Person',
    })
    .input(
      v.object({
        personId: v.optional(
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
    ),
  getApiImageUserCover: oc
    .route({
      method: 'GET',
      path: '/api/Image/user-cover',
      tags: ['Image'],
      summary: 'Returns cover image for User',
    })
    .input(
      v.object({
        userId: v.optional(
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
    ),
  getApiImageCoverUpload: oc
    .route({
      method: 'GET',
      path: '/api/Image/cover-upload',
      tags: ['Image'],
      summary: 'Returns a temp coverupload image',
      description: 'Requires Admin Role to perform upload',
    })
    .input(v.object({ filename: v.optional(v.string()) })),
  getApiImageExternalSeries: oc
    .route({ method: 'GET', path: '/api/Image/external/series', tags: ['Image'] })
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
      }),
    )
    .output(v.array(ExternalCoverResponseDtoSchema)),
  getApiImageExternalVolume: oc
    .route({ method: 'GET', path: '/api/Image/external/volume', tags: ['Image'] })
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
        volumeId: v.optional(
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
    .output(v.array(ExternalCoverResponseDtoSchema)),
  getApiImageExternalChapter: oc
    .route({ method: 'GET', path: '/api/Image/external/chapter', tags: ['Image'] })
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
        chapterId: v.optional(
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
    .output(v.array(ExternalCoverResponseDtoSchema)),
  postApiKavitaPlusAuditEntries: oc
    .route({
      method: 'POST',
      path: '/api/kavita-plus-audit/entries',
      tags: ['KavitaPlusAudit'],
      summary: 'Returns a paged, filtered list of all Kavita+ audit events. Admin only.',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        category: v.optional(KavitaPlusAuditCategorySchema),
        status: v.optional(AuditStatusSchema),
        subjectType: v.optional(AuditSubjectTypeSchema),
        provider: v.optional(ScrobbleProviderSchema),
        userId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        seriesId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        fromUtc: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        toUtc: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        search: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.array(KavitaPlusAuditEntryDtoSchema)),
  getApiKavitaPlusAuditEntriesSeriesSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/kavita-plus-audit/entries/series/{seriesId}',
      tags: ['KavitaPlusAudit'],
      summary:
        'Returns Kavita+ audit info scoped to a single series, for the popover.\nScrobble events are filtered to the calling user unless they are an admin.',
    })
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
      }),
    )
    .output(KavitaPlusAuditSeriesInfoDtoSchema),
  getApiKavitaPlusAuditStats: oc
    .route({
      method: 'GET',
      path: '/api/kavita-plus-audit/stats',
      tags: ['KavitaPlusAudit'],
      summary: 'Returns aggregate stats for the admin audit feed',
    })
    .output(KavitaPlusAuditStatsDtoSchema),
  getApiKavitaPlusAuditMyStats: oc
    .route({
      method: 'GET',
      path: '/api/kavita-plus-audit/my-stats',
      tags: ['KavitaPlusAudit'],
      summary: 'Aggregate stats for my activity audit feed',
    })
    .output(KavitaPlusMyAuditStatsDtoSchema),
  postApiKavitaPlusAuditMyActivity: oc
    .route({
      method: 'POST',
      path: '/api/kavita-plus-audit/my-activity',
      tags: ['KavitaPlusAudit'],
      summary: "Returns the calling user's own Kavita+ activity, paged and filtered.",
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        category: v.optional(KavitaPlusAuditCategorySchema),
        status: v.optional(AuditStatusSchema),
        subjectType: v.optional(AuditSubjectTypeSchema),
        provider: v.optional(ScrobbleProviderSchema),
        userId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        seriesId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        fromUtc: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        toUtc: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        search: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.array(KavitaPlusAuditEntryDtoSchema)),
  getApiKavitaPlusAuditFailedScrobbleEvents: oc
    .route({
      method: 'GET',
      path: '/api/kavita-plus-audit/failed-scrobble-events',
      tags: ['KavitaPlusAudit'],
    })
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  getKoboApiKeyV1Initialization: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/initialization',
      tags: ['Kobo'],
      summary:
        'First request when starting the sync flow. Returns all config for the Kobo to make request. We inject some\nredirect to the Kavita instance\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ apiKey: v.string() })),
  getKoboApiKeyV1LibrarySync: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/library/sync',
      tags: ['Kobo'],
      summary:
        'Returns changes since last sync\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ apiKey: v.string() })),
  getKoboApiKeyV1LibraryBookIdMetadata: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/library/{bookId}/metadata',
      tags: ['Kobo'],
      summary:
        'Metadata for the given book. Called when opening information, and sometimes during sync but not always\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1LibraryBookIdState: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/library/{bookId}/state',
      tags: ['Kobo'],
      summary:
        'Gets progress. Called on book open to sync\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  putKoboApiKeyV1LibraryBookIdState: oc
    .route({
      method: 'PUT',
      path: '/Kobo/{apiKey}/v1/library/{bookId}/state',
      tags: ['Kobo'],
      summary:
        'Updates progress. Call on book close and when switching chapters via ToC while connected to the internet.\nOtherwise, during sync\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1LibraryBookIdFileEpub: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/library/{bookId}/file/epub',
      tags: ['Kobo'],
      summary: 'Gets the (k)epub file\n            \nNot intended for use beyond Kobo devices',
    })
    .input(
      v.object({
        bookId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
        convert: v.optional(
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
    ),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpg: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/books/{thumbnailId}/thumbnail/{width}/{height}/{isGreyScale}/image.jpg',
      tags: ['Kobo'],
      summary:
        'Gets the cover. Called during sync, and on extra info when missing\n            \nNot intended for use beyond Kobo devices',
    })
    .input(
      v.object({
        thumbnailId: v.string(),
        width: v.string(),
        height: v.string(),
        isGreyScale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        apiKey: v.string(),
      }),
    ),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpg: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/books/{thumbnailId}/thumbnail/{width}/{height}/{quality}/{isGreyScale}/image.jpg',
      tags: ['Kobo'],
      summary:
        'Gets the cover. Called during sync, and on extra info when missing\n            \nNot intended for use beyond Kobo devices',
    })
    .input(
      v.object({
        thumbnailId: v.string(),
        width: v.string(),
        height: v.string(),
        quality: v.string(),
        isGreyScale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        apiKey: v.string(),
      }),
    ),
  postKoboApiKeyV1LibraryBookId: oc
    .route({
      method: 'POST',
      path: '/Kobo/{apiKey}/v1/library/{bookId}',
      tags: ['Kobo'],
      summary:
        'Called when clicking on a recommendation. Adds the series to the Kobo sync collection if enabled\nOtherwise No-Op\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  deleteKoboApiKeyV1LibraryBookId: oc
    .route({
      method: 'DELETE',
      path: '/Kobo/{apiKey}/v1/library/{bookId}',
      tags: ['Kobo'],
      summary:
        'Called when a book is deleted from the Kobo. Will no longer be synced to the Kobo. Can be restored in the UI\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1ProductsBookIdReviews: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/products/{bookId}/reviews',
      tags: ['Kobo'],
      summary:
        'Returns reviews for the book. Implemented to reduce upstream bad requests.\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  putKoboApiKeyV1ProductsBookIdReviews: oc
    .route({
      method: 'PUT',
      path: '/Kobo/{apiKey}/v1/products/{bookId}/reviews',
      tags: ['Kobo'],
      summary:
        "Updates review for a book. Doesn't work 100%. Reviews are a bit weird on Kobo, needs more work\n            \nNot intended for use beyond Kobo devices",
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1ProductsBookIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/products/{bookId}/recommendations',
      tags: ['Kobo'],
      summary:
        "Returns the first books in a series that's recommended to the series the book belongs to\nRequires Kavita+ and Collection Sync\n            \nNot intended for use beyond Kobo devices",
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1ProductsBooksBookId: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/products/books/{bookId}',
      tags: ['Kobo'],
      summary:
        'Book metadata when viewing recommendations\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1ProductsBookIdNextread: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/products/{bookId}/nextread',
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Called during sync, and sometimes otherwise\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1ProductsBooksSeriesBookId: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/products/books/series/{bookId}',
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Called during sync, and sometimes otherwise\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1ProductsBookIdsPrices: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/products/{bookIds}/prices',
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Always returns FREE\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookIds: v.string(), apiKey: v.string() })),
  getKoboApiKeyV1UserReviews: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/user/reviews',
      tags: ['Kobo'],
      summary: 'Returns a list of reviews\n            \nNot intended for use beyond Kobo devices',
    })
    .input(
      v.object({
        apiKey: v.string(),
        ProductIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
  getKoboApiKeyV1UserWishlist: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/user/wishlist',
      tags: ['Kobo'],
      summary:
        'Dummy implementation to reduce failure when forward is off. Returns an empty pagination response\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ apiKey: v.string() })),
  getKoboApiKeyV1AnalyticsGettests: oc
    .route({
      method: 'GET',
      path: '/Kobo/{apiKey}/v1/analytics/gettests',
      tags: ['Kobo'],
      summary: 'Dummy implementation\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ apiKey: v.string() })),
  postKoboApiKeyV1AnalyticsGettests: oc
    .route({
      method: 'POST',
      path: '/Kobo/{apiKey}/v1/analytics/gettests',
      tags: ['Kobo'],
      summary: 'Dummy implementation\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ apiKey: v.string() })),
  getApiV3ContentBookIdAnnotations: oc
    .route({
      method: 'GET',
      path: '/api/v3/content/{bookId}/annotations',
      tags: ['KoboAnnotation'],
      summary:
        'Returns annotations for the given book\n            \nNot intended for use beyond Kobo devices',
    })
    .input(
      v.object({
        bookId: v.string(),
        limit: v.optional(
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
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    ),
  patchApiV3ContentBookIdAnnotations: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/content/{bookId}/annotations',
      tags: ['KoboAnnotation'],
      summary: 'Update an annotation\n            \nNot intended for use beyond Kobo devices',
    })
    .input(v.object({ bookId: v.string() })),
  postApiV3ContentCheckforchanges: oc.route({
    method: 'POST',
    path: '/api/v3/content/checkforchanges',
    tags: ['KoboAnnotation'],
    summary:
      'Check if the given books have had any changes since their last ETag\n            \nNot intended for use beyond Kobo devices',
  }),
  getApiKoreaderApiKeyUsersAuth: oc
    .route({ method: 'GET', path: '/api/Koreader/{apiKey}/users/auth', tags: ['Koreader'] })
    .input(v.object({ apiKey: v.string() })),
  putApiKoreaderApiKeySyncsProgress: oc
    .route({
      method: 'PUT',
      path: '/api/Koreader/{apiKey}/syncs/progress',
      tags: ['Koreader'],
      summary:
        'Syncs book progress with Kavita. Will attempt to save the underlying reader position if possible.',
    })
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
    .output(KoreaderProgressUpdateDtoSchema),
  getApiKoreaderApiKeySyncsProgressEbookHash: oc
    .route({
      method: 'GET',
      path: '/api/Koreader/{apiKey}/syncs/progress/{ebookHash}',
      tags: ['Koreader'],
      summary: 'Gets book progress from Kavita, if not found will return a 400',
    })
    .input(v.object({ apiKey: v.string(), ebookHash: v.string() })),
  postApiLibraryCreate: oc
    .route({
      method: 'POST',
      path: '/api/Library/create',
      tags: ['Library'],
      summary:
        'Creates a new Library. Upon library creation, adds new library to all Admin accounts.',
    })
    .input(UpdateLibraryDtoSchema)
    .output(LibraryDtoSchema),
  getApiLibraryList: oc
    .route({
      method: 'GET',
      path: '/api/Library/list',
      tags: ['Library'],
      summary:
        'Returns a list of directories for a given path. If path is empty, returns root drives.',
    })
    .input(v.object({ path: v.optional(v.string()) }))
    .output(v.array(DirectoryDtoSchema)),
  postApiLibraryHasFilesAtRoot: oc
    .route({
      method: 'POST',
      path: '/api/Library/has-files-at-root',
      tags: ['Library'],
      summary:
        'For each root, checks if there are any supported files at root to warn the user during library creation about an invalid setup',
    })
    .input(CheckForFilesInFolderRootsDtoSchema)
    .output(v.array(v.string())),
  getApiLibrary: oc
    .route({
      method: 'GET',
      path: '/api/Library',
      tags: ['Library'],
      summary: 'Return a specific library',
      description:
        'If the user is not an admin, only id, type, and name will be returned (Kavita.Models.DTOs.LiteLibraryDto)',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(LibraryDtoSchema),
  getApiLibraryLibraries: oc
    .route({
      method: 'GET',
      path: '/api/Library/libraries',
      tags: ['Library'],
      summary: 'Return all libraries in the Server',
    })
    .output(v.array(LibraryDtoSchema)),
  getApiLibraryUserLibraries: oc
    .route({
      method: 'GET',
      path: '/api/Library/user-libraries',
      tags: ['Library'],
      summary: 'Gets libraries for the given user that you also have access to',
    })
    .input(
      v.object({
        userId: v.optional(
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
    .output(v.array(LibraryDtoSchema)),
  getApiLibraryJumpBar: oc
    .route({
      method: 'GET',
      path: '/api/Library/jump-bar',
      tags: ['Library'],
      summary: 'For a given library, generate the jump bar information',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(v.array(JumpKeyDtoSchema)),
  postApiLibraryGrantAccess: oc
    .route({
      method: 'POST',
      path: '/api/Library/grant-access',
      tags: ['Library'],
      summary: 'Grants a user account access to a Library',
    })
    .input(UpdateLibraryForUserDtoSchema)
    .output(MemberDtoSchema),
  postApiLibraryScan: oc
    .route({
      method: 'POST',
      path: '/api/Library/scan',
      tags: ['Library'],
      summary: 'Scans a given library for file changes.',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
        force: v.optional(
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
    ),
  postApiLibraryFolderWatchRetry: oc
    .route({
      method: 'POST',
      path: '/api/Library/folder-watch/retry',
      tags: ['Library'],
      summary: 'Watches the library again after its watcher missed a change or kept failing',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(FolderWatchStatusDtoSchema),
  getApiLibraryWatchStatus: oc
    .route({
      method: 'GET',
      path: '/api/Library/watch-status',
      tags: ['Library'],
      summary: 'How the library notices changes now and why',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(FolderWatchStatusDtoSchema),
  postApiLibraryScanMultiple: oc
    .route({
      method: 'POST',
      path: '/api/Library/scan-multiple',
      tags: ['Library'],
      summary: 'Enqueues a bunch of library scans',
    })
    .input(BulkActionDtoSchema),
  postApiLibraryScanAll: oc
    .route({
      method: 'POST',
      path: '/api/Library/scan-all',
      tags: ['Library'],
      summary:
        'Scans a given library for file changes. If another scan task is in progress, will reschedule the invocation for 3 hours in future.',
    })
    .input(
      v.object({
        force: v.optional(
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
    ),
  postApiLibraryRefreshMetadata: oc
    .route({ method: 'POST', path: '/api/Library/refresh-metadata', tags: ['Library'] })
    .input(
      v.object({
        libraryId: v.optional(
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
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        forceColorscape: v.optional(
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
    ),
  postApiLibraryRefreshMetadataMultiple: oc
    .route({ method: 'POST', path: '/api/Library/refresh-metadata-multiple', tags: ['Library'] })
    .input(
      v.object({
        forceColorscape: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        ids: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        force: v.optional(v.nullable(v.boolean())),
      }),
    ),
  postApiLibraryCopySettingsFrom: oc
    .route({
      method: 'POST',
      path: '/api/Library/copy-settings-from',
      tags: ['Library'],
      summary: 'Copy the library settings (adv tab + optional type) to a set of other libraries.',
    })
    .input(CopySettingsFromLibraryDtoSchema),
  postApiLibraryScanFolder: oc
    .route({
      method: 'POST',
      path: '/api/Library/scan-folder',
      tags: ['Library'],
      summary:
        'Given a valid path, will invoke either a Scan Series or Scan Library. If the folder does not exist within Kavita, the request will be ignored',
    })
    .input(ScanFolderDtoSchema),
  deleteApiLibraryDelete: oc
    .route({
      method: 'DELETE',
      path: '/api/Library/delete',
      tags: ['Library'],
      summary: 'Deletes the library and all series within it.',
      description: 'This does not touch any files',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(v.boolean()),
  deleteApiLibraryDeleteMultiple: oc
    .route({
      method: 'DELETE',
      path: '/api/Library/delete-multiple',
      tags: ['Library'],
      summary: 'Deletes multiple libraries and all series within it.',
      description: 'This does not touch any files',
    })
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  getApiLibraryNameExists: oc
    .route({
      method: 'GET',
      path: '/api/Library/name-exists',
      tags: ['Library'],
      summary: 'Checks if the library name exists or not',
    })
    .input(v.object({ name: v.optional(v.string()) }))
    .output(v.boolean()),
  postApiLibraryUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Library/update',
      tags: ['Library'],
      summary: 'Updates an existing Library with new name, folders, and/or type.',
      description: 'Any folder or type change will invoke a scan.',
    })
    .input(UpdateLibraryDtoSchema),
  getApiLibraryMetadataProviders: oc
    .route({
      method: 'GET',
      path: '/api/Library/metadata-providers',
      tags: ['Library'],
      summary:
        'Return all Kavita.Models.Entities.Enums.MetadataProviders that are supported by the given Kavita.Models.Entities.Enums.LibraryType"/>',
    })
    .input(v.object({ libraryType: v.optional(LibraryTypeSchema) }))
    .output(v.array(MetadataProviderSchema)),
  getApiLibraryMetadataEnabledLibraries: oc
    .route({
      method: 'GET',
      path: '/api/Library/metadata-enabled-libraries',
      tags: ['Library'],
      summary: 'Kavita.Models.Entities.Enums.LibraryType with KavitaPlus metadata support',
    })
    .output(v.array(LibraryTypeSchema)),
  getApiLibraryScrobbleEnabledLibraries: oc
    .route({
      method: 'GET',
      path: '/api/Library/scrobble-enabled-libraries',
      tags: ['Library'],
      summary: 'Kavita.Models.Entities.Enums.LibraryType with KavitaPlus scrobble support',
    })
    .output(v.array(LibraryTypeSchema)),
  getApiLibraryType: oc
    .route({
      method: 'GET',
      path: '/api/Library/type',
      tags: ['Library'],
      summary: 'Returns the type of the underlying library',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(LibraryTypeSchema),
  getApiLicenseValidLicense: oc
    .route({
      method: 'GET',
      path: '/api/License/valid-license',
      tags: ['License'],
      summary: "Checks if the user's license is valid or not",
    })
    .input(
      v.object({
        forceCheck: v.optional(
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
    .output(v.boolean()),
  getApiLicenseHasLicense: oc
    .route({
      method: 'GET',
      path: '/api/License/has-license',
      tags: ['License'],
      summary:
        'Has any license registered with the instance. Does not validate against Kavita+ API',
    })
    .output(v.boolean()),
  getApiLicenseInfo: oc
    .route({
      method: 'GET',
      path: '/api/License/info',
      tags: ['License'],
      summary: 'Asks Kavita+ for the latest license info',
    })
    .input(
      v.object({
        forceCheck: v.optional(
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
    .output(LicenseInfoDtoSchema),
  postApiLicense: oc
    .route({
      method: 'POST',
      path: '/api/License',
      tags: ['License'],
      summary: 'Updates server license',
      description: 'Caches the result when successful',
    })
    .input(UpdateLicenseDtoSchema)
    .output(KavitaPlusRegisterResultDtoSchema),
  deleteApiLicense: oc.route({
    method: 'DELETE',
    path: '/api/License',
    tags: ['License'],
    summary: 'Remove the Kavita+ License on the Server',
  }),
  postApiLicenseReset: oc
    .route({
      method: 'POST',
      path: '/api/License/reset',
      tags: ['License'],
      summary: 'Break the registration between Kavita+ and this instance',
    })
    .input(UpdateLicenseDtoSchema),
  postApiLicenseResendLicense: oc
    .route({
      method: 'POST',
      path: '/api/License/resend-license',
      tags: ['License'],
      summary: 'Resend the welcome email to the user',
    })
    .output(v.boolean()),
  getApiLicenseProviderHealth: oc
    .route({
      method: 'GET',
      path: '/api/License/provider-health',
      tags: ['License'],
      summary:
        'Provides a 15 min snapshot of Kavita+ Providers (Hardcover, AniList, MangaBaka, etc.) API health.\nKavita caches every 45 mins.',
    })
    .input(
      v.object({
        forceCheck: v.optional(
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
    .output(v.array(KavitaPlusProviderHealthSnapshotDtoSchema)),
  getApiLicenseStats: oc
    .route({
      method: 'GET',
      path: '/api/License/stats',
      tags: ['License'],
      summary: 'Providers how many interactions this license has had with Kavita+ over a lifetime',
    })
    .output(KavitaPlusLicenseUsageDtoSchema),
  deleteApiLicenseCancel: oc
    .route({
      method: 'DELETE',
      path: '/api/License/cancel',
      tags: ['License'],
      summary:
        'Cancels the active Kavita+ Subscription tied to this server. License will elapse at end of billing period.',
    })
    .input(CancelKavitaPlusLicenseDtoSchema),
  getApiLicenseProducts: oc
    .route({
      method: 'GET',
      path: '/api/License/products',
      tags: ['License'],
      summary:
        'Returns the available Kavita+ products (billing interval and list price) the renew flow can select.',
    })
    .output(v.array(KavitaPlusProductInfoDtoSchema)),
  postApiLicenseRenew: oc
    .route({
      method: 'POST',
      path: '/api/License/renew',
      tags: ['License'],
      summary:
        'Renews the subscription on the given billing interval and returns the Stripe Checkout (Pay Now) URL the customer visits to pay.',
    })
    .input(RenewKavitaPlusLicenseDtoSchema)
    .output(v.string()),
  postApiLicenseChangeEmail: oc
    .route({
      method: 'POST',
      path: '/api/License/change-email',
      tags: ['License'],
      summary:
        'Change email on Kavita+ License/Stripe - Sends a confirmation email on Kavita+ side. No-op for server.',
    })
    .input(ChangeEmailOnLicenseDtoSchema)
    .output(v.boolean()),
  getApiLocale: oc
    .route({
      method: 'GET',
      path: '/api/Locale',
      tags: ['Locale'],
      summary: 'Returns all applicable locales on the server',
      description: 'This can be cached as it will not change per version.',
    })
    .output(v.array(KavitaLocaleSchema)),
  postApiManageSeriesMetadata: oc
    .route({
      method: 'POST',
      path: '/api/Manage/series-metadata',
      tags: ['Manage'],
      summary:
        'Returns a list of all Series that is Kavita+ applicable to metadata match and the status of it',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        matchStateOption: v.optional(MatchStateOptionSchema),
        libraryType: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        searchTerm: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.array(ManageMatchSeriesDtoSchema)),
  getApiManageMatchedSeriesCounts: oc
    .route({
      method: 'GET',
      path: '/api/Manage/matched-series-counts',
      tags: ['Manage'],
      summary: 'Returns high level counts for matched series page',
    })
    .output(MatchedExternalSeriesCountDtoSchema),
  getApiMetadataGenres: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/genres',
      tags: ['Metadata'],
      summary: 'Fetches genres from the instance',
    })
    .input(
      v.object({ libraryIds: v.optional(v.string()), context: v.optional(QueryContextSchema) }),
    )
    .output(v.array(GenreTagDtoSchema)),
  postApiMetadataGenresWithCounts: oc
    .route({
      method: 'POST',
      path: '/api/Metadata/genres-with-counts',
      tags: ['Metadata'],
      summary: 'Returns a list of Genres with counts for counts when Genre is on Series/Chapter',
    })
    .input(UserParamsSchema)
    .output(v.array(BrowseGenreDtoSchema)),
  getApiMetadataPeopleByRole: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/people-by-role',
      tags: ['Metadata'],
      summary: 'Fetches people from the instance by role',
    })
    .input(v.object({ role: v.optional(PersonRoleSchema) }))
    .output(v.array(PersonDtoSchema)),
  getApiMetadataPeople: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/people',
      tags: ['Metadata'],
      summary: 'Fetches people from the instance',
    })
    .input(v.object({ libraryIds: v.optional(v.string()) }))
    .output(v.array(PersonDtoSchema)),
  getApiMetadataTags: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/tags',
      tags: ['Metadata'],
      summary: 'Fetches all tags from the instance',
    })
    .input(v.object({ libraryIds: v.optional(v.string()) }))
    .output(v.array(TagDtoSchema)),
  getApiMetadataReadinglistTags: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/readinglist-tags',
      tags: ['Metadata'],
      summary: 'Fetches Reading List Tags from the instance',
    })
    .output(v.array(ReadingListTagDtoSchema)),
  postApiMetadataTagsWithCounts: oc
    .route({
      method: 'POST',
      path: '/api/Metadata/tags-with-counts',
      tags: ['Metadata'],
      summary: 'Returns a list of Tags with counts for counts when Tag is on Series/Chapter',
    })
    .input(UserParamsSchema)
    .output(v.array(BrowseTagDtoSchema)),
  getApiMetadataAgeRatings: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/age-ratings',
      tags: ['Metadata'],
      summary: 'Fetches all age ratings from the instance',
      description: 'This API is cached for 1 hour, varying by libraryIds',
    })
    .input(v.object({ libraryIds: v.optional(v.string()) }))
    .output(v.array(AgeRatingDtoSchema)),
  getApiMetadataPublicationStatus: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/publication-status',
      tags: ['Metadata'],
      summary: "Fetches all publication status' from the instance",
      description: 'This API is cached for 1 hour, varying by libraryIds',
    })
    .input(v.object({ libraryIds: v.optional(v.string()) }))
    .output(v.array(AgeRatingDtoSchema)),
  getApiMetadataLanguages: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/languages',
      tags: ['Metadata'],
      summary:
        'Fetches all age languages from the libraries passed (or if none passed, all in the server)',
      description:
        'This does not perform RBS for the user if they have Library access due to the non-sensitive nature of languages',
    })
    .input(v.object({ libraryIds: v.optional(v.string()) }))
    .output(v.array(LanguageDtoSchema)),
  getApiMetadataAllLanguages: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/all-languages',
      tags: ['Metadata'],
      summary: 'Returns all languages Kavita can accept',
    })
    .output(v.array(LanguageDtoSchema)),
  getApiMetadataAllBcp47Languages: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/all-bcp47-languages',
      tags: ['Metadata'],
      summary: 'Returns a list of all BCP47 Languages. `IsoCode` stores the BCP47 code',
    })
    .output(v.array(LanguageDtoSchema)),
  getApiMetadataLanguageTitle: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/language-title',
      tags: ['Metadata'],
      summary: 'Given a language code returns the display name',
    })
    .input(v.object({ code: v.optional(v.string()) }))
    .output(v.string()),
  getApiMetadataSeriesDetailPlus: oc
    .route({
      method: 'GET',
      path: '/api/Metadata/series-detail-plus',
      tags: ['Metadata'],
      summary: 'Fetches the details needed from Kavita+ for Series Detail page',
      description: 'This will hit upstream K+ if the data in local db is 2 weeks old',
    })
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
        libraryType: v.optional(LibraryTypeSchema),
      }),
    )
    .output(SeriesDetailPlusDtoSchema),
  getApiOAuthStart: oc
    .route({
      method: 'GET',
      path: '/api/OAuth/start',
      tags: ['OAuth'],
      summary: 'Start the OAuth flow for the given upstream, redirect (302!) to KavitaPlus',
    })
    .input(v.object({ upstream: v.optional(OAuthUpstreamSchema) })),
  getApiOAuthCallback: oc
    .route({
      method: 'GET',
      path: '/api/OAuth/callback',
      tags: ['OAuth'],
      summary: 'Callback from KavitaPlus.',
    })
    .input(
      v.object({
        upstream: v.optional(OAuthUpstreamSchema),
        token: v.optional(v.string()),
        apiKey: v.optional(v.string()),
        refreshToken: v.optional(v.string()),
        expiresIn: v.optional(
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
    ),
  getOidcLogin: oc
    .route({ method: 'GET', path: '/Oidc/login', tags: ['Oidc'] })
    .input(v.object({ returnUrl: v.optional(v.optional(v.string(), '/')) })),
  getOidcLogout: oc.route({ method: 'GET', path: '/Oidc/logout', tags: ['Oidc'] }),
  getApiOpdsApiKey: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}',
      tags: ['Opds'],
      summary: "Returns the Catalogue for Kavita's OPDS Service",
    })
    .input(v.object({ apiKey: v.string() })),
  postApiOpdsApiKey: oc
    .route({
      method: 'POST',
      path: '/api/Opds/{apiKey}',
      tags: ['Opds'],
      summary: "Returns the Catalogue for Kavita's OPDS Service",
    })
    .input(v.object({ apiKey: v.string() })),
  getApiOpdsApiKeySmartFiltersFilterId: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/smart-filters/{filterId}',
      tags: ['Opds'],
      summary: "Get the User's Smart Filter - Supports Pagination",
      description:
        'Smart filters have different entity types, this will resolve to the underlying entity',
    })
    .input(
      v.object({
        apiKey: v.string(),
        filterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeySmartFilters: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/smart-filters',
      tags: ['Opds'],
      summary: "Get the User's Smart Filters (Dashboard Context) - Supports Pagination",
    })
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyLibraries: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/libraries',
      tags: ['Opds'],
      summary: "Get the User's Libraries - No Pagination Support",
    })
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyWantToRead: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/want-to-read',
      tags: ['Opds'],
      summary: "Get the User's Want to Read list - Supports Pagination",
    })
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyCollections: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/collections',
      tags: ['Opds'],
      summary: 'Get all Collections - Supports Pagination',
    })
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/collections/{collectionId}',
      tags: ['Opds'],
      summary: 'Get Series for a given Collection - Supports Pagination',
    })
    .input(
      v.object({
        collectionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyReadingList: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/reading-list',
      tags: ['Opds'],
      summary: "Get a User's Reading Lists - Supports Pagination",
    })
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyReadingListReadingListId: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/reading-list/{readingListId}',
      tags: ['Opds'],
      summary: 'Returns individual items (chapters) from Reading List by ID - Supports Pagination',
    })
    .input(
      v.object({
        readingListId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyLibrariesLibraryId: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/libraries/{libraryId}',
      tags: ['Opds'],
      summary: 'Returns Series from the Library - Supports Pagination',
    })
    .input(
      v.object({
        libraryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyRecentlyAdded: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/recently-added',
      tags: ['Opds'],
      summary: 'Returns Recently Added (Dashboard Feed) - Supports Pagination',
    })
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyRecentlyUpdated: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/recently-updated',
      tags: ['Opds'],
      summary:
        'Get the Recently Updated Series (Dashboard) - Pagination available, total pages will not be filled due to underlying implementation',
    })
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeyOnDeck: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/on-deck',
      tags: ['Opds'],
      summary: 'Get the On Deck (Dashboard) - Supports Pagination',
    })
    .input(
      v.object({
        apiKey: v.string(),
        pageNumber: v.optional(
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
      }),
    ),
  getApiOpdsApiKeySeries: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/series',
      tags: ['Opds'],
      summary: 'OPDS Search endpoint',
    })
    .input(v.object({ apiKey: v.string(), query: v.optional(v.string()) })),
  getApiOpdsApiKeySearch: oc
    .route({ method: 'GET', path: '/api/Opds/{apiKey}/search', tags: ['Opds'] })
    .input(v.object({ apiKey: v.string() })),
  getApiOpdsApiKeySeriesSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/series/{seriesId}',
      tags: ['Opds'],
      summary: 'Returns the items within a Series (Series Detail)',
    })
    .input(
      v.object({
        apiKey: v.string(),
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
      }),
    ),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeId: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/series/{seriesId}/volume/{volumeId}',
      tags: ['Opds'],
      summary: 'Returns items for a given Volume',
    })
    .input(
      v.object({
        apiKey: v.string(),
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
        volumeId: v.pipe(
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
    ),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterId: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/series/{seriesId}/volume/{volumeId}/chapter/{chapterId}',
      tags: ['Opds'],
      summary: 'Gets items for a given Chapter',
    })
    .input(
      v.object({
        apiKey: v.string(),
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
        volumeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        chapterId: v.pipe(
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
    ),
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilename: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/series/{seriesId}/volume/{volumeId}/chapter/{chapterId}/download/{filename}',
      tags: ['Opds'],
      summary: 'Downloads a file (user must have download permission)',
    })
    .input(
      v.object({
        apiKey: v.string(),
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
        volumeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        filename: v.string(),
      }),
    ),
  getApiOpdsApiKeyImage: oc
    .route({
      method: 'GET',
      path: '/api/Opds/{apiKey}/image',
      tags: ['Opds'],
      summary: 'This returns a streamed image following OPDS-PS v1.2',
    })
    .input(
      v.object({
        apiKey: v.string(),
        libraryId: v.optional(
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
        volumeId: v.optional(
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
        chapterId: v.optional(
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
        pageNumber: v.optional(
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
        saveProgress: v.optional(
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
    ),
  getApiOpdsApiKeyFavicon: oc
    .route({ method: 'GET', path: '/api/Opds/{apiKey}/favicon', tags: ['Opds'] })
    .input(v.object({ apiKey: v.string() })),
  postApiPanelsSaveProgress: oc
    .route({
      method: 'POST',
      path: '/api/Panels/save-progress',
      tags: ['Panels'],
      summary:
        'Saves the progress of a given chapter. This will generate a reading session with the estimated time from the\nlast progress till the current',
    })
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
    ),
  getApiPanelsGetProgress: oc
    .route({
      method: 'GET',
      path: '/api/Panels/get-progress',
      tags: ['Panels'],
      summary: 'Gets the Progress of a given chapter',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        apiKey: v.optional(v.string()),
      }),
    )
    .output(ProgressDtoSchema),
  getApiPerson: oc
    .route({ method: 'GET', path: '/api/Person', tags: ['Person'] })
    .input(v.object({ name: v.optional(v.string()) }))
    .output(PersonDtoSchema),
  getApiPersonSearch: oc
    .route({
      method: 'GET',
      path: '/api/Person/search',
      tags: ['Person'],
      summary: 'Find a person by name or alias against a query string',
    })
    .input(v.object({ queryString: v.optional(v.string()) }))
    .output(v.array(PersonDtoSchema)),
  getApiPersonRoles: oc
    .route({
      method: 'GET',
      path: '/api/Person/roles',
      tags: ['Person'],
      summary: 'Returns all roles for a Person',
    })
    .input(
      v.object({
        personId: v.optional(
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
    .output(v.array(PersonRoleSchema)),
  postApiPersonAll: oc
    .route({
      method: 'POST',
      path: '/api/Person/all',
      tags: ['Person'],
      summary: 'Returns a list of authors and artists for browsing',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        statements: v.optional(v.nullable(v.array(PersonFilterStatementDtoSchema))),
        combination: v.optional(FilterCombinationSchema),
        sortOptions: v.optional(PersonSortOptionDtoSchema),
        entityType: v.optional(FilterEntityTypeSchema),
        limitTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(BrowsePersonDtoSchema)),
  postApiPersonUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Person/update',
      tags: ['Person'],
      summary: 'Updates the Person',
    })
    .input(UpdatePersonDtoSchema)
    .output(PersonDtoSchema),
  getApiPersonCoversdbImage: oc
    .route({
      method: 'GET',
      path: '/api/Person/coversdb-image',
      tags: ['Person'],
      summary:
        'Returns the CoversDB image url for a Person, if one can be matched. Does not apply the cover.',
    })
    .input(
      v.object({
        personId: v.optional(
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
    .output(v.string()),
  getApiPersonSeriesKnownFor: oc
    .route({
      method: 'GET',
      path: '/api/Person/series-known-for',
      tags: ['Person'],
      summary:
        'Returns the top 20 series that the "person" is known for. This will use Average Rating when applicable (Kavita+ field), else it\'s a random sort',
    })
    .input(
      v.object({
        personId: v.optional(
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
    .output(v.array(SeriesDtoSchema)),
  getApiPersonChaptersByRole: oc
    .route({
      method: 'GET',
      path: '/api/Person/chapters-by-role',
      tags: ['Person'],
      summary: 'Returns all individual chapters by role. Limited to 20 results.',
    })
    .input(
      v.object({
        personId: v.optional(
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
        role: v.optional(PersonRoleSchema),
      }),
    )
    .output(v.array(StandaloneChapterDtoSchema)),
  postApiPersonMerge: oc
    .route({
      method: 'POST',
      path: '/api/Person/merge',
      tags: ['Person'],
      summary: 'Merges Persons into one, this action is irreversible',
    })
    .input(PersonMergeDtoSchema)
    .output(PersonDtoSchema),
  postApiPersonValidAlias: oc
    .route({
      method: 'POST',
      path: '/api/Person/valid-alias',
      tags: ['Person'],
      summary:
        'Ensure the alias is valid to be added. For example, the alias cannot be on another person or be the same as the current person name/alias.',
    })
    .input(PersonAliasCheckDtoSchema)
    .output(v.boolean()),
  postApiPluginAuthenticate: oc
    .route({
      method: 'POST',
      path: '/api/Plugin/authenticate',
      tags: ['Plugin'],
      summary:
        'Authenticate with the Server given an auth key. This will log you in by returning the user object and the JWT token.',
      description:
        'This API is not fully built out and may require more information in later releases',
    })
    .input(v.object({ apiKey: v.string(), pluginName: v.string() }))
    .output(UserDtoSchema),
  getApiPluginVersion: oc
    .route({
      method: 'GET',
      path: '/api/Plugin/version',
      tags: ['Plugin'],
      summary: 'Returns the version of the Kavita install',
      description: 'This will log unauthorized requests to Security log',
    })
    .input(v.object({ apiKey: v.string() }))
    .output(v.string()),
  getApiPluginAuthkeyExpires: oc
    .route({
      method: 'GET',
      path: '/api/Plugin/authkey-expires',
      tags: ['Plugin'],
      summary: 'Returns the expiration (UTC) of the authenticated Auth key (or null if none set)',
      description: 'Will always return null if the Auth Key does not belong to this account',
    })
    .output(AuthKeyExpiresAtDtoSchema),
  getApiPluginParse: oc
    .route({
      method: 'GET',
      path: '/api/Plugin/parse',
      tags: ['Plugin'],
      summary:
        'Parse a string and return Parsed information from it. Does not support any directory fallback parsing',
    })
    .input(
      v.object({
        name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
        libraryType: v.optional(LibraryTypeSchema),
      }),
    )
    .output(ParseResultDtoSchema),
  postApiPluginParseBulk: oc
    .route({ method: 'POST', path: '/api/Plugin/parse-bulk', tags: ['Plugin'] })
    .input(ParseBulkRequestDtoSchema)
    .output(ParseBulkResponseDtoSchema),
  postApiRatingSeries: oc
    .route({
      method: 'POST',
      path: '/api/Rating/series',
      tags: ['Rating'],
      summary: "Update the users' rating of the given series",
    })
    .input(UpdateRatingDtoSchema),
  postApiRatingChapter: oc
    .route({
      method: 'POST',
      path: '/api/Rating/chapter',
      tags: ['Rating'],
      summary: "Update the users' rating of the given chapter",
    })
    .input(UpdateRatingDtoSchema),
  getApiRatingOverallSeries: oc
    .route({
      method: 'GET',
      path: '/api/Rating/overall-series',
      tags: ['Rating'],
      summary: 'Overall rating from all Kavita users for a given Series',
      description: 'If the authenticated user is the only user to have rated the series, returns 0',
    })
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
      }),
    )
    .output(RatingDtoSchema),
  getApiRatingOverallChapter: oc
    .route({
      method: 'GET',
      path: '/api/Rating/overall-chapter',
      tags: ['Rating'],
      summary: 'Overall rating from all Kavita users for a given Chapter',
      description:
        'If the authenticated user is the only user to have rated the chapter, returns 0',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(RatingDtoSchema),
  getApiReaderPdf: oc
    .route({
      method: 'GET',
      path: '/api/Reader/pdf',
      tags: ['Reader'],
      summary: 'Returns the PDF for the chapterId.',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        apiKey: v.optional(v.string()),
        extractPdf: v.optional(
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
    ),
  getApiReaderImage: oc
    .route({
      method: 'GET',
      path: '/api/Reader/image',
      tags: ['Reader'],
      summary: 'Returns an image for a given chapter. Will perform bounding checks',
      description: 'This will cache the chapter images for reading',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        page: v.optional(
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
        apiKey: v.optional(v.string()),
        extractPdf: v.optional(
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
    ),
  getApiReaderThumbnail: oc
    .route({
      method: 'GET',
      path: '/api/Reader/thumbnail',
      tags: ['Reader'],
      summary: 'Returns a thumbnail for the given page number',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        pageNum: v.optional(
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
        apiKey: v.optional(v.string()),
      }),
    ),
  getApiReaderBookmarkImage: oc
    .route({
      method: 'GET',
      path: '/api/Reader/bookmark-image',
      tags: ['Reader'],
      summary:
        'Returns an image for a given bookmark series. Side effect: This will cache the bookmark images for reading.',
      description: 'We must use api key as bookmarks could be leaked to other users via the API',
    })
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
        apiKey: v.optional(v.string()),
        page: v.optional(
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
    ),
  getApiReaderFileDimensions: oc
    .route({
      method: 'GET',
      path: '/api/Reader/file-dimensions',
      tags: ['Reader'],
      summary:
        'Returns the file dimensions for all pages in a chapter. If the underlying chapter is PDF, use extractPDF to unpack as images.',
      description:
        'This has a side effect of caching the images.\n            This will only be populated on archive filetypes and not in bookmark mode',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        extractPdf: v.optional(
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
    .output(v.array(FileDimensionDtoSchema)),
  getApiReaderChapterInfo: oc
    .route({
      method: 'GET',
      path: '/api/Reader/chapter-info',
      tags: ['Reader'],
      summary:
        'Returns various information about a Chapter. Side effect: This will cache the chapter images for reading.',
      description:
        'This is generally the first call when attempting to read to allow pre-generation of assets needed for reading',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        extractPdf: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        includeDimensions: v.optional(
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
    .output(ChapterInfoDtoSchema),
  getApiReaderBookmarkInfo: oc
    .route({
      method: 'GET',
      path: '/api/Reader/bookmark-info',
      tags: ['Reader'],
      summary:
        'Returns various information about all bookmark files for a Series. Side effect: This will cache the bookmark images for reading.',
    })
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
        includeDimensions: v.optional(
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
    .output(BookmarkInfoDtoSchema),
  postApiReaderMarkChapterRead: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-chapter-read',
      tags: ['Reader'],
      summary: 'Mark a single chapter as read',
    })
    .input(MarkChapterReadDtoSchema),
  postApiReaderMarkRead: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-read',
      tags: ['Reader'],
      summary:
        'Marks a Series as read. All volumes and chapters will be marked as read during this process.',
    })
    .input(MarkReadDtoSchema),
  postApiReaderMarkUnread: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-unread',
      tags: ['Reader'],
      summary:
        'Marks a Series as Unread. All volumes and chapters will be marked as unread during this process.',
    })
    .input(MarkReadDtoSchema),
  postApiReaderMarkVolumeUnread: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-volume-unread',
      tags: ['Reader'],
      summary: 'Marks all chapters within a volume as unread',
    })
    .input(MarkVolumeReadDtoSchema),
  postApiReaderMarkVolumeRead: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-volume-read',
      tags: ['Reader'],
      summary: 'Marks all chapters within a volume as Read',
    })
    .input(MarkVolumeReadDtoSchema),
  postApiReaderMarkMultipleRead: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-multiple-read',
      tags: ['Reader'],
      summary:
        'Marks all chapters within a list of volumes as Read. All volumes must belong to the same Series.',
    })
    .input(MarkVolumesReadDtoSchema),
  postApiReaderMarkMultipleUnread: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-multiple-unread',
      tags: ['Reader'],
      summary:
        'Marks all chapters within a list of volumes as Unread. All volumes must belong to the same Series.',
    })
    .input(MarkVolumesReadDtoSchema),
  postApiReaderMarkMultipleSeriesRead: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-multiple-series-read',
      tags: ['Reader'],
      summary: 'Marks all chapters within a list of series as Read.',
    })
    .input(MarkMultipleSeriesAsReadDtoSchema),
  postApiReaderMarkMultipleSeriesUnread: oc
    .route({
      method: 'POST',
      path: '/api/Reader/mark-multiple-series-unread',
      tags: ['Reader'],
      summary: 'Marks all chapters within a list of series as Unread.',
    })
    .input(MarkMultipleSeriesAsReadDtoSchema),
  getApiReaderGetProgress: oc
    .route({
      method: 'GET',
      path: '/api/Reader/get-progress',
      tags: ['Reader'],
      summary: 'Returns Progress (page number) for a chapter for the logged in user',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(ProgressDtoSchema),
  postApiReaderProgress: oc
    .route({
      method: 'POST',
      path: '/api/Reader/progress',
      tags: ['Reader'],
      summary: 'Save page against Chapter for authenticated user',
    })
    .input(ProgressDtoSchema),
  getApiReaderContinuePoint: oc
    .route({
      method: 'GET',
      path: '/api/Reader/continue-point',
      tags: ['Reader'],
      summary:
        'Continue point is the chapter which you should start reading again from. If there is no progress on a series, then the first chapter will be returned (non-special unless only specials).\nOtherwise, loop through the chapters and volumes in order to find the next chapter which has progress.',
    })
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
      }),
    )
    .output(ChapterDtoSchema),
  getApiReaderHasProgress: oc
    .route({
      method: 'GET',
      path: '/api/Reader/has-progress',
      tags: ['Reader'],
      summary: 'Returns if the user has reading progress on the Series',
    })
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
      }),
    )
    .output(v.boolean()),
  getApiReaderChapterBookmarks: oc
    .route({
      method: 'GET',
      path: '/api/Reader/chapter-bookmarks',
      tags: ['Reader'],
      summary: 'Returns a list of bookmarked pages for a given Chapter',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(v.array(BookmarkDtoSchema)),
  postApiReaderAllBookmarks: oc
    .route({
      method: 'POST',
      path: '/api/Reader/all-bookmarks',
      tags: ['Reader'],
      summary: 'Returns a list of all bookmarked pages for a User',
    })
    .input(SeriesFilterV2DtoSchema)
    .output(v.array(BookmarkDtoSchema)),
  postApiReaderRemoveBookmarks: oc
    .route({
      method: 'POST',
      path: '/api/Reader/remove-bookmarks',
      tags: ['Reader'],
      summary: 'Removes all bookmarks for all chapters linked to a Series',
    })
    .input(RemoveBookmarkForSeriesDtoSchema),
  postApiReaderBulkRemoveBookmarks: oc
    .route({
      method: 'POST',
      path: '/api/Reader/bulk-remove-bookmarks',
      tags: ['Reader'],
      summary: 'Removes all bookmarks for all chapters linked to a Series',
    })
    .input(BulkRemoveBookmarkForSeriesDtoSchema),
  getApiReaderVolumeBookmarks: oc
    .route({
      method: 'GET',
      path: '/api/Reader/volume-bookmarks',
      tags: ['Reader'],
      summary: 'Returns all bookmarked pages for a given volume',
    })
    .input(
      v.object({
        volumeId: v.optional(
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
    .output(v.array(BookmarkDtoSchema)),
  getApiReaderSeriesBookmarks: oc
    .route({
      method: 'GET',
      path: '/api/Reader/series-bookmarks',
      tags: ['Reader'],
      summary: 'Returns all bookmarked pages for a given series',
    })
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
      }),
    )
    .output(v.array(BookmarkDtoSchema)),
  postApiReaderBookmark: oc
    .route({
      method: 'POST',
      path: '/api/Reader/bookmark',
      tags: ['Reader'],
      summary: 'Bookmarks a page against a Chapter',
      description: 'This has a side effect of caching the chapter files to disk',
    })
    .input(BookmarkDtoSchema),
  postApiReaderUnbookmark: oc
    .route({
      method: 'POST',
      path: '/api/Reader/unbookmark',
      tags: ['Reader'],
      summary: 'Removes a bookmarked page for a Chapter',
    })
    .input(BookmarkDtoSchema),
  getApiReaderNextChapter: oc
    .route({
      method: 'GET',
      path: '/api/Reader/next-chapter',
      tags: ['Reader'],
      summary: 'Returns the next logical chapter from the series.',
    })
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
        volumeId: v.optional(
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
        currentChapterId: v.optional(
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
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  getApiReaderPrevChapter: oc
    .route({
      method: 'GET',
      path: '/api/Reader/prev-chapter',
      tags: ['Reader'],
      summary: 'Returns the previous logical chapter from the series.',
    })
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
        volumeId: v.optional(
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
        currentChapterId: v.optional(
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
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  getApiReaderTimeLeft: oc
    .route({
      method: 'GET',
      path: '/api/Reader/time-left',
      tags: ['Reader'],
      summary:
        'For the current user, returns an estimate on how long it would take to finish reading the series.',
      description:
        'For Epubs, this does not check words inside a chapter due to overhead so may not work in all cases.',
    })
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
      }),
    )
    .output(HourEstimateRangeDtoSchema),
  getApiReaderTimeLeftForChapter: oc
    .route({
      method: 'GET',
      path: '/api/Reader/time-left-for-chapter',
      tags: ['Reader'],
      summary:
        'For the current user, returns an estimate on how long it would take to finish reading the chapter.',
      description:
        'For Epubs, this does not check words inside a chapter due to overhead so may not work in all cases.',
    })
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
        chapterId: v.optional(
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
    .output(HourEstimateRangeDtoSchema),
  getApiReaderPtoc: oc
    .route({
      method: 'GET',
      path: '/api/Reader/ptoc',
      tags: ['Reader'],
      summary: "Returns the user's personal table of contents for the given chapter",
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(v.array(PersonalToCDtoSchema)),
  deleteApiReaderPtoc: oc
    .route({
      method: 'DELETE',
      path: '/api/Reader/ptoc',
      tags: ['Reader'],
      summary: "Deletes the user's personal table of content for the given chapter",
    })
    .input(
      v.object({
        chapterId: v.optional(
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
        pageNum: v.optional(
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
        title: v.optional(v.string()),
      }),
    ),
  postApiReaderCreatePtoc: oc
    .route({
      method: 'POST',
      path: '/api/Reader/create-ptoc',
      tags: ['Reader'],
      summary: 'Create a new personal table of content entry for a given chapter',
      description: 'The title and page number must be unique to that book',
    })
    .input(CreatePersonalToCDtoSchema),
  getApiReaderPromptRereadSeries: oc
    .route({
      method: 'GET',
      path: '/api/Reader/prompt-reread/series',
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given series',
    })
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
        libraryId: v.optional(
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
    .output(RereadDtoSchema),
  getApiReaderPromptRereadVolume: oc
    .route({
      method: 'GET',
      path: '/api/Reader/prompt-reread/volume',
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given volume',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
        volumeId: v.optional(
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
    .output(RereadDtoSchema),
  getApiReaderPromptRereadChapter: oc
    .route({
      method: 'GET',
      path: '/api/Reader/prompt-reread/chapter',
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given chapter',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
        chapterId: v.optional(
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
    .output(RereadDtoSchema),
  getApiReaderFirstProgressDate: oc
    .route({ method: 'GET', path: '/api/Reader/first-progress-date', tags: ['Reader'] })
    .input(
      v.object({
        userId: v.optional(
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
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  getApiReadingList: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList',
      tags: ['ReadingList'],
      summary: 'Fetches a single Reading List',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    .output(ReadingListDtoSchema),
  deleteApiReadingList: oc
    .route({
      method: 'DELETE',
      path: '/api/ReadingList',
      tags: ['ReadingList'],
      summary: 'Deletes a reading list',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    ),
  postApiReadingListLists: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/lists',
      tags: ['ReadingList'],
      summary: 'Returns reading lists (paginated) for a given user.',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        includePromoted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        sortByLastModified: v.optional(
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
    .output(v.array(ReadingListDtoSchema)),
  postApiReadingListAll: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/all',
      tags: ['ReadingList'],
      summary: 'Returns reading lists (paginated) for a given user.',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        statements: v.optional(v.nullable(v.array(ReadingListFilterStatementDtoSchema))),
        combination: v.optional(FilterCombinationSchema),
        sortOptions: v.optional(ReadingListSortOptionDtoSchema),
        entityType: v.optional(FilterEntityTypeSchema),
        limitTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(ReadingListDtoSchema)),
  getApiReadingListListsForSeries: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/lists-for-series',
      tags: ['ReadingList'],
      summary: 'Returns all Reading Lists the user has access to that the given series within it.',
    })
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
      }),
    )
    .output(v.array(ReadingListDtoSchema)),
  getApiReadingListListsForChapter: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/lists-for-chapter',
      tags: ['ReadingList'],
      summary:
        'Returns all Reading Lists the user has access to that has the given chapter within it.',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(v.array(ReadingListDtoSchema)),
  getApiReadingListItems: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/items',
      tags: ['ReadingList'],
      summary:
        'Fetches all reading list items for a given list including rich metadata around series, volume, chapters, and progress',
      description: 'This call is expensive',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    .output(v.array(ReadingListItemDtoSchema)),
  postApiReadingListUpdatePosition: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/update-position',
      tags: ['ReadingList'],
      summary: 'Updates an items position',
    })
    .input(UpdateReadingListPositionSchema),
  postApiReadingListDeleteItem: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/delete-item',
      tags: ['ReadingList'],
      summary: 'Deletes a list item from the list. Item orders will update as a result.',
    })
    .input(UpdateReadingListPositionSchema),
  postApiReadingListRemoveRead: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/remove-read',
      tags: ['ReadingList'],
      summary: 'Removes all entries that are fully read from the reading list',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    ),
  postApiReadingListCreate: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/create',
      tags: ['ReadingList'],
      summary: 'Creates a new List with a unique title. Returns the new ReadingList back',
    })
    .input(CreateReadingListDtoSchema)
    .output(ReadingListDtoSchema),
  postApiReadingListUpdate: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/update',
      tags: ['ReadingList'],
      summary: 'Update the properties (title, summary) of a reading list',
    })
    .input(UpdateReadingListDtoSchema)
    .output(ReadingListDtoSchema),
  postApiReadingListUpdateBySeries: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/update-by-series',
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a Series to a reading list',
    })
    .input(UpdateReadingListBySeriesDtoSchema),
  postApiReadingListUpdateByMultiple: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/update-by-multiple',
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a list of volumes and chapters to a reading list',
    })
    .input(UpdateReadingListByMultipleDtoSchema),
  postApiReadingListUpdateByMultipleSeries: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/update-by-multiple-series',
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a list of series to a reading list',
    })
    .input(UpdateReadingListByMultipleSeriesDtoSchema),
  postApiReadingListUpdateByVolume: oc
    .route({ method: 'POST', path: '/api/ReadingList/update-by-volume', tags: ['ReadingList'] })
    .input(UpdateReadingListByVolumeDtoSchema),
  postApiReadingListUpdateByChapter: oc
    .route({ method: 'POST', path: '/api/ReadingList/update-by-chapter', tags: ['ReadingList'] })
    .input(UpdateReadingListByChapterDtoSchema),
  getApiReadingListPeople: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/people',
      tags: ['ReadingList'],
      summary: 'Returns a list of a given role associated with the reading list',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
        role: v.optional(PersonRoleSchema),
      }),
    )
    .output(v.array(PersonDtoSchema)),
  getApiReadingListAllPeople: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/all-people',
      tags: ['ReadingList'],
      summary: 'Returns all people in given roles for a reading list',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    .output(v.array(PersonDtoSchema)),
  getApiReadingListNextChapter: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/next-chapter',
      tags: ['ReadingList'],
      summary: 'Returns the next chapter within the reading list',
    })
    .input(
      v.object({
        currentChapterId: v.optional(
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
        readingListId: v.optional(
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
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  getApiReadingListPrevChapter: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/prev-chapter',
      tags: ['ReadingList'],
      summary: 'Returns the prev chapter within the reading list',
    })
    .input(
      v.object({
        currentChapterId: v.optional(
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
        readingListId: v.optional(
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
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  getApiReadingListNameExists: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/name-exists',
      tags: ['ReadingList'],
      summary: 'Checks if a reading list exists with the name',
    })
    .input(v.object({ name: v.optional(v.string()) }))
    .output(v.boolean()),
  postApiReadingListPromoteMultiple: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/promote-multiple',
      tags: ['ReadingList'],
      summary:
        "Promote/UnPromote multiple reading lists in one go. Will only update the authenticated user's reading lists and will only work if the user has promotion role",
    })
    .input(PromoteReadingListsDtoSchema),
  postApiReadingListDeleteMultiple: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/delete-multiple',
      tags: ['ReadingList'],
      summary: 'Delete multiple reading lists in one go',
    })
    .input(DeleteReadingListsDtoSchema),
  getApiReadingListInfo: oc
    .route({
      method: 'GET',
      path: '/api/ReadingList/info',
      tags: ['ReadingList'],
      summary: 'Returns random information about a Reading List',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    .output(ReadingListInfoDtoSchema),
  postApiReadingListExportAsCbl: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/export-as-cbl',
      tags: ['ReadingList'],
      summary: 'Export a Reading List to CBL format',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
        asV2: v.optional(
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
    ),
  postApiReadingListRegenerateCover: oc
    .route({
      method: 'POST',
      path: '/api/ReadingList/regenerate-cover',
      tags: ['ReadingList'],
      summary:
        'Regenerates the cover image for a reading list, you must own the given reading list to do this',
    })
    .input(
      v.object({
        readingListId: v.optional(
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
    ),
  getApiReadingProfileAll: oc
    .route({
      method: 'GET',
      path: '/api/reading-profile/all',
      tags: ['ReadingProfile'],
      summary: 'Gets all non-implicit reading profiles for a user',
    })
    .output(v.array(UserReadingProfileDtoSchema)),
  getApiReadingProfileLibraryIdSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/reading-profile/{libraryId}/{seriesId}',
      tags: ['ReadingProfile'],
      summary:
        'Returns the ReadingProfile that should be applied to the given series, walks up the tree.\nSeries -> Library -> Default',
    })
    .input(
      v.object({
        libraryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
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
        skipImplicit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        deviceId: v.optional(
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
    .output(UserReadingProfileDtoSchema),
  getApiReadingProfileSeries: oc
    .route({
      method: 'GET',
      path: '/api/reading-profile/series',
      tags: ['ReadingProfile'],
      summary: 'Returns all Reading Profiles bound to a series',
    })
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
      }),
    )
    .output(v.array(UserReadingProfileDtoSchema)),
  postApiReadingProfileSeries: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile/series',
      tags: ['ReadingProfile'],
      summary: 'Update the implicit reading profile for a series, creates one if none exists',
      description:
        'Any modification to the reader settings during reading will create an implicit profile. Use "update-parent" to save to the bound series profile.',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
        deviceId: v.optional(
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
    .output(UserReadingProfileDtoSchema),
  getApiReadingProfileLibrary: oc
    .route({
      method: 'GET',
      path: '/api/reading-profile/library',
      tags: ['ReadingProfile'],
      summary: 'Returns all the Reading profiles bound to the library',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(v.array(UserReadingProfileDtoSchema)),
  postApiReadingProfileCreate: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile/create',
      tags: ['ReadingProfile'],
      summary: 'Creates a new reading profile for the current user',
    })
    .input(UserReadingProfileDtoSchema)
    .output(UserReadingProfileDtoSchema),
  postApiReadingProfilePromote: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile/promote',
      tags: ['ReadingProfile'],
      summary:
        'Promotes the implicit profile to a user profile. Removes the series from other profiles',
    })
    .input(
      v.object({
        profileId: v.optional(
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
        deviceId: v.optional(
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
    .output(UserReadingProfileDtoSchema),
  postApiReadingProfileUpdateParent: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile/update-parent',
      tags: ['ReadingProfile'],
      summary:
        'Updates the non-implicit reading profile for the given series, and removes implicit profiles',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
        deviceId: v.optional(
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
    .output(UserReadingProfileDtoSchema),
  postApiReadingProfile: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile',
      tags: ['ReadingProfile'],
      summary: 'Updates the given reading profile, must belong to the current user',
      description: 'This does not update connected series and libraries.',
    })
    .input(UserReadingProfileDtoSchema)
    .output(UserReadingProfileDtoSchema),
  deleteApiReadingProfile: oc
    .route({
      method: 'DELETE',
      path: '/api/reading-profile',
      tags: ['ReadingProfile'],
      summary: 'Deletes the given profile, requires the profile to belong to the logged-in user',
    })
    .input(
      v.object({
        profileId: v.optional(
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
    ),
  postApiReadingProfileSeriesSeriesId: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile/series/{seriesId}',
      tags: ['ReadingProfile'],
      summary: 'Sets the reading profile for a given series, removes the old one',
    })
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
      }),
    ),
  deleteApiReadingProfileSeriesSeriesId: oc
    .route({
      method: 'DELETE',
      path: '/api/reading-profile/series/{seriesId}',
      tags: ['ReadingProfile'],
      summary: 'Clears the reading profile for the given series for the currently logged-in user',
    })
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
      }),
    ),
  postApiReadingProfileLibraryLibraryId: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile/library/{libraryId}',
      tags: ['ReadingProfile'],
      summary: 'Sets the reading profile for a given library, removes the old one',
    })
    .input(
      v.object({
        libraryId: v.pipe(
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
    ),
  deleteApiReadingProfileLibraryLibraryId: oc
    .route({
      method: 'DELETE',
      path: '/api/reading-profile/library/{libraryId}',
      tags: ['ReadingProfile'],
      summary: 'Clears the reading profile for the given library for the currently logged-in user',
    })
    .input(
      v.object({
        libraryId: v.pipe(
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
    ),
  postApiReadingProfileBulk: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile/bulk',
      tags: ['ReadingProfile'],
      summary:
        'Assigns the reading profile to all passes series, and deletes their implicit profiles',
    })
    .input(BulkSetSeriesProfilesSchema),
  postApiReadingProfileSetDevices: oc
    .route({
      method: 'POST',
      path: '/api/reading-profile/set-devices',
      tags: ['ReadingProfile'],
      summary: 'Set the assigned devices for a reading profile',
    })
    .input(
      v.object({
        profileId: v.optional(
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
    ),
  postApiReviewSeries: oc
    .route({
      method: 'POST',
      path: '/api/Review/series',
      tags: ['Review'],
      summary: "Updates the user's review for a given series",
    })
    .input(UpdateUserReviewDtoSchema)
    .output(UserReviewDtoSchema),
  deleteApiReviewSeries: oc
    .route({
      method: 'DELETE',
      path: '/api/Review/series',
      tags: ['Review'],
      summary: "Deletes the user's review for the given series",
    })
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
      }),
    ),
  postApiReviewChapter: oc
    .route({
      method: 'POST',
      path: '/api/Review/chapter',
      tags: ['Review'],
      summary: "Update the user's review for a given chapter",
    })
    .input(UpdateUserReviewDtoSchema)
    .output(UserReviewDtoSchema),
  deleteApiReviewChapter: oc
    .route({
      method: 'DELETE',
      path: '/api/Review/chapter',
      tags: ['Review'],
      summary: "Deletes the user's review for the given chapter",
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    ),
  getApiReviewAll: oc
    .route({
      method: 'GET',
      path: '/api/Review/all',
      tags: ['Review'],
      summary:
        'Returns all reviews for the user. If you are authenticated as the user, will always return data, regardless of ShareReviews setting',
    })
    .input(
      v.object({
        userId: v.optional(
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
        rating: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        filterQuery: v.optional(v.string()),
      }),
    )
    .output(v.array(UserReviewExtendedDtoSchema)),
  getApiReviewMySeries: oc
    .route({ method: 'GET', path: '/api/Review/my-series', tags: ['Review'] })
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
      }),
    )
    .output(UserRatingAndReviewDtoSchema),
  getApiScrobblingScrobbleSettings: oc
    .route({
      method: 'GET',
      path: '/api/Scrobbling/scrobble-settings',
      tags: ['Scrobbling'],
      summary:
        'Returns all scrobble providers for a user. This list is guaranteed to contain an entry for each currently\nvalid scrobble provider. If the user has none setup, returns the empty default values.',
    })
    .output(v.array(ScrobbleProviderDtoSchema)),
  postApiScrobblingUpdateScrobbleSettings: oc
    .route({
      method: 'POST',
      path: '/api/Scrobbling/update-scrobble-settings',
      tags: ['Scrobbling'],
      summary:
        'Updates the scrobble settings for a given provider. Libraries are filtered on supported types',
    })
    .input(
      v.object({
        provider: v.optional(ScrobbleProviderSchema),
        progressScrobbling: v.optional(v.boolean()),
        wantToReadSync: v.optional(v.boolean()),
        ratingScrobbling: v.optional(v.boolean()),
        reviewsScrobbling: v.optional(v.boolean()),
        reviewScrobbleTarget: v.optional(ReviewScrobbleTargetSchema),
        allLibraries: v.optional(v.boolean()),
        libraries: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        highestAgeRating: v.optional(AgeRatingSchema),
        inactiveSeriesRule: v.optional(ReadStatusTransitionRuleSchema),
        droppedSeriesRule: v.optional(ReadStatusTransitionRuleSchema),
      }),
    ),
  postApiScrobblingUpdateUserScrobbleProvider: oc
    .route({
      method: 'POST',
      path: '/api/Scrobbling/update-user-scrobble-provider',
      tags: ['Scrobbling'],
      summary: 'Update authentication details for the given provider',
      description: 'Kicks of a sync background job, listen on signalr for when it completes',
    })
    .input(UpdateScrobbleProviderDtoSchema),
  postApiScrobblingGenerateScrobbleEvents: oc
    .route({
      method: 'POST',
      path: '/api/Scrobbling/generate-scrobble-events',
      tags: ['Scrobbling'],
      summary: 'Generate scrobble events from history. Should only be ran once per user.',
    })
    .input(v.object({ scrobbleProvider: v.optional(ScrobbleProviderSchema) })),
  postApiScrobblingGenerateScrobbleEventsAll: oc
    .route({
      method: 'POST',
      path: '/api/Scrobbling/generate-scrobble-events-all',
      tags: ['Scrobbling'],
      summary: 'Generate scrobble events from history for all valid providers.',
    })
    .output(v.boolean()),
  getApiScrobblingTokenExpired: oc
    .route({
      method: 'GET',
      path: '/api/Scrobbling/token-expired',
      tags: ['Scrobbling'],
      summary:
        'Checks if the current Scrobbling token for the given Provider has expired for the current user',
    })
    .input(v.object({ provider: v.optional(ScrobbleProviderSchema) }))
    .output(v.boolean()),
  getApiScrobblingExpiredTokens: oc
    .route({
      method: 'GET',
      path: '/api/Scrobbling/expired-tokens',
      tags: ['Scrobbling'],
      summary: 'Returns all expired tokens for the current user',
    })
    .output(v.array(ScrobbleProviderSchema)),
  getApiScrobblingScrobbleErrors: oc
    .route({
      method: 'GET',
      path: '/api/Scrobbling/scrobble-errors',
      tags: ['Scrobbling'],
      summary: 'Returns all scrobbling errors for the instance',
      description: 'Requires admin',
    })
    .output(v.array(ScrobbleErrorDtoSchema)),
  postApiScrobblingClearErrors: oc.route({
    method: 'POST',
    path: '/api/Scrobbling/clear-errors',
    tags: ['Scrobbling'],
    summary: 'Clears the scrobbling errors table',
  }),
  postApiScrobblingScrobbleEvents: oc
    .route({
      method: 'POST',
      path: '/api/Scrobbling/scrobble-events',
      tags: ['Scrobbling'],
      summary: 'Returns the scrobbling history for the user',
      description: 'User must have a valid license',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        field: v.optional(ScrobbleEventSortFieldSchema),
        isDescending: v.optional(v.boolean()),
        query: v.optional(v.nullable(v.string())),
        includeReviews: v.optional(v.boolean()),
      }),
    )
    .output(v.array(ScrobbleEventDtoSchema)),
  getApiScrobblingHolds: oc
    .route({
      method: 'GET',
      path: '/api/Scrobbling/holds',
      tags: ['Scrobbling'],
      summary: 'Returns all scrobble holds for the current user',
    })
    .output(v.array(ScrobbleHoldDtoSchema)),
  getApiScrobblingHasHold: oc
    .route({
      method: 'GET',
      path: '/api/Scrobbling/has-hold',
      tags: ['Scrobbling'],
      summary: 'If there is an active hold on the series',
    })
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
      }),
    )
    .output(v.boolean()),
  getApiScrobblingLibraryAllowsScrobbling: oc
    .route({
      method: 'GET',
      path: '/api/Scrobbling/library-allows-scrobbling',
      tags: ['Scrobbling'],
      summary: 'Does the library the series is in allow scrobbling?',
    })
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
      }),
    )
    .output(v.boolean()),
  postApiScrobblingAddHold: oc
    .route({
      method: 'POST',
      path: '/api/Scrobbling/add-hold',
      tags: ['Scrobbling'],
      summary: "Adds a hold against the Series for user's scrobbling",
    })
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
      }),
    ),
  deleteApiScrobblingRemoveHold: oc
    .route({
      method: 'DELETE',
      path: '/api/Scrobbling/remove-hold',
      tags: ['Scrobbling'],
      summary: "Remove a hold against the Series for user's scrobbling",
    })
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
      }),
    ),
  postApiScrobblingBulkRemoveEvents: oc
    .route({
      method: 'POST',
      path: '/api/Scrobbling/bulk-remove-events',
      tags: ['Scrobbling'],
      summary: 'Delete the given scrobble events if they belong to that user',
    })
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
    ),
  deleteApiScrobblingRemoveErrorId: oc
    .route({ method: 'DELETE', path: '/api/Scrobbling/remove-error/{id}', tags: ['Scrobbling'] })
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
    ),
  postApiScrobblingRetryScrobble: oc
    .route({
      method: 'POST',
      path: '/api/Scrobbling/retry-scrobble',
      tags: ['Scrobbling'],
      summary:
        'Attempts to retry Scrobble Events for the current authenticated user (or admin-allowed).',
    })
    .input(KavitaPlusAuditEntryDtoSchema)
    .output(v.boolean()),
  getApiScrobblingNextScrobbleTime: oc
    .route({
      method: 'GET',
      path: '/api/Scrobbling/next-scrobble-time',
      tags: ['Scrobbling'],
      summary: 'Returns when Scrobbling upload will next execute',
    })
    .output(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  getApiSearchSeriesForMangafile: oc
    .route({
      method: 'GET',
      path: '/api/Search/series-for-mangafile',
      tags: ['Search'],
      summary:
        "Returns the series for the MangaFile id. If the user does not have access (shouldn't happen by the UI),\nthen null is returned",
    })
    .input(
      v.object({
        mangaFileId: v.optional(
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
    .output(SeriesDtoSchema),
  getApiSearchSeriesForChapter: oc
    .route({
      method: 'GET',
      path: '/api/Search/series-for-chapter',
      tags: ['Search'],
      summary:
        "Returns the series for the Chapter id. If the user does not have access (shouldn't happen by the UI),\nthen null is returned",
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(SeriesDtoSchema),
  getApiSearchSearch: oc
    .route({
      method: 'GET',
      path: '/api/Search/search',
      tags: ['Search'],
      summary: 'Searches against different entities in the system against a query string',
    })
    .input(
      v.object({
        queryString: v.optional(v.string()),
        includeChapterAndFiles: v.optional(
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
    .output(SearchResultGroupDtoSchema),
  getApiSearchChaptersBySeries: oc
    .route({
      method: 'GET',
      path: '/api/Search/chapters-by-series',
      tags: ['Search'],
      summary:
        'Returns all chapters for a given series with localized titles. Used for CBL chapter-level matching.',
    })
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
      }),
    )
    .output(v.array(ChapterDtoSchema)),
  postApiSeriesV2: oc
    .route({
      method: 'POST',
      path: '/api/Series/v2',
      tags: ['Series'],
      summary: 'Gets series with the applied Filter',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        statements: v.optional(v.nullable(v.array(SeriesFilterStatementDtoSchema))),
        combination: v.optional(FilterCombinationSchema),
        sortOptions: v.optional(SeriesSortOptionDtoSchema),
        entityType: v.optional(FilterEntityTypeSchema),
        limitTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(SeriesDtoSchema)),
  getApiSeriesSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/Series/{seriesId}',
      tags: ['Series'],
      summary: 'Fetches a Series for a given Id',
    })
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
      }),
    )
    .output(SeriesDtoSchema),
  deleteApiSeriesSeriesId: oc
    .route({
      method: 'DELETE',
      path: '/api/Series/{seriesId}',
      tags: ['Series'],
      summary: 'Deletes a series from Kavita',
    })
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
      }),
    )
    .output(v.boolean()),
  postApiSeriesDeleteMultiple: oc
    .route({
      method: 'POST',
      path: '/api/Series/delete-multiple',
      tags: ['Series'],
      summary: 'Deletes multiple series from Kavita at once',
    })
    .input(DeleteSeriesDtoSchema),
  getApiSeriesVolumes: oc
    .route({
      method: 'GET',
      path: '/api/Series/volumes',
      tags: ['Series'],
      summary: 'Returns All volumes for a series with progress information and Chapters',
    })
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
      }),
    )
    .output(v.array(VolumeDtoSchema)),
  getApiSeriesVolume: oc
    .route({
      method: 'GET',
      path: '/api/Series/volume',
      tags: ['Series'],
      summary: 'Returns a single Volume with progress information and Chapters',
    })
    .input(
      v.object({
        volumeId: v.optional(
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
    .output(VolumeDtoSchema),
  getApiSeriesChapter: oc
    .route({
      method: 'GET',
      path: '/api/Series/chapter',
      tags: ['Series'],
      summary: 'Returns a single Chapter with progress information',
    })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(ChapterDtoSchema),
  postApiSeriesUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Series/update',
      tags: ['Series'],
      summary: 'Updates the Series',
    })
    .input(UpdateSeriesDtoSchema)
    .output(SeriesDtoSchema),
  postApiSeriesRecentlyAddedV2: oc
    .route({
      method: 'POST',
      path: '/api/Series/recently-added-v2',
      tags: ['Series'],
      summary: 'Gets all recently added series',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        statements: v.optional(v.nullable(v.array(SeriesFilterStatementDtoSchema))),
        combination: v.optional(FilterCombinationSchema),
        sortOptions: v.optional(SeriesSortOptionDtoSchema),
        entityType: v.optional(FilterEntityTypeSchema),
        limitTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(SeriesDtoSchema)),
  postApiSeriesRecentlyUpdatedSeries: oc
    .route({
      method: 'POST',
      path: '/api/Series/recently-updated-series',
      tags: ['Series'],
      summary: 'Returns series that were recently updated, like adding or removing a chapter',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
    .output(v.array(GroupedSeriesDtoSchema)),
  postApiSeriesAllV2: oc
    .route({
      method: 'POST',
      path: '/api/Series/all-v2',
      tags: ['Series'],
      summary: 'Returns all series for the library',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        userId: v.optional(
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
        context: v.optional(QueryContextSchema),
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        statements: v.optional(v.nullable(v.array(SeriesFilterStatementDtoSchema))),
        combination: v.optional(FilterCombinationSchema),
        sortOptions: v.optional(SeriesSortOptionDtoSchema),
        entityType: v.optional(FilterEntityTypeSchema),
        limitTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(SeriesDtoSchema)),
  postApiSeriesOnDeck: oc
    .route({
      method: 'POST',
      path: '/api/Series/on-deck',
      tags: ['Series'],
      summary: 'Fetches series that are on deck aka have progress on them.',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        libraryId: v.optional(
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(SeriesDtoSchema)),
  postApiSeriesRemoveFromOnDeck: oc
    .route({
      method: 'POST',
      path: '/api/Series/remove-from-on-deck',
      tags: ['Series'],
      summary: 'Removes a series from displaying on deck until the next read event on that series',
    })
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
      }),
    ),
  getApiSeriesCurrentlyReading: oc
    .route({
      method: 'GET',
      path: '/api/Series/currently-reading',
      tags: ['Series'],
      summary: 'Get series a user is currently reading, requires the user to share their profile',
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        userId: v.optional(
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
    .output(v.array(SeriesDtoSchema)),
  postApiSeriesRefreshMetadata: oc
    .route({
      method: 'POST',
      path: '/api/Series/refresh-metadata',
      tags: ['Series'],
      summary: 'Runs a Cover Image Generation task',
    })
    .input(RefreshSeriesDtoSchema),
  postApiSeriesScan: oc
    .route({
      method: 'POST',
      path: '/api/Series/scan',
      tags: ['Series'],
      summary:
        'Scan a series and force each file to be updated. This should be invoked via the User, hence why we force.',
    })
    .input(RefreshSeriesDtoSchema),
  postApiSeriesAnalyze: oc
    .route({
      method: 'POST',
      path: '/api/Series/analyze',
      tags: ['Series'],
      summary: 'Run a file analysis on the series.',
    })
    .input(RefreshSeriesDtoSchema),
  getApiSeriesMetadata: oc
    .route({
      method: 'GET',
      path: '/api/Series/metadata',
      tags: ['Series'],
      summary: 'Returns metadata for a given series',
    })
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
      }),
    )
    .output(SeriesMetadataDtoSchema),
  postApiSeriesMetadata: oc
    .route({
      method: 'POST',
      path: '/api/Series/metadata',
      tags: ['Series'],
      summary: 'Update series metadata',
    })
    .input(UpdateSeriesMetadataDtoSchema),
  getApiSeriesSeriesByCollection: oc
    .route({
      method: 'GET',
      path: '/api/Series/series-by-collection',
      tags: ['Series'],
      summary: 'Returns all Series grouped by the passed Collection Id with Pagination.',
    })
    .input(
      v.object({
        collectionId: v.optional(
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
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
    .output(v.array(SeriesDtoSchema)),
  postApiSeriesSeriesByIds: oc
    .route({
      method: 'POST',
      path: '/api/Series/series-by-ids',
      tags: ['Series'],
      summary:
        "Fetches Series for a set of Ids. This will check User for permission access and filter out any Ids that don't exist or\nthe user does not have access to.",
    })
    .input(SeriesByIdsDtoSchema)
    .output(v.array(SeriesDtoSchema)),
  getApiSeriesAgeRating: oc
    .route({
      method: 'GET',
      path: '/api/Series/age-rating',
      tags: ['Series'],
      summary: 'Get the age rating for the Kavita.Models.Entities.Enums.AgeRating enum value',
    })
    .input(
      v.object({
        ageRating: v.optional(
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
    .output(v.string()),
  getApiSeriesSeriesDetail: oc
    .route({
      method: 'GET',
      path: '/api/Series/series-detail',
      tags: ['Series'],
      summary: 'Get a special DTO for Series Detail page.',
      description: 'Do not rely on this API externally. May change without hesitation.',
    })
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
      }),
    )
    .output(SeriesDetailDtoSchema),
  getApiSeriesRelated: oc
    .route({
      method: 'GET',
      path: '/api/Series/related',
      tags: ['Series'],
      summary: 'Fetches the related series for a given series',
    })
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
        relation: v.optional(RelationKindSchema),
      }),
    )
    .output(v.array(SeriesDtoSchema)),
  getApiSeriesAllRelated: oc
    .route({
      method: 'GET',
      path: '/api/Series/all-related',
      tags: ['Series'],
      summary: 'Returns all related series against the passed series Id',
    })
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
      }),
    )
    .output(RelatedSeriesDtoSchema),
  postApiSeriesUpdateRelated: oc
    .route({
      method: 'POST',
      path: '/api/Series/update-related',
      tags: ['Series'],
      summary:
        'Update the relations attached to the Series. Does not generate associated Sequel/Prequel pairs on target series.',
    })
    .input(UpdateRelatedSeriesDtoSchema),
  getApiSeriesExternalSeriesDetail: oc
    .route({
      method: 'GET',
      path: '/api/Series/external-series-detail',
      tags: ['Series'],
      summary: 'Returns external series metadata around a Given External Series',
    })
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
        aniListId: v.optional(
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
        malId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        mangaBakaId: v.optional(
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
        hardcoverId: v.optional(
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
        recommendedSeriesId: v.optional(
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
    .output(ExternalSeriesDetailDtoSchema),
  getApiSeriesNextExpected: oc
    .route({
      method: 'GET',
      path: '/api/Series/next-expected',
      tags: ['Series'],
      summary:
        'Based on the delta times between when chapters are added, for series that are not Completed/Cancelled/Hiatus, forecast the next\ndate when it will be available.',
    })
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
      }),
    )
    .output(NextExpectedChapterDtoSchema),
  postApiSeriesMatch: oc
    .route({
      method: 'POST',
      path: '/api/Series/match',
      tags: ['Series'],
      summary: 'Sends a request to Kavita+ API for all potential matches, sorted by relevance',
    })
    .input(MatchSeriesDtoSchema)
    .output(MatchSeriesResultDtoSchema),
  postApiSeriesUpdateMatch: oc
    .route({
      method: 'POST',
      path: '/api/Series/update-match',
      tags: ['Series'],
      summary: 'This will perform the fix match',
    })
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
        provider: v.optional(MetadataProviderSchema),
        malId: v.optional(
          v.nullable(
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
        ),
        aniListId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        mangabakaId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        mangaBakaEditionId: v.optional(v.nullable(v.string())),
        hardcoverId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        isStandAlone: v.optional(v.boolean()),
        cbrId: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        seriesName: v.optional(v.nullable(v.string())),
        localizedSeriesName: v.optional(v.nullable(v.string())),
        plusMediaFormat: v.optional(PlusMediaFormatSchema),
      }),
    ),
  postApiSeriesDontMatch: oc
    .route({
      method: 'POST',
      path: '/api/Series/dont-match',
      tags: ['Series'],
      summary:
        'When true, will not perform a match and will prevent Kavita from attempting to match/scrobble against this series',
    })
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
        dontMatch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getApiSeriesMatchInfo: oc
    .route({
      method: 'GET',
      path: '/api/Series/match-info',
      tags: ['Series'],
      summary:
        'Returns extra information around an existing match (and series) to display on the Match Screen.',
    })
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
      }),
    )
    .output(MatchSeriesInfoDtoSchema),
  getApiSeriesSeriesWithAnnotations: oc
    .route({
      method: 'GET',
      path: '/api/Series/series-with-annotations',
      tags: ['Series'],
      summary: 'Returns all Series that a user has access to',
    })
    .output(v.array(SeriesDtoSchema)),
  postApiServerClearCache: oc.route({
    method: 'POST',
    path: '/api/Server/clear-cache',
    tags: ['Server'],
    summary: 'Performs an ad-hoc cleanup of Cache',
  }),
  postApiServerCleanupWantToRead: oc.route({
    method: 'POST',
    path: '/api/Server/cleanup-want-to-read',
    tags: ['Server'],
    summary:
      'Performs an ad-hoc cleanup of Want To Read, by removing want to read series for users, where the series are fully read and in Completed publication status.',
  }),
  postApiServerCleanup: oc.route({
    method: 'POST',
    path: '/api/Server/cleanup',
    tags: ['Server'],
    summary: 'Performs the nightly maintenance work on the Server. Can be heavy.',
  }),
  postApiServerBackupDb: oc.route({
    method: 'POST',
    path: '/api/Server/backup-db',
    tags: ['Server'],
    summary: 'Performs an ad-hoc backup of the Database',
  }),
  postApiServerAnalyzeFiles: oc.route({
    method: 'POST',
    path: '/api/Server/analyze-files',
    tags: ['Server'],
    summary: 'This is a one time task that needs to be ran for v0.7 statistics to work',
    deprecated: true,
  }),
  getApiServerServerInfoSlim: oc
    .route({
      method: 'GET',
      path: '/api/Server/server-info-slim',
      tags: ['Server'],
      summary: 'Returns non-sensitive information about the current system',
      description: 'This is just for the UI and is extremely lightweight',
    })
    .output(ServerInfoSlimDtoSchema),
  postApiServerConvertMedia: oc.route({
    method: 'POST',
    path: '/api/Server/convert-media',
    tags: ['Server'],
    summary:
      'Triggers the scheduling of the convert media job. This will convert all media to the target encoding. Only one job will run at a time.',
  }),
  getApiServerLogs: oc.route({
    method: 'GET',
    path: '/api/Server/logs',
    tags: ['Server'],
    summary: 'Downloads all the log files via a zip',
  }),
  postApiServerDebugExport: oc.route({
    method: 'POST',
    path: '/api/Server/debug-export',
    tags: ['Server'],
    summary:
      'Starts building a scrubbed debug export. Admins get `DebugExportReady` with the export id when it is done',
  }),
  getApiServerDebugExportExportId: oc
    .route({
      method: 'GET',
      path: '/api/Server/debug-export/{exportId}',
      tags: ['Server'],
      summary: 'Downloads a finished debug export',
    })
    .input(v.object({ exportId: v.string() })),
  getApiServerCheckForUpdates: oc.route({
    method: 'GET',
    path: '/api/Server/check-for-updates',
    tags: ['Server'],
    summary: 'Checks for updates and pushes an event to the UI',
    description:
      'Some users have websocket issues so this is not always reliable to alert the user',
  }),
  getApiServerCheckUpdate: oc
    .route({
      method: 'GET',
      path: '/api/Server/check-update',
      tags: ['Server'],
      summary:
        'Checks for updates, if no updates that are > current version installed, returns null',
    })
    .input(
      v.object({
        forceRefresh: v.optional(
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
    .output(UpdateNotificationDtoSchema),
  getApiServerCheckOutOfDate: oc
    .route({
      method: 'GET',
      path: '/api/Server/check-out-of-date',
      tags: ['Server'],
      summary: 'Returns how many versions out of date this install is',
    })
    .input(
      v.object({
        stableOnly: v.optional(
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
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  getApiServerChangelog: oc
    .route({
      method: 'GET',
      path: '/api/Server/changelog',
      tags: ['Server'],
      summary: 'Pull the Changelog for Kavita from Github and display',
    })
    .input(
      v.object({
        count: v.optional(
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(UpdateNotificationDtoSchema)),
  getApiServerJobs: oc
    .route({
      method: 'GET',
      path: '/api/Server/jobs',
      tags: ['Server'],
      summary: 'Returns a list of reoccurring jobs. Scheduled ad-hoc jobs will not be returned.',
    })
    .output(v.array(JobDtoSchema)),
  getApiServerActivity: oc
    .route({
      method: 'GET',
      path: '/api/Server/activity',
      tags: ['Server'],
      summary:
        'What is running, delayed and coming up, so a client can rebuild its activity list after a refresh or a server restart',
    })
    .output(ActivitySnapshotDtoSchema),
  getApiServerMediaErrors: oc
    .route({
      method: 'GET',
      path: '/api/Server/media-errors',
      tags: ['Server'],
      summary:
        'Returns a list of issues found during scanning or reading in which files may have corruption or bad metadata (structural metadata)',
    })
    .output(v.array(MediaErrorDtoSchema)),
  postApiServerMediaErrorsDismiss: oc
    .route({
      method: 'POST',
      path: '/api/Server/media-errors/dismiss',
      tags: ['Server'],
      summary: 'Dismiss one or more media error',
    })
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  postApiServerMediaErrorsUndismiss: oc
    .route({
      method: 'POST',
      path: '/api/Server/media-errors/undismiss',
      tags: ['Server'],
      summary: 'Undismiss one or more media error',
    })
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
  getApiServerMediaErrorsForSeries: oc
    .route({
      method: 'GET',
      path: '/api/Server/media-errors-for-series',
      tags: ['Server'],
      summary: 'Get the media errors for a given series',
    })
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
      }),
    )
    .output(v.array(MediaErrorDtoSchema)),
  postApiServerClearMediaAlerts: oc.route({
    method: 'POST',
    path: '/api/Server/clear-media-alerts',
    tags: ['Server'],
    summary: 'Deletes all media errors',
  }),
  postApiServerBustKavitaplusCache: oc.route({
    method: 'POST',
    path: '/api/Server/bust-kavitaplus-cache',
    tags: ['Server'],
    summary: 'Bust Kavita+ Cache',
  }),
  postApiServerSyncThemes: oc.route({
    method: 'POST',
    path: '/api/Server/sync-themes',
    tags: ['Server'],
    summary: 'Runs the Sync Themes task',
  }),
  getApiServerIsTaskRunning: oc
    .route({
      method: 'GET',
      path: '/api/Server/is-task-running',
      tags: ['Server'],
      summary:
        'Returns true if a task is currently running or has been queued. Can be scoped to a queue, default to the default queue',
    })
    .input(v.object({ methodName: v.optional(v.string()), queue: v.optional(v.string()) }))
    .output(v.boolean()),
  getApiSettingsBaseUrl: oc
    .route({
      method: 'GET',
      path: '/api/Settings/base-url',
      tags: ['Settings'],
      summary: 'Returns the base url for this instance (if set)',
    })
    .output(v.string()),
  getApiSettings: oc
    .route({
      method: 'GET',
      path: '/api/Settings',
      tags: ['Settings'],
      summary: 'Returns the server settings',
    })
    .output(ServerSettingDtoSchema),
  postApiSettings: oc
    .route({
      method: 'POST',
      path: '/api/Settings',
      tags: ['Settings'],
      summary: 'Update Server settings',
    })
    .input(ServerSettingDtoSchema)
    .output(ServerSettingDtoSchema),
  postApiSettingsReset: oc
    .route({ method: 'POST', path: '/api/Settings/reset', tags: ['Settings'] })
    .output(ServerSettingDtoSchema),
  postApiSettingsResetIpAddresses: oc
    .route({
      method: 'POST',
      path: '/api/Settings/reset-ip-addresses',
      tags: ['Settings'],
      summary: 'Resets the IP Addresses',
    })
    .output(ServerSettingDtoSchema),
  postApiSettingsResetBaseUrl: oc
    .route({
      method: 'POST',
      path: '/api/Settings/reset-base-url',
      tags: ['Settings'],
      summary: 'Resets the Base url',
    })
    .output(ServerSettingDtoSchema),
  getApiSettingsIsEmailSetup: oc
    .route({
      method: 'GET',
      path: '/api/Settings/is-email-setup',
      tags: ['Settings'],
      summary: 'Is the minimum information setup for Email to work',
    })
    .input(
      v.object({
        forDevice: v.optional(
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
    .output(v.boolean()),
  getApiSettingsTaskFrequencies: oc
    .route({
      method: 'GET',
      path: '/api/Settings/task-frequencies',
      tags: ['Settings'],
      summary:
        'All values allowed for Task Scheduling APIs. A custom cron job is not included. Disabled is not applicable for Cleanup.',
    })
    .output(v.array(v.string())),
  getApiSettingsLibraryTypes: oc
    .route({ method: 'GET', path: '/api/Settings/library-types', tags: ['Settings'] })
    .output(v.array(v.string())),
  getApiSettingsLogLevels: oc
    .route({ method: 'GET', path: '/api/Settings/log-levels', tags: ['Settings'] })
    .output(v.array(v.string())),
  getApiSettingsOpdsEnabled: oc
    .route({ method: 'GET', path: '/api/Settings/opds-enabled', tags: ['Settings'] })
    .output(v.boolean()),
  getApiSettingsKoboEnabled: oc
    .route({ method: 'GET', path: '/api/Settings/kobo-enabled', tags: ['Settings'] })
    .output(v.boolean()),
  getApiSettingsKepubifySupported: oc
    .route({ method: 'GET', path: '/api/Settings/kepubify-supported', tags: ['Settings'] })
    .output(KepubifyStatusDtoSchema),
  postApiSettingsKepubify: oc
    .route({
      method: 'POST',
      path: '/api/Settings/kepubify',
      tags: ['Settings'],
      summary:
        'Saves EnableKepubify and queues the check. Returns Checking, the result comes as a kepubify-checked event',
    })
    .input(UpdateKepubifyDtoSchema)
    .output(KepubifyStatusDtoSchema),
  getApiSettingsIsValidCron: oc
    .route({
      method: 'GET',
      path: '/api/Settings/is-valid-cron',
      tags: ['Settings'],
      summary: "Is the cron expression valid for Kavita's scheduler",
    })
    .input(v.object({ cronExpression: v.optional(v.string()) }))
    .output(v.boolean()),
  postApiSettingsTestEmailUrl: oc
    .route({
      method: 'POST',
      path: '/api/Settings/test-email-url',
      tags: ['Settings'],
      summary: 'Sends a test email to see if email settings are hooked up correctly',
    })
    .output(EmailTestResultDtoSchema),
  getApiSettingsMetadataSettings: oc
    .route({
      method: 'GET',
      path: '/api/Settings/metadata-settings',
      tags: ['Settings'],
      summary: 'Get the metadata settings for Kavita+ users.',
    })
    .output(MetadataSettingsDtoSchema),
  postApiSettingsMetadataSettings: oc
    .route({
      method: 'POST',
      path: '/api/Settings/metadata-settings',
      tags: ['Settings'],
      summary: 'Update the metadata settings for Kavita+ Metadata feature',
    })
    .input(MetadataSettingsDtoSchema)
    .output(MetadataSettingsDtoSchema),
  postApiSettingsRunMetadataMappings: oc
    .route({ method: 'POST', path: '/api/Settings/run-metadata-mappings', tags: ['Settings'] })
    .input(RunMetadataMappingsRequestDtoSchema),
  postApiSettingsImportFieldMappings: oc
    .route({
      method: 'POST',
      path: '/api/Settings/import-field-mappings',
      tags: ['Settings'],
      summary: 'Import field mappings',
    })
    .input(ImportFieldMappingsDtoSchema)
    .output(FieldMappingsImportResultDtoSchema),
  getApiSettingsOidc: oc
    .route({
      method: 'GET',
      path: '/api/Settings/oidc',
      tags: ['Settings'],
      summary: 'Retrieve publicly required configuration regarding Oidc',
    })
    .output(OidcPublicConfigDtoSchema),
  postApiSettingsResetExternalIds: oc.route({
    method: 'POST',
    path: '/api/Settings/reset-external-ids',
    tags: ['Settings'],
  }),
  postApiSettingsIsValidAuthority: oc
    .route({
      method: 'POST',
      path: '/api/Settings/is-valid-authority',
      tags: ['Settings'],
      summary: 'Validate if the given authority is reachable from the server',
    })
    .input(AuthorityValidationDtoSchema)
    .output(AuthorityValidationResultSchema),
  getApiStatsServerStats: oc
    .route({ method: 'GET', path: '/api/Stats/server/stats', tags: ['Stats'] })
    .output(ServerStatisticsDtoSchema),
  getApiStatsServerCountPublicationStatus: oc
    .route({ method: 'GET', path: '/api/Stats/server/count/publication-status', tags: ['Stats'] })
    .output(v.array(PublicationStatusStatCountSchema)),
  getApiStatsServerCountMangaFormat: oc
    .route({ method: 'GET', path: '/api/Stats/server/count/manga-format', tags: ['Stats'] })
    .output(v.array(MangaFormatStatCountSchema)),
  getApiStatsPopularDecades: oc
    .route({ method: 'GET', path: '/api/Stats/popular-decades', tags: ['Stats'] })
    .output(v.array(StatBucketDtoSchema)),
  getApiStatsPopularLibraries: oc
    .route({ method: 'GET', path: '/api/Stats/popular-libraries', tags: ['Stats'] })
    .output(v.array(LibraryDtoStatCountSchema)),
  getApiStatsPopularSeries: oc
    .route({ method: 'GET', path: '/api/Stats/popular-series', tags: ['Stats'] })
    .output(v.array(SeriesDtoStatCountSchema)),
  getApiStatsPopularReadingList: oc
    .route({
      method: 'GET',
      path: '/api/Stats/popular-reading-list',
      tags: ['Stats'],
      summary:
        'Gets the top 5 most popular reading lists. Counts a reading list as active if a user has read at least some',
    })
    .output(v.array(SeriesDtoStatCountSchema)),
  getApiStatsPopularGenres: oc
    .route({ method: 'GET', path: '/api/Stats/popular-genres', tags: ['Stats'] })
    .output(v.array(GenreTagDtoStatCountSchema)),
  getApiStatsPopularTags: oc
    .route({ method: 'GET', path: '/api/Stats/popular-tags', tags: ['Stats'] })
    .output(v.array(TagDtoStatCountSchema)),
  getApiStatsPopularPeople: oc
    .route({ method: 'GET', path: '/api/Stats/popular-people', tags: ['Stats'] })
    .input(v.object({ role: v.optional(PersonRoleSchema) }))
    .output(v.array(PersonDtoStatCountSchema)),
  getApiStatsMostActiveUsers: oc
    .route({
      method: 'GET',
      path: '/api/Stats/most-active-users',
      tags: ['Stats'],
      summary: 'Top 5 most active readers for the given timeframe',
    })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
    .output(v.array(TopReadDtoSchema)),
  getApiStatsServerFileBreakdown: oc
    .route({
      method: 'GET',
      path: '/api/Stats/server/file-breakdown',
      tags: ['Stats'],
      summary: 'A breakdown of different files, their size, and format',
    })
    .output(v.array(FileExtensionBreakdownDtoSchema)),
  getApiStatsServerFileExtension: oc
    .route({
      method: 'GET',
      path: '/api/Stats/server/file-extension',
      tags: ['Stats'],
      summary: 'Generates a csv of all file paths for a given extension',
    })
    .input(v.object({ fileExtension: v.optional(v.string()) })),
  getApiStatsReadingCounts: oc
    .route({
      method: 'GET',
      path: '/api/Stats/reading-counts',
      tags: ['Stats'],
      summary:
        'Returns reading history events for a give or all users, broken up by day, and format',
    })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(v.array(DateTimeStatCountWithFormatSchema)),
  getApiStatsDayBreakdown: oc
    .route({ method: 'GET', path: '/api/Stats/day-breakdown', tags: ['Stats'] })
    .input(
      v.object({
        userId: v.optional(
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(DayOfWeekStatCountSchema)),
  getApiStatsPagesPerYear: oc
    .route({
      method: 'GET',
      path: '/api/Stats/pages-per-year',
      tags: ['Stats'],
      summary: 'Returns a count of pages read per year for a given userId.',
    })
    .input(
      v.object({
        userId: v.optional(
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
    .output(v.array(Int32StatCountSchema)),
  getApiStatsWordsPerYear: oc
    .route({
      method: 'GET',
      path: '/api/Stats/words-per-year',
      tags: ['Stats'],
      summary: 'Returns a count of words read per year for a given userId.',
    })
    .input(
      v.object({
        userId: v.optional(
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
    .output(v.array(Int32StatCountSchema)),
  getApiStatsFilesAddedOverTime: oc
    .route({ method: 'GET', path: '/api/Stats/files-added-over-time', tags: ['Stats'] })
    .output(v.array(DateTimeStatCountWithFormatSchema)),
  getApiStatsDeviceClientType: oc
    .route({
      method: 'GET',
      path: '/api/Stats/device/client-type',
      tags: ['Stats'],
      summary: 'Returns client type breakdown for the current month',
    })
    .output(DeviceClientBreakdownDtoSchema),
  getApiStatsDeviceDeviceType: oc
    .route({
      method: 'GET',
      path: '/api/Stats/device/device-type',
      tags: ['Stats'],
      summary: 'Desktop vs Mobile spread over this month',
    })
    .output(StringStatCountSchema),
  getApiStatsReadingActivity: oc
    .route({ method: 'GET', path: '/api/Stats/reading-activity', tags: ['Stats'] })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
        year: v.optional(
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
    .output(v.record(v.string(), ReadingActivityGraphEntryDtoSchema)),
  getApiStatsReadingPace: oc
    .route({ method: 'GET', path: '/api/Stats/reading-pace', tags: ['Stats'] })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
        year: v.optional(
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
        booksOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ReadingPaceDtoSchema),
  getApiStatsGenreBreakdown: oc
    .route({
      method: 'GET',
      path: '/api/Stats/genre-breakdown',
      tags: ['Stats'],
      summary: 'Returns the top 10 genres that the user likes reading',
    })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(StringBreakDownDtoSchema),
  getApiStatsTagBreakdown: oc
    .route({
      method: 'GET',
      path: '/api/Stats/tag-breakdown',
      tags: ['Stats'],
      summary: 'Returns top 10 tags that user likes reading',
    })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(StringBreakDownDtoSchema),
  getApiStatsPageSpread: oc
    .route({ method: 'GET', path: '/api/Stats/page-spread', tags: ['Stats'] })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(SpreadStatsDtoSchema),
  getApiStatsWordSpread: oc
    .route({ method: 'GET', path: '/api/Stats/word-spread', tags: ['Stats'] })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(SpreadStatsDtoSchema),
  getApiStatsFavoriteAuthors: oc
    .route({ method: 'GET', path: '/api/Stats/favorite-authors', tags: ['Stats'] })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(MostReadAuthorsDtoSchema),
  getApiStatsAvgTimeByHour: oc
    .route({
      method: 'GET',
      path: '/api/Stats/avg-time-by-hour',
      tags: ['Stats'],
      summary: 'Returns the avg time read by hour in the given filter',
    })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(ReadTimeByHourDtoSchema),
  getApiStatsReadsByMonth: oc
    .route({ method: 'GET', path: '/api/Stats/reads-by-month', tags: ['Stats'] })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(v.array(YearMonthGroupingDtoStatCountSchema)),
  getApiStatsTotalReads: oc
    .route({
      method: 'GET',
      path: '/api/Stats/total-reads',
      tags: ['Stats'],
      summary: 'Returns the total amount reads in the given filter',
    })
    .input(
      v.object({
        userId: v.optional(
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
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  getApiStatsUserStats: oc
    .route({ method: 'GET', path: '/api/Stats/user-stats', tags: ['Stats'] })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        userId: v.optional(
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
    .output(ProfileStatBarDtoSchema),
  getApiStatsUserRead: oc
    .route({ method: 'GET', path: '/api/Stats/user-read', tags: ['Stats'] })
    .input(
      v.object({
        userId: v.optional(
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
    .output(UserReadStatisticsSchema),
  getApiStatsReadingHistory: oc
    .route({
      method: 'GET',
      path: '/api/Stats/reading-history',
      tags: ['Stats'],
      summary: "Return a user's reading session history",
    })
    .input(
      v.object({
        StartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        TimeZoneId: v.optional(v.string()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Libraries: v.optional(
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
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
    .output(v.array(ReadingHistoryItemDtoSchema)),
  getApiStatsReadingHistorySeriesSeriesId: oc
    .route({
      method: 'GET',
      path: '/api/Stats/reading-history/series/{seriesId}',
      tags: ['Stats'],
      summary: 'Return the authenticated users reading session history for a given series',
    })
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
        tzId: v.optional(v.string()),
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
    .output(v.array(ReadingHistoryItemDtoSchema)),
  getApiStreamDashboard: oc
    .route({
      method: 'GET',
      path: '/api/Stream/dashboard',
      tags: ['Stream'],
      summary: "Returns the layout of the user's dashboard",
    })
    .input(
      v.object({
        visibleOnly: v.optional(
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
    .output(v.array(DashboardStreamDtoSchema)),
  getApiStreamSidenav: oc
    .route({
      method: 'GET',
      path: '/api/Stream/sidenav',
      tags: ['Stream'],
      summary: "Return's the user's side nav",
    })
    .input(
      v.object({
        visibleOnly: v.optional(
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
    .output(v.array(SideNavStreamDtoSchema)),
  getApiStreamExternalSources: oc
    .route({
      method: 'GET',
      path: '/api/Stream/external-sources',
      tags: ['Stream'],
      summary: "Return's the user's external sources",
    })
    .output(v.array(ExternalSourceDtoSchema)),
  postApiStreamCreateExternalSource: oc
    .route({
      method: 'POST',
      path: '/api/Stream/create-external-source',
      tags: ['Stream'],
      summary: 'Create an external Source',
    })
    .input(ExternalSourceDtoSchema)
    .output(ExternalSourceDtoSchema),
  postApiStreamUpdateExternalSource: oc
    .route({
      method: 'POST',
      path: '/api/Stream/update-external-source',
      tags: ['Stream'],
      summary: 'Updates an existing external source',
    })
    .input(ExternalSourceDtoSchema)
    .output(ExternalSourceDtoSchema),
  postApiStreamExternalSourceExists: oc
    .route({
      method: 'POST',
      path: '/api/Stream/external-source-exists',
      tags: ['Stream'],
      summary: 'Validates the external source by host is unique (for this user)',
    })
    .input(ExternalSourceDtoSchema)
    .output(v.boolean()),
  deleteApiStreamDeleteExternalSource: oc
    .route({
      method: 'DELETE',
      path: '/api/Stream/delete-external-source',
      tags: ['Stream'],
      summary: "Delete's the external source",
    })
    .input(
      v.object({
        externalSourceId: v.optional(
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
    ),
  postApiStreamAddDashboardStream: oc
    .route({
      method: 'POST',
      path: '/api/Stream/add-dashboard-stream',
      tags: ['Stream'],
      summary:
        "Creates a Dashboard Stream from a SmartFilter and adds it to the user's dashboard as visible",
    })
    .input(
      v.object({
        smartFilterId: v.optional(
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
    .output(DashboardStreamDtoSchema),
  postApiStreamUpdateDashboardStream: oc
    .route({
      method: 'POST',
      path: '/api/Stream/update-dashboard-stream',
      tags: ['Stream'],
      summary: 'Updates the visibility of a dashboard stream',
    })
    .input(DashboardStreamDtoSchema),
  postApiStreamUpdateDashboardPosition: oc
    .route({
      method: 'POST',
      path: '/api/Stream/update-dashboard-position',
      tags: ['Stream'],
      summary: 'Updates the position of a dashboard stream',
    })
    .input(UpdateStreamPositionDtoSchema),
  postApiStreamAddSidenavStream: oc
    .route({
      method: 'POST',
      path: '/api/Stream/add-sidenav-stream',
      tags: ['Stream'],
      summary:
        "Creates a SideNav Stream from a SmartFilter and adds it to the user's sidenav as visible",
    })
    .input(
      v.object({
        smartFilterId: v.optional(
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
    .output(SideNavStreamDtoSchema),
  postApiStreamAddSidenavStreamFromExternalSource: oc
    .route({
      method: 'POST',
      path: '/api/Stream/add-sidenav-stream-from-external-source',
      tags: ['Stream'],
      summary:
        "Creates a SideNav Stream from a SmartFilter and adds it to the user's sidenav as visible",
    })
    .input(
      v.object({
        externalSourceId: v.optional(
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
    .output(SideNavStreamDtoSchema),
  postApiStreamUpdateSidenavStream: oc
    .route({
      method: 'POST',
      path: '/api/Stream/update-sidenav-stream',
      tags: ['Stream'],
      summary: 'Updates the visibility of a dashboard stream',
    })
    .input(SideNavStreamDtoSchema),
  postApiStreamUpdateSidenavPosition: oc
    .route({
      method: 'POST',
      path: '/api/Stream/update-sidenav-position',
      tags: ['Stream'],
      summary: 'Updates the position of a dashboard stream',
    })
    .input(UpdateStreamPositionDtoSchema),
  postApiStreamBulkSidenavStreamVisibility: oc
    .route({ method: 'POST', path: '/api/Stream/bulk-sidenav-stream-visibility', tags: ['Stream'] })
    .input(BulkUpdateSideNavStreamVisibilityDtoSchema),
  deleteApiStreamSmartFilterSideNavStream: oc
    .route({
      method: 'DELETE',
      path: '/api/Stream/smart-filter-side-nav-stream',
      tags: ['Stream'],
      summary: "Removes a Smart Filter from a user's SideNav Streams",
    })
    .input(
      v.object({
        sideNavStreamId: v.optional(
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
    ),
  deleteApiStreamSmartFilterDashboardStream: oc
    .route({
      method: 'DELETE',
      path: '/api/Stream/smart-filter-dashboard-stream',
      tags: ['Stream'],
      summary: "Removes a Smart Filter from a user's Dashboard Streams",
    })
    .input(
      v.object({
        dashboardStreamId: v.optional(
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
    ),
  getApiTachiyomiLatestChapter: oc
    .route({
      method: 'GET',
      path: '/api/Tachiyomi/latest-chapter',
      tags: ['Tachiyomi'],
      summary:
        'Given the series Id, this should return the latest chapter that has been fully read.',
    })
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
      }),
    )
    .output(TachiyomiChapterDtoSchema),
  postApiTachiyomiMarkChapterUntilAsRead: oc
    .route({
      method: 'POST',
      path: '/api/Tachiyomi/mark-chapter-until-as-read',
      tags: ['Tachiyomi'],
      summary:
        'Marks every chapter that is sorted below the passed number as Read. This will not mark any specials as read.',
      description:
        'This is built for Tachiyomi and is not expected to be called by any other place',
    })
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
        chapterNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        generateReadingSessions: v.optional(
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
    .output(v.boolean()),
  getApiTheme: oc
    .route({ method: 'GET', path: '/api/Theme', tags: ['Theme'], summary: 'Returns all Themes' })
    .output(v.array(SiteThemeDtoSchema)),
  deleteApiTheme: oc
    .route({
      method: 'DELETE',
      path: '/api/Theme',
      tags: ['Theme'],
      summary: 'Attempts to delete a theme. If already in use by users, will not allow',
    })
    .input(
      v.object({
        themeId: v.optional(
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
    .output(v.array(DownloadableSiteThemeDtoSchema)),
  postApiThemeUpdateDefault: oc
    .route({ method: 'POST', path: '/api/Theme/update-default', tags: ['Theme'] })
    .input(UpdateDefaultThemeDtoSchema),
  getApiThemeDownloadContent: oc
    .route({
      method: 'GET',
      path: '/api/Theme/download-content',
      tags: ['Theme'],
      summary: 'Returns css content to the UI. UI is expected to escape the content',
    })
    .input(
      v.object({
        themeId: v.optional(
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
    .output(v.string()),
  getApiThemeBrowse: oc
    .route({
      method: 'GET',
      path: '/api/Theme/browse',
      tags: ['Theme'],
      summary: 'Browse themes that can be used on this server',
    })
    .output(v.array(DownloadableSiteThemeDtoSchema)),
  postApiThemeDownloadTheme: oc
    .route({
      method: 'POST',
      path: '/api/Theme/download-theme',
      tags: ['Theme'],
      summary: 'Downloads a SiteTheme from upstream',
    })
    .input(DownloadableSiteThemeDtoSchema)
    .output(SiteThemeDtoSchema),
  postApiThemeUploadTheme: oc
    .route({
      method: 'POST',
      path: '/api/Theme/upload-theme',
      tags: ['Theme'],
      summary: 'Uploads a new theme file',
    })
    .output(SiteThemeDtoSchema),
  postApiUploadUploadByUrl: oc
    .route({
      method: 'POST',
      path: '/api/Upload/upload-by-url',
      tags: ['Upload'],
      summary:
        'This stores a file (image) in temp directory for use in a cover image replacement flow.\nThis is automatically cleaned up.',
    })
    .input(UploadUrlDtoSchema)
    .output(v.string()),
  postApiUploadUploadChapterCover: oc
    .route({ method: 'POST', path: '/api/Upload/upload-chapter-cover', tags: ['Upload'] })
    .input(
      v.object({
        chapterId: v.optional(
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
    .output(v.string()),
  postApiUploadUploadVolumeCover: oc
    .route({ method: 'POST', path: '/api/Upload/upload-volume-cover', tags: ['Upload'] })
    .input(
      v.object({
        volumeId: v.optional(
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
    .output(v.string()),
  postApiUploadUploadSeriesCover: oc
    .route({ method: 'POST', path: '/api/Upload/upload-series-cover', tags: ['Upload'] })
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
      }),
    )
    .output(v.string()),
  postApiUploadUploadByFile: oc
    .route({
      method: 'POST',
      path: '/api/Upload/upload-by-file',
      tags: ['Upload'],
      summary:
        'Stages an uploaded image file in the temp directory for use in a cover image replacement flow.\nThis is automatically cleaned up.',
    })
    .output(v.string()),
  postApiUploadSeries: oc
    .route({
      method: 'POST',
      path: '/api/Upload/series',
      tags: ['Upload'],
      summary: 'Replaces series cover image and locks it with a base64 encoded image',
    })
    .input(UploadCoverFileDtoSchema),
  postApiUploadCollection: oc
    .route({
      method: 'POST',
      path: '/api/Upload/collection',
      tags: ['Upload'],
      summary: 'Replaces collection tag cover image and locks it with a base64 encoded image',
    })
    .input(UploadCoverFileDtoSchema),
  postApiUploadReadingList: oc
    .route({
      method: 'POST',
      path: '/api/Upload/reading-list',
      tags: ['Upload'],
      summary: 'Replaces reading list cover image and locks it with a base64 encoded image',
      description:
        'This is the only API that can be called by non-admins, but the authenticated user must have a readinglist permission',
    })
    .input(UploadCoverFileDtoSchema),
  postApiUploadChapter: oc
    .route({
      method: 'POST',
      path: '/api/Upload/chapter',
      tags: ['Upload'],
      summary:
        "Replaces chapter cover image and locks it with a base64 encoded image. This will update the parent volume's cover image.",
    })
    .input(UploadCoverFileDtoSchema),
  postApiUploadVolume: oc
    .route({
      method: 'POST',
      path: '/api/Upload/volume',
      tags: ['Upload'],
      summary: 'Replaces volume cover image and locks it with a base64 encoded image.',
      description: 'This will not update the underlying chapter',
    })
    .input(UploadCoverFileDtoSchema),
  postApiUploadLibrary: oc
    .route({
      method: 'POST',
      path: '/api/Upload/library',
      tags: ['Upload'],
      summary:
        'Replaces library cover image with a base64 encoded image. If empty string passed, will reset to null.',
    })
    .input(UploadCoverFileDtoSchema),
  postApiUploadPerson: oc
    .route({
      method: 'POST',
      path: '/api/Upload/person',
      tags: ['Upload'],
      summary: 'Replaces person tag cover image and locks it with a base64 encoded image',
    })
    .input(UploadCoverFileDtoSchema),
  postApiUploadUser: oc
    .route({
      method: 'POST',
      path: '/api/Upload/user',
      tags: ['Upload'],
      summary: 'Replaces user cover image and locks it with a base64 encoded image',
      description: 'You MUST be the user in question',
    })
    .input(UploadCoverFileDtoSchema),
  deleteApiUsersDeleteUser: oc
    .route({ method: 'DELETE', path: '/api/Users/delete-user', tags: ['Users'] })
    .input(
      v.object({
        userId: v.optional(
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
    ),
  getApiUsers: oc
    .route({
      method: 'GET',
      path: '/api/Users',
      tags: ['Users'],
      summary: 'Returns all users of this server',
    })
    .input(
      v.object({
        includePending: v.optional(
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
    .output(v.array(MemberDtoSchema)),
  getApiUsersProfileInfo: oc
    .route({
      method: 'GET',
      path: '/api/Users/profile-info',
      tags: ['Users'],
      summary: 'Get Information about a given user',
    })
    .input(
      v.object({
        userId: v.optional(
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
    .output(MemberInfoDtoSchema),
  getApiUsersHasProfileShared: oc
    .route({
      method: 'GET',
      path: '/api/Users/has-profile-shared',
      tags: ['Users'],
      summary: 'Does the requested user have their profile sharing on',
    })
    .input(
      v.object({
        userId: v.optional(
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
    .output(v.boolean()),
  getApiUsersHasReadingProgress: oc
    .route({
      method: 'GET',
      path: '/api/Users/has-reading-progress',
      tags: ['Users'],
      summary: 'Is there any reading progress on this library',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(v.boolean()),
  getApiUsersHasLibraryAccess: oc
    .route({
      method: 'GET',
      path: '/api/Users/has-library-access',
      tags: ['Users'],
      summary: 'Does the user have access to this library',
    })
    .input(
      v.object({
        libraryId: v.optional(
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
    .output(v.boolean()),
  postApiUsersUpdatePreferences: oc
    .route({
      method: 'POST',
      path: '/api/Users/update-preferences',
      tags: ['Users'],
      summary: 'Update the user preferences',
      description: 'If the user has ReadOnly role, they will not be able to perform this action',
    })
    .input(UserPreferencesDtoSchema)
    .output(UserPreferencesDtoSchema),
  getApiUsersGetPreferences: oc
    .route({
      method: 'GET',
      path: '/api/Users/get-preferences',
      tags: ['Users'],
      summary: 'Returns the preferences of the user',
    })
    .output(UserPreferencesDtoSchema),
  getApiUsersKoboSyncPoints: oc
    .route({
      method: 'GET',
      path: '/api/Users/kobo-sync-points',
      tags: ['Users'],
      summary: 'Returns all sync points for the currently active user',
    })
    .output(v.array(KoboSyncPointDtoSchema)),
  deleteApiUsersKoboSyncPoint: oc
    .route({
      method: 'DELETE',
      path: '/api/Users/kobo-sync-point',
      tags: ['Users'],
      summary: 'Delete a kobo sync point. By id',
    })
    .input(
      v.object({
        syncPointId: v.optional(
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
    ),
  postApiUsersKoboSyncPointUndoRemoveBooks: oc
    .route({
      method: 'POST',
      path: '/api/Users/kobo-sync-point/undo-remove-books',
      tags: ['Users'],
      summary: 'Undo removal of books for the given sync point',
    })
    .input(UndoKoboRemoveBookDtoSchema),
  getApiUsersNames: oc
    .route({
      method: 'GET',
      path: '/api/Users/names',
      tags: ['Users'],
      summary: 'Returns a list of the user names within the system',
    })
    .output(v.array(v.string())),
  getApiUsersTokens: oc
    .route({
      method: 'GET',
      path: '/api/Users/tokens',
      tags: ['Users'],
      summary:
        'Returns all users with tokens registered and their token information. Does not send the tokens.',
      description: 'Kavita+ only',
    })
    .output(v.array(UserTokenInfoDtoSchema)),
  getApiVolume: oc
    .route({
      method: 'GET',
      path: '/api/Volume',
      tags: ['Volume'],
      summary: 'Returns the appropriate Volume',
    })
    .input(
      v.object({
        volumeId: v.optional(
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
    .output(VolumeDtoSchema),
  deleteApiVolume: oc
    .route({
      method: 'DELETE',
      path: '/api/Volume',
      tags: ['Volume'],
      summary: 'Delete the Volume from the DB',
    })
    .input(
      v.object({
        volumeId: v.optional(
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
    .output(v.boolean()),
  postApiVolumeUpdate: oc
    .route({
      method: 'POST',
      path: '/api/Volume/update',
      tags: ['Volume'],
      summary: 'Updates the information on the Volume',
    })
    .input(UpdateVolumeDtoSchema)
    .output(VolumeDtoSchema),
  postApiVolumeMultiple: oc
    .route({
      method: 'POST',
      path: '/api/Volume/multiple',
      tags: ['Volume'],
      summary: 'Delete multiple Volumes from the DB',
    })
    .input(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    )
    .output(v.boolean()),
  postApiWantToReadV2: oc
    .route({
      method: 'POST',
      path: '/api/want-to-read/v2',
      tags: ['WantToRead'],
      summary:
        "Return all Series that are in the current logged in user's Want to Read list, filtered",
    })
    .input(
      v.object({
        PageNumber: v.optional(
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
        PageSize: v.optional(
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
        userId: v.optional(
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
        id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.nullable(v.string())),
        statements: v.optional(v.nullable(v.array(SeriesFilterStatementDtoSchema))),
        combination: v.optional(FilterCombinationSchema),
        sortOptions: v.optional(SeriesSortOptionDtoSchema),
        entityType: v.optional(FilterEntityTypeSchema),
        limitTo: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(SeriesDtoSchema)),
  getApiWantToRead: oc
    .route({ method: 'GET', path: '/api/want-to-read', tags: ['WantToRead'] })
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
      }),
    )
    .output(v.boolean()),
  postApiWantToReadAddSeries: oc
    .route({
      method: 'POST',
      path: '/api/want-to-read/add-series',
      tags: ['WantToRead'],
      summary:
        "Given a list of Series Ids, add them to the current logged in user's Want To Read list",
    })
    .input(UpdateWantToReadDtoSchema),
  postApiWantToReadRemoveSeries: oc
    .route({
      method: 'POST',
      path: '/api/want-to-read/remove-series',
      tags: ['WantToRead'],
      summary:
        "Given a list of Series Ids, remove them from the current logged in user's Want To Read list",
    })
    .input(UpdateWantToReadDtoSchema),
}
