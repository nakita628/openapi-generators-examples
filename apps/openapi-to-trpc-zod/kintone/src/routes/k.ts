import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppAclGetRightSchema,
  AppAclPutRightSchema,
  AppActionsGetActionSchema,
  AppCustomizeGetFileContentFormSchema,
  AppCustomizeGetUrlContentFormSchema,
  AppFormFieldsGetCalcFieldFormSchema,
  AppFormFieldsGetCategoryFieldFormSchema,
  AppFormFieldsGetDateFieldFormSchema,
  AppFormFieldsGetDatetimeFieldFormSchema,
  AppFormFieldsGetDecimalFieldFormSchema,
  AppFormFieldsGetEditorFieldFormSchema,
  AppFormFieldsGetFileFieldFormSchema,
  AppFormFieldsGetGroupFieldFormSchema,
  AppFormFieldsGetGroupSelectFieldFormSchema,
  AppFormFieldsGetLinkFieldFormSchema,
  AppFormFieldsGetLookupFieldFormSchema,
  AppFormFieldsGetModifiedAtFieldFormSchema,
  AppFormFieldsGetModifierFieldFormSchema,
  AppFormFieldsGetMultipleCheckFieldFormSchema,
  AppFormFieldsGetMultipleLineTextFieldFormSchema,
  AppFormFieldsGetMultipleSelectFieldFormSchema,
  AppFormFieldsGetOrganizationSelectFieldFormSchema,
  AppFormFieldsGetRecordIdFieldFormSchema,
  AppFormFieldsGetReferenceTableFieldFormSchema,
  AppFormFieldsGetSingleCheckFieldFormSchema,
  AppFormFieldsGetSingleLineTextFieldFormSchema,
  AppFormFieldsGetSingleSelectFieldFormSchema,
  AppFormFieldsGetStatusAssigneeFieldFormSchema,
  AppFormFieldsGetStatusFieldFormSchema,
  AppFormFieldsGetTableFormSchema,
  AppFormFieldsGetTimeFieldFormSchema,
  AppFormFieldsGetUserSelectFieldFormSchema,
  AppFormLayoutGetGroupRowSchema,
  AppFormLayoutGetRowSchema,
  AppFormLayoutGetSubtableRowSchema,
  AppNotificationsGeneralGetNotificationSchema,
  AppNotificationsPerRecordGetNotificationSchema,
  AppNotificationsReminderGetNotificationSchema,
  AppPluginsGetPluginFormSchema,
  AppReportsGetReportSchema,
  AppReportsGetReportWithChartModeSchema,
  AppSettingsGetIconFileFormSchema,
  AppSettingsGetIconPresetFormSchema,
  AppSettingsGetNumberPrecisionSchema,
  AppSettingsGetTitleFieldSchema,
  AppStatusGetActionFormSchema,
  AppStatusGetStateFormSchema,
  AppViewsGetBuiltinCalendarViewOutputFormSchema,
  AppViewsGetBuiltinListViewOutputFormSchema,
  AppViewsGetCalendarViewOutputFormSchema,
  AppViewsGetCustomViewOutputFormSchema,
  AppViewsGetListViewOutputFormSchema,
  AppsGetAppWithSpaceIdFormSchema,
  AppsStatisticsGetAppFormSchema,
  BulkRequestPostRecordAssigneesPutOutputFormSchema,
  BulkRequestPostRecordPostOutputFormSchema,
  BulkRequestPostRecordPutOutputFormSchema,
  BulkRequestPostRecordStatusPutOutputFormSchema,
  BulkRequestPostRecordsDeleteOutputFormSchema,
  BulkRequestPostRecordsPostOutputFormSchema,
  BulkRequestPostRecordsPutOutputFormSchema,
  BulkRequestPostRecordsStatusPutOutputFormSchema,
  BulkRequestPostRequestFormSchema,
  FieldAclGetRightSchema,
  FieldAclPutRightSchema,
  FormGetBultinPropertiesSchema,
  FormGetCalcSimplePropertiesSchema,
  FormGetDateSimplePropertiesSchema,
  FormGetDatetimeSimplePropertiesSchema,
  FormGetDecimalSimplePropertiesSchema,
  FormGetEditorSimplePropertiesSchema,
  FormGetFileSimplePropertiesSchema,
  FormGetGroupSelectSimplePropertiesSchema,
  FormGetLabelPropertiesSchema,
  FormGetLayoutPropertiesSchema,
  FormGetLinkSimplePropertiesSchema,
  FormGetLookupSimplePropertiesSchema,
  FormGetMultipleLineTextSimplePropertiesSchema,
  FormGetMultipleSelectSimplePropertiesSchema,
  FormGetOrganizationSelectSimplePropertiesSchema,
  FormGetReferenceTableLayoutPropertiesSchema,
  FormGetSingleLineTextSimplePropertiesSchema,
  FormGetSingleSelectSimplePropertiesSchema,
  FormGetSpacerPropertiesSchema,
  FormGetSubTableLayoutPropertiesSchema,
  FormGetTimeSimplePropertiesSchema,
  FormGetUserSelectSimplePropertiesSchema,
  GuestsPostGuestUserFormSchema,
  PluginAppsGetAppDtoSchema,
  PluginsGetPluginDtoSchema,
  PluginsRequiredGetPluginDtoSchema,
  PreviewAppAclGetRightSchema,
  PreviewAppAclPutRightSchema,
  PreviewAppActionsGetActionSchema,
  PreviewAppActionsPutActionResultSchema,
  PreviewAppActionsPutActionSchema,
  PreviewAppCustomizeGetFileContentFormSchema,
  PreviewAppCustomizeGetUrlContentFormSchema,
  PreviewAppCustomizePutFileContentFormSchema,
  PreviewAppCustomizePutUrlContentFormSchema,
  PreviewAppDeployGetAppFormSchema,
  PreviewAppDeployPostAppFormSchema,
  PreviewAppFormFieldsGetCalcFieldFormSchema,
  PreviewAppFormFieldsGetCategoryFieldFormSchema,
  PreviewAppFormFieldsGetDateFieldFormSchema,
  PreviewAppFormFieldsGetDatetimeFieldFormSchema,
  PreviewAppFormFieldsGetDecimalFieldFormSchema,
  PreviewAppFormFieldsGetEditorFieldFormSchema,
  PreviewAppFormFieldsGetFileFieldFormSchema,
  PreviewAppFormFieldsGetGroupFieldFormSchema,
  PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
  PreviewAppFormFieldsGetLinkFieldFormSchema,
  PreviewAppFormFieldsGetLookupFieldFormSchema,
  PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
  PreviewAppFormFieldsGetModifierFieldFormSchema,
  PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsGetRecordIdFieldFormSchema,
  PreviewAppFormFieldsGetReferenceTableFieldFormSchema,
  PreviewAppFormFieldsGetSingleCheckFieldFormSchema,
  PreviewAppFormFieldsGetSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsGetSingleSelectFieldFormSchema,
  PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsGetStatusFieldFormSchema,
  PreviewAppFormFieldsGetTableFormSchema,
  PreviewAppFormFieldsGetTimeFieldFormSchema,
  PreviewAppFormFieldsGetUserSelectFieldFormSchema,
  PreviewAppFormFieldsPostCalcFieldFormSchema,
  PreviewAppFormFieldsPostCategoryFieldFormSchema,
  PreviewAppFormFieldsPostDateFieldFormSchema,
  PreviewAppFormFieldsPostDatetimeFieldFormSchema,
  PreviewAppFormFieldsPostDecimalFieldFormSchema,
  PreviewAppFormFieldsPostEditorFieldFormSchema,
  PreviewAppFormFieldsPostFileFieldFormSchema,
  PreviewAppFormFieldsPostGroupFieldFormSchema,
  PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
  PreviewAppFormFieldsPostLinkFieldFormSchema,
  PreviewAppFormFieldsPostLookupFieldFormSchema,
  PreviewAppFormFieldsPostModifiedAtFieldFormSchema,
  PreviewAppFormFieldsPostModifierFieldFormSchema,
  PreviewAppFormFieldsPostMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsPostMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsPostRecordIdFieldFormSchema,
  PreviewAppFormFieldsPostReferenceTableFieldFormSchema,
  PreviewAppFormFieldsPostSingleCheckFieldFormSchema,
  PreviewAppFormFieldsPostSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsPostSingleSelectFieldFormSchema,
  PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsPostStatusFieldFormSchema,
  PreviewAppFormFieldsPostTableFormSchema,
  PreviewAppFormFieldsPostTimeFieldFormSchema,
  PreviewAppFormFieldsPostUserSelectFieldFormSchema,
  PreviewAppFormFieldsPutCalcFieldFormSchema,
  PreviewAppFormFieldsPutCategoryFieldFormSchema,
  PreviewAppFormFieldsPutDateFieldFormSchema,
  PreviewAppFormFieldsPutDatetimeFieldFormSchema,
  PreviewAppFormFieldsPutDecimalFieldFormSchema,
  PreviewAppFormFieldsPutEditorFieldFormSchema,
  PreviewAppFormFieldsPutFileFieldFormSchema,
  PreviewAppFormFieldsPutGroupFieldFormSchema,
  PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
  PreviewAppFormFieldsPutLinkFieldFormSchema,
  PreviewAppFormFieldsPutLookupFieldFormSchema,
  PreviewAppFormFieldsPutModifiedAtFieldFormSchema,
  PreviewAppFormFieldsPutModifierFieldFormSchema,
  PreviewAppFormFieldsPutMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsPutMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsPutRecordIdFieldFormSchema,
  PreviewAppFormFieldsPutReferenceTableFieldFormSchema,
  PreviewAppFormFieldsPutSingleCheckFieldFormSchema,
  PreviewAppFormFieldsPutSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsPutSingleSelectFieldFormSchema,
  PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsPutStatusFieldFormSchema,
  PreviewAppFormFieldsPutTableFormSchema,
  PreviewAppFormFieldsPutTimeFieldFormSchema,
  PreviewAppFormFieldsPutUserSelectFieldFormSchema,
  PreviewAppFormLayoutGetGroupRowSchema,
  PreviewAppFormLayoutGetRowSchema,
  PreviewAppFormLayoutGetSubtableRowSchema,
  PreviewAppFormLayoutPutGroupRowSchema,
  PreviewAppFormLayoutPutRowSchema,
  PreviewAppFormLayoutPutSubtableRowSchema,
  PreviewAppNotificationsGeneralGetNotificationSchema,
  PreviewAppNotificationsGeneralPutNotificationSchema,
  PreviewAppNotificationsPerRecordGetNotificationSchema,
  PreviewAppNotificationsPerRecordPutNotificationSchema,
  PreviewAppNotificationsReminderGetNotificationSchema,
  PreviewAppNotificationsReminderPutNotificationSchema,
  PreviewAppPluginsGetPluginFormSchema,
  PreviewAppReportsGetReportSchema,
  PreviewAppReportsGetReportWithChartModeSchema,
  PreviewAppReportsPutReportResultSchema,
  PreviewAppReportsPutReportSchema,
  PreviewAppReportsPutReportWithChartModeSchema,
  PreviewAppSettingsGetIconFileFormSchema,
  PreviewAppSettingsGetIconPresetFormSchema,
  PreviewAppSettingsGetNumberPrecisionSchema,
  PreviewAppSettingsGetTitleFieldSchema,
  PreviewAppSettingsPutIconFileFormSchema,
  PreviewAppSettingsPutIconPresetFormSchema,
  PreviewAppSettingsPutNumberPrecisionSchema,
  PreviewAppSettingsPutTitleFieldSchema,
  PreviewAppStatusGetActionFormSchema,
  PreviewAppStatusGetStateFormSchema,
  PreviewAppStatusPutActionFormSchema,
  PreviewAppStatusPutStateFormSchema,
  PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
  PreviewAppViewsGetBuiltinListViewOutputFormSchema,
  PreviewAppViewsGetCalendarViewOutputFormSchema,
  PreviewAppViewsGetCustomViewOutputFormSchema,
  PreviewAppViewsGetListViewOutputFormSchema,
  PreviewAppViewsPutCalendarViewFormSchema,
  PreviewAppViewsPutCustomViewFormSchema,
  PreviewAppViewsPutListViewFormSchema,
  PreviewAppViewsPutResultSchema,
  PreviewFieldAclGetRightSchema,
  PreviewFieldAclPutRightSchema,
  PreviewFormGetBultinPropertiesSchema,
  PreviewFormGetCalcSimplePropertiesSchema,
  PreviewFormGetDateSimplePropertiesSchema,
  PreviewFormGetDatetimeSimplePropertiesSchema,
  PreviewFormGetDecimalSimplePropertiesSchema,
  PreviewFormGetEditorSimplePropertiesSchema,
  PreviewFormGetFileSimplePropertiesSchema,
  PreviewFormGetGroupSelectSimplePropertiesSchema,
  PreviewFormGetLabelPropertiesSchema,
  PreviewFormGetLayoutPropertiesSchema,
  PreviewFormGetLinkSimplePropertiesSchema,
  PreviewFormGetLookupSimplePropertiesSchema,
  PreviewFormGetMultipleLineTextSimplePropertiesSchema,
  PreviewFormGetMultipleSelectSimplePropertiesSchema,
  PreviewFormGetOrganizationSelectSimplePropertiesSchema,
  PreviewFormGetReferenceTableLayoutPropertiesSchema,
  PreviewFormGetSingleLineTextSimplePropertiesSchema,
  PreviewFormGetSingleSelectSimplePropertiesSchema,
  PreviewFormGetSpacerPropertiesSchema,
  PreviewFormGetSubTableLayoutPropertiesSchema,
  PreviewFormGetTimeSimplePropertiesSchema,
  PreviewFormGetUserSelectSimplePropertiesSchema,
  PreviewRecordAclGetRightSchema,
  PreviewRecordAclPutRightFormSchema,
  RecordAclGetRightSchema,
  RecordAclPutRightFormSchema,
  RecordCommentPostMentionFormSchema,
  RecordCommentsGetCommentOutputFormSchema,
  RecordObjectSchema,
  RecordPutUpdateKeySchema,
  RecordWritableObjectSchema,
  RecordsAclEvaluateGetRightSchema,
  RecordsPutRecordBeanSchema,
  RecordsPutRecordFormSchema,
  RecordsPutUpsertRecordBeanSchema,
  RecordsStatusPutRecordsStatusPutFormRecordSchema,
  RecordsStatusPutRecordsStatusPutOutputFormRecordSchema,
  SearchPostHitSchema,
  SearchPostQueryFormSchema,
  SearchPostScopeFormSchema,
  SpaceGetAttachedAppSchema,
  SpaceMembersGetGroupBeanSchema,
  SpaceMembersGetOrganizationBeanSchema,
  SpaceMembersGetUserBeanSchema,
  SpaceMembersPutMemberFormSchema,
  SpaceThreadCommentPostFileFormSchema,
  SpaceThreadCommentPostMentionFormSchema,
  SpacesStatisticsGetSpaceFormSchema,
  TemplateSpacePostMemberFormSchema,
} from '../components'

