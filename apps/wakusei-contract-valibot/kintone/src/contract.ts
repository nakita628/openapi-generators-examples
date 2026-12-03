import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getKGuestGuestSpaceIdV1AppJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app.json',
      tags: ['APPS'],
      summary: 'Get app (guest space)',
      description:
        'Gets general information of an App, including the name, description, related Space, creator and updater information.',
      successDescription: 'success case of app/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppAclJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/acl.json',
      tags: ['APPS'],
      summary: 'Get app acl (guest space)',
      description: 'Gets the App permissions of an App.',
      successDescription: 'success case of app/acl/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ rights: v.array(AppAclGetRightSchema), revision: v.optional(v.string()) })),
  putKGuestGuestSpaceIdV1AppAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/app/acl.json',
      tags: ['APPS'],
      summary: 'Put app acl (guest space)',
      description: 'Updates the App permissions of an App.',
      successDescription: 'success case of app/acl/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKGuestGuestSpaceIdV1AppActionsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/actions.json',
      tags: ['APPS'],
      summary: 'Get app actions (guest space)',
      description: 'Gets the Action settings of the App.',
      successDescription: 'success case of app/actions/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppAdminNotesJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/adminNotes.json',
      tags: ['APPS'],
      summary: 'Get app admin notes (guest space)',
      description: 'Gets notes for app administrator and their settings.',
      successDescription: 'success case of app/adminNotes/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppCustomizeJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/customize.json',
      tags: ['APPS'],
      summary: 'Get app customize (guest space)',
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
      successDescription: 'success case of app/customize/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppFormFieldsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/form/fields.json',
      tags: ['APPS'],
      summary: 'Get app form fields (guest space)',
      description: 'Gets the list of fields and field settings of an App.',
      successDescription: 'success case of app/form/fields/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppFormLayoutJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/form/layout.json',
      tags: ['APPS'],
      summary: 'Get app form layout (guest space)',
      description: 'Gets the field layout info of a form in an App.',
      successDescription: 'success case of app/form/layout/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKGuestGuestSpaceIdV1AppMoveJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/app/move.json',
      tags: ['APPS'],
      summary: 'Post app move (guest space)',
      description: 'Changes the Space where an App belongs to.',
      successDescription: 'success case of app/move/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  getKGuestGuestSpaceIdV1AppNotificationsGeneralJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/notifications/general.json',
      tags: ['APPS'],
      summary: 'Get app notifications general (guest space)',
      description: 'Gets the General Notification settings of the App.',
      successDescription: 'success case of app/notifications/general/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppNotificationsPerRecordJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/notifications/perRecord.json',
      tags: ['APPS'],
      summary: 'Get app notifications per record (guest space)',
      description: 'Gets the Per Record Notification settings of the App.',
      successDescription: 'success case of app/notifications/perRecord/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppNotificationsReminderJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/notifications/reminder.json',
      tags: ['APPS'],
      summary: 'Get app notifications reminder (guest space)',
      description: 'Gets the Reminder Notification settings of the App.',
      successDescription: 'success case of app/notifications/reminder/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppPluginsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/plugins.json',
      tags: ['APPS'],
      summary: 'Get app plugins (guest space)',
      description: 'Gets the list of Plug-ins added to an App.',
      successDescription: 'success case of app/plugins/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppReportsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/reports.json',
      tags: ['APPS'],
      summary: 'Get app reports (guest space)',
      description: 'Gets the Graph settings of the App.',
      successDescription: 'success case of app/reports/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppSettingsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/settings.json',
      tags: ['APPS'],
      summary: 'Get app settings (guest space)',
      description: 'Gets the description, name, icon, revision and color theme of an App.',
      successDescription: 'success case of app/settings/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppStatusJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/status.json',
      tags: ['APPS'],
      summary: 'Get app status (guest space)',
      description: 'Gets the process management settings of an App.',
      successDescription: 'success case of app/status/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppViewsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/app/views.json',
      tags: ['APPS'],
      summary: 'Get app views (guest space)',
      description: 'Gets the View settings of an App.',
      successDescription: 'success case of app/views/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1AppsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/apps.json',
      tags: ['APPS'],
      summary: 'Get apps (guest space)',
      description:
        'Gets general information of multiple Apps, including the name, description, related Space, creator and updater information.',
      successDescription: 'success case of apps/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        codes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        spaceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.object({ apps: v.array(AppsGetAppWithSpaceIdFormSchema) })),
  getKGuestGuestSpaceIdV1AppsStatisticsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/apps/statistics.json',
      tags: ['APPS'],
      summary: 'Get apps statistics (guest space)',
      successDescription: 'success case of apps/statistics/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ apps: v.array(AppsStatisticsGetAppFormSchema) }))),
  postKGuestGuestSpaceIdV1BulkRequestJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/bulkRequest.json',
      tags: ['BULKREQUESTS'],
      summary: 'Post bulk request (guest space)',
      description: 'Runs multiple API requests sequentially to multiple Apps.',
      successDescription: 'success case of bulkRequest/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1FieldAclJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/field/acl.json',
      tags: ['FIELDS'],
      summary: 'Get field acl (guest space)',
      description: 'Gets the Field permission settings of an App.',
      successDescription: 'success case of field/acl/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({ rights: v.array(FieldAclGetRightSchema), revision: v.optional(v.string()) }),
    ),
  putKGuestGuestSpaceIdV1FieldAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/field/acl.json',
      tags: ['FIELDS'],
      summary: 'Put field acl (guest space)',
      description: 'Updates the Field permission settings of an App.',
      successDescription: 'success case of field/acl/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKGuestGuestSpaceIdV1FileJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/file.json',
      tags: ['FILES'],
      summary: 'Download file (guest space)',
      description: 'Downloads files from an attachment field in an app.',
      successDescription: 'success case of file/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fileKey: v.string(),
      }),
    ),
  postKGuestGuestSpaceIdV1FileJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/file.json',
      tags: ['FILES'],
      summary: 'Upload file (guest space)',
      description: 'Uploads a file to Kintone.',
      successDescription: 'success case of file/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ fileKey: v.string() })),
  getKGuestGuestSpaceIdV1FormJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/form.json',
      tags: ['FORMS'],
      summary: 'Get form (guest space)',
      description: 'Retrieves the form details of an app.',
      successDescription: 'success case of form/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKGuestGuestSpaceIdV1GuestsJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/guests.json',
      tags: ['GUESTS'],
      summary: 'Post guests (guest space)',
      description: 'Adds Guest users to Kintone.',
      successDescription: 'success case of guests/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  deleteKGuestGuestSpaceIdV1GuestsJson: oc
    .route({
      method: 'DELETE',
      path: '/k/guest/{guestSpaceId}/v1/guests.json',
      tags: ['GUESTS'],
      summary: 'Delete guests (guest space)',
      description: 'Deletes a Guest user from Kintone.',
      successDescription: 'success case of guests/delete',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  postKGuestGuestSpaceIdV1PluginJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/plugin.json',
      tags: ['PLUGINS'],
      summary: 'Install plugin (guest space)',
      description: 'Imports a plug-in into Kintone.',
      successDescription: 'success case of plugin/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ id: v.string(), version: v.string() }))),
  putKGuestGuestSpaceIdV1PluginJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/plugin.json',
      tags: ['PLUGINS'],
      summary: 'Put plugin (guest space)',
      description: 'Updates an imported plug-in in Kintone.',
      successDescription: 'success case of plugin/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ id: v.string(), version: v.string() }))),
  deleteKGuestGuestSpaceIdV1PluginJson: oc
    .route({
      method: 'DELETE',
      path: '/k/guest/{guestSpaceId}/v1/plugin.json',
      tags: ['PLUGINS'],
      summary: 'Uninstall plugin (guest space)',
      description: 'Uninstalls a plug-in from the Kintone environment.',
      successDescription: 'success case of plugin/delete',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(v.string(), v.description('The ID of the plug-in.')),
      }),
    )
    .output(v.object({})),
  getKGuestGuestSpaceIdV1PluginAppsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/plugin/apps.json',
      tags: ['PLUGINS'],
      summary: 'Get plugin apps (guest space)',
      description: 'Gets Apps that have the specified plug-In added.',
      successDescription: 'success case of plugin/apps/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ apps: v.array(PluginAppsGetAppDtoSchema) }))),
  getKGuestGuestSpaceIdV1PluginsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/plugins.json',
      tags: ['PLUGINS'],
      summary: 'Get plugins (guest space)',
      description: 'Gets the list of plug-ins imported into Kintone.',
      successDescription: 'success case of plugins/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ plugins: v.array(PluginsGetPluginDtoSchema) }))),
  getKGuestGuestSpaceIdV1PluginsRequiredJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/plugins/required.json',
      tags: ['PLUGINS'],
      summary: 'Get plugins required (guest space)',
      description:
        'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.',
      successDescription: 'success case of plugins/required/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ plugins: v.array(PluginsRequiredGetPluginDtoSchema) }))),
  postKGuestGuestSpaceIdV1PreviewAppJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/preview/app.json',
      tags: ['PREVIEWS'],
      summary: 'Post preview app (guest space)',
      description: 'Creates a preview App.',
      successDescription: 'success case of preview/app/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ app: v.string(), revision: v.string() }))),
  getKGuestGuestSpaceIdV1PreviewAppAclJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app acl (guest space)',
      description: 'Gets the App permissions of an App.',
      successDescription: 'success case of preview/app/acl/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(v.object({ rights: v.array(PreviewAppAclGetRightSchema), revision: v.string() })),
    ),
  putKGuestGuestSpaceIdV1PreviewAppAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app acl (guest space)',
      description: 'Updates the App permissions of an App.',
      successDescription: 'success case of preview/app/acl/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppActionsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/actions.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app actions (guest space)',
      description: 'Gets the Action settings of the App.',
      successDescription: 'success case of preview/app/actions/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppActionsJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/actions.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app actions (guest space)',
      description: 'Updates the Action settings of the App.',
      successDescription: 'success case of preview/app/actions/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1PreviewAppAdminNotesJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app admin notes (guest space)',
      description: 'Gets notes for app administrator and their settings.',
      successDescription: 'success case of preview/app/adminNotes/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppAdminNotesJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app admin notes (guest space)',
      description: 'Update the notes for App administrators and their settings.',
      successDescription: 'success case of preview/app/adminNotes/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppCustomizeJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/customize.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app customize (guest space)',
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
      successDescription: 'success case of preview/app/customize/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppCustomizeJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/customize.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app customize (guest space)',
      description: 'Updates the JavaScript and CSS Customization settings of an App.',
      successDescription: 'success case of preview/app/customize/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppDeployJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/deploy.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app deploy (guest space)',
      description: 'Gets the deployment status of the App settings for multiple Apps.',
      successDescription: 'success case of preview/app/deploy/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        apps: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.object({ apps: v.array(PreviewAppDeployGetAppFormSchema) })),
  postKGuestGuestSpaceIdV1PreviewAppDeployJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/deploy.json',
      tags: ['PREVIEWS'],
      summary: 'Deploy app (guest space)',
      description: 'Updates the settings of a pre-live App to the live App.',
      successDescription: 'success case of preview/app/deploy/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  getKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app form fields (guest space)',
      description: 'Gets the list of fields and field settings of an App.',
      successDescription: 'success case of preview/app/form/fields/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json',
      tags: ['PREVIEWS'],
      summary: 'Post preview app form fields (guest space)',
      description: 'Adds fields to a form of an App.',
      successDescription: 'success case of preview/app/form/fields/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  putKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app form fields (guest space)',
      description: 'Updates the field settings of fields in a form of an App.',
      successDescription: 'success case of preview/app/form/fields/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: oc
    .route({
      method: 'DELETE',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json',
      tags: ['PREVIEWS'],
      summary: 'Delete preview app form fields (guest space)',
      description: 'Deletes fields from a form of an App.',
      successDescription: 'success case of preview/app/form/fields/delete',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppFormLayoutJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app form layout (guest space)',
      description: 'Gets the field layout info of a form in an App.',
      successDescription: 'success case of preview/app/form/layout/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppFormLayoutJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app form layout (guest space)',
      description: 'Updates the field layout info of a form in an App.',
      successDescription: 'success case of preview/app/form/layout/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications general (guest space)',
      description: 'Gets the General Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/general/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications general (guest space)',
      description: 'Updates the General Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/general/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications per record (guest space)',
      description: 'Gets the Per Record Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/perRecord/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications per record (guest space)',
      description: 'Updates the Per Record Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/perRecord/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications reminder (guest space)',
      description: 'Gets the Reminder Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/reminder/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications reminder (guest space)',
      description: 'Updates the Reminder Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/reminder/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppPluginsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/plugins.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app plugins (guest space)',
      description: 'Gets the list of Plug-ins added to an App.',
      successDescription: 'success case of preview/app/plugins/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKGuestGuestSpaceIdV1PreviewAppPluginsJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/plugins.json',
      tags: ['PREVIEWS'],
      summary: 'Post preview app plugins (guest space)',
      description: 'Adds Plug-ins to an App.',
      successDescription: 'success case of preview/app/plugins/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKGuestGuestSpaceIdV1PreviewAppReportsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/reports.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app reports (guest space)',
      description: 'Gets the Graph settings of the App.',
      successDescription: 'success case of preview/app/reports/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppReportsJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/reports.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app reports (guest space)',
      description: 'Updates the Graph settings of the App.',
      successDescription: 'success case of preview/app/reports/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1PreviewAppSettingsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/settings.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app settings (guest space)',
      description: 'Gets the description, name, icon, revision and color theme of an App.',
      successDescription: 'success case of preview/app/settings/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppSettingsJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/settings.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app settings (guest space)',
      description: 'Updates the description, name, icon, revision and color theme of an App.',
      successDescription: 'success case of preview/app/settings/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewAppStatusJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/status.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app status (guest space)',
      description: 'Gets the process management settings of an App.',
      successDescription: 'success case of preview/app/status/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppStatusJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/status.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app status (guest space)',
      description: 'Updates the process management settings of an App.',
      successDescription: 'success case of preview/app/status/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKGuestGuestSpaceIdV1PreviewAppViewsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/views.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app views (guest space)',
      description: 'Gets the View settings of an App.',
      successDescription: 'success case of preview/app/views/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewAppViewsJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/app/views.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app views (guest space)',
      description: 'Updates the View settings of an App.',
      successDescription: 'success case of preview/app/views/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1PreviewFieldAclJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/field/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview field acl (guest space)',
      description: 'Gets the Field permission settings of an App.',
      successDescription: 'success case of preview/field/acl/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(v.object({ rights: v.array(PreviewFieldAclGetRightSchema), revision: v.string() })),
    ),
  putKGuestGuestSpaceIdV1PreviewFieldAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/field/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview field acl (guest space)',
      description: 'Updates the Field permission settings of an App.',
      successDescription: 'success case of preview/field/acl/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1PreviewFormJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/form.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview form (guest space)',
      description: 'Retrieves the form details of an app.',
      successDescription: 'success case of preview/form/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1PreviewRecordAclJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/preview/record/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview record acl (guest space)',
      description: 'Gets the Record permission settings of an App.',
      successDescription: 'success case of preview/record/acl/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1PreviewRecordAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/preview/record/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview record acl (guest space)',
      description: 'Updates the Record permission settings of an App.',
      successDescription: 'success case of preview/record/acl/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1RecordJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/record.json',
      tags: ['RECORDS'],
      summary: 'Get record (guest space)',
      description:
        'Retrieves details of 1 record from an App by specifying the App ID and Record ID.',
      successDescription: 'success case of record/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ record: v.record(v.string(), RecordObjectSchema) })),
  postKGuestGuestSpaceIdV1RecordJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/record.json',
      tags: ['RECORDS'],
      summary: 'Post record (guest space)',
      description: 'Adds 1 record to an App.',
      successDescription: 'success case of record/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ id: v.string(), revision: v.string() })),
  putKGuestGuestSpaceIdV1RecordJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/record.json',
      tags: ['RECORDS'],
      summary: 'Put record (guest space)',
      description:
        'Updates details of 1 record in an App by specifying its record number, or a different unique key.',
      successDescription: 'success case of record/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ revision: v.string() })),
  getKGuestGuestSpaceIdV1RecordAclJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/record/acl.json',
      tags: ['RECORDS'],
      summary: 'Get record acl (guest space)',
      description: 'Gets the Record permission settings of an App.',
      successDescription: 'success case of record/acl/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({ rights: v.array(RecordAclGetRightSchema), revision: v.optional(v.string()) }),
    ),
  putKGuestGuestSpaceIdV1RecordAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/record/acl.json',
      tags: ['RECORDS'],
      summary: 'Put record acl (guest space)',
      description: 'Updates the Record permission settings of an App.',
      successDescription: 'success case of record/acl/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ revision: v.string() }))),
  putKGuestGuestSpaceIdV1RecordAssigneesJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/record/assignees.json',
      tags: ['RECORDS'],
      summary: 'Put record assignees (guest space)',
      description:
        'Updates the Assignees of a Record status, that was set with the Process Management feature.',
      successDescription: 'success case of record/assignees/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ revision: v.string() }))),
  postKGuestGuestSpaceIdV1RecordCommentJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/record/comment.json',
      tags: ['RECORDS'],
      summary: 'Post record comment (guest space)',
      description: 'Add a comment to a record in an App.',
      successDescription: 'success case of record/comment/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ id: v.string() })),
  deleteKGuestGuestSpaceIdV1RecordCommentJson: oc
    .route({
      method: 'DELETE',
      path: '/k/guest/{guestSpaceId}/v1/record/comment.json',
      tags: ['RECORDS'],
      summary: 'Delete record comment (guest space)',
      description: 'Delete a comment in a record in an app.',
      successDescription: 'success case of record/comment/delete',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  getKGuestGuestSpaceIdV1RecordCommentsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/record/comments.json',
      tags: ['RECORDS'],
      summary: 'Get record comments (guest space)',
      description: 'Retrieves multiple comments from a record in an app.',
      successDescription: 'success case of record/comments/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        record: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1RecordStatusJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/record/status.json',
      tags: ['RECORDS'],
      summary: 'Put record status (guest space)',
      description:
        'Updates the Status of a record of an App, that was set with the Process Management feature.',
      successDescription: 'success case of record/status/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKGuestGuestSpaceIdV1RecordsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/records.json',
      tags: ['RECORDS'],
      summary: 'Get records (guest space)',
      description:
        'Retrieves details of multiple records from an App by specifying the App ID and a query string.',
      successDescription: 'success case of records/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        query: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        totalCount: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        records: v.array(v.record(v.string(), RecordObjectSchema)),
        totalCount: v.optional(v.nullable(v.string())),
      }),
    ),
  postKGuestGuestSpaceIdV1RecordsJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/records.json',
      tags: ['RECORDS'],
      summary: 'Post records (guest space)',
      description: 'Adds multiple records to an App.',
      successDescription: 'success case of records/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ ids: v.array(v.string()), revisions: v.array(v.string()) })),
  putKGuestGuestSpaceIdV1RecordsJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/records.json',
      tags: ['RECORDS'],
      summary: 'Put records (guest space)',
      description:
        'Updates details of multiple records in an App, by specifying their record numbers, or their unique keys.',
      successDescription: 'success case of records/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  deleteKGuestGuestSpaceIdV1RecordsJson: oc
    .route({
      method: 'DELETE',
      path: '/k/guest/{guestSpaceId}/v1/records.json',
      tags: ['RECORDS'],
      summary: 'Delete records (guest space)',
      description: 'Deletes multiple records in an app.',
      successDescription: 'success case of records/delete',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  getKGuestGuestSpaceIdV1RecordsAclEvaluateJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/records/acl/evaluate.json',
      tags: ['RECORDS'],
      summary: 'Get records acl evaluate (guest space)',
      description: "Evaluates the API users permission's for records and fields within an App.",
      successDescription: 'success case of records/acl/evaluate/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.partial(v.object({ rights: v.array(RecordsAclEvaluateGetRightSchema) }))),
  getKGuestGuestSpaceIdV1RecordsCursorJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/records/cursor.json',
      tags: ['RECORDS'],
      summary: 'Get records cursor (guest space)',
      description: 'Retrieves multiple records from an App by specifying the cursor ID.',
      successDescription: 'success case of records/cursor/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.string(),
      }),
    )
    .output(
      v.object({ next: v.boolean(), records: v.array(v.record(v.string(), RecordObjectSchema)) }),
    ),
  postKGuestGuestSpaceIdV1RecordsCursorJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/records/cursor.json',
      tags: ['RECORDS'],
      summary: 'Post records cursor (guest space)',
      description: 'Adds a cursor so that large amount of records can be obtained from an App.',
      successDescription: 'success case of records/cursor/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({ id: v.string(), totalCount: v.string() })),
  deleteKGuestGuestSpaceIdV1RecordsCursorJson: oc
    .route({
      method: 'DELETE',
      path: '/k/guest/{guestSpaceId}/v1/records/cursor.json',
      tags: ['RECORDS'],
      summary: 'Delete records cursor (guest space)',
      description: 'Deletes a cursor by specifying the cursor ID.',
      successDescription: 'success case of records/cursor/delete',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(v.string(), v.description('The cursor ID.')),
      }),
    )
    .output(v.object({})),
  putKGuestGuestSpaceIdV1RecordsStatusJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/records/status.json',
      tags: ['RECORDS'],
      summary: 'Put records status (guest space)',
      description:
        'Updates the Statuses of Multiple records of an App, that were set with the Process Management feature.',
      successDescription: 'success case of records/status/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKGuestGuestSpaceIdV1SearchJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/search.json',
      tags: ['SEARCHS'],
      summary: 'Post search (guest space)',
      description: 'Searches across Kintone, including App records and Thread posts.',
      successDescription: 'success case of search/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKGuestGuestSpaceIdV1SpaceJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/space.json',
      tags: ['SPACES'],
      summary: 'Get space (guest space)',
      description: 'Gets information of a Space.',
      successDescription: 'success case of space/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1SpaceJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/space.json',
      tags: ['SPACES'],
      summary: 'Put space (guest space)',
      description: 'Updates the settings of a Space.',
      successDescription: 'success case of space/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  deleteKGuestGuestSpaceIdV1SpaceJson: oc
    .route({
      method: 'DELETE',
      path: '/k/guest/{guestSpaceId}/v1/space.json',
      tags: ['SPACES'],
      summary: 'Delete space (guest space)',
      description: 'Deletes a Space.',
      successDescription: 'success case of space/delete',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  putKGuestGuestSpaceIdV1SpaceBodyJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/space/body.json',
      tags: ['SPACES'],
      summary: 'Put space body (guest space)',
      description: 'Updates the body of a Space.',
      successDescription: 'success case of space/body/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  putKGuestGuestSpaceIdV1SpaceGuestsJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/space/guests.json',
      tags: ['SPACES'],
      summary: 'Put space guests (guest space)',
      successDescription: 'success case of space/guests/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  getKGuestGuestSpaceIdV1SpaceMembersJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/space/members.json',
      tags: ['SPACES'],
      summary: 'Get space members (guest space)',
      description: 'Gets the list of Space Members of a Space.',
      successDescription: 'success case of space/members/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKGuestGuestSpaceIdV1SpaceMembersJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/space/members.json',
      tags: ['SPACES'],
      summary: 'Put space members (guest space)',
      description: 'Updates the Members of a Space.',
      successDescription: 'success case of space/members/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  postKGuestGuestSpaceIdV1SpaceThreadJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/space/thread.json',
      tags: ['SPACES'],
      summary: 'Post space thread (guest space)',
      description: 'Adds a Thread in a Space.',
      successDescription: 'success case of space/thread/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ id: v.string() }))),
  putKGuestGuestSpaceIdV1SpaceThreadJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/space/thread.json',
      tags: ['SPACES'],
      summary: 'Put space thread (guest space)',
      description: 'Updates a Thread of a Space.',
      successDescription: 'success case of space/thread/put',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.object({})),
  postKGuestGuestSpaceIdV1SpaceThreadCommentJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/space/thread/comment.json',
      tags: ['SPACES'],
      summary: 'Post space thread comment (guest space)',
      description: 'Adds a comment to a Thread of a Space.',
      successDescription: 'success case of space/thread/comment/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ id: v.string() }))),
  getKGuestGuestSpaceIdV1SpacesStatisticsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/spaces/statistics.json',
      tags: ['SPACES'],
      summary: 'Get spaces statistics (guest space)',
      successDescription: 'success case of spaces/statistics/get',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ spaces: v.array(SpacesStatisticsGetSpaceFormSchema) }))),
  postKGuestGuestSpaceIdV1TemplateSpaceJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/{guestSpaceId}/v1/template/space.json',
      tags: ['TEMPLATES'],
      summary: 'Post template space (guest space)',
      description: 'Creates a Space from a Space template.',
      successDescription: 'success case of template/space/post',
    })
    .input(
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.partial(v.object({ id: v.string() }))),
  postKGuestV1SearchJson: oc
    .route({
      method: 'POST',
      path: '/k/guest/v1/search.json',
      tags: ['SEARCHS'],
      summary: 'Post search (all participating guest spaces)',
      description: 'Searches across Kintone, including App records and Thread posts.',
      successDescription: 'success case of search/post',
    })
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
    ),
  getKV1AppJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app.json',
      tags: ['APPS'],
      summary: 'Get app',
      description:
        'Gets general information of an App, including the name, description, related Space, creator and updater information.',
      successDescription: 'success case of app/get',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppAclJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/acl.json',
      tags: ['APPS'],
      summary: 'Get app acl',
      description: 'Gets the App permissions of an App.',
      successDescription: 'success case of app/acl/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ rights: v.array(AppAclGetRightSchema), revision: v.optional(v.string()) })),
  putKV1AppAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/app/acl.json',
      tags: ['APPS'],
      summary: 'Put app acl',
      description: 'Updates the App permissions of an App.',
      successDescription: 'success case of app/acl/put',
    })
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKV1AppActionsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/actions.json',
      tags: ['APPS'],
      summary: 'Get app actions',
      description: 'Gets the Action settings of the App.',
      successDescription: 'success case of app/actions/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppAdminNotesJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/adminNotes.json',
      tags: ['APPS'],
      summary: 'Get app admin notes',
      description: 'Gets notes for app administrator and their settings.',
      successDescription: 'success case of app/adminNotes/get',
    })
    .input(v.object({ app: v.string() }))
    .output(
      v.object({
        content: v.string(),
        includeInTemplateAndDuplicates: v.optional(v.boolean()),
        revision: v.optional(v.string()),
      }),
    ),
  getKV1AppCustomizeJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/customize.json',
      tags: ['APPS'],
      summary: 'Get app customize',
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
      successDescription: 'success case of app/customize/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppFormFieldsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/form/fields.json',
      tags: ['APPS'],
      summary: 'Get app form fields',
      description: 'Gets the list of fields and field settings of an App.',
      successDescription: 'success case of app/form/fields/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppFormLayoutJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/form/layout.json',
      tags: ['APPS'],
      summary: 'Get app form layout',
      description: 'Gets the field layout info of a form in an App.',
      successDescription: 'success case of app/form/layout/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKV1AppMoveJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/app/move.json',
      tags: ['APPS'],
      summary: 'Post app move',
      description: 'Changes the Space where an App belongs to.',
      successDescription: 'success case of app/move/post',
    })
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
    .output(v.object({})),
  getKV1AppNotificationsGeneralJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/notifications/general.json',
      tags: ['APPS'],
      summary: 'Get app notifications general',
      description: 'Gets the General Notification settings of the App.',
      successDescription: 'success case of app/notifications/general/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppNotificationsPerRecordJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/notifications/perRecord.json',
      tags: ['APPS'],
      summary: 'Get app notifications per record',
      description: 'Gets the Per Record Notification settings of the App.',
      successDescription: 'success case of app/notifications/perRecord/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppNotificationsReminderJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/notifications/reminder.json',
      tags: ['APPS'],
      summary: 'Get app notifications reminder',
      description: 'Gets the Reminder Notification settings of the App.',
      successDescription: 'success case of app/notifications/reminder/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppPluginsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/plugins.json',
      tags: ['APPS'],
      summary: 'Get app plugins',
      description: 'Gets the list of Plug-ins added to an App.',
      successDescription: 'success case of app/plugins/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppReportsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/reports.json',
      tags: ['APPS'],
      summary: 'Get app reports',
      description: 'Gets the Graph settings of the App.',
      successDescription: 'success case of app/reports/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppSettingsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/settings.json',
      tags: ['APPS'],
      summary: 'Get app settings',
      description: 'Gets the description, name, icon, revision and color theme of an App.',
      successDescription: 'success case of app/settings/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppStatusJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/status.json',
      tags: ['APPS'],
      summary: 'Get app status',
      description: 'Gets the process management settings of an App.',
      successDescription: 'success case of app/status/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppViewsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/app/views.json',
      tags: ['APPS'],
      summary: 'Get app views',
      description: 'Gets the View settings of an App.',
      successDescription: 'success case of app/views/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1AppsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/apps.json',
      tags: ['APPS'],
      summary: 'Get apps',
      description:
        'Gets general information of multiple Apps, including the name, description, related Space, creator and updater information.',
      successDescription: 'success case of apps/get',
    })
    .input(
      v.object({
        codes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        spaceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.object({ apps: v.array(AppsGetAppWithSpaceIdFormSchema) })),
  getKV1AppsStatisticsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/apps/statistics.json',
      tags: ['APPS'],
      summary: 'Get apps statistics',
      successDescription: 'success case of apps/statistics/get',
    })
    .input(v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()) }))
    .output(v.partial(v.object({ apps: v.array(AppsStatisticsGetAppFormSchema) }))),
  postKV1BulkRequestJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/bulkRequest.json',
      tags: ['BULKREQUESTS'],
      summary: 'Post bulk request',
      description: 'Runs multiple API requests sequentially to multiple Apps.',
      successDescription: 'success case of bulkRequest/post',
    })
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
    ),
  getKV1FieldAclJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/field/acl.json',
      tags: ['FIELDS'],
      summary: 'Get field acl',
      description: 'Gets the Field permission settings of an App.',
      successDescription: 'success case of field/acl/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({ rights: v.array(FieldAclGetRightSchema), revision: v.optional(v.string()) }),
    ),
  putKV1FieldAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/field/acl.json',
      tags: ['FIELDS'],
      summary: 'Put field acl',
      description: 'Updates the Field permission settings of an App.',
      successDescription: 'success case of field/acl/put',
    })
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKV1FileJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/file.json',
      tags: ['FILES'],
      summary: 'Download file',
      description: 'Downloads files from an attachment field in an app.',
      successDescription: 'success case of file/get',
    })
    .input(v.object({ fileKey: v.string() })),
  postKV1FileJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/file.json',
      tags: ['FILES'],
      summary: 'Upload file',
      description: 'Uploads a file to Kintone.',
      successDescription: 'success case of file/post',
    })
    .output(v.object({ fileKey: v.string() })),
  getKV1FormJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/form.json',
      tags: ['FORMS'],
      summary: 'Get form',
      description: 'Retrieves the form details of an app.',
      successDescription: 'success case of form/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKV1GuestsJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/guests.json',
      tags: ['GUESTS'],
      summary: 'Post guests',
      description: 'Adds Guest users to Kintone.',
      successDescription: 'success case of guests/post',
    })
    .input(
      v.object({
        guests: v.pipe(
          v.array(GuestsPostGuestUserFormSchema),
          v.description('A list of Guest user data.'),
        ),
      }),
    )
    .output(v.object({})),
  deleteKV1GuestsJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/guests.json',
      tags: ['GUESTS'],
      summary: 'Delete guests',
      description: 'Deletes a Guest user from Kintone.',
      successDescription: 'success case of guests/delete',
    })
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
    .output(v.object({})),
  postKV1PluginJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/plugin.json',
      tags: ['PLUGINS'],
      summary: 'Install plugin',
      description: 'Imports a plug-in into Kintone.',
      successDescription: 'success case of plugin/post',
    })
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
    .output(v.partial(v.object({ id: v.string(), version: v.string() }))),
  putKV1PluginJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/plugin.json',
      tags: ['PLUGINS'],
      summary: 'Put plugin',
      description: 'Updates an imported plug-in in Kintone.',
      successDescription: 'success case of plugin/put',
    })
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
    .output(v.partial(v.object({ id: v.string(), version: v.string() }))),
  deleteKV1PluginJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/plugin.json',
      tags: ['PLUGINS'],
      summary: 'Uninstall plugin',
      description: 'Uninstalls a plug-in from the Kintone environment.',
      successDescription: 'success case of plugin/delete',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('The ID of the plug-in.')) }))
    .output(v.object({})),
  getKV1PluginAppsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/plugin/apps.json',
      tags: ['PLUGINS'],
      summary: 'Get plugin apps',
      description: 'Gets Apps that have the specified plug-In added.',
      successDescription: 'success case of plugin/apps/get',
    })
    .input(
      v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()), id: v.string() }),
    )
    .output(v.partial(v.object({ apps: v.array(PluginAppsGetAppDtoSchema) }))),
  getKV1PluginsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/plugins.json',
      tags: ['PLUGINS'],
      summary: 'Get plugins',
      description: 'Gets the list of plug-ins imported into Kintone.',
      successDescription: 'success case of plugins/get',
    })
    .input(
      v.object({
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ plugins: v.array(PluginsGetPluginDtoSchema) }))),
  getKV1PluginsRequiredJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/plugins/required.json',
      tags: ['PLUGINS'],
      summary: 'Get plugins required',
      description:
        'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.',
      successDescription: 'success case of plugins/required/get',
    })
    .input(v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()) }))
    .output(v.partial(v.object({ plugins: v.array(PluginsRequiredGetPluginDtoSchema) }))),
  postKV1PreviewAppJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/preview/app.json',
      tags: ['PREVIEWS'],
      summary: 'Post preview app',
      description: 'Creates a preview App.',
      successDescription: 'success case of preview/app/post',
    })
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
    .output(v.partial(v.object({ app: v.string(), revision: v.string() }))),
  getKV1PreviewAppAclJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app acl',
      description: 'Gets the App permissions of an App.',
      successDescription: 'success case of preview/app/acl/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(v.object({ rights: v.array(PreviewAppAclGetRightSchema), revision: v.string() })),
    ),
  putKV1PreviewAppAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app acl',
      description: 'Updates the App permissions of an App.',
      successDescription: 'success case of preview/app/acl/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppActionsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/actions.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app actions',
      description: 'Gets the Action settings of the App.',
      successDescription: 'success case of preview/app/actions/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppActionsJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/actions.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app actions',
      description: 'Updates the Action settings of the App.',
      successDescription: 'success case of preview/app/actions/put',
    })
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
    ),
  getKV1PreviewAppAdminNotesJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/adminNotes.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app admin notes',
      description: 'Gets notes for app administrator and their settings.',
      successDescription: 'success case of preview/app/adminNotes/get',
    })
    .input(v.object({ app: v.string() }))
    .output(
      v.partial(
        v.object({
          content: v.string(),
          includeInTemplateAndDuplicates: v.boolean(),
          revision: v.string(),
        }),
      ),
    ),
  putKV1PreviewAppAdminNotesJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/adminNotes.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app admin notes',
      description: 'Update the notes for App administrators and their settings.',
      successDescription: 'success case of preview/app/adminNotes/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppCustomizeJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/customize.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app customize',
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
      successDescription: 'success case of preview/app/customize/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppCustomizeJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/customize.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app customize',
      description: 'Updates the JavaScript and CSS Customization settings of an App.',
      successDescription: 'success case of preview/app/customize/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppDeployJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/deploy.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app deploy',
      description: 'Gets the deployment status of the App settings for multiple Apps.',
      successDescription: 'success case of preview/app/deploy/get',
    })
    .input(
      v.object({
        apps: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.object({ apps: v.array(PreviewAppDeployGetAppFormSchema) })),
  postKV1PreviewAppDeployJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/preview/app/deploy.json',
      tags: ['PREVIEWS'],
      summary: 'Deploy app',
      description: 'Updates the settings of a pre-live App to the live App.',
      successDescription: 'success case of preview/app/deploy/post',
    })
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
    .output(v.object({})),
  getKV1PreviewAppFormFieldsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/form/fields.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app form fields',
      description: 'Gets the list of fields and field settings of an App.',
      successDescription: 'success case of preview/app/form/fields/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKV1PreviewAppFormFieldsJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/preview/app/form/fields.json',
      tags: ['PREVIEWS'],
      summary: 'Post preview app form fields',
      description: 'Adds fields to a form of an App.',
      successDescription: 'success case of preview/app/form/fields/post',
    })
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
    .output(v.object({ revision: v.string() })),
  putKV1PreviewAppFormFieldsJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/form/fields.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app form fields',
      description: 'Updates the field settings of fields in a form of an App.',
      successDescription: 'success case of preview/app/form/fields/put',
    })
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
    .output(v.object({ revision: v.string() })),
  deleteKV1PreviewAppFormFieldsJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/preview/app/form/fields.json',
      tags: ['PREVIEWS'],
      summary: 'Delete preview app form fields',
      description: 'Deletes fields from a form of an App.',
      successDescription: 'success case of preview/app/form/fields/delete',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppFormLayoutJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/form/layout.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app form layout',
      description: 'Gets the field layout info of a form in an App.',
      successDescription: 'success case of preview/app/form/layout/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppFormLayoutJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/form/layout.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app form layout',
      description: 'Updates the field layout info of a form in an App.',
      successDescription: 'success case of preview/app/form/layout/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppNotificationsGeneralJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/notifications/general.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications general',
      description: 'Gets the General Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/general/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppNotificationsGeneralJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/notifications/general.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications general',
      description: 'Updates the General Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/general/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppNotificationsPerRecordJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/notifications/perRecord.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications per record',
      description: 'Gets the Per Record Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/perRecord/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppNotificationsPerRecordJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/notifications/perRecord.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications per record',
      description: 'Updates the Per Record Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/perRecord/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppNotificationsReminderJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/notifications/reminder.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications reminder',
      description: 'Gets the Reminder Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/reminder/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppNotificationsReminderJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/notifications/reminder.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications reminder',
      description: 'Updates the Reminder Notification settings of the App.',
      successDescription: 'success case of preview/app/notifications/reminder/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppPluginsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/plugins.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app plugins',
      description: 'Gets the list of Plug-ins added to an App.',
      successDescription: 'success case of preview/app/plugins/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  postKV1PreviewAppPluginsJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/preview/app/plugins.json',
      tags: ['PREVIEWS'],
      summary: 'Post preview app plugins',
      description: 'Adds Plug-ins to an App.',
      successDescription: 'success case of preview/app/plugins/post',
    })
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKV1PreviewAppReportsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/reports.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app reports',
      description: 'Gets the Graph settings of the App.',
      successDescription: 'success case of preview/app/reports/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppReportsJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/reports.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app reports',
      description: 'Updates the Graph settings of the App.',
      successDescription: 'success case of preview/app/reports/put',
    })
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
    ),
  getKV1PreviewAppSettingsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/settings.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app settings',
      description: 'Gets the description, name, icon, revision and color theme of an App.',
      successDescription: 'success case of preview/app/settings/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppSettingsJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/settings.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app settings',
      description: 'Updates the description, name, icon, revision and color theme of an App.',
      successDescription: 'success case of preview/app/settings/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewAppStatusJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/status.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app status',
      description: 'Gets the process management settings of an App.',
      successDescription: 'success case of preview/app/status/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppStatusJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/status.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app status',
      description: 'Updates the process management settings of an App.',
      successDescription: 'success case of preview/app/status/put',
    })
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKV1PreviewAppViewsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/app/views.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview app views',
      description: 'Gets the View settings of an App.',
      successDescription: 'success case of preview/app/views/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewAppViewsJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/app/views.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview app views',
      description: 'Updates the View settings of an App.',
      successDescription: 'success case of preview/app/views/put',
    })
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
    ),
  getKV1PreviewFieldAclJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/field/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview field acl',
      description: 'Gets the Field permission settings of an App.',
      successDescription: 'success case of preview/field/acl/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.partial(v.object({ rights: v.array(PreviewFieldAclGetRightSchema), revision: v.string() })),
    ),
  putKV1PreviewFieldAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/field/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview field acl',
      description: 'Updates the Field permission settings of an App.',
      successDescription: 'success case of preview/field/acl/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1PreviewFormJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/form.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview form',
      description: 'Retrieves the form details of an app.',
      successDescription: 'success case of preview/form/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getKV1PreviewRecordAclJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/preview/record/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Get preview record acl',
      description: 'Gets the Record permission settings of an App.',
      successDescription: 'success case of preview/record/acl/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1PreviewRecordAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/preview/record/acl.json',
      tags: ['PREVIEWS'],
      summary: 'Put preview record acl',
      description: 'Updates the Record permission settings of an App.',
      successDescription: 'success case of preview/record/acl/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1RecordJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/record.json',
      tags: ['RECORDS'],
      summary: 'Get record',
      description:
        'Retrieves details of 1 record from an App by specifying the App ID and Record ID.',
      successDescription: 'success case of record/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ record: v.record(v.string(), RecordObjectSchema) })),
  postKV1RecordJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/record.json',
      tags: ['RECORDS'],
      summary: 'Post record',
      description: 'Adds 1 record to an App.',
      successDescription: 'success case of record/post',
    })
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
    .output(v.object({ id: v.string(), revision: v.string() })),
  putKV1RecordJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/record.json',
      tags: ['RECORDS'],
      summary: 'Put record',
      description:
        'Updates details of 1 record in an App by specifying its record number, or a different unique key.',
      successDescription: 'success case of record/put',
    })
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
    .output(v.object({ revision: v.string() })),
  getKV1RecordAclJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/record/acl.json',
      tags: ['RECORDS'],
      summary: 'Get record acl',
      description: 'Gets the Record permission settings of an App.',
      successDescription: 'success case of record/acl/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
      }),
    )
    .output(
      v.object({ rights: v.array(RecordAclGetRightSchema), revision: v.optional(v.string()) }),
    ),
  putKV1RecordAclJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/record/acl.json',
      tags: ['RECORDS'],
      summary: 'Put record acl',
      description: 'Updates the Record permission settings of an App.',
      successDescription: 'success case of record/acl/put',
    })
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
    .output(v.partial(v.object({ revision: v.string() }))),
  putKV1RecordAssigneesJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/record/assignees.json',
      tags: ['RECORDS'],
      summary: 'Put record assignees',
      description:
        'Updates the Assignees of a Record status, that was set with the Process Management feature.',
      successDescription: 'success case of record/assignees/put',
    })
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
    .output(v.partial(v.object({ revision: v.string() }))),
  postKV1RecordAsyncTokenJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/record/async/token.json',
      tags: ['RECORDS'],
      summary: 'Post record async token',
      successDescription: 'success case of record/async/token/post',
    })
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
    ),
  postKV1RecordCommentJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/record/comment.json',
      tags: ['RECORDS'],
      summary: 'Post record comment',
      description: 'Add a comment to a record in an App.',
      successDescription: 'success case of record/comment/post',
    })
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
    .output(v.object({ id: v.string() })),
  deleteKV1RecordCommentJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/record/comment.json',
      tags: ['RECORDS'],
      summary: 'Delete record comment',
      description: 'Delete a comment in a record in an app.',
      successDescription: 'success case of record/comment/delete',
    })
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
    .output(v.object({})),
  getKV1RecordCommentsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/record/comments.json',
      tags: ['RECORDS'],
      summary: 'Get record comments',
      description: 'Retrieves multiple comments from a record in an app.',
      successDescription: 'success case of record/comments/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        record: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
    ),
  putKV1RecordStatusJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/record/status.json',
      tags: ['RECORDS'],
      summary: 'Put record status',
      description:
        'Updates the Status of a record of an App, that was set with the Process Management feature.',
      successDescription: 'success case of record/status/put',
    })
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
    .output(v.partial(v.object({ revision: v.string() }))),
  getKV1RecordsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/records.json',
      tags: ['RECORDS'],
      summary: 'Get records',
      description:
        'Retrieves details of multiple records from an App by specifying the App ID and a query string.',
      successDescription: 'success case of records/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        query: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        totalCount: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        records: v.array(v.record(v.string(), RecordObjectSchema)),
        totalCount: v.optional(v.nullable(v.string())),
      }),
    ),
  postKV1RecordsJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/records.json',
      tags: ['RECORDS'],
      summary: 'Post records',
      description: 'Adds multiple records to an App.',
      successDescription: 'success case of records/post',
    })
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
    .output(v.object({ ids: v.array(v.string()), revisions: v.array(v.string()) })),
  putKV1RecordsJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/records.json',
      tags: ['RECORDS'],
      summary: 'Put records',
      description:
        'Updates details of multiple records in an App, by specifying their record numbers, or their unique keys.',
      successDescription: 'success case of records/put',
    })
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
    ),
  deleteKV1RecordsJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/records.json',
      tags: ['RECORDS'],
      summary: 'Delete records',
      description: 'Deletes multiple records in an app.',
      successDescription: 'success case of records/delete',
    })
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
    .output(v.object({})),
  getKV1RecordsAclEvaluateJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/records/acl/evaluate.json',
      tags: ['RECORDS'],
      summary: 'Get records acl evaluate',
      description: "Evaluates the API users permission's for records and fields within an App.",
      successDescription: 'success case of records/acl/evaluate/get',
    })
    .input(
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.partial(v.object({ rights: v.array(RecordsAclEvaluateGetRightSchema) }))),
  getKV1RecordsCursorJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/records/cursor.json',
      tags: ['RECORDS'],
      summary: 'Get records cursor',
      description: 'Retrieves multiple records from an App by specifying the cursor ID.',
      successDescription: 'success case of records/cursor/get',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.object({ next: v.boolean(), records: v.array(v.record(v.string(), RecordObjectSchema)) }),
    ),
  postKV1RecordsCursorJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/records/cursor.json',
      tags: ['RECORDS'],
      summary: 'Post records cursor',
      description: 'Adds a cursor so that large amount of records can be obtained from an App.',
      successDescription: 'success case of records/cursor/post',
    })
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
    .output(v.object({ id: v.string(), totalCount: v.string() })),
  deleteKV1RecordsCursorJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/records/cursor.json',
      tags: ['RECORDS'],
      summary: 'Delete records cursor',
      description: 'Deletes a cursor by specifying the cursor ID.',
      successDescription: 'success case of records/cursor/delete',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('The cursor ID.')) }))
    .output(v.object({})),
  putKV1RecordsStatusJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/records/status.json',
      tags: ['RECORDS'],
      summary: 'Put records status',
      description:
        'Updates the Statuses of Multiple records of an App, that were set with the Process Management feature.',
      successDescription: 'success case of records/status/put',
    })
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
    ),
  postKV1SearchJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/search.json',
      tags: ['SEARCHS'],
      summary: 'Post search',
      description: 'Searches across Kintone, including App records and Thread posts.',
      successDescription: 'success case of search/post',
    })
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
    ),
  getKV1SpaceJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/space.json',
      tags: ['SPACES'],
      summary: 'Get space',
      description: 'Gets information of a Space.',
      successDescription: 'success case of space/get',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1SpaceJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/space.json',
      tags: ['SPACES'],
      summary: 'Put space',
      description: 'Updates the settings of a Space.',
      successDescription: 'success case of space/put',
    })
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
    .output(v.object({})),
  deleteKV1SpaceJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/space.json',
      tags: ['SPACES'],
      summary: 'Delete space',
      description: 'Deletes a Space.',
      successDescription: 'success case of space/delete',
    })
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
    .output(v.object({})),
  putKV1SpaceBodyJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/space/body.json',
      tags: ['SPACES'],
      summary: 'Put space body',
      description: 'Updates the body of a Space.',
      successDescription: 'success case of space/body/put',
    })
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
    .output(v.object({})),
  getKV1SpaceMembersJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/space/members.json',
      tags: ['SPACES'],
      summary: 'Get space members',
      description: 'Gets the list of Space Members of a Space.',
      successDescription: 'success case of space/members/get',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  putKV1SpaceMembersJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/space/members.json',
      tags: ['SPACES'],
      summary: 'Put space members',
      description: 'Updates the Members of a Space.',
      successDescription: 'success case of space/members/put',
    })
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
    .output(v.object({})),
  postKV1SpaceThreadJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/space/thread.json',
      tags: ['SPACES'],
      summary: 'Post space thread',
      description: 'Adds a Thread in a Space.',
      successDescription: 'success case of space/thread/post',
    })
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
    .output(v.partial(v.object({ id: v.string() }))),
  putKV1SpaceThreadJson: oc
    .route({
      method: 'PUT',
      path: '/k/v1/space/thread.json',
      tags: ['SPACES'],
      summary: 'Put space thread',
      description: 'Updates a Thread of a Space.',
      successDescription: 'success case of space/thread/put',
    })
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
    .output(v.object({})),
  postKV1SpaceThreadCommentJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/space/thread/comment.json',
      tags: ['SPACES'],
      summary: 'Post space thread comment',
      description: 'Adds a comment to a Thread of a Space.',
      successDescription: 'success case of space/thread/comment/post',
    })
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
    .output(v.partial(v.object({ id: v.string() }))),
  getKV1SpacesStatisticsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/spaces/statistics.json',
      tags: ['SPACES'],
      summary: 'Get spaces statistics',
      successDescription: 'success case of spaces/statistics/get',
    })
    .input(v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()) }))
    .output(v.partial(v.object({ spaces: v.array(SpacesStatisticsGetSpaceFormSchema) }))),
  postKV1TemplateSpaceJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/template/space.json',
      tags: ['TEMPLATES'],
      summary: 'Post template space',
      description: 'Creates a Space from a Space template.',
      successDescription: 'success case of template/space/post',
    })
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
    .output(v.partial(v.object({ id: v.string() }))),
}
