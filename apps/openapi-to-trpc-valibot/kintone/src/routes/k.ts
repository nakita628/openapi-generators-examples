import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        threadId: v.nullable(v.string()),
        spaceId: v.nullable(v.string()),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        creator: v.partial(v.object({ code: v.string(), name: v.string() })),
        code: v.string(),
        modifiedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        appId: v.string(),
        modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
        name: v.string(),
        description: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ rights: v.array(AppAclGetRightSchema), revision: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1AppAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        rights: v.pipe(
          v.array(AppAclPutRightSchema),
          v.description(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppActionsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        actions: v.record(v.string(), AppActionsGetActionSchema),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppAdminNotesJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.string(),
      }),
    )
    .output(
      v.object({
        content: v.string(),
        includeInTemplateAndDuplicates: v.optional(v.boolean()),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppCustomizeJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        desktop: v.optional(
          v.partial(
            v.object({
              css: v.array(
                v.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              ),
              js: v.array(
                v.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              ),
            }),
          ),
        ),
        scope: v.optional(v.picklist(['ALL', 'ADMIN', 'NONE'])),
        mobile: v.optional(
          v.partial(
            v.object({
              css: v.array(
                v.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              ),
              js: v.array(
                v.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              ),
            }),
          ),
        ),
        revision: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppFormFieldsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        properties: v.record(
          v.string(),
          v.union([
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
        revision: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppFormLayoutJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        layout: v.array(
          v.union([
            AppFormLayoutGetRowSchema,
            AppFormLayoutGetGroupRowSchema,
            AppFormLayoutGetSubtableRowSchema,
          ]),
        ),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1AppMoveJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        space: v.optional(
          v.pipe(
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
            v.description(
              'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsGeneralJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        notifyToCommenter: v.optional(v.boolean()),
        notifications: v.array(AppNotificationsGeneralGetNotificationSchema),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsPerRecordJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        notifications: v.array(AppNotificationsPerRecordGetNotificationSchema),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsReminderJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        timezone: v.optional(v.nullable(v.string())),
        notifications: v.array(AppNotificationsReminderGetNotificationSchema),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppPluginsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
      }),
    )
    .output(
      v.partial(
        v.object({ plugins: v.array(AppPluginsGetPluginFormSchema), revision: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppReportsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        reports: v.record(
          v.string(),
          v.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
        ),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppSettingsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        enableComments: v.boolean(),
        titleField: AppSettingsGetTitleFieldSchema,
        icon: v.union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        enableThumbnails: v.boolean(),
        enableDuplicateRecord: v.boolean(),
        revision: v.string(),
        enableInlineRecordEditing: v.boolean(),
        enableBulkDeletion: v.boolean(),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        theme: v.picklist([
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
        firstMonthOfFiscalYear: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppStatusJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          enable: v.boolean(),
          actions: v.nullable(v.array(AppStatusGetActionFormSchema)),
          states: v.nullable(v.record(v.string(), AppStatusGetStateFormSchema)),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppViewsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        views: v.record(
          v.string(),
          v.union([
            AppViewsGetBuiltinListViewOutputFormSchema,
            AppViewsGetBuiltinCalendarViewOutputFormSchema,
            AppViewsGetListViewOutputFormSchema,
            AppViewsGetCalendarViewOutputFormSchema,
            AppViewsGetCustomViewOutputFormSchema,
          ]),
        ),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        codes: v.optional(v.array(v.string())),
        offset: v.optional(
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
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        limit: v.optional(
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
        ids: v.optional(v.array(v.string())),
        spaceIds: v.optional(v.array(v.string())),
      }),
    )
    .output(v.object({ apps: v.array(AppsGetAppWithSpaceIdFormSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppsStatisticsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ apps: v.array(AppsStatisticsGetAppFormSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1BulkRequestJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        requests: v.pipe(
          v.array(BulkRequestPostRequestFormSchema),
          v.description('An array of requests. The maximum number of requests is 20.'),
        ),
      }),
    )
    .output(
      v.object({
        results: v.array(
          v.union([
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
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ rights: v.array(FieldAclGetRightSchema), revision: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1FieldAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.optional(
          v.pipe(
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
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(FieldAclPutRightSchema),
          v.description('An array listing data of field permissions. List in order of priority.'),
        ),
        id: v.optional(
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
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1FileJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fileKey: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1FileJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ fileKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1FormJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          properties: v.array(
            v.union([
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
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1GuestsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        guests: v.pipe(
          v.array(GuestsPostGuestUserFormSchema),
          v.description('A list of Guest user data.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1GuestsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        guests: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description(
            'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fileKey: v.pipe(
          v.string(),
          v.description(
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the plug-in to be updated.')),
      }),
    )
    .output(v.partial(v.object({ id: v.string(), version: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fileKey: v.pipe(
          v.string(),
          v.description(
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string(), version: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(v.string(), v.description('The ID of the plug-in.')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginAppsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ apps: v.array(PluginAppsGetAppDtoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
        ids: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ plugins: v.array(PluginsGetPluginDtoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginsRequiredJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ plugins: v.array(PluginsRequiredGetPluginDtoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.pipe(
          v.string(),
          v.description('The App name.\nThe maximum length is 64 characters.'),
        ),
        thread: v.optional(
          v.pipe(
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
            v.description(
              'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
            ),
          ),
        ),
        space: v.optional(
          v.pipe(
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
            v.description('The Space ID of where the App will be created.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ app: v.string(), revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(v.object({ rights: v.array(PreviewAppAclGetRightSchema), revision: v.string() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        rights: v.pipe(
          v.array(PreviewAppAclPutRightSchema),
          v.description(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppActionsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          actions: v.record(v.string(), PreviewAppActionsGetActionSchema),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppActionsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        actions: v.pipe(
          v.record(v.string(), PreviewAppActionsPutActionSchema),
          v.description(
            "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        actions: v.optional(v.record(v.string(), PreviewAppActionsPutActionResultSchema)),
        revision: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppAdminNotesJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          content: v.string(),
          includeInTemplateAndDuplicates: v.boolean(),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppAdminNotesJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
        ),
        includeInTemplateAndDuplicates: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppCustomizeJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          desktop: v.partial(
            v.object({
              css: v.array(
                v.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              ),
              js: v.array(
                v.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              ),
            }),
          ),
          scope: v.picklist(['ALL', 'ADMIN', 'NONE']),
          mobile: v.partial(
            v.object({
              css: v.array(
                v.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              ),
              js: v.array(
                v.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              ),
            }),
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppCustomizeJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        desktop: v.optional(
          v.pipe(
            v.partial(
              v.object({
                css: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of CSS files for desktop.'),
                ),
                js: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of JavaScript files.'),
                ),
              }),
            ),
            v.description('An object containing data of JavaScript and CSS files for the desktop.'),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['ALL', 'ADMIN', 'NONE']),
            v.description(
              'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
            ),
          ),
        ),
        mobile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                css: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of CSS files for mobile.'),
                ),
                js: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of JavaScript files.'),
                ),
              }),
            ),
            v.description('An object containing data of JavaScript and CSS files for the mobile.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppDeployJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        apps: v.array(v.string()),
      }),
    )
    .output(v.object({ apps: v.array(PreviewAppDeployGetAppFormSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppDeployJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        revert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
            ),
          ),
        ),
        apps: v.pipe(
          v.array(PreviewAppDeployPostAppFormSchema),
          v.description(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          properties: v.record(
            v.string(),
            v.union([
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
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        properties: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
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
              ]),
              v.description(
                'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
              ),
            ),
          ),
          v.description('An object with data of the field settings.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        properties: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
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
              ]),
              v.description(
                'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
              ),
            ),
          ),
          v.description('An object with data of the field settings.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        fields: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppFormLayoutJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          layout: v.array(
            v.union([
              PreviewAppFormLayoutGetRowSchema,
              PreviewAppFormLayoutGetGroupRowSchema,
              PreviewAppFormLayoutGetSubtableRowSchema,
            ]),
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppFormLayoutJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        layout: v.pipe(
          v.array(
            v.union([
              PreviewAppFormLayoutPutRowSchema,
              PreviewAppFormLayoutPutGroupRowSchema,
              PreviewAppFormLayoutPutSubtableRowSchema,
            ]),
          ),
          v.description('A list of field layouts for each row.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          notifyToCommenter: v.boolean(),
          notifications: v.array(PreviewAppNotificationsGeneralGetNotificationSchema),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        notifyToCommenter: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            v.array(PreviewAppNotificationsGeneralPutNotificationSchema),
            v.description(
              'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          notifications: v.array(PreviewAppNotificationsPerRecordGetNotificationSchema),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        notifications: v.pipe(
          v.array(PreviewAppNotificationsPerRecordPutNotificationSchema),
          v.description(
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          timezone: v.nullable(v.string()),
          notifications: v.array(PreviewAppNotificationsReminderGetNotificationSchema),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            v.array(PreviewAppNotificationsReminderPutNotificationSchema),
            v.description(
              'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppPluginsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
      }),
    )
    .output(
      v.partial(
        v.object({ plugins: v.array(PreviewAppPluginsGetPluginFormSchema), revision: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppPluginsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        ids: v.pipe(
          v.array(v.string()),
          v.description('The Plug-in IDs that will be added to the App.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppReportsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          reports: v.record(
            v.string(),
            v.union([
              PreviewAppReportsGetReportSchema,
              PreviewAppReportsGetReportWithChartModeSchema,
            ]),
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppReportsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        reports: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                PreviewAppReportsPutReportSchema,
                PreviewAppReportsPutReportWithChartModeSchema,
              ]),
              v.description(
                'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
              ),
            ),
          ),
          v.description(
            "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        reports: v.optional(v.record(v.string(), PreviewAppReportsPutReportResultSchema)),
        revision: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppSettingsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          enableComments: v.boolean(),
          titleField: PreviewAppSettingsGetTitleFieldSchema,
          icon: v.union([
            PreviewAppSettingsGetIconPresetFormSchema,
            PreviewAppSettingsGetIconFileFormSchema,
          ]),
          description: v.pipe(v.string(), v.maxCodePoints(10000)),
          enableThumbnails: v.boolean(),
          enableDuplicateRecord: v.boolean(),
          revision: v.string(),
          enableInlineRecordEditing: v.boolean(),
          enableBulkDeletion: v.boolean(),
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          theme: v.picklist([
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
          numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema,
          firstMonthOfFiscalYear: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppSettingsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        enableComments: v.optional(
          v.pipe(v.string(), v.description('The **Enable comments** setting.')),
        ),
        titleField: v.optional(
          v.pipe(PreviewAppSettingsPutTitleFieldSchema, v.description('The record title.')),
        ),
        icon: v.optional(
          v.pipe(
            v.union([
              PreviewAppSettingsPutIconPresetFormSchema,
              PreviewAppSettingsPutIconFileFormSchema,
            ]),
            v.description('An object containing information of the App icon.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The App description. The maximum character limit is 10,000. HTML tags can be used.',
            ),
          ),
        ),
        enableThumbnails: v.optional(
          v.pipe(v.string(), v.description('The **Show thumbnails** setting.')),
        ),
        enableDuplicateRecord: v.optional(
          v.pipe(
            v.string(),
            v.description('The **Enable the feature to "duplicate record"** setting.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
        enableInlineRecordEditing: v.optional(
          v.pipe(v.string(), v.description('The **Enable inline record editing** setting.')),
        ),
        enableBulkDeletion: v.optional(
          v.pipe(v.string(), v.description('The **Enable bulk deletion of records** setting.')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The App name. The maximum character limit is 64.'),
          ),
        ),
        theme: v.optional(
          v.pipe(
            v.picklist([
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
            v.description(
              'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
            ),
          ),
        ),
        numberPrecision: v.optional(
          v.pipe(
            PreviewAppSettingsPutNumberPrecisionSchema,
            v.description(
              'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
            ),
          ),
        ),
        firstMonthOfFiscalYear: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppStatusJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          enable: v.boolean(),
          actions: v.nullable(v.array(PreviewAppStatusGetActionFormSchema)),
          states: v.nullable(v.record(v.string(), PreviewAppStatusGetStateFormSchema)),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppStatusJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        enable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
            ),
          ),
        ),
        actions: v.optional(
          v.pipe(
            v.array(PreviewAppStatusPutActionFormSchema),
            v.description('An array containing data of the Actions.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
            ),
          ),
        ),
        states: v.optional(
          v.pipe(
            v.record(v.string(), PreviewAppStatusPutStateFormSchema),
            v.description(
              'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppViewsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          views: v.record(
            v.string(),
            v.union([
              PreviewAppViewsGetBuiltinListViewOutputFormSchema,
              PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
              PreviewAppViewsGetListViewOutputFormSchema,
              PreviewAppViewsGetCalendarViewOutputFormSchema,
              PreviewAppViewsGetCustomViewOutputFormSchema,
            ]),
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppViewsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        views: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                PreviewAppViewsPutListViewFormSchema,
                PreviewAppViewsPutCalendarViewFormSchema,
                PreviewAppViewsPutCustomViewFormSchema,
              ]),
              v.description(
                'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
              ),
            ),
          ),
          v.description(
            'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        views: v.optional(v.record(v.string(), PreviewAppViewsPutResultSchema)),
        revision: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewFieldAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(v.object({ rights: v.array(PreviewFieldAclGetRightSchema), revision: v.string() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewFieldAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.optional(
          v.pipe(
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
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(PreviewFieldAclPutRightSchema),
          v.description('An array listing data of field permissions. List in order of priority.'),
        ),
        id: v.optional(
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
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewFormJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          properties: v.array(
            v.union([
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
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewRecordAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({ rights: v.array(PreviewRecordAclGetRightSchema), revision: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewRecordAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.optional(
          v.pipe(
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
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(PreviewRecordAclPutRightFormSchema),
          v.description('An array listing data of record permissions. List in order of priority.'),
        ),
        id: v.optional(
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
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ record: v.record(v.string(), RecordObjectSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        updateKey: v.optional(
          v.pipe(
            RecordPutUpdateKeySchema,
            v.description(
              'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
            ),
          ),
        ),
        record: v.optional(
          v.pipe(
            v.record(v.string(), RecordWritableObjectSchema),
            v.description(
              'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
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
            v.description(
              'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        record: v.pipe(
          v.record(v.string(), RecordWritableObjectSchema),
          v.description(
            "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
          ),
        ),
      }),
    )
    .output(v.object({ id: v.string(), revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({ rights: v.array(RecordAclGetRightSchema), revision: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordAclJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.optional(
          v.pipe(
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
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(RecordAclPutRightFormSchema),
          v.description('An array listing data of record permissions. List in order of priority.'),
        ),
        id: v.optional(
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
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordAssigneesJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        assignees: v.pipe(
          v.array(v.string()),
          v.description(
            'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
          ),
        ),
        id: v.pipe(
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
          v.description('The Record ID.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordCommentJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        record: v.pipe(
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
          v.description('The Record ID.'),
        ),
        comment: v.pipe(
          v.object({
            mentions: v.optional(
              v.pipe(
                v.array(RecordCommentPostMentionFormSchema),
                v.description('An array including information to mention other users.'),
              ),
            ),
            text: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
              v.description('The comment text.\nThe maximum length is 65,535 characters.'),
            ),
          }),
          v.description('An object including comment details.'),
        ),
      }),
    )
    .output(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordCommentJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        record: v.pipe(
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
          v.description('The Record ID.'),
        ),
        comment: v.pipe(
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
          v.description('The Comment ID.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordCommentsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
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
        record: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit: v.optional(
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
        order: v.optional(v.picklist(['ASC', 'DESC'])),
      }),
    )
    .output(
      v.object({
        newer: v.boolean(),
        comments: v.array(RecordCommentsGetCommentOutputFormSchema),
        older: v.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordStatusJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        action: v.pipe(
          v.string(),
          v.description(
            'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
          ),
        ),
        id: v.pipe(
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
          v.description('The record ID.'),
        ),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        query: v.optional(v.string()),
        fields: v.optional(v.array(v.string())),
        totalCount: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        records: v.array(v.record(v.string(), RecordObjectSchema)),
        totalCount: v.optional(v.nullable(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(RecordsPutRecordFormSchema),
          v.description(
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          ),
        ),
        upsert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A mode where adding and updating records can be processed at the same time.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        records: v.union([
          v.array(RecordsPutRecordBeanSchema),
          v.array(RecordsPutUpsertRecordBeanSchema),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(v.record(v.string(), RecordWritableObjectSchema)),
          v.description(
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          ),
        ),
      }),
    )
    .output(v.object({ ids: v.array(v.string()), revisions: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The app ID.'),
        ),
        ids: v.pipe(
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
          v.description(
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          ),
        ),
        revisions: v.optional(
          v.pipe(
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
            v.description(
              'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsAclEvaluateJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.array(v.string()),
      }),
    )
    .output(v.partial(v.object({ rights: v.array(RecordsAclEvaluateGetRightSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.string(),
      }),
    )
    .output(
      v.object({ next: v.boolean(), records: v.array(v.record(v.string(), RecordObjectSchema)) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        size: v.optional(
          v.pipe(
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
            v.description(
              'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ id: v.string(), totalCount: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(v.string(), v.description('The cursor ID.')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordsStatusJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(RecordsStatusPutRecordsStatusPutFormRecordSchema),
          v.description(
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ records: v.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SearchJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        types: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'RECORD',
                'RECORD_COMMENT',
                'SPACE',
                'THREAD',
                'THREAD_COMMENT',
                'PEOPLE_COMMENT',
                'MESSAGE_COMMENT',
                'ATTACHMENT',
              ]),
            ),
            v.description(
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            ),
          ),
        ),
        excludeScopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
            ),
          ),
        ),
        creators: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The log in names of the creators.\nThe maximum limit is 20 log in names.',
            ),
          ),
        ),
        includeSynonyms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        query: v.pipe(
          v.array(SearchPostQueryFormSchema),
          v.description(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        ),
        limit: v.optional(
          v.pipe(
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
            v.description(
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
            ),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                by: v.pipe(
                  v.picklist(['RELEVANCE', 'CREATED_AT']),
                  v.description(
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                  ),
                ),
                order: v.pipe(
                  v.picklist(['ASC', 'DESC']),
                  v.description(
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                  ),
                ),
              }),
            ),
            v.description('The sort conditions.'),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ hits: v.array(SearchPostHitSchema), nextPageToken: v.nullable(v.string()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          coverKey: v.string(),
          creator: v.partial(v.object({ code: v.string(), name: v.string() })),
          isGuest: v.boolean(),
          modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
          memberCount: v.string(),
          attachedApps: v.array(SpaceGetAttachedAppSchema),
          isPrivate: v.boolean(),
          body: v.nullable(v.string()),
          showAppList: v.nullable(v.boolean()),
          coverUrl: v.string(),
          coverType: v.picklist(['BLOB', 'PRESET']),
          fixedMember: v.boolean(),
          permissions: v.partial(v.object({ createApp: v.picklist(['EVERYONE', 'ADMIN']) })),
          name: v.string(),
          useMultiThread: v.boolean(),
          showMemberList: v.nullable(v.boolean()),
          showRelatedLinkList: v.nullable(v.boolean()),
          id: v.string(),
          showAnnouncement: v.nullable(v.boolean()),
          showThreadList: v.nullable(v.boolean()),
          defaultThread: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fixedMember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                createApp: v.pipe(
                  v.picklist(['EVERYONE', 'ADMIN']),
                  v.description(
                    'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
                  ),
                ),
              }),
            ),
            v.description("An object containing information of the space's permission settings."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The new name of the Space.'),
          ),
        ),
        useMultiThread: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
            ),
          ),
        ),
        showMemberList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
            ),
          ),
        ),
        showRelatedLinkList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
            ),
          ),
        ),
        id: v.pipe(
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
          v.description('The Space ID.'),
        ),
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
            ),
          ),
        ),
        showAnnouncement: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
            ),
          ),
        ),
        showThreadList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
            ),
          ),
        ),
        showAppList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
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
          v.description('The Space ID.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceBodyJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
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
          v.description('The Space ID.'),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceGuestsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        guests: v.array(v.pipe(v.string(), v.email())),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpaceMembersJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          members: v.array(
            v.union([
              SpaceMembersGetUserBeanSchema,
              SpaceMembersGetOrganizationBeanSchema,
              SpaceMembersGetGroupBeanSchema,
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceMembersJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        members: v.optional(
          v.pipe(
            v.array(SpaceMembersPutMemberFormSchema),
            v.description(
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
            ),
          ),
        ),
        id: v.pipe(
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
          v.description('The Space ID.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceThreadJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
            ),
          ),
        ),
        id: v.pipe(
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
          v.description(
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SpaceThreadJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The new name of the Thread.\nMust be between 1 - 128 characters.'),
        ),
        space: v.pipe(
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
          v.description('The Space ID.'),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SpaceThreadCommentJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        comment: v.pipe(
          v.partial(
            v.object({
              mentions: v.pipe(
                v.array(SpaceThreadCommentPostMentionFormSchema),
                v.description('An array including mentions, that notify other Kintone users.'),
              ),
              files: v.pipe(
                v.array(SpaceThreadCommentPostFileFormSchema),
                v.description(
                  'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
                ),
              ),
              text: v.pipe(
                v.string(),
                v.description(
                  'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
                ),
              ),
            }),
          ),
          v.description('An object including comment details.'),
        ),
        thread: v.pipe(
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
          v.description('The Thread ID.'),
        ),
        space: v.pipe(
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
          v.description('The Space ID.'),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpacesStatisticsJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ spaces: v.array(SpacesStatisticsGetSpaceFormSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1TemplateSpaceJson: t.procedure
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fixedMember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        isGuest: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        members: v.optional(
          v.pipe(
            v.array(TemplateSpacePostMemberFormSchema),
            v.description(
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The new name of the Space.'),
        ),
        id: v.pipe(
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
          v.description(
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          ),
        ),
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestV1SearchJson: t.procedure
    .input(
      v.object({
        types: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'RECORD',
                'RECORD_COMMENT',
                'SPACE',
                'THREAD',
                'THREAD_COMMENT',
                'PEOPLE_COMMENT',
                'MESSAGE_COMMENT',
                'ATTACHMENT',
              ]),
            ),
            v.description(
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            ),
          ),
        ),
        excludeScopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
            ),
          ),
        ),
        creators: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The log in names of the creators.\nThe maximum limit is 20 log in names.',
            ),
          ),
        ),
        includeSynonyms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        query: v.pipe(
          v.array(SearchPostQueryFormSchema),
          v.description(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        ),
        limit: v.optional(
          v.pipe(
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
            v.description(
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
            ),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                by: v.pipe(
                  v.picklist(['RELEVANCE', 'CREATED_AT']),
                  v.description(
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                  ),
                ),
                order: v.pipe(
                  v.picklist(['ASC', 'DESC']),
                  v.description(
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                  ),
                ),
              }),
            ),
            v.description('The sort conditions.'),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ hits: v.array(SearchPostHitSchema), nextPageToken: v.nullable(v.string()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppJson: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        threadId: v.nullable(v.string()),
        spaceId: v.nullable(v.string()),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        creator: v.partial(v.object({ code: v.string(), name: v.string() })),
        code: v.string(),
        modifiedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        appId: v.string(),
        modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
        name: v.string(),
        description: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppAclJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ rights: v.array(AppAclGetRightSchema), revision: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1AppAclJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        rights: v.pipe(
          v.array(AppAclPutRightSchema),
          v.description(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppActionsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        actions: v.record(v.string(), AppActionsGetActionSchema),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppAdminNotesJson: t.procedure
    .input(v.object({ app: v.string() }))
    .output(
      v.object({
        content: v.string(),
        includeInTemplateAndDuplicates: v.optional(v.boolean()),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppCustomizeJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        desktop: v.optional(
          v.partial(
            v.object({
              css: v.array(
                v.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              ),
              js: v.array(
                v.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              ),
            }),
          ),
        ),
        scope: v.optional(v.picklist(['ALL', 'ADMIN', 'NONE'])),
        mobile: v.optional(
          v.partial(
            v.object({
              css: v.array(
                v.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              ),
              js: v.array(
                v.union([
                  AppCustomizeGetUrlContentFormSchema,
                  AppCustomizeGetFileContentFormSchema,
                ]),
              ),
            }),
          ),
        ),
        revision: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppFormFieldsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        properties: v.record(
          v.string(),
          v.union([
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
        revision: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppFormLayoutJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        layout: v.array(
          v.union([
            AppFormLayoutGetRowSchema,
            AppFormLayoutGetGroupRowSchema,
            AppFormLayoutGetSubtableRowSchema,
          ]),
        ),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1AppMoveJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        space: v.optional(
          v.pipe(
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
            v.description(
              'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsGeneralJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        notifyToCommenter: v.optional(v.boolean()),
        notifications: v.array(AppNotificationsGeneralGetNotificationSchema),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsPerRecordJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        notifications: v.array(AppNotificationsPerRecordGetNotificationSchema),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsReminderJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        timezone: v.optional(v.nullable(v.string())),
        notifications: v.array(AppNotificationsReminderGetNotificationSchema),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppPluginsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
      }),
    )
    .output(
      v.partial(
        v.object({ plugins: v.array(AppPluginsGetPluginFormSchema), revision: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppReportsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        reports: v.record(
          v.string(),
          v.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
        ),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppSettingsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        enableComments: v.boolean(),
        titleField: AppSettingsGetTitleFieldSchema,
        icon: v.union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        enableThumbnails: v.boolean(),
        enableDuplicateRecord: v.boolean(),
        revision: v.string(),
        enableInlineRecordEditing: v.boolean(),
        enableBulkDeletion: v.boolean(),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        theme: v.picklist([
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
        firstMonthOfFiscalYear: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppStatusJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          enable: v.boolean(),
          actions: v.nullable(v.array(AppStatusGetActionFormSchema)),
          states: v.nullable(v.record(v.string(), AppStatusGetStateFormSchema)),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppViewsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({
        views: v.record(
          v.string(),
          v.union([
            AppViewsGetBuiltinListViewOutputFormSchema,
            AppViewsGetBuiltinCalendarViewOutputFormSchema,
            AppViewsGetListViewOutputFormSchema,
            AppViewsGetCalendarViewOutputFormSchema,
            AppViewsGetCustomViewOutputFormSchema,
          ]),
        ),
        revision: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppsJson: t.procedure
    .input(
      v.partial(
        v.object({
          codes: v.array(v.string()),
          offset: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          name: v.pipe(v.string(), v.maxCodePoints(64)),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          ids: v.array(v.string()),
          spaceIds: v.array(v.string()),
        }),
      ),
    )
    .output(v.object({ apps: v.array(AppsGetAppWithSpaceIdFormSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppsStatisticsJson: t.procedure
    .input(v.partial(v.object({ offset: v.string(), limit: v.string() })))
    .output(v.partial(v.object({ apps: v.array(AppsStatisticsGetAppFormSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1BulkRequestJson: t.procedure
    .input(
      v.object({
        requests: v.pipe(
          v.array(BulkRequestPostRequestFormSchema),
          v.description('An array of requests. The maximum number of requests is 20.'),
        ),
      }),
    )
    .output(
      v.object({
        results: v.array(
          v.union([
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
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ rights: v.array(FieldAclGetRightSchema), revision: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1FieldAclJson: t.procedure
    .input(
      v.object({
        app: v.optional(
          v.pipe(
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
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(FieldAclPutRightSchema),
          v.description('An array listing data of field permissions. List in order of priority.'),
        ),
        id: v.optional(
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
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1FileJson: t.procedure.input(v.object({ fileKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKV1FileJson: t.procedure.output(v.object({ fileKey: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKV1FormJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          properties: v.array(
            v.union([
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
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1GuestsJson: t.procedure
    .input(
      v.object({
        guests: v.pipe(
          v.array(GuestsPostGuestUserFormSchema),
          v.description('A list of Guest user data.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1GuestsJson: t.procedure
    .input(
      v.object({
        guests: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description(
            'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PluginJson: t.procedure
    .input(
      v.object({
        fileKey: v.pipe(
          v.string(),
          v.description(
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the plug-in to be updated.')),
      }),
    )
    .output(v.partial(v.object({ id: v.string(), version: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PluginJson: t.procedure
    .input(
      v.object({
        fileKey: v.pipe(
          v.string(),
          v.description(
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string(), version: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1PluginJson: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the plug-in.')) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginAppsJson: t.procedure
    .input(
      v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()), id: v.string() }),
    )
    .output(v.partial(v.object({ apps: v.array(PluginAppsGetAppDtoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginsJson: t.procedure
    .input(v.partial(v.object({ offset: v.string(), limit: v.string(), ids: v.array(v.string()) })))
    .output(v.partial(v.object({ plugins: v.array(PluginsGetPluginDtoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginsRequiredJson: t.procedure
    .input(v.partial(v.object({ offset: v.string(), limit: v.string() })))
    .output(v.partial(v.object({ plugins: v.array(PluginsRequiredGetPluginDtoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppJson: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The App name.\nThe maximum length is 64 characters.'),
        ),
        thread: v.optional(
          v.pipe(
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
            v.description(
              'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
            ),
          ),
        ),
        space: v.optional(
          v.pipe(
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
            v.description('The Space ID of where the App will be created.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ app: v.string(), revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppAclJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(v.object({ rights: v.array(PreviewAppAclGetRightSchema), revision: v.string() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppAclJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        rights: v.pipe(
          v.array(PreviewAppAclPutRightSchema),
          v.description(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppActionsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          actions: v.record(v.string(), PreviewAppActionsGetActionSchema),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppActionsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        actions: v.pipe(
          v.record(v.string(), PreviewAppActionsPutActionSchema),
          v.description(
            "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        actions: v.optional(v.record(v.string(), PreviewAppActionsPutActionResultSchema)),
        revision: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppAdminNotesJson: t.procedure
    .input(v.object({ app: v.string() }))
    .output(
      v.partial(
        v.object({
          content: v.string(),
          includeInTemplateAndDuplicates: v.boolean(),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppAdminNotesJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
        ),
        includeInTemplateAndDuplicates: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppCustomizeJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          desktop: v.partial(
            v.object({
              css: v.array(
                v.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              ),
              js: v.array(
                v.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              ),
            }),
          ),
          scope: v.picklist(['ALL', 'ADMIN', 'NONE']),
          mobile: v.partial(
            v.object({
              css: v.array(
                v.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              ),
              js: v.array(
                v.union([
                  PreviewAppCustomizeGetUrlContentFormSchema,
                  PreviewAppCustomizeGetFileContentFormSchema,
                ]),
              ),
            }),
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppCustomizeJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        desktop: v.optional(
          v.pipe(
            v.partial(
              v.object({
                css: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of CSS files for desktop.'),
                ),
                js: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of JavaScript files.'),
                ),
              }),
            ),
            v.description('An object containing data of JavaScript and CSS files for the desktop.'),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['ALL', 'ADMIN', 'NONE']),
            v.description(
              'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
            ),
          ),
        ),
        mobile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                css: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of CSS files for mobile.'),
                ),
                js: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of JavaScript files.'),
                ),
              }),
            ),
            v.description('An object containing data of JavaScript and CSS files for the mobile.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppDeployJson: t.procedure
    .input(v.object({ apps: v.array(v.string()) }))
    .output(v.object({ apps: v.array(PreviewAppDeployGetAppFormSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppDeployJson: t.procedure
    .input(
      v.object({
        revert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
            ),
          ),
        ),
        apps: v.pipe(
          v.array(PreviewAppDeployPostAppFormSchema),
          v.description(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          properties: v.record(
            v.string(),
            v.union([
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
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        properties: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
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
              ]),
              v.description(
                'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
              ),
            ),
          ),
          v.description('An object with data of the field settings.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        properties: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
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
              ]),
              v.description(
                'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
              ),
            ),
          ),
          v.description('An object with data of the field settings.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        fields: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppFormLayoutJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          layout: v.array(
            v.union([
              PreviewAppFormLayoutGetRowSchema,
              PreviewAppFormLayoutGetGroupRowSchema,
              PreviewAppFormLayoutGetSubtableRowSchema,
            ]),
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppFormLayoutJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        layout: v.pipe(
          v.array(
            v.union([
              PreviewAppFormLayoutPutRowSchema,
              PreviewAppFormLayoutPutGroupRowSchema,
              PreviewAppFormLayoutPutSubtableRowSchema,
            ]),
          ),
          v.description('A list of field layouts for each row.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          notifyToCommenter: v.boolean(),
          notifications: v.array(PreviewAppNotificationsGeneralGetNotificationSchema),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        notifyToCommenter: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            v.array(PreviewAppNotificationsGeneralPutNotificationSchema),
            v.description(
              'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          notifications: v.array(PreviewAppNotificationsPerRecordGetNotificationSchema),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        notifications: v.pipe(
          v.array(PreviewAppNotificationsPerRecordPutNotificationSchema),
          v.description(
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          timezone: v.nullable(v.string()),
          notifications: v.array(PreviewAppNotificationsReminderGetNotificationSchema),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            v.array(PreviewAppNotificationsReminderPutNotificationSchema),
            v.description(
              'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppPluginsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
      }),
    )
    .output(
      v.partial(
        v.object({ plugins: v.array(PreviewAppPluginsGetPluginFormSchema), revision: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppPluginsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        ids: v.pipe(
          v.array(v.string()),
          v.description('The Plug-in IDs that will be added to the App.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppReportsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          reports: v.record(
            v.string(),
            v.union([
              PreviewAppReportsGetReportSchema,
              PreviewAppReportsGetReportWithChartModeSchema,
            ]),
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppReportsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        reports: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                PreviewAppReportsPutReportSchema,
                PreviewAppReportsPutReportWithChartModeSchema,
              ]),
              v.description(
                'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
              ),
            ),
          ),
          v.description(
            "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        reports: v.optional(v.record(v.string(), PreviewAppReportsPutReportResultSchema)),
        revision: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppSettingsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          enableComments: v.boolean(),
          titleField: PreviewAppSettingsGetTitleFieldSchema,
          icon: v.union([
            PreviewAppSettingsGetIconPresetFormSchema,
            PreviewAppSettingsGetIconFileFormSchema,
          ]),
          description: v.pipe(v.string(), v.maxCodePoints(10000)),
          enableThumbnails: v.boolean(),
          enableDuplicateRecord: v.boolean(),
          revision: v.string(),
          enableInlineRecordEditing: v.boolean(),
          enableBulkDeletion: v.boolean(),
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          theme: v.picklist([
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
          numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema,
          firstMonthOfFiscalYear: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppSettingsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        enableComments: v.optional(
          v.pipe(v.string(), v.description('The **Enable comments** setting.')),
        ),
        titleField: v.optional(
          v.pipe(PreviewAppSettingsPutTitleFieldSchema, v.description('The record title.')),
        ),
        icon: v.optional(
          v.pipe(
            v.union([
              PreviewAppSettingsPutIconPresetFormSchema,
              PreviewAppSettingsPutIconFileFormSchema,
            ]),
            v.description('An object containing information of the App icon.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The App description. The maximum character limit is 10,000. HTML tags can be used.',
            ),
          ),
        ),
        enableThumbnails: v.optional(
          v.pipe(v.string(), v.description('The **Show thumbnails** setting.')),
        ),
        enableDuplicateRecord: v.optional(
          v.pipe(
            v.string(),
            v.description('The **Enable the feature to "duplicate record"** setting.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
        enableInlineRecordEditing: v.optional(
          v.pipe(v.string(), v.description('The **Enable inline record editing** setting.')),
        ),
        enableBulkDeletion: v.optional(
          v.pipe(v.string(), v.description('The **Enable bulk deletion of records** setting.')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The App name. The maximum character limit is 64.'),
          ),
        ),
        theme: v.optional(
          v.pipe(
            v.picklist([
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
            v.description(
              'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
            ),
          ),
        ),
        numberPrecision: v.optional(
          v.pipe(
            PreviewAppSettingsPutNumberPrecisionSchema,
            v.description(
              'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
            ),
          ),
        ),
        firstMonthOfFiscalYear: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppStatusJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          enable: v.boolean(),
          actions: v.nullable(v.array(PreviewAppStatusGetActionFormSchema)),
          states: v.nullable(v.record(v.string(), PreviewAppStatusGetStateFormSchema)),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppStatusJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        enable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
            ),
          ),
        ),
        actions: v.optional(
          v.pipe(
            v.array(PreviewAppStatusPutActionFormSchema),
            v.description('An array containing data of the Actions.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
            ),
          ),
        ),
        states: v.optional(
          v.pipe(
            v.record(v.string(), PreviewAppStatusPutStateFormSchema),
            v.description(
              'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppViewsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          views: v.record(
            v.string(),
            v.union([
              PreviewAppViewsGetBuiltinListViewOutputFormSchema,
              PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
              PreviewAppViewsGetListViewOutputFormSchema,
              PreviewAppViewsGetCalendarViewOutputFormSchema,
              PreviewAppViewsGetCustomViewOutputFormSchema,
            ]),
          ),
          revision: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppViewsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        views: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                PreviewAppViewsPutListViewFormSchema,
                PreviewAppViewsPutCalendarViewFormSchema,
                PreviewAppViewsPutCustomViewFormSchema,
              ]),
              v.description(
                'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
              ),
            ),
          ),
          v.description(
            'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        views: v.optional(v.record(v.string(), PreviewAppViewsPutResultSchema)),
        revision: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewFieldAclJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(v.object({ rights: v.array(PreviewFieldAclGetRightSchema), revision: v.string() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewFieldAclJson: t.procedure
    .input(
      v.object({
        app: v.optional(
          v.pipe(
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
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(PreviewFieldAclPutRightSchema),
          v.description('An array listing data of field permissions. List in order of priority.'),
        ),
        id: v.optional(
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
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewFormJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          properties: v.array(
            v.union([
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
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewRecordAclJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.partial(
        v.object({ rights: v.array(PreviewRecordAclGetRightSchema), revision: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewRecordAclJson: t.procedure
    .input(
      v.object({
        app: v.optional(
          v.pipe(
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
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(PreviewRecordAclPutRightFormSchema),
          v.description('An array listing data of record permissions. List in order of priority.'),
        ),
        id: v.optional(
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
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ record: v.record(v.string(), RecordObjectSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        updateKey: v.optional(
          v.pipe(
            RecordPutUpdateKeySchema,
            v.description(
              'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
            ),
          ),
        ),
        record: v.optional(
          v.pipe(
            v.record(v.string(), RecordWritableObjectSchema),
            v.description(
              'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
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
            v.description(
              'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        record: v.pipe(
          v.record(v.string(), RecordWritableObjectSchema),
          v.description(
            "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
          ),
        ),
      }),
    )
    .output(v.object({ id: v.string(), revision: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordAclJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({ rights: v.array(RecordAclGetRightSchema), revision: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordAclJson: t.procedure
    .input(
      v.object({
        app: v.optional(
          v.pipe(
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
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(RecordAclPutRightFormSchema),
          v.description('An array listing data of record permissions. List in order of priority.'),
        ),
        id: v.optional(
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
        revision: v.optional(
          v.pipe(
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
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordAssigneesJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        assignees: v.pipe(
          v.array(v.string()),
          v.description(
            'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
          ),
        ),
        id: v.pipe(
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
          v.description('The Record ID.'),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordAsyncTokenJson: t.procedure
    .input(v.object({ app: v.string() }))
    .output(
      v.partial(
        v.object({
          expiresIn: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          token: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordCommentJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        record: v.pipe(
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
          v.description('The Record ID.'),
        ),
        comment: v.pipe(
          v.object({
            mentions: v.optional(
              v.pipe(
                v.array(RecordCommentPostMentionFormSchema),
                v.description('An array including information to mention other users.'),
              ),
            ),
            text: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
              v.description('The comment text.\nThe maximum length is 65,535 characters.'),
            ),
          }),
          v.description('An object including comment details.'),
        ),
      }),
    )
    .output(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordCommentJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        record: v.pipe(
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
          v.description('The Record ID.'),
        ),
        comment: v.pipe(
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
          v.description('The Comment ID.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordCommentsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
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
        record: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit: v.optional(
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
        order: v.optional(v.picklist(['ASC', 'DESC'])),
      }),
    )
    .output(
      v.object({
        newer: v.boolean(),
        comments: v.array(RecordCommentsGetCommentOutputFormSchema),
        older: v.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordStatusJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        action: v.pipe(
          v.string(),
          v.description(
            'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
          ),
        ),
        id: v.pipe(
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
          v.description('The record ID.'),
        ),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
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
            v.description(
              'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ revision: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        query: v.optional(v.string()),
        fields: v.optional(v.array(v.string())),
        totalCount: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        records: v.array(v.record(v.string(), RecordObjectSchema)),
        totalCount: v.optional(v.nullable(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(RecordsPutRecordFormSchema),
          v.description(
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          ),
        ),
        upsert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A mode where adding and updating records can be processed at the same time.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        records: v.union([
          v.array(RecordsPutRecordBeanSchema),
          v.array(RecordsPutUpsertRecordBeanSchema),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(v.record(v.string(), RecordWritableObjectSchema)),
          v.description(
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          ),
        ),
      }),
    )
    .output(v.object({ ids: v.array(v.string()), revisions: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordsJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The app ID.'),
        ),
        ids: v.pipe(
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
          v.description(
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          ),
        ),
        revisions: v.optional(
          v.pipe(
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
            v.description(
              'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsAclEvaluateJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.array(v.string()),
      }),
    )
    .output(v.partial(v.object({ rights: v.array(RecordsAclEvaluateGetRightSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsCursorJson: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({ next: v.boolean(), records: v.array(v.record(v.string(), RecordObjectSchema)) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordsCursorJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        size: v.optional(
          v.pipe(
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
            v.description(
              'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ id: v.string(), totalCount: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordsCursorJson: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The cursor ID.')) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordsStatusJson: t.procedure
    .input(
      v.object({
        app: v.pipe(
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
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(RecordsStatusPutRecordsStatusPutFormRecordSchema),
          v.description(
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ records: v.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SearchJson: t.procedure
    .input(
      v.object({
        types: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'RECORD',
                'RECORD_COMMENT',
                'SPACE',
                'THREAD',
                'THREAD_COMMENT',
                'PEOPLE_COMMENT',
                'MESSAGE_COMMENT',
                'ATTACHMENT',
              ]),
            ),
            v.description(
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            ),
          ),
        ),
        excludeScopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
            ),
          ),
        ),
        creators: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The log in names of the creators.\nThe maximum limit is 20 log in names.',
            ),
          ),
        ),
        includeSynonyms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        query: v.pipe(
          v.array(SearchPostQueryFormSchema),
          v.description(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        ),
        limit: v.optional(
          v.pipe(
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
            v.description(
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
            ),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                by: v.pipe(
                  v.picklist(['RELEVANCE', 'CREATED_AT']),
                  v.description(
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                  ),
                ),
                order: v.pipe(
                  v.picklist(['ASC', 'DESC']),
                  v.description(
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                  ),
                ),
              }),
            ),
            v.description('The sort conditions.'),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ hits: v.array(SearchPostHitSchema), nextPageToken: v.nullable(v.string()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpaceJson: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          coverKey: v.string(),
          creator: v.partial(v.object({ code: v.string(), name: v.string() })),
          isGuest: v.boolean(),
          modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
          memberCount: v.string(),
          attachedApps: v.array(SpaceGetAttachedAppSchema),
          isPrivate: v.boolean(),
          body: v.nullable(v.string()),
          showAppList: v.nullable(v.boolean()),
          coverUrl: v.string(),
          coverType: v.picklist(['BLOB', 'PRESET']),
          fixedMember: v.boolean(),
          permissions: v.partial(v.object({ createApp: v.picklist(['EVERYONE', 'ADMIN']) })),
          name: v.string(),
          useMultiThread: v.boolean(),
          showMemberList: v.nullable(v.boolean()),
          showRelatedLinkList: v.nullable(v.boolean()),
          id: v.string(),
          showAnnouncement: v.nullable(v.boolean()),
          showThreadList: v.nullable(v.boolean()),
          defaultThread: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceJson: t.procedure
    .input(
      v.object({
        fixedMember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                createApp: v.pipe(
                  v.picklist(['EVERYONE', 'ADMIN']),
                  v.description(
                    'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
                  ),
                ),
              }),
            ),
            v.description("An object containing information of the space's permission settings."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The new name of the Space.'),
          ),
        ),
        useMultiThread: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
            ),
          ),
        ),
        showMemberList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
            ),
          ),
        ),
        showRelatedLinkList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
            ),
          ),
        ),
        id: v.pipe(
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
          v.description('The Space ID.'),
        ),
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
            ),
          ),
        ),
        showAnnouncement: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
            ),
          ),
        ),
        showThreadList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
            ),
          ),
        ),
        showAppList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1SpaceJson: t.procedure
    .input(
      v.object({
        id: v.pipe(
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
          v.description('The Space ID.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceBodyJson: t.procedure
    .input(
      v.object({
        id: v.pipe(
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
          v.description('The Space ID.'),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpaceMembersJson: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          members: v.array(
            v.union([
              SpaceMembersGetUserBeanSchema,
              SpaceMembersGetOrganizationBeanSchema,
              SpaceMembersGetGroupBeanSchema,
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceMembersJson: t.procedure
    .input(
      v.object({
        members: v.optional(
          v.pipe(
            v.array(SpaceMembersPutMemberFormSchema),
            v.description(
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
            ),
          ),
        ),
        id: v.pipe(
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
          v.description('The Space ID.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceThreadJson: t.procedure
    .input(
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
            ),
          ),
        ),
        id: v.pipe(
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
          v.description(
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SpaceThreadJson: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The new name of the Thread.\nMust be between 1 - 128 characters.'),
        ),
        space: v.pipe(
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
          v.description('The Space ID.'),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SpaceThreadCommentJson: t.procedure
    .input(
      v.object({
        comment: v.pipe(
          v.partial(
            v.object({
              mentions: v.pipe(
                v.array(SpaceThreadCommentPostMentionFormSchema),
                v.description('An array including mentions, that notify other Kintone users.'),
              ),
              files: v.pipe(
                v.array(SpaceThreadCommentPostFileFormSchema),
                v.description(
                  'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
                ),
              ),
              text: v.pipe(
                v.string(),
                v.description(
                  'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
                ),
              ),
            }),
          ),
          v.description('An object including comment details.'),
        ),
        thread: v.pipe(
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
          v.description('The Thread ID.'),
        ),
        space: v.pipe(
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
          v.description('The Space ID.'),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpacesStatisticsJson: t.procedure
    .input(v.partial(v.object({ offset: v.string(), limit: v.string() })))
    .output(v.partial(v.object({ spaces: v.array(SpacesStatisticsGetSpaceFormSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1TemplateSpaceJson: t.procedure
    .input(
      v.object({
        fixedMember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        isGuest: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        members: v.optional(
          v.pipe(
            v.array(TemplateSpacePostMemberFormSchema),
            v.description(
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The new name of the Space.'),
        ),
        id: v.pipe(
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
          v.description(
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          ),
        ),
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