const t = initTRPC.create()

export const kRouter = t.router({
  getKGuestGuestSpaceIdV1AppJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        threadId: z.string().nullable(),
        spaceId: z.string().nullable(),
        createdAt: z.iso.datetime({ offset: true }),
        creator: z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }),
        code: z.string(),
        modifiedAt: z.iso.datetime({ offset: true }),
        appId: z.string(),
        modifier: z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }),
        name: z.string(),
        description: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({ rights: z.array(AppAclGetRightSchema), revision: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1AppAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        rights: z
          .array(AppAclPutRightSchema)
          .meta({
            description:
              'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppActionsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        actions: z.record(z.string(), AppActionsGetActionSchema),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppAdminNotesJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z.string(),
      }),
    )
    .output(
      z.object({
        content: z.string(),
        includeInTemplateAndDuplicates: z.boolean().exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppCustomizeJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        desktop: z
          .object({
            css: z
              .array(
                z.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
            js: z
              .array(
                z.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
          })
          .exactOptional(),
        scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
        mobile: z
          .object({
            css: z
              .array(
                z.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
            js: z
              .array(
                z.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
          })
          .exactOptional(),
        revision: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppFormFieldsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        properties: z.record(
          z.string(),
          z.union([
            AppFormFieldsGetCalcFieldFormSchema,
            AppFormFieldsGetCategoryFieldFormSchema,
            AppFormFieldsGetDateFieldFormSchema,
            AppFormFieldsGetDatetimeFieldFormSchema,
            AppFormFieldsGetDecimalFieldFormSchema,
            AppFormFieldsGetEditorFieldFormSchema,
            AppFormFieldsGetFileFieldFormSchema,
            AppFormFieldsGetGroupFieldFormSchema,
            AppFormFieldsGetGroupSelectFieldFormSchema,
            AppFormFieldsGetLinkFieldFormSchema,
            AppFormFieldsGetLookupFieldFormSchema,
            AppFormFieldsGetModifiedAtFieldFormSchema,
            AppFormFieldsGetModifierFieldFormSchema,
            AppFormFieldsGetMultipleCheckFieldFormSchema,
            AppFormFieldsGetMultipleLineTextFieldFormSchema,
            AppFormFieldsGetMultipleSelectFieldFormSchema,
            AppFormFieldsGetOrganizationSelectFieldFormSchema,
            AppFormFieldsGetRecordIdFieldFormSchema,
            AppFormFieldsGetReferenceTableFieldFormSchema,
            AppFormFieldsGetSingleCheckFieldFormSchema,
            AppFormFieldsGetSingleLineTextFieldFormSchema,
            AppFormFieldsGetSingleSelectFieldFormSchema,
            AppFormFieldsGetStatusAssigneeFieldFormSchema,
            AppFormFieldsGetStatusFieldFormSchema,
            AppFormFieldsGetTableFormSchema,
            AppFormFieldsGetTimeFieldFormSchema,
            AppFormFieldsGetUserSelectFieldFormSchema,
          ]),
        ),
        revision: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppFormLayoutJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        layout: z.array(
          z.union([
            AppFormLayoutGetRowSchema,
            AppFormLayoutGetGroupRowSchema,
            AppFormLayoutGetSubtableRowSchema,
          ]),
        ),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1AppMoveJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        space: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsGeneralJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        notifyToCommenter: z.boolean().exactOptional(),
        notifications: z.array(AppNotificationsGeneralGetNotificationSchema),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsPerRecordJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        notifications: z.array(AppNotificationsPerRecordGetNotificationSchema),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsReminderJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        timezone: z.string().nullable().exactOptional(),
        notifications: z.array(AppNotificationsReminderGetNotificationSchema),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppPluginsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
      }),
    )
    .output(
      z.object({
        plugins: z.array(AppPluginsGetPluginFormSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppReportsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z.record(
          z.string(),
          z.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
        ),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppSettingsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        enableComments: z.boolean(),
        titleField: AppSettingsGetTitleFieldSchema,
        icon: z.union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
        description: z.string().max(10000),
        enableThumbnails: z.boolean(),
        enableDuplicateRecord: z.boolean(),
        revision: z.string(),
        enableInlineRecordEditing: z.boolean(),
        enableBulkDeletion: z.boolean(),
        name: z.string().min(1).max(64),
        theme: z.enum([
          'WHITE',
          'CLIPBOARD',
          'BINDER',
          'PENCIL',
          'CLIPS',
          'RED',
          'GREEN',
          'BLUE',
          'YELLOW',
          'BLACK',
        ]),
        numberPrecision: AppSettingsGetNumberPrecisionSchema,
        firstMonthOfFiscalYear: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppStatusJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        enable: z.boolean().exactOptional(),
        actions: z.array(AppStatusGetActionFormSchema).nullable().exactOptional(),
        states: z.record(z.string(), AppStatusGetStateFormSchema).nullable().exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppViewsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        views: z.record(
          z.string(),
          z.union([
            AppViewsGetBuiltinListViewOutputFormSchema,
            AppViewsGetBuiltinCalendarViewOutputFormSchema,
            AppViewsGetListViewOutputFormSchema,
            AppViewsGetCalendarViewOutputFormSchema,
            AppViewsGetCustomViewOutputFormSchema,
          ]),
        ),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        codes: z.array(z.string()).exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().max(64).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        spaceIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ apps: z.array(AppsGetAppWithSpaceIdFormSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppsStatisticsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(z.object({ apps: z.array(AppsStatisticsGetAppFormSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1BulkRequestJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        requests: z
          .array(BulkRequestPostRequestFormSchema)
          .meta({ description: 'An array of requests. The maximum number of requests is 20.' }),
      }),
    )
    .output(
      z.object({
        results: z.array(
          z.union([
            BulkRequestPostRecordPostOutputFormSchema,
            BulkRequestPostRecordPutOutputFormSchema,
            BulkRequestPostRecordStatusPutOutputFormSchema,
            BulkRequestPostRecordAssigneesPutOutputFormSchema,
            BulkRequestPostRecordsDeleteOutputFormSchema,
            BulkRequestPostRecordsPostOutputFormSchema,
            BulkRequestPostRecordsPutOutputFormSchema,
            BulkRequestPostRecordsStatusPutOutputFormSchema,
          ]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1FieldAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({ rights: z.array(FieldAclGetRightSchema), revision: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1FieldAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' })
          .exactOptional(),
        rights: z
          .array(FieldAclPutRightSchema)
          .meta({
            description: 'An array listing data of field permissions. List in order of priority.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1FileJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fileKey: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1FileJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ fileKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1FormJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        properties: z
          .array(
            z.union([
              FormGetLayoutPropertiesSchema,
              FormGetLabelPropertiesSchema,
              FormGetBultinPropertiesSchema,
              FormGetCalcSimplePropertiesSchema,
              FormGetDateSimplePropertiesSchema,
              FormGetDatetimeSimplePropertiesSchema,
              FormGetDecimalSimplePropertiesSchema,
              FormGetEditorSimplePropertiesSchema,
              FormGetFileSimplePropertiesSchema,
              FormGetLinkSimplePropertiesSchema,
              FormGetMultipleLineTextSimplePropertiesSchema,
              FormGetMultipleSelectSimplePropertiesSchema,
              FormGetSingleLineTextSimplePropertiesSchema,
              FormGetSingleSelectSimplePropertiesSchema,
              FormGetTimeSimplePropertiesSchema,
              FormGetUserSelectSimplePropertiesSchema,
              FormGetOrganizationSelectSimplePropertiesSchema,
              FormGetGroupSelectSimplePropertiesSchema,
              FormGetLookupSimplePropertiesSchema,
              FormGetReferenceTableLayoutPropertiesSchema,
              FormGetSubTableLayoutPropertiesSchema,
              FormGetSpacerPropertiesSchema,
            ]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1GuestsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        guests: z
          .array(GuestsPostGuestUserFormSchema)
          .meta({ description: 'A list of Guest user data.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1GuestsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        guests: z
          .array(z.email())
          .meta({
            description:
              'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
          }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fileKey: z
          .string()
          .meta({
            description:
              'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          }),
        id: z.string().meta({ description: 'The ID of the plug-in to be updated.' }),
      }),
    )
    .output(z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fileKey: z
          .string()
          .meta({
            description:
              'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          }),
      }),
    )
    .output(z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z.string().meta({ description: 'The ID of the plug-in.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginAppsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ apps: z.array(PluginAppsGetAppDtoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        ids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ plugins: z.array(PluginsGetPluginDtoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginsRequiredJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(z.object({ plugins: z.array(PluginsRequiredGetPluginDtoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .meta({ description: 'The App name.\nThe maximum length is 64 characters.' }),
        thread: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
          })
          .exactOptional(),
        space: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID of where the App will be created.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ app: z.string().exactOptional(), revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        rights: z.array(PreviewAppAclGetRightSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        rights: z
          .array(PreviewAppAclPutRightSchema)
          .meta({
            description:
              'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppActionsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        actions: z.record(z.string(), PreviewAppActionsGetActionSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppActionsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        actions: z
          .record(z.string(), PreviewAppActionsPutActionSchema)
          .meta({
            description:
              "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        actions: z.record(z.string(), PreviewAppActionsPutActionResultSchema).exactOptional(),
        revision: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppAdminNotesJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z.string(),
      }),
    )
    .output(
      z.object({
        content: z.string().exactOptional(),
        includeInTemplateAndDuplicates: z.boolean().exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppAdminNotesJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        content: z
          .string()
          .max(10000)
          .meta({
            description:
              'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          })
          .exactOptional(),
        includeInTemplateAndDuplicates: z
          .string()
          .meta({
            description:
              'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppCustomizeJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        desktop: z
          .object({
            css: z
              .array(
                z.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
            js: z
              .array(
                z.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
          })
          .exactOptional(),
        scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
        mobile: z
          .object({
            css: z
              .array(
                z.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
            js: z
              .array(
                z.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
          })
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppCustomizeJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        desktop: z
          .object({
            css: z
              .array(
                z.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              )
              .meta({ description: 'An array listing data of CSS files for desktop.' })
              .exactOptional(),
            js: z
              .array(
                z.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              )
              .meta({ description: 'An array listing data of JavaScript files.' })
              .exactOptional(),
          })
          .meta({
            description: 'An object containing data of JavaScript and CSS files for the desktop.',
          })
          .exactOptional(),
        scope: z
          .enum(['ALL', 'ADMIN', 'NONE'])
          .meta({
            description:
              'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
          })
          .exactOptional(),
        mobile: z
          .object({
            css: z
              .array(
                z.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              )
              .meta({ description: 'An array listing data of CSS files for mobile.' })
              .exactOptional(),
            js: z
              .array(
                z.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              )
              .meta({ description: 'An array listing data of JavaScript files.' })
              .exactOptional(),
          })
          .meta({
            description: 'An object containing data of JavaScript and CSS files for the mobile.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppDeployJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        apps: z.array(z.string()),
      }),
    )
    .output(z.object({ apps: z.array(PreviewAppDeployGetAppFormSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppDeployJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        revert: z
          .boolean()
          .meta({
            description:
              'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
          })
          .exactOptional(),
        apps: z
          .array(PreviewAppDeployPostAppFormSchema)
          .meta({
            description:
              'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        properties: z
          .record(
            z.string(),
            z.union([
              PreviewAppFormFieldsGetCalcFieldFormSchema,
              PreviewAppFormFieldsGetCategoryFieldFormSchema,
              PreviewAppFormFieldsGetDateFieldFormSchema,
              PreviewAppFormFieldsGetDatetimeFieldFormSchema,
              PreviewAppFormFieldsGetDecimalFieldFormSchema,
              PreviewAppFormFieldsGetEditorFieldFormSchema,
              PreviewAppFormFieldsGetFileFieldFormSchema,
              PreviewAppFormFieldsGetGroupFieldFormSchema,
              PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
              PreviewAppFormFieldsGetLinkFieldFormSchema,
              PreviewAppFormFieldsGetLookupFieldFormSchema,
              PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
              PreviewAppFormFieldsGetModifierFieldFormSchema,
              PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
              PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
              PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
              PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
              PreviewAppFormFieldsGetRecordIdFieldFormSchema,
              PreviewAppFormFieldsGetReferenceTableFieldFormSchema,
              PreviewAppFormFieldsGetSingleCheckFieldFormSchema,
              PreviewAppFormFieldsGetSingleLineTextFieldFormSchema,
              PreviewAppFormFieldsGetSingleSelectFieldFormSchema,
              PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema,
              PreviewAppFormFieldsGetStatusFieldFormSchema,
              PreviewAppFormFieldsGetTableFormSchema,
              PreviewAppFormFieldsGetTimeFieldFormSchema,
              PreviewAppFormFieldsGetUserSelectFieldFormSchema,
            ]),
          )
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        properties: z
          .record(
            z.string(),
            z
              .union([
                PreviewAppFormFieldsPutCalcFieldFormSchema,
                PreviewAppFormFieldsPutCategoryFieldFormSchema,
                PreviewAppFormFieldsPutDateFieldFormSchema,
                PreviewAppFormFieldsPutDatetimeFieldFormSchema,
                PreviewAppFormFieldsPutDecimalFieldFormSchema,
                PreviewAppFormFieldsPutEditorFieldFormSchema,
                PreviewAppFormFieldsPutFileFieldFormSchema,
                PreviewAppFormFieldsPutGroupFieldFormSchema,
                PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
                PreviewAppFormFieldsPutLinkFieldFormSchema,
                PreviewAppFormFieldsPutLookupFieldFormSchema,
                PreviewAppFormFieldsPutModifiedAtFieldFormSchema,
                PreviewAppFormFieldsPutModifierFieldFormSchema,
                PreviewAppFormFieldsPutMultipleCheckFieldFormSchema,
                PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema,
                PreviewAppFormFieldsPutMultipleSelectFieldFormSchema,
                PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema,
                PreviewAppFormFieldsPutRecordIdFieldFormSchema,
                PreviewAppFormFieldsPutReferenceTableFieldFormSchema,
                PreviewAppFormFieldsPutSingleCheckFieldFormSchema,
                PreviewAppFormFieldsPutSingleLineTextFieldFormSchema,
                PreviewAppFormFieldsPutSingleSelectFieldFormSchema,
                PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema,
                PreviewAppFormFieldsPutStatusFieldFormSchema,
                PreviewAppFormFieldsPutTableFormSchema,
                PreviewAppFormFieldsPutTimeFieldFormSchema,
                PreviewAppFormFieldsPutUserSelectFieldFormSchema,
              ])
              .meta({
                description:
                  'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
              }),
          )
          .meta({ description: 'An object with data of the field settings.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        properties: z
          .record(
            z.string(),
            z
              .union([
                PreviewAppFormFieldsPostCalcFieldFormSchema,
                PreviewAppFormFieldsPostCategoryFieldFormSchema,
                PreviewAppFormFieldsPostDateFieldFormSchema,
                PreviewAppFormFieldsPostDatetimeFieldFormSchema,
                PreviewAppFormFieldsPostDecimalFieldFormSchema,
                PreviewAppFormFieldsPostEditorFieldFormSchema,
                PreviewAppFormFieldsPostFileFieldFormSchema,
                PreviewAppFormFieldsPostGroupFieldFormSchema,
                PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
                PreviewAppFormFieldsPostLinkFieldFormSchema,
                PreviewAppFormFieldsPostLookupFieldFormSchema,
                PreviewAppFormFieldsPostModifiedAtFieldFormSchema,
                PreviewAppFormFieldsPostModifierFieldFormSchema,
                PreviewAppFormFieldsPostMultipleCheckFieldFormSchema,
                PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema,
                PreviewAppFormFieldsPostMultipleSelectFieldFormSchema,
                PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema,
                PreviewAppFormFieldsPostRecordIdFieldFormSchema,
                PreviewAppFormFieldsPostReferenceTableFieldFormSchema,
                PreviewAppFormFieldsPostSingleCheckFieldFormSchema,
                PreviewAppFormFieldsPostSingleLineTextFieldFormSchema,
                PreviewAppFormFieldsPostSingleSelectFieldFormSchema,
                PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema,
                PreviewAppFormFieldsPostStatusFieldFormSchema,
                PreviewAppFormFieldsPostTableFormSchema,
                PreviewAppFormFieldsPostTimeFieldFormSchema,
                PreviewAppFormFieldsPostUserSelectFieldFormSchema,
              ])
              .meta({
                description:
                  'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
              }),
          )
          .meta({ description: 'An object with data of the field settings.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        fields: z
          .array(z.string())
          .meta({
            description:
              'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppFormLayoutJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        layout: z
          .array(
            z.union([
              PreviewAppFormLayoutGetRowSchema,
              PreviewAppFormLayoutGetGroupRowSchema,
              PreviewAppFormLayoutGetSubtableRowSchema,
            ]),
          )
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppFormLayoutJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        layout: z
          .array(
            z.union([
              PreviewAppFormLayoutPutRowSchema,
              PreviewAppFormLayoutPutGroupRowSchema,
              PreviewAppFormLayoutPutSubtableRowSchema,
            ]),
          )
          .meta({ description: 'A list of field layouts for each row.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        notifyToCommenter: z.boolean().exactOptional(),
        notifications: z.array(PreviewAppNotificationsGeneralGetNotificationSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        notifyToCommenter: z
          .boolean()
          .meta({
            description:
              'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
          })
          .exactOptional(),
        notifications: z
          .array(PreviewAppNotificationsGeneralPutNotificationSchema)
          .meta({
            description:
              'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        notifications: z
          .array(PreviewAppNotificationsPerRecordGetNotificationSchema)
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        notifications: z
          .array(PreviewAppNotificationsPerRecordPutNotificationSchema)
          .meta({
            description:
              'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        timezone: z.string().nullable().exactOptional(),
        notifications: z
          .array(PreviewAppNotificationsReminderGetNotificationSchema)
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        timezone: z
          .string()
          .meta({
            description:
              "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
          })
          .exactOptional(),
        notifications: z
          .array(PreviewAppNotificationsReminderPutNotificationSchema)
          .meta({
            description:
              'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppPluginsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
      }),
    )
    .output(
      z.object({
        plugins: z.array(PreviewAppPluginsGetPluginFormSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppPluginsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        ids: z
          .array(z.string())
          .meta({ description: 'The Plug-in IDs that will be added to the App.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppReportsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z
          .record(
            z.string(),
            z.union([
              PreviewAppReportsGetReportSchema,
              PreviewAppReportsGetReportWithChartModeSchema,
            ]),
          )
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppReportsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        reports: z
          .record(
            z.string(),
            z
              .union([
                PreviewAppReportsPutReportSchema,
                PreviewAppReportsPutReportWithChartModeSchema,
              ])
              .meta({
                description:
                  'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
              }),
          )
          .meta({
            description:
              "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z.record(z.string(), PreviewAppReportsPutReportResultSchema).exactOptional(),
        revision: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppSettingsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        enableComments: z.boolean().exactOptional(),
        titleField: PreviewAppSettingsGetTitleFieldSchema.exactOptional(),
        icon: z
          .union([
            PreviewAppSettingsGetIconPresetFormSchema,
            PreviewAppSettingsGetIconFileFormSchema,
          ])
          .exactOptional(),
        description: z.string().max(10000).exactOptional(),
        enableThumbnails: z.boolean().exactOptional(),
        enableDuplicateRecord: z.boolean().exactOptional(),
        revision: z.string().exactOptional(),
        enableInlineRecordEditing: z.boolean().exactOptional(),
        enableBulkDeletion: z.boolean().exactOptional(),
        name: z.string().min(1).max(64).exactOptional(),
        theme: z
          .enum([
            'WHITE',
            'CLIPBOARD',
            'BINDER',
            'PENCIL',
            'CLIPS',
            'RED',
            'GREEN',
            'BLUE',
            'YELLOW',
            'BLACK',
          ])
          .exactOptional(),
        numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema.exactOptional(),
        firstMonthOfFiscalYear: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppSettingsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        enableComments: z
          .string()
          .meta({ description: 'The **Enable comments** setting.' })
          .exactOptional(),
        titleField: PreviewAppSettingsPutTitleFieldSchema.meta({
          description: 'The record title.',
        }).exactOptional(),
        icon: z
          .union([
            PreviewAppSettingsPutIconPresetFormSchema,
            PreviewAppSettingsPutIconFileFormSchema,
          ])
          .meta({ description: 'An object containing information of the App icon.' })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .meta({
            description:
              'The App description. The maximum character limit is 10,000. HTML tags can be used.',
          })
          .exactOptional(),
        enableThumbnails: z
          .string()
          .meta({ description: 'The **Show thumbnails** setting.' })
          .exactOptional(),
        enableDuplicateRecord: z
          .string()
          .meta({ description: 'The **Enable the feature to "duplicate record"** setting.' })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
        enableInlineRecordEditing: z
          .string()
          .meta({ description: 'The **Enable inline record editing** setting.' })
          .exactOptional(),
        enableBulkDeletion: z
          .string()
          .meta({ description: 'The **Enable bulk deletion of records** setting.' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The App name. The maximum character limit is 64.' })
          .exactOptional(),
        theme: z
          .enum([
            'WHITE',
            'CLIPBOARD',
            'BINDER',
            'PENCIL',
            'CLIPS',
            'RED',
            'GREEN',
            'BLUE',
            'YELLOW',
            'BLACK',
          ])
          .meta({
            description:
              'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
          })
          .exactOptional(),
        numberPrecision: PreviewAppSettingsPutNumberPrecisionSchema.meta({
          description:
            'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
        }).exactOptional(),
        firstMonthOfFiscalYear: z
          .string()
          .meta({
            description:
              'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppStatusJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        enable: z.boolean().exactOptional(),
        actions: z.array(PreviewAppStatusGetActionFormSchema).nullable().exactOptional(),
        states: z.record(z.string(), PreviewAppStatusGetStateFormSchema).nullable().exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppStatusJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        enable: z
          .boolean()
          .meta({
            description:
              'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
          })
          .exactOptional(),
        actions: z
          .array(PreviewAppStatusPutActionFormSchema)
          .meta({ description: 'An array containing data of the Actions.' })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
          })
          .exactOptional(),
        states: z
          .record(z.string(), PreviewAppStatusPutStateFormSchema)
          .meta({
            description:
              'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppViewsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        views: z
          .record(
            z.string(),
            z.union([
              PreviewAppViewsGetBuiltinListViewOutputFormSchema,
              PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
              PreviewAppViewsGetListViewOutputFormSchema,
              PreviewAppViewsGetCalendarViewOutputFormSchema,
              PreviewAppViewsGetCustomViewOutputFormSchema,
            ]),
          )
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppViewsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        views: z
          .record(
            z.string(),
            z
              .union([
                PreviewAppViewsPutListViewFormSchema,
                PreviewAppViewsPutCalendarViewFormSchema,
                PreviewAppViewsPutCustomViewFormSchema,
              ])
              .meta({
                description:
                  'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
              }),
          )
          .meta({
            description:
              'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        views: z.record(z.string(), PreviewAppViewsPutResultSchema).exactOptional(),
        revision: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewFieldAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        rights: z.array(PreviewFieldAclGetRightSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewFieldAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' })
          .exactOptional(),
        rights: z
          .array(PreviewFieldAclPutRightSchema)
          .meta({
            description: 'An array listing data of field permissions. List in order of priority.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewFormJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        properties: z
          .array(
            z.union([
              PreviewFormGetLayoutPropertiesSchema,
              PreviewFormGetLabelPropertiesSchema,
              PreviewFormGetBultinPropertiesSchema,
              PreviewFormGetCalcSimplePropertiesSchema,
              PreviewFormGetDateSimplePropertiesSchema,
              PreviewFormGetDatetimeSimplePropertiesSchema,
              PreviewFormGetDecimalSimplePropertiesSchema,
              PreviewFormGetEditorSimplePropertiesSchema,
              PreviewFormGetFileSimplePropertiesSchema,
              PreviewFormGetLinkSimplePropertiesSchema,
              PreviewFormGetMultipleLineTextSimplePropertiesSchema,
              PreviewFormGetMultipleSelectSimplePropertiesSchema,
              PreviewFormGetSingleLineTextSimplePropertiesSchema,
              PreviewFormGetSingleSelectSimplePropertiesSchema,
              PreviewFormGetTimeSimplePropertiesSchema,
              PreviewFormGetUserSelectSimplePropertiesSchema,
              PreviewFormGetOrganizationSelectSimplePropertiesSchema,
              PreviewFormGetGroupSelectSimplePropertiesSchema,
              PreviewFormGetLookupSimplePropertiesSchema,
              PreviewFormGetReferenceTableLayoutPropertiesSchema,
              PreviewFormGetSubTableLayoutPropertiesSchema,
              PreviewFormGetSpacerPropertiesSchema,
            ]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewRecordAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        rights: z.array(PreviewRecordAclGetRightSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewRecordAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' })
          .exactOptional(),
        rights: z
          .array(PreviewRecordAclPutRightFormSchema)
          .meta({
            description: 'An array listing data of record permissions. List in order of priority.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ record: z.record(z.string(), RecordObjectSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        updateKey: RecordPutUpdateKeySchema.meta({
          description:
            'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
        }).exactOptional(),
        record: z
          .record(z.string(), RecordWritableObjectSchema)
          .meta({
            description:
              'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        record: z
          .record(z.string(), RecordWritableObjectSchema)
          .meta({
            description:
              "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
          }),
      }),
    )
    .output(z.object({ id: z.string(), revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({ rights: z.array(RecordAclGetRightSchema), revision: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordAclJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' })
          .exactOptional(),
        rights: z
          .array(RecordAclPutRightFormSchema)
          .meta({
            description: 'An array listing data of record permissions. List in order of priority.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordAssigneesJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        assignees: z
          .array(z.string())
          .meta({
            description:
              'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Record ID.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordCommentJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        record: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Record ID.' }),
        comment: z
          .object({
            mentions: z
              .array(RecordCommentPostMentionFormSchema)
              .meta({ description: 'An array including information to mention other users.' })
              .exactOptional(),
            text: z
              .string()
              .min(1)
              .max(65535)
              .meta({ description: 'The comment text.\nThe maximum length is 65,535 characters.' }),
          })
          .meta({ description: 'An object including comment details.' }),
      }),
    )
    .output(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordCommentJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        record: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Record ID.' }),
        comment: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Comment ID.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordCommentsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        record: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(
      z.object({
        newer: z.boolean(),
        comments: z.array(RecordCommentsGetCommentOutputFormSchema),
        older: z.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordStatusJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        action: z
          .string()
          .meta({
            description:
              'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The record ID.' }),
        assignee: z
          .string()
          .meta({
            description:
              'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        query: z.string().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        totalCount: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        records: z.array(z.record(z.string(), RecordObjectSchema)),
        totalCount: z.string().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        records: z
          .array(RecordsPutRecordFormSchema)
          .meta({
            description:
              'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          }),
        upsert: z
          .boolean()
          .meta({
            description:
              'A mode where adding and updating records can be processed at the same time.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        records: z.xor([
          z.array(RecordsPutRecordBeanSchema),
          z.array(RecordsPutUpsertRecordBeanSchema),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        records: z
          .array(z.record(z.string(), RecordWritableObjectSchema))
          .meta({
            description:
              'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          }),
      }),
    )
    .output(z.object({ ids: z.array(z.string()), revisions: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The app ID.' }),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          }),
        revisions: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsAclEvaluateJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z.array(z.string()),
      }),
    )
    .output(z.object({ rights: z.array(RecordsAclEvaluateGetRightSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z.string(),
      }),
    )
    .output(
      z.object({ next: z.boolean(), records: z.array(z.record(z.string(), RecordObjectSchema)) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
          })
          .exactOptional(),
        fields: z
          .array(z.string())
          .meta({
            description:
              'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.string(), totalCount: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z.string().meta({ description: 'The cursor ID.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordsStatusJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        records: z
          .array(RecordsStatusPutRecordsStatusPutFormRecordSchema)
          .meta({
            description:
              'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          }),
      }),
    )
    .output(
      z.object({
        records: z.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SearchJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        types: z
          .array(
            z.enum([
              'RECORD',
              'RECORD_COMMENT',
              'SPACE',
              'THREAD',
              'THREAD_COMMENT',
              'PEOPLE_COMMENT',
              'MESSAGE_COMMENT',
              'ATTACHMENT',
            ]),
          )
          .meta({
            description:
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          })
          .exactOptional(),
        excludeScopes: z
          .array(SearchPostScopeFormSchema)
          .meta({
            description:
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          })
          .exactOptional(),
        creators: z
          .array(z.string())
          .meta({
            description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
          })
          .exactOptional(),
        includeSynonyms: z
          .boolean()
          .meta({
            description:
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
        query: z
          .array(SearchPostQueryFormSchema)
          .meta({
            description:
              'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          })
          .exactOptional(),
        scopes: z
          .array(SearchPostScopeFormSchema)
          .meta({
            description:
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          })
          .exactOptional(),
        sort: z
          .object({
            by: z
              .enum(['RELEVANCE', 'CREATED_AT'])
              .meta({
                description:
                  'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              })
              .exactOptional(),
            order: z
              .enum(['ASC', 'DESC'])
              .meta({
                description:
                  'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The sort conditions.' })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
          })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        hits: z.array(SearchPostHitSchema).exactOptional(),
        nextPageToken: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        coverKey: z.string().exactOptional(),
        creator: z
          .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
        isGuest: z.boolean().exactOptional(),
        modifier: z
          .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
        memberCount: z.string().exactOptional(),
        attachedApps: z.array(SpaceGetAttachedAppSchema).exactOptional(),
        isPrivate: z.boolean().exactOptional(),
        body: z.string().nullable().exactOptional(),
        showAppList: z.boolean().nullable().exactOptional(),
        coverUrl: z.string().exactOptional(),
        coverType: z.enum(['BLOB', 'PRESET']).exactOptional(),
        fixedMember: z.boolean().exactOptional(),
        permissions: z
          .object({ createApp: z.enum(['EVERYONE', 'ADMIN']).exactOptional() })
          .exactOptional(),
        name: z.string().exactOptional(),
        useMultiThread: z.boolean().exactOptional(),
        showMemberList: z.boolean().nullable().exactOptional(),
        showRelatedLinkList: z.boolean().nullable().exactOptional(),
        id: z.string().exactOptional(),
        showAnnouncement: z.boolean().nullable().exactOptional(),
        showThreadList: z.boolean().nullable().exactOptional(),
        defaultThread: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fixedMember: z
          .boolean()
          .meta({
            description:
              'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
          })
          .exactOptional(),
        permissions: z
          .object({
            createApp: z
              .enum(['EVERYONE', 'ADMIN'])
              .meta({
                description:
                  'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
              })
              .exactOptional(),
          })
          .meta({
            description: "An object containing information of the space's permission settings.",
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(128)
          .meta({ description: 'The new name of the Space.' })
          .exactOptional(),
        useMultiThread: z
          .boolean()
          .meta({
            description:
              'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
          })
          .exactOptional(),
        showMemberList: z
          .boolean()
          .meta({
            description:
              'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
          })
          .exactOptional(),
        showRelatedLinkList: z
          .boolean()
          .meta({
            description:
              'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
        isPrivate: z
          .boolean()
          .meta({
            description:
              'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
          })
          .exactOptional(),
        showAnnouncement: z
          .boolean()
          .meta({
            description:
              'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
          })
          .exactOptional(),
        showThreadList: z
          .boolean()
          .meta({
            description:
              'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
          })
          .exactOptional(),
        showAppList: z
          .boolean()
          .meta({
            description:
              'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceBodyJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
        body: z
          .string()
          .meta({
            description:
              'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceGuestsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        guests: z.array(z.email()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpaceMembersJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.union([
              SpaceMembersGetUserBeanSchema,
              SpaceMembersGetOrganizationBeanSchema,
              SpaceMembersGetGroupBeanSchema,
            ]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceMembersJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        members: z
          .array(SpaceMembersPutMemberFormSchema)
          .meta({
            description:
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceThreadJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          }),
        body: z
          .string()
          .meta({
            description:
              'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SpaceThreadJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description: 'The new name of the Thread.\nMust be between 1 - 128 characters.',
          }),
        space: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
      }),
    )
    .output(z.object({ id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SpaceThreadCommentJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        comment: z
          .object({
            mentions: z
              .array(SpaceThreadCommentPostMentionFormSchema)
              .meta({
                description: 'An array including mentions, that notify other Kintone users.',
              })
              .exactOptional(),
            files: z
              .array(SpaceThreadCommentPostFileFormSchema)
              .meta({
                description:
                  'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
              })
              .exactOptional(),
            text: z
              .string()
              .meta({
                description:
                  'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
              })
              .exactOptional(),
          })
          .meta({ description: 'An object including comment details.' }),
        thread: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Thread ID.' }),
        space: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
      }),
    )
    .output(z.object({ id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpacesStatisticsJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(z.object({ spaces: z.array(SpacesStatisticsGetSpaceFormSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1TemplateSpaceJson: t.procedure
    .input(
      z.object({
        guestSpaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fixedMember: z
          .boolean()
          .meta({
            description:
              'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
        isGuest: z
          .boolean()
          .meta({
            description:
              'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
        members: z
          .array(TemplateSpacePostMemberFormSchema)
          .meta({
            description:
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          })
          .exactOptional(),
        name: z.string().min(1).max(128).meta({ description: 'The new name of the Space.' }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          }),
        isPrivate: z
          .boolean()
          .meta({
            description:
              'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestV1SearchJson: t.procedure
    .input(
      z.object({
        types: z
          .array(
            z.enum([
              'RECORD',
              'RECORD_COMMENT',
              'SPACE',
              'THREAD',
              'THREAD_COMMENT',
              'PEOPLE_COMMENT',
              'MESSAGE_COMMENT',
              'ATTACHMENT',
            ]),
          )
          .meta({
            description:
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          })
          .exactOptional(),
        excludeScopes: z
          .array(SearchPostScopeFormSchema)
          .meta({
            description:
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          })
          .exactOptional(),
        creators: z
          .array(z.string())
          .meta({
            description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
          })
          .exactOptional(),
        includeSynonyms: z
          .boolean()
          .meta({
            description:
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
        query: z
          .array(SearchPostQueryFormSchema)
          .meta({
            description:
              'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          })
          .exactOptional(),
        scopes: z
          .array(SearchPostScopeFormSchema)
          .meta({
            description:
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          })
          .exactOptional(),
        sort: z
          .object({
            by: z
              .enum(['RELEVANCE', 'CREATED_AT'])
              .meta({
                description:
                  'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              })
              .exactOptional(),
            order: z
              .enum(['ASC', 'DESC'])
              .meta({
                description:
                  'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The sort conditions.' })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
          })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        hits: z.array(SearchPostHitSchema).exactOptional(),
        nextPageToken: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        threadId: z.string().nullable(),
        spaceId: z.string().nullable(),
        createdAt: z.iso.datetime({ offset: true }),
        creator: z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }),
        code: z.string(),
        modifiedAt: z.iso.datetime({ offset: true }),
        appId: z.string(),
        modifier: z.object({ code: z.string().exactOptional(), name: z.string().exactOptional() }),
        name: z.string(),
        description: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({ rights: z.array(AppAclGetRightSchema), revision: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1AppAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        rights: z
          .array(AppAclPutRightSchema)
          .meta({
            description:
              'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppActionsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        actions: z.record(z.string(), AppActionsGetActionSchema),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppAdminNotesJson: t.procedure
    .input(z.object({ app: z.string() }))
    .output(
      z.object({
        content: z.string(),
        includeInTemplateAndDuplicates: z.boolean().exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppCustomizeJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        desktop: z
          .object({
            css: z
              .array(
                z.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
            js: z
              .array(
                z.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
          })
          .exactOptional(),
        scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
        mobile: z
          .object({
            css: z
              .array(
                z.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
            js: z
              .array(
                z.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
          })
          .exactOptional(),
        revision: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppFormFieldsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        properties: z.record(
          z.string(),
          z.union([
            AppFormFieldsGetCalcFieldFormSchema,
            AppFormFieldsGetCategoryFieldFormSchema,
            AppFormFieldsGetDateFieldFormSchema,
            AppFormFieldsGetDatetimeFieldFormSchema,
            AppFormFieldsGetDecimalFieldFormSchema,
            AppFormFieldsGetEditorFieldFormSchema,
            AppFormFieldsGetFileFieldFormSchema,
            AppFormFieldsGetGroupFieldFormSchema,
            AppFormFieldsGetGroupSelectFieldFormSchema,
            AppFormFieldsGetLinkFieldFormSchema,
            AppFormFieldsGetLookupFieldFormSchema,
            AppFormFieldsGetModifiedAtFieldFormSchema,
            AppFormFieldsGetModifierFieldFormSchema,
            AppFormFieldsGetMultipleCheckFieldFormSchema,
            AppFormFieldsGetMultipleLineTextFieldFormSchema,
            AppFormFieldsGetMultipleSelectFieldFormSchema,
            AppFormFieldsGetOrganizationSelectFieldFormSchema,
            AppFormFieldsGetRecordIdFieldFormSchema,
            AppFormFieldsGetReferenceTableFieldFormSchema,
            AppFormFieldsGetSingleCheckFieldFormSchema,
            AppFormFieldsGetSingleLineTextFieldFormSchema,
            AppFormFieldsGetSingleSelectFieldFormSchema,
            AppFormFieldsGetStatusAssigneeFieldFormSchema,
            AppFormFieldsGetStatusFieldFormSchema,
            AppFormFieldsGetTableFormSchema,
            AppFormFieldsGetTimeFieldFormSchema,
            AppFormFieldsGetUserSelectFieldFormSchema,
          ]),
        ),
        revision: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppFormLayoutJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        layout: z.array(
          z.union([
            AppFormLayoutGetRowSchema,
            AppFormLayoutGetGroupRowSchema,
            AppFormLayoutGetSubtableRowSchema,
          ]),
        ),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1AppMoveJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        space: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsGeneralJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        notifyToCommenter: z.boolean().exactOptional(),
        notifications: z.array(AppNotificationsGeneralGetNotificationSchema),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsPerRecordJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        notifications: z.array(AppNotificationsPerRecordGetNotificationSchema),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsReminderJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        timezone: z.string().nullable().exactOptional(),
        notifications: z.array(AppNotificationsReminderGetNotificationSchema),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppPluginsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
      }),
    )
    .output(
      z.object({
        plugins: z.array(AppPluginsGetPluginFormSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppReportsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z.record(
          z.string(),
          z.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
        ),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppSettingsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        enableComments: z.boolean(),
        titleField: AppSettingsGetTitleFieldSchema,
        icon: z.union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
        description: z.string().max(10000),
        enableThumbnails: z.boolean(),
        enableDuplicateRecord: z.boolean(),
        revision: z.string(),
        enableInlineRecordEditing: z.boolean(),
        enableBulkDeletion: z.boolean(),
        name: z.string().min(1).max(64),
        theme: z.enum([
          'WHITE',
          'CLIPBOARD',
          'BINDER',
          'PENCIL',
          'CLIPS',
          'RED',
          'GREEN',
          'BLUE',
          'YELLOW',
          'BLACK',
        ]),
        numberPrecision: AppSettingsGetNumberPrecisionSchema,
        firstMonthOfFiscalYear: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppStatusJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        enable: z.boolean().exactOptional(),
        actions: z.array(AppStatusGetActionFormSchema).nullable().exactOptional(),
        states: z.record(z.string(), AppStatusGetStateFormSchema).nullable().exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppViewsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        views: z.record(
          z.string(),
          z.union([
            AppViewsGetBuiltinListViewOutputFormSchema,
            AppViewsGetBuiltinCalendarViewOutputFormSchema,
            AppViewsGetListViewOutputFormSchema,
            AppViewsGetCalendarViewOutputFormSchema,
            AppViewsGetCustomViewOutputFormSchema,
          ]),
        ),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppsJson: t.procedure
    .input(
      z.object({
        codes: z.array(z.string()).exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().max(64).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        spaceIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ apps: z.array(AppsGetAppWithSpaceIdFormSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppsStatisticsJson: t.procedure
    .input(z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }))
    .output(z.object({ apps: z.array(AppsStatisticsGetAppFormSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1BulkRequestJson: t.procedure
    .input(
      z.object({
        requests: z
          .array(BulkRequestPostRequestFormSchema)
          .meta({ description: 'An array of requests. The maximum number of requests is 20.' }),
      }),
    )
    .output(
      z.object({
        results: z.array(
          z.union([
            BulkRequestPostRecordPostOutputFormSchema,
            BulkRequestPostRecordPutOutputFormSchema,
            BulkRequestPostRecordStatusPutOutputFormSchema,
            BulkRequestPostRecordAssigneesPutOutputFormSchema,
            BulkRequestPostRecordsDeleteOutputFormSchema,
            BulkRequestPostRecordsPostOutputFormSchema,
            BulkRequestPostRecordsPutOutputFormSchema,
            BulkRequestPostRecordsStatusPutOutputFormSchema,
          ]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1FieldAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({ rights: z.array(FieldAclGetRightSchema), revision: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1FieldAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' })
          .exactOptional(),
        rights: z
          .array(FieldAclPutRightSchema)
          .meta({
            description: 'An array listing data of field permissions. List in order of priority.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1FileJson: t.procedure.input(z.object({ fileKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKV1FileJson: t.procedure.output(z.object({ fileKey: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKV1FormJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        properties: z
          .array(
            z.union([
              FormGetLayoutPropertiesSchema,
              FormGetLabelPropertiesSchema,
              FormGetBultinPropertiesSchema,
              FormGetCalcSimplePropertiesSchema,
              FormGetDateSimplePropertiesSchema,
              FormGetDatetimeSimplePropertiesSchema,
              FormGetDecimalSimplePropertiesSchema,
              FormGetEditorSimplePropertiesSchema,
              FormGetFileSimplePropertiesSchema,
              FormGetLinkSimplePropertiesSchema,
              FormGetMultipleLineTextSimplePropertiesSchema,
              FormGetMultipleSelectSimplePropertiesSchema,
              FormGetSingleLineTextSimplePropertiesSchema,
              FormGetSingleSelectSimplePropertiesSchema,
              FormGetTimeSimplePropertiesSchema,
              FormGetUserSelectSimplePropertiesSchema,
              FormGetOrganizationSelectSimplePropertiesSchema,
              FormGetGroupSelectSimplePropertiesSchema,
              FormGetLookupSimplePropertiesSchema,
              FormGetReferenceTableLayoutPropertiesSchema,
              FormGetSubTableLayoutPropertiesSchema,
              FormGetSpacerPropertiesSchema,
            ]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1GuestsJson: t.procedure
    .input(
      z.object({
        guests: z
          .array(GuestsPostGuestUserFormSchema)
          .meta({ description: 'A list of Guest user data.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1GuestsJson: t.procedure
    .input(
      z.object({
        guests: z
          .array(z.email())
          .meta({
            description:
              'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
          }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PluginJson: t.procedure
    .input(
      z.object({
        fileKey: z
          .string()
          .meta({
            description:
              'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          }),
        id: z.string().meta({ description: 'The ID of the plug-in to be updated.' }),
      }),
    )
    .output(z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PluginJson: t.procedure
    .input(
      z.object({
        fileKey: z
          .string()
          .meta({
            description:
              'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          }),
      }),
    )
    .output(z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1PluginJson: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The ID of the plug-in.' }) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginAppsJson: t.procedure
    .input(
      z.object({
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ apps: z.array(PluginAppsGetAppDtoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginsJson: t.procedure
    .input(
      z.object({
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        ids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ plugins: z.array(PluginsGetPluginDtoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginsRequiredJson: t.procedure
    .input(z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }))
    .output(z.object({ plugins: z.array(PluginsRequiredGetPluginDtoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppJson: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'The App name.\nThe maximum length is 64 characters.' }),
        thread: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
          })
          .exactOptional(),
        space: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID of where the App will be created.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ app: z.string().exactOptional(), revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        rights: z.array(PreviewAppAclGetRightSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        rights: z
          .array(PreviewAppAclPutRightSchema)
          .meta({
            description:
              'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppActionsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        actions: z.record(z.string(), PreviewAppActionsGetActionSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppActionsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        actions: z
          .record(z.string(), PreviewAppActionsPutActionSchema)
          .meta({
            description:
              "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        actions: z.record(z.string(), PreviewAppActionsPutActionResultSchema).exactOptional(),
        revision: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppAdminNotesJson: t.procedure
    .input(z.object({ app: z.string() }))
    .output(
      z.object({
        content: z.string().exactOptional(),
        includeInTemplateAndDuplicates: z.boolean().exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppAdminNotesJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        content: z
          .string()
          .max(10000)
          .meta({
            description:
              'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          })
          .exactOptional(),
        includeInTemplateAndDuplicates: z
          .string()
          .meta({
            description:
              'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppCustomizeJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        desktop: z
          .object({
            css: z
              .array(
                z.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
            js: z
              .array(
                z.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
          })
          .exactOptional(),
        scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
        mobile: z
          .object({
            css: z
              .array(
                z.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
            js: z
              .array(
                z.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              )
              .exactOptional(),
          })
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppCustomizeJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        desktop: z
          .object({
            css: z
              .array(
                z.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              )
              .meta({ description: 'An array listing data of CSS files for desktop.' })
              .exactOptional(),
            js: z
              .array(
                z.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              )
              .meta({ description: 'An array listing data of JavaScript files.' })
              .exactOptional(),
          })
          .meta({
            description: 'An object containing data of JavaScript and CSS files for the desktop.',
          })
          .exactOptional(),
        scope: z
          .enum(['ALL', 'ADMIN', 'NONE'])
          .meta({
            description:
              'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
          })
          .exactOptional(),
        mobile: z
          .object({
            css: z
              .array(
                z.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              )
              .meta({ description: 'An array listing data of CSS files for mobile.' })
              .exactOptional(),
            js: z
              .array(
                z.union([
                  PreviewAppCustomizePutUrlContentFormSchema,
                  PreviewAppCustomizePutFileContentFormSchema,
                ]),
              )
              .meta({ description: 'An array listing data of JavaScript files.' })
              .exactOptional(),
          })
          .meta({
            description: 'An object containing data of JavaScript and CSS files for the mobile.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppDeployJson: t.procedure
    .input(z.object({ apps: z.array(z.string()) }))
    .output(z.object({ apps: z.array(PreviewAppDeployGetAppFormSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppDeployJson: t.procedure
    .input(
      z.object({
        revert: z
          .boolean()
          .meta({
            description:
              'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
          })
          .exactOptional(),
        apps: z
          .array(PreviewAppDeployPostAppFormSchema)
          .meta({
            description:
              'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        properties: z
          .record(
            z.string(),
            z.union([
              PreviewAppFormFieldsGetCalcFieldFormSchema,
              PreviewAppFormFieldsGetCategoryFieldFormSchema,
              PreviewAppFormFieldsGetDateFieldFormSchema,
              PreviewAppFormFieldsGetDatetimeFieldFormSchema,
              PreviewAppFormFieldsGetDecimalFieldFormSchema,
              PreviewAppFormFieldsGetEditorFieldFormSchema,
              PreviewAppFormFieldsGetFileFieldFormSchema,
              PreviewAppFormFieldsGetGroupFieldFormSchema,
              PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
              PreviewAppFormFieldsGetLinkFieldFormSchema,
              PreviewAppFormFieldsGetLookupFieldFormSchema,
              PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
              PreviewAppFormFieldsGetModifierFieldFormSchema,
              PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
              PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
              PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
              PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
              PreviewAppFormFieldsGetRecordIdFieldFormSchema,
              PreviewAppFormFieldsGetReferenceTableFieldFormSchema,
              PreviewAppFormFieldsGetSingleCheckFieldFormSchema,
              PreviewAppFormFieldsGetSingleLineTextFieldFormSchema,
              PreviewAppFormFieldsGetSingleSelectFieldFormSchema,
              PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema,
              PreviewAppFormFieldsGetStatusFieldFormSchema,
              PreviewAppFormFieldsGetTableFormSchema,
              PreviewAppFormFieldsGetTimeFieldFormSchema,
              PreviewAppFormFieldsGetUserSelectFieldFormSchema,
            ]),
          )
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        properties: z
          .record(
            z.string(),
            z
              .union([
                PreviewAppFormFieldsPutCalcFieldFormSchema,
                PreviewAppFormFieldsPutCategoryFieldFormSchema,
                PreviewAppFormFieldsPutDateFieldFormSchema,
                PreviewAppFormFieldsPutDatetimeFieldFormSchema,
                PreviewAppFormFieldsPutDecimalFieldFormSchema,
                PreviewAppFormFieldsPutEditorFieldFormSchema,
                PreviewAppFormFieldsPutFileFieldFormSchema,
                PreviewAppFormFieldsPutGroupFieldFormSchema,
                PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
                PreviewAppFormFieldsPutLinkFieldFormSchema,
                PreviewAppFormFieldsPutLookupFieldFormSchema,
                PreviewAppFormFieldsPutModifiedAtFieldFormSchema,
                PreviewAppFormFieldsPutModifierFieldFormSchema,
                PreviewAppFormFieldsPutMultipleCheckFieldFormSchema,
                PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema,
                PreviewAppFormFieldsPutMultipleSelectFieldFormSchema,
                PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema,
                PreviewAppFormFieldsPutRecordIdFieldFormSchema,
                PreviewAppFormFieldsPutReferenceTableFieldFormSchema,
                PreviewAppFormFieldsPutSingleCheckFieldFormSchema,
                PreviewAppFormFieldsPutSingleLineTextFieldFormSchema,
                PreviewAppFormFieldsPutSingleSelectFieldFormSchema,
                PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema,
                PreviewAppFormFieldsPutStatusFieldFormSchema,
                PreviewAppFormFieldsPutTableFormSchema,
                PreviewAppFormFieldsPutTimeFieldFormSchema,
                PreviewAppFormFieldsPutUserSelectFieldFormSchema,
              ])
              .meta({
                description:
                  'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
              }),
          )
          .meta({ description: 'An object with data of the field settings.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        properties: z
          .record(
            z.string(),
            z
              .union([
                PreviewAppFormFieldsPostCalcFieldFormSchema,
                PreviewAppFormFieldsPostCategoryFieldFormSchema,
                PreviewAppFormFieldsPostDateFieldFormSchema,
                PreviewAppFormFieldsPostDatetimeFieldFormSchema,
                PreviewAppFormFieldsPostDecimalFieldFormSchema,
                PreviewAppFormFieldsPostEditorFieldFormSchema,
                PreviewAppFormFieldsPostFileFieldFormSchema,
                PreviewAppFormFieldsPostGroupFieldFormSchema,
                PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
                PreviewAppFormFieldsPostLinkFieldFormSchema,
                PreviewAppFormFieldsPostLookupFieldFormSchema,
                PreviewAppFormFieldsPostModifiedAtFieldFormSchema,
                PreviewAppFormFieldsPostModifierFieldFormSchema,
                PreviewAppFormFieldsPostMultipleCheckFieldFormSchema,
                PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema,
                PreviewAppFormFieldsPostMultipleSelectFieldFormSchema,
                PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema,
                PreviewAppFormFieldsPostRecordIdFieldFormSchema,
                PreviewAppFormFieldsPostReferenceTableFieldFormSchema,
                PreviewAppFormFieldsPostSingleCheckFieldFormSchema,
                PreviewAppFormFieldsPostSingleLineTextFieldFormSchema,
                PreviewAppFormFieldsPostSingleSelectFieldFormSchema,
                PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema,
                PreviewAppFormFieldsPostStatusFieldFormSchema,
                PreviewAppFormFieldsPostTableFormSchema,
                PreviewAppFormFieldsPostTimeFieldFormSchema,
                PreviewAppFormFieldsPostUserSelectFieldFormSchema,
              ])
              .meta({
                description:
                  'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
              }),
          )
          .meta({ description: 'An object with data of the field settings.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        fields: z
          .array(z.string())
          .meta({
            description:
              'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppFormLayoutJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        layout: z
          .array(
            z.union([
              PreviewAppFormLayoutGetRowSchema,
              PreviewAppFormLayoutGetGroupRowSchema,
              PreviewAppFormLayoutGetSubtableRowSchema,
            ]),
          )
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppFormLayoutJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        layout: z
          .array(
            z.union([
              PreviewAppFormLayoutPutRowSchema,
              PreviewAppFormLayoutPutGroupRowSchema,
              PreviewAppFormLayoutPutSubtableRowSchema,
            ]),
          )
          .meta({ description: 'A list of field layouts for each row.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        notifyToCommenter: z.boolean().exactOptional(),
        notifications: z.array(PreviewAppNotificationsGeneralGetNotificationSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        notifyToCommenter: z
          .boolean()
          .meta({
            description:
              'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
          })
          .exactOptional(),
        notifications: z
          .array(PreviewAppNotificationsGeneralPutNotificationSchema)
          .meta({
            description:
              'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        notifications: z
          .array(PreviewAppNotificationsPerRecordGetNotificationSchema)
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        notifications: z
          .array(PreviewAppNotificationsPerRecordPutNotificationSchema)
          .meta({
            description:
              'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        timezone: z.string().nullable().exactOptional(),
        notifications: z
          .array(PreviewAppNotificationsReminderGetNotificationSchema)
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        timezone: z
          .string()
          .meta({
            description:
              "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
          })
          .exactOptional(),
        notifications: z
          .array(PreviewAppNotificationsReminderPutNotificationSchema)
          .meta({
            description:
              'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppPluginsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
      }),
    )
    .output(
      z.object({
        plugins: z.array(PreviewAppPluginsGetPluginFormSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppPluginsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        ids: z
          .array(z.string())
          .meta({ description: 'The Plug-in IDs that will be added to the App.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppReportsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z
          .record(
            z.string(),
            z.union([
              PreviewAppReportsGetReportSchema,
              PreviewAppReportsGetReportWithChartModeSchema,
            ]),
          )
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppReportsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        reports: z
          .record(
            z.string(),
            z
              .union([
                PreviewAppReportsPutReportSchema,
                PreviewAppReportsPutReportWithChartModeSchema,
              ])
              .meta({
                description:
                  'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
              }),
          )
          .meta({
            description:
              "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z.record(z.string(), PreviewAppReportsPutReportResultSchema).exactOptional(),
        revision: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppSettingsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        enableComments: z.boolean().exactOptional(),
        titleField: PreviewAppSettingsGetTitleFieldSchema.exactOptional(),
        icon: z
          .union([
            PreviewAppSettingsGetIconPresetFormSchema,
            PreviewAppSettingsGetIconFileFormSchema,
          ])
          .exactOptional(),
        description: z.string().max(10000).exactOptional(),
        enableThumbnails: z.boolean().exactOptional(),
        enableDuplicateRecord: z.boolean().exactOptional(),
        revision: z.string().exactOptional(),
        enableInlineRecordEditing: z.boolean().exactOptional(),
        enableBulkDeletion: z.boolean().exactOptional(),
        name: z.string().min(1).max(64).exactOptional(),
        theme: z
          .enum([
            'WHITE',
            'CLIPBOARD',
            'BINDER',
            'PENCIL',
            'CLIPS',
            'RED',
            'GREEN',
            'BLUE',
            'YELLOW',
            'BLACK',
          ])
          .exactOptional(),
        numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema.exactOptional(),
        firstMonthOfFiscalYear: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppSettingsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        enableComments: z
          .string()
          .meta({ description: 'The **Enable comments** setting.' })
          .exactOptional(),
        titleField: PreviewAppSettingsPutTitleFieldSchema.meta({
          description: 'The record title.',
        }).exactOptional(),
        icon: z
          .union([
            PreviewAppSettingsPutIconPresetFormSchema,
            PreviewAppSettingsPutIconFileFormSchema,
          ])
          .meta({ description: 'An object containing information of the App icon.' })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .meta({
            description:
              'The App description. The maximum character limit is 10,000. HTML tags can be used.',
          })
          .exactOptional(),
        enableThumbnails: z
          .string()
          .meta({ description: 'The **Show thumbnails** setting.' })
          .exactOptional(),
        enableDuplicateRecord: z
          .string()
          .meta({ description: 'The **Enable the feature to "duplicate record"** setting.' })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
        enableInlineRecordEditing: z
          .string()
          .meta({ description: 'The **Enable inline record editing** setting.' })
          .exactOptional(),
        enableBulkDeletion: z
          .string()
          .meta({ description: 'The **Enable bulk deletion of records** setting.' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The App name. The maximum character limit is 64.' })
          .exactOptional(),
        theme: z
          .enum([
            'WHITE',
            'CLIPBOARD',
            'BINDER',
            'PENCIL',
            'CLIPS',
            'RED',
            'GREEN',
            'BLUE',
            'YELLOW',
            'BLACK',
          ])
          .meta({
            description:
              'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
          })
          .exactOptional(),
        numberPrecision: PreviewAppSettingsPutNumberPrecisionSchema.meta({
          description:
            'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
        }).exactOptional(),
        firstMonthOfFiscalYear: z
          .string()
          .meta({
            description:
              'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppStatusJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        enable: z.boolean().exactOptional(),
        actions: z.array(PreviewAppStatusGetActionFormSchema).nullable().exactOptional(),
        states: z.record(z.string(), PreviewAppStatusGetStateFormSchema).nullable().exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppStatusJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        enable: z
          .boolean()
          .meta({
            description:
              'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
          })
          .exactOptional(),
        actions: z
          .array(PreviewAppStatusPutActionFormSchema)
          .meta({ description: 'An array containing data of the Actions.' })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
          })
          .exactOptional(),
        states: z
          .record(z.string(), PreviewAppStatusPutStateFormSchema)
          .meta({
            description:
              'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppViewsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        views: z
          .record(
            z.string(),
            z.union([
              PreviewAppViewsGetBuiltinListViewOutputFormSchema,
              PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
              PreviewAppViewsGetListViewOutputFormSchema,
              PreviewAppViewsGetCalendarViewOutputFormSchema,
              PreviewAppViewsGetCustomViewOutputFormSchema,
            ]),
          )
          .exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppViewsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        views: z
          .record(
            z.string(),
            z
              .union([
                PreviewAppViewsPutListViewFormSchema,
                PreviewAppViewsPutCalendarViewFormSchema,
                PreviewAppViewsPutCustomViewFormSchema,
              ])
              .meta({
                description:
                  'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
              }),
          )
          .meta({
            description:
              'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
          }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        views: z.record(z.string(), PreviewAppViewsPutResultSchema).exactOptional(),
        revision: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewFieldAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        rights: z.array(PreviewFieldAclGetRightSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewFieldAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' })
          .exactOptional(),
        rights: z
          .array(PreviewFieldAclPutRightSchema)
          .meta({
            description: 'An array listing data of field permissions. List in order of priority.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewFormJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        properties: z
          .array(
            z.union([
              PreviewFormGetLayoutPropertiesSchema,
              PreviewFormGetLabelPropertiesSchema,
              PreviewFormGetBultinPropertiesSchema,
              PreviewFormGetCalcSimplePropertiesSchema,
              PreviewFormGetDateSimplePropertiesSchema,
              PreviewFormGetDatetimeSimplePropertiesSchema,
              PreviewFormGetDecimalSimplePropertiesSchema,
              PreviewFormGetEditorSimplePropertiesSchema,
              PreviewFormGetFileSimplePropertiesSchema,
              PreviewFormGetLinkSimplePropertiesSchema,
              PreviewFormGetMultipleLineTextSimplePropertiesSchema,
              PreviewFormGetMultipleSelectSimplePropertiesSchema,
              PreviewFormGetSingleLineTextSimplePropertiesSchema,
              PreviewFormGetSingleSelectSimplePropertiesSchema,
              PreviewFormGetTimeSimplePropertiesSchema,
              PreviewFormGetUserSelectSimplePropertiesSchema,
              PreviewFormGetOrganizationSelectSimplePropertiesSchema,
              PreviewFormGetGroupSelectSimplePropertiesSchema,
              PreviewFormGetLookupSimplePropertiesSchema,
              PreviewFormGetReferenceTableLayoutPropertiesSchema,
              PreviewFormGetSubTableLayoutPropertiesSchema,
              PreviewFormGetSpacerPropertiesSchema,
            ]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewRecordAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({
        rights: z.array(PreviewRecordAclGetRightSchema).exactOptional(),
        revision: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewRecordAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' })
          .exactOptional(),
        rights: z
          .array(PreviewRecordAclPutRightFormSchema)
          .meta({
            description: 'An array listing data of record permissions. List in order of priority.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ record: z.record(z.string(), RecordObjectSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        updateKey: RecordPutUpdateKeySchema.meta({
          description:
            'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
        }).exactOptional(),
        record: z
          .record(z.string(), RecordWritableObjectSchema)
          .meta({
            description:
              'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        record: z
          .record(z.string(), RecordWritableObjectSchema)
          .meta({
            description:
              "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
          }),
      }),
    )
    .output(z.object({ id: z.string(), revision: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
      }),
    )
    .output(
      z.object({ rights: z.array(RecordAclGetRightSchema), revision: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordAclJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' })
          .exactOptional(),
        rights: z
          .array(RecordAclPutRightFormSchema)
          .meta({
            description: 'An array listing data of record permissions. List in order of priority.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordAssigneesJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        assignees: z
          .array(z.string())
          .meta({
            description:
              'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Record ID.' }),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordAsyncTokenJson: t.procedure
    .input(z.object({ app: z.string() }))
    .output(
      z.object({
        expiresIn: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordCommentJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        record: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Record ID.' }),
        comment: z
          .object({
            mentions: z
              .array(RecordCommentPostMentionFormSchema)
              .meta({ description: 'An array including information to mention other users.' })
              .exactOptional(),
            text: z
              .string()
              .min(1)
              .max(65535)
              .meta({ description: 'The comment text.\nThe maximum length is 65,535 characters.' }),
          })
          .meta({ description: 'An object including comment details.' }),
      }),
    )
    .output(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordCommentJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        record: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Record ID.' }),
        comment: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Comment ID.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordCommentsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        record: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(
      z.object({
        newer: z.boolean(),
        comments: z.array(RecordCommentsGetCommentOutputFormSchema),
        older: z.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordStatusJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        action: z
          .string()
          .meta({
            description:
              'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
          }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The record ID.' }),
        assignee: z
          .string()
          .meta({
            description:
              'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
          })
          .exactOptional(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ revision: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        query: z.string().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        totalCount: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        records: z.array(z.record(z.string(), RecordObjectSchema)),
        totalCount: z.string().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        records: z
          .array(RecordsPutRecordFormSchema)
          .meta({
            description:
              'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          }),
        upsert: z
          .boolean()
          .meta({
            description:
              'A mode where adding and updating records can be processed at the same time.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        records: z.xor([
          z.array(RecordsPutRecordBeanSchema),
          z.array(RecordsPutUpsertRecordBeanSchema),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        records: z
          .array(z.record(z.string(), RecordWritableObjectSchema))
          .meta({
            description:
              'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          }),
      }),
    )
    .output(z.object({ ids: z.array(z.string()), revisions: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordsJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The app ID.' }),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          }),
        revisions: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsAclEvaluateJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z.array(z.string()),
      }),
    )
    .output(z.object({ rights: z.array(RecordsAclEvaluateGetRightSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsCursorJson: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({ next: z.boolean(), records: z.array(z.record(z.string(), RecordObjectSchema)) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordsCursorJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
          })
          .exactOptional(),
        fields: z
          .array(z.string())
          .meta({
            description:
              'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.string(), totalCount: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordsCursorJson: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The cursor ID.' }) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordsStatusJson: t.procedure
    .input(
      z.object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The App ID.' }),
        records: z
          .array(RecordsStatusPutRecordsStatusPutFormRecordSchema)
          .meta({
            description:
              'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          }),
      }),
    )
    .output(
      z.object({
        records: z.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SearchJson: t.procedure
    .input(
      z.object({
        types: z
          .array(
            z.enum([
              'RECORD',
              'RECORD_COMMENT',
              'SPACE',
              'THREAD',
              'THREAD_COMMENT',
              'PEOPLE_COMMENT',
              'MESSAGE_COMMENT',
              'ATTACHMENT',
            ]),
          )
          .meta({
            description:
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          })
          .exactOptional(),
        excludeScopes: z
          .array(SearchPostScopeFormSchema)
          .meta({
            description:
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          })
          .exactOptional(),
        creators: z
          .array(z.string())
          .meta({
            description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
          })
          .exactOptional(),
        includeSynonyms: z
          .boolean()
          .meta({
            description:
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
        query: z
          .array(SearchPostQueryFormSchema)
          .meta({
            description:
              'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          })
          .exactOptional(),
        scopes: z
          .array(SearchPostScopeFormSchema)
          .meta({
            description:
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          })
          .exactOptional(),
        sort: z
          .object({
            by: z
              .enum(['RELEVANCE', 'CREATED_AT'])
              .meta({
                description:
                  'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              })
              .exactOptional(),
            order: z
              .enum(['ASC', 'DESC'])
              .meta({
                description:
                  'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The sort conditions.' })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
          })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        hits: z.array(SearchPostHitSchema).exactOptional(),
        nextPageToken: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpaceJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        coverKey: z.string().exactOptional(),
        creator: z
          .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
        isGuest: z.boolean().exactOptional(),
        modifier: z
          .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
        memberCount: z.string().exactOptional(),
        attachedApps: z.array(SpaceGetAttachedAppSchema).exactOptional(),
        isPrivate: z.boolean().exactOptional(),
        body: z.string().nullable().exactOptional(),
        showAppList: z.boolean().nullable().exactOptional(),
        coverUrl: z.string().exactOptional(),
        coverType: z.enum(['BLOB', 'PRESET']).exactOptional(),
        fixedMember: z.boolean().exactOptional(),
        permissions: z
          .object({ createApp: z.enum(['EVERYONE', 'ADMIN']).exactOptional() })
          .exactOptional(),
        name: z.string().exactOptional(),
        useMultiThread: z.boolean().exactOptional(),
        showMemberList: z.boolean().nullable().exactOptional(),
        showRelatedLinkList: z.boolean().nullable().exactOptional(),
        id: z.string().exactOptional(),
        showAnnouncement: z.boolean().nullable().exactOptional(),
        showThreadList: z.boolean().nullable().exactOptional(),
        defaultThread: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceJson: t.procedure
    .input(
      z.object({
        fixedMember: z
          .boolean()
          .meta({
            description:
              'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
          })
          .exactOptional(),
        permissions: z
          .object({
            createApp: z
              .enum(['EVERYONE', 'ADMIN'])
              .meta({
                description:
                  'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
              })
              .exactOptional(),
          })
          .meta({
            description: "An object containing information of the space's permission settings.",
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(128)
          .meta({ description: 'The new name of the Space.' })
          .exactOptional(),
        useMultiThread: z
          .boolean()
          .meta({
            description:
              'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
          })
          .exactOptional(),
        showMemberList: z
          .boolean()
          .meta({
            description:
              'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
          })
          .exactOptional(),
        showRelatedLinkList: z
          .boolean()
          .meta({
            description:
              'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
        isPrivate: z
          .boolean()
          .meta({
            description:
              'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
          })
          .exactOptional(),
        showAnnouncement: z
          .boolean()
          .meta({
            description:
              'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
          })
          .exactOptional(),
        showThreadList: z
          .boolean()
          .meta({
            description:
              'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
          })
          .exactOptional(),
        showAppList: z
          .boolean()
          .meta({
            description:
              'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1SpaceJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceBodyJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
        body: z
          .string()
          .meta({
            description:
              'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpaceMembersJson: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.union([
              SpaceMembersGetUserBeanSchema,
              SpaceMembersGetOrganizationBeanSchema,
              SpaceMembersGetGroupBeanSchema,
            ]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceMembersJson: t.procedure
    .input(
      z.object({
        members: z
          .array(SpaceMembersPutMemberFormSchema)
          .meta({
            description:
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceThreadJson: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          }),
        body: z
          .string()
          .meta({
            description:
              'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SpaceThreadJson: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description: 'The new name of the Thread.\nMust be between 1 - 128 characters.',
          }),
        space: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
      }),
    )
    .output(z.object({ id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SpaceThreadCommentJson: t.procedure
    .input(
      z.object({
        comment: z
          .object({
            mentions: z
              .array(SpaceThreadCommentPostMentionFormSchema)
              .meta({
                description: 'An array including mentions, that notify other Kintone users.',
              })
              .exactOptional(),
            files: z
              .array(SpaceThreadCommentPostFileFormSchema)
              .meta({
                description:
                  'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
              })
              .exactOptional(),
            text: z
              .string()
              .meta({
                description:
                  'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
              })
              .exactOptional(),
          })
          .meta({ description: 'An object including comment details.' }),
        thread: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Thread ID.' }),
        space: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Space ID.' }),
      }),
    )
    .output(z.object({ id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpacesStatisticsJson: t.procedure
    .input(z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }))
    .output(z.object({ spaces: z.array(SpacesStatisticsGetSpaceFormSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1TemplateSpaceJson: t.procedure
    .input(
      z.object({
        fixedMember: z
          .boolean()
          .meta({
            description:
              'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
        isGuest: z
          .boolean()
          .meta({
            description:
              'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
        members: z
          .array(TemplateSpacePostMemberFormSchema)
          .meta({
            description:
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          })
          .exactOptional(),
        name: z.string().min(1).max(128).meta({ description: 'The new name of the Space.' }),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          }),
        isPrivate: z
          .boolean()
          .meta({
            description:
              'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
