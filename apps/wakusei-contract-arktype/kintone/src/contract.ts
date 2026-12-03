import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        threadId: 'string | null',
        spaceId: 'string | null',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        creator: type({ 'code?': 'string', 'name?': 'string' }),
        code: 'string',
        modifiedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        appId: 'string',
        modifier: type({ 'code?': 'string', 'name?': 'string' }),
        name: 'string',
        description: 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ rights: type(AppAclGetRightSchema).array(), 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(AppAclPutRightSchema)
          .array()
          .describe(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({ actions: type({ '[string]': AppActionsGetActionSchema }), 'revision?': 'string' }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string'),
      }),
    )
    .output(
      type({
        content: 'string',
        'includeInTemplateAndDuplicates?': 'boolean',
        'revision?': 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'desktop?': type({
          'css?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
          'js?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
        }),
        'scope?': "'ALL' | 'ADMIN' | 'NONE'",
        'mobile?': type({
          'css?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
          'js?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
        }),
        revision: 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              AppFormFieldsGetCalcFieldFormSchema,
                                                            ).or(
                                                              AppFormFieldsGetCategoryFieldFormSchema,
                                                            ),
                                                          ).or(AppFormFieldsGetDateFieldFormSchema),
                                                        ).or(
                                                          AppFormFieldsGetDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(AppFormFieldsGetDecimalFieldFormSchema),
                                                    ).or(AppFormFieldsGetEditorFieldFormSchema),
                                                  ).or(AppFormFieldsGetFileFieldFormSchema),
                                                ).or(AppFormFieldsGetGroupFieldFormSchema),
                                              ).or(AppFormFieldsGetGroupSelectFieldFormSchema),
                                            ).or(AppFormFieldsGetLinkFieldFormSchema),
                                          ).or(AppFormFieldsGetLookupFieldFormSchema),
                                        ).or(AppFormFieldsGetModifiedAtFieldFormSchema),
                                      ).or(AppFormFieldsGetModifierFieldFormSchema),
                                    ).or(AppFormFieldsGetMultipleCheckFieldFormSchema),
                                  ).or(AppFormFieldsGetMultipleLineTextFieldFormSchema),
                                ).or(AppFormFieldsGetMultipleSelectFieldFormSchema),
                              ).or(AppFormFieldsGetOrganizationSelectFieldFormSchema),
                            ).or(AppFormFieldsGetRecordIdFieldFormSchema),
                          ).or(AppFormFieldsGetReferenceTableFieldFormSchema),
                        ).or(AppFormFieldsGetSingleCheckFieldFormSchema),
                      ).or(AppFormFieldsGetSingleLineTextFieldFormSchema),
                    ).or(AppFormFieldsGetSingleSelectFieldFormSchema),
                  ).or(AppFormFieldsGetStatusAssigneeFieldFormSchema),
                ).or(AppFormFieldsGetStatusFieldFormSchema),
              ).or(AppFormFieldsGetTableFormSchema),
            ).or(AppFormFieldsGetTimeFieldFormSchema),
          ).or(AppFormFieldsGetUserSelectFieldFormSchema),
        }),
        revision: 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        layout: type(
          type(type(AppFormLayoutGetRowSchema).or(AppFormLayoutGetGroupRowSchema)).or(
            AppFormLayoutGetSubtableRowSchema,
          ),
        ).array(),
        'revision?': 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'space?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
          ),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'notifyToCommenter?': 'boolean',
        notifications: type(AppNotificationsGeneralGetNotificationSchema).array(),
        'revision?': 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        notifications: type(AppNotificationsPerRecordGetNotificationSchema).array(),
        'revision?': 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'timezone?': 'string | null',
        notifications: type(AppNotificationsReminderGetNotificationSchema).array(),
        'revision?': 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'JA' | 'EN' | 'ZH' | 'ES'"),
      }),
    )
    .output(
      type({ 'plugins?': type(AppPluginsGetPluginFormSchema).array(), 'revision?': 'string' }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        reports: type({
          '[string]': type(AppReportsGetReportSchema).or(AppReportsGetReportWithChartModeSchema),
        }),
        'revision?': 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        enableComments: 'boolean',
        titleField: AppSettingsGetTitleFieldSchema,
        icon: type(AppSettingsGetIconPresetFormSchema).or(AppSettingsGetIconFileFormSchema),
        description: type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        enableThumbnails: 'boolean',
        enableDuplicateRecord: 'boolean',
        revision: 'string',
        enableInlineRecordEditing: 'boolean',
        enableBulkDeletion: 'boolean',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        theme:
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        numberPrecision: AppSettingsGetNumberPrecisionSchema,
        firstMonthOfFiscalYear: 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'enable?': 'boolean',
        'actions?': type(type(AppStatusGetActionFormSchema).array()).or('null'),
        'states?': type(type({ '[string]': AppStatusGetStateFormSchema })).or('null'),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        views: type({
          '[string]': type(
            type(
              type(
                type(AppViewsGetBuiltinListViewOutputFormSchema).or(
                  AppViewsGetBuiltinCalendarViewOutputFormSchema,
                ),
              ).or(AppViewsGetListViewOutputFormSchema),
            ).or(AppViewsGetCalendarViewOutputFormSchema),
          ).or(AppViewsGetCustomViewOutputFormSchema),
        }),
        'revision?': 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'codes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'spaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ apps: type(AppsGetAppWithSpaceIdFormSchema).array() })),
  getKGuestGuestSpaceIdV1AppsStatisticsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/apps/statistics.json',
      tags: ['APPS'],
      summary: 'Get apps statistics (guest space)',
      successDescription: 'success case of apps/statistics/get',
    })
    .input(
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string'),
        'limit?': type('string'),
      }),
    )
    .output(type({ 'apps?': type(AppsStatisticsGetAppFormSchema).array() })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        requests: type(BulkRequestPostRequestFormSchema)
          .array()
          .describe('An array of requests. The maximum number of requests is 20.'),
      }),
    )
    .output(
      type({
        results: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(BulkRequestPostRecordPostOutputFormSchema).or(
                        BulkRequestPostRecordPutOutputFormSchema,
                      ),
                    ).or(BulkRequestPostRecordStatusPutOutputFormSchema),
                  ).or(BulkRequestPostRecordAssigneesPutOutputFormSchema),
                ).or(BulkRequestPostRecordsDeleteOutputFormSchema),
              ).or(BulkRequestPostRecordsPostOutputFormSchema),
            ).or(BulkRequestPostRecordsPutOutputFormSchema),
          ).or(BulkRequestPostRecordsStatusPutOutputFormSchema),
        ).array(),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ rights: type(FieldAclGetRightSchema).array(), 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(FieldAclPutRightSchema)
          .array()
          .describe('An array listing data of field permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileKey: type('string'),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ fileKey: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'properties?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(FormGetLayoutPropertiesSchema).or(
                                                    FormGetLabelPropertiesSchema,
                                                  ),
                                                ).or(FormGetBultinPropertiesSchema),
                                              ).or(FormGetCalcSimplePropertiesSchema),
                                            ).or(FormGetDateSimplePropertiesSchema),
                                          ).or(FormGetDatetimeSimplePropertiesSchema),
                                        ).or(FormGetDecimalSimplePropertiesSchema),
                                      ).or(FormGetEditorSimplePropertiesSchema),
                                    ).or(FormGetFileSimplePropertiesSchema),
                                  ).or(FormGetLinkSimplePropertiesSchema),
                                ).or(FormGetMultipleLineTextSimplePropertiesSchema),
                              ).or(FormGetMultipleSelectSimplePropertiesSchema),
                            ).or(FormGetSingleLineTextSimplePropertiesSchema),
                          ).or(FormGetSingleSelectSimplePropertiesSchema),
                        ).or(FormGetTimeSimplePropertiesSchema),
                      ).or(FormGetUserSelectSimplePropertiesSchema),
                    ).or(FormGetOrganizationSelectSimplePropertiesSchema),
                  ).or(FormGetGroupSelectSimplePropertiesSchema),
                ).or(FormGetLookupSimplePropertiesSchema),
              ).or(FormGetReferenceTableLayoutPropertiesSchema),
            ).or(FormGetSubTableLayoutPropertiesSchema),
          ).or(FormGetSpacerPropertiesSchema),
        ).array(),
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        guests: type(GuestsPostGuestUserFormSchema).array().describe('A list of Guest user data.'),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        guests: type('string.email[]').describe(
          'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
      }),
    )
    .output(type({ 'id?': 'string', 'version?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
        id: type('string').describe('The ID of the plug-in to be updated.'),
      }),
    )
    .output(type({ 'id?': 'string', 'version?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string').describe('The ID of the plug-in.'),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string'),
        'limit?': type('string'),
        id: type('string'),
      }),
    )
    .output(type({ 'apps?': type(PluginAppsGetAppDtoSchema).array() })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string'),
        'limit?': type('string'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ 'plugins?': type(PluginsGetPluginDtoSchema).array() })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string'),
        'limit?': type('string'),
      }),
    )
    .output(type({ 'plugins?': type(PluginsRequiredGetPluginDtoSchema).array() })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').describe('The App name.\nThe maximum length is 64 characters.'),
        'thread?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
          ),
        'space?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID of where the App will be created.'),
      }),
    )
    .output(type({ 'app?': 'string', 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ 'rights?': type(PreviewAppAclGetRightSchema).array(), 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewAppAclPutRightSchema)
          .array()
          .describe(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'actions?': type({ '[string]': PreviewAppActionsGetActionSchema }),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        actions: type({ '[string]': PreviewAppActionsPutActionSchema }).describe(
          "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
      }),
    )
    .output(
      type({
        'actions?': type({ '[string]': PreviewAppActionsPutActionResultSchema }),
        revision: 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string'),
      }),
    )
    .output(
      type({
        'content?': 'string',
        'includeInTemplateAndDuplicates?': 'boolean',
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
        'includeInTemplateAndDuplicates?': type('string').describe(
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
        ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'desktop?': type({
          'css?': type(
            type(PreviewAppCustomizeGetUrlContentFormSchema).or(
              PreviewAppCustomizeGetFileContentFormSchema,
            ),
          ).array(),
          'js?': type(
            type(PreviewAppCustomizeGetUrlContentFormSchema).or(
              PreviewAppCustomizeGetFileContentFormSchema,
            ),
          ).array(),
        }),
        'scope?': "'ALL' | 'ADMIN' | 'NONE'",
        'mobile?': type({
          'css?': type(
            type(PreviewAppCustomizeGetUrlContentFormSchema).or(
              PreviewAppCustomizeGetFileContentFormSchema,
            ),
          ).array(),
          'js?': type(
            type(PreviewAppCustomizeGetUrlContentFormSchema).or(
              PreviewAppCustomizeGetFileContentFormSchema,
            ),
          ).array(),
        }),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'desktop?': type({
          'css?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of CSS files for desktop.'),
          'js?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of JavaScript files.'),
        }).describe('An object containing data of JavaScript and CSS files for the desktop.'),
        'scope?': type("'ALL' | 'ADMIN' | 'NONE'").describe(
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
        ),
        'mobile?': type({
          'css?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of CSS files for mobile.'),
          'js?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of JavaScript files.'),
        }).describe('An object containing data of JavaScript and CSS files for the mobile.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        apps: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ apps: type(PreviewAppDeployGetAppFormSchema).array() })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revert?': type('boolean').describe(
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
        ),
        apps: type(PreviewAppDeployPostAppFormSchema)
          .array()
          .describe(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'properties?': type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsGetCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsGetCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsGetDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsGetDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsGetDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsGetEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsGetFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsGetGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsGetLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsGetLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsGetModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsGetModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsGetMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsGetMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsGetRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsGetReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsGetSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsGetSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsGetSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsGetStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsGetTableFormSchema),
            ).or(PreviewAppFormFieldsGetTimeFieldFormSchema),
          ).or(PreviewAppFormFieldsGetUserSelectFieldFormSchema),
        }),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsPostCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsPostCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsPostDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsPostDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsPostDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsPostEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsPostFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsPostGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsPostLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsPostLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsPostModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsPostModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsPostMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsPostMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsPostRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsPostReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsPostSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsPostSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsPostSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsPostStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsPostTableFormSchema),
            ).or(PreviewAppFormFieldsPostTimeFieldFormSchema),
          )
            .or(PreviewAppFormFieldsPostUserSelectFieldFormSchema)
            .describe(
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
            ),
        }).describe('An object with data of the field settings.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsPutCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsPutCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsPutDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsPutDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsPutDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsPutEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsPutFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsPutGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsPutLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsPutLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsPutModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsPutModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsPutMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsPutMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsPutRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsPutReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsPutSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsPutSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsPutSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsPutStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsPutTableFormSchema),
            ).or(PreviewAppFormFieldsPutTimeFieldFormSchema),
          )
            .or(PreviewAppFormFieldsPutUserSelectFieldFormSchema)
            .describe(
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
            ),
        }).describe('An object with data of the field settings.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        fields: type('string[]').describe(
          'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'layout?': type(
          type(type(PreviewAppFormLayoutGetRowSchema).or(PreviewAppFormLayoutGetGroupRowSchema)).or(
            PreviewAppFormLayoutGetSubtableRowSchema,
          ),
        ).array(),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        layout: type(
          type(type(PreviewAppFormLayoutPutRowSchema).or(PreviewAppFormLayoutPutGroupRowSchema)).or(
            PreviewAppFormLayoutPutSubtableRowSchema,
          ),
        )
          .array()
          .describe('A list of field layouts for each row.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'notifyToCommenter?': 'boolean',
        'notifications?': type(PreviewAppNotificationsGeneralGetNotificationSchema).array(),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'notifyToCommenter?': type('boolean').describe(
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
        ),
        'notifications?': type(PreviewAppNotificationsGeneralPutNotificationSchema)
          .array()
          .describe(
            'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'notifications?': type(PreviewAppNotificationsPerRecordGetNotificationSchema).array(),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        notifications: type(PreviewAppNotificationsPerRecordPutNotificationSchema)
          .array()
          .describe(
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'timezone?': 'string | null',
        'notifications?': type(PreviewAppNotificationsReminderGetNotificationSchema).array(),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'timezone?': type('string').describe(
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
        ),
        'notifications?': type(PreviewAppNotificationsReminderPutNotificationSchema)
          .array()
          .describe(
            'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'JA' | 'EN' | 'ZH' | 'ES'"),
      }),
    )
    .output(
      type({
        'plugins?': type(PreviewAppPluginsGetPluginFormSchema).array(),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        ids: type('string[]').describe('The Plug-in IDs that will be added to the App.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'reports?': type({
          '[string]': type(PreviewAppReportsGetReportSchema).or(
            PreviewAppReportsGetReportWithChartModeSchema,
          ),
        }),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        reports: type({
          '[string]': type(PreviewAppReportsPutReportSchema)
            .or(PreviewAppReportsPutReportWithChartModeSchema)
            .describe(
              'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
            ),
        }).describe(
          "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    )
    .output(
      type({
        'reports?': type({ '[string]': PreviewAppReportsPutReportResultSchema }),
        revision: 'string',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'enableComments?': 'boolean',
        'titleField?': PreviewAppSettingsGetTitleFieldSchema,
        'icon?': type(PreviewAppSettingsGetIconPresetFormSchema).or(
          PreviewAppSettingsGetIconFileFormSchema,
        ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        'enableThumbnails?': 'boolean',
        'enableDuplicateRecord?': 'boolean',
        'revision?': 'string',
        'enableInlineRecordEditing?': 'boolean',
        'enableBulkDeletion?': 'boolean',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'theme?':
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        'numberPrecision?': PreviewAppSettingsGetNumberPrecisionSchema,
        'firstMonthOfFiscalYear?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'enableComments?': type('string').describe('The **Enable comments** setting.'),
        'titleField?': PreviewAppSettingsPutTitleFieldSchema.describe('The record title.'),
        'icon?': type(PreviewAppSettingsPutIconPresetFormSchema)
          .or(PreviewAppSettingsPutIconFileFormSchema)
          .describe('An object containing information of the App icon.'),
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The App description. The maximum character limit is 10,000. HTML tags can be used.',
          ),
        'enableThumbnails?': type('string').describe('The **Show thumbnails** setting.'),
        'enableDuplicateRecord?': type('string').describe(
          'The **Enable the feature to "duplicate record"** setting.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
        'enableInlineRecordEditing?': type('string').describe(
          'The **Enable inline record editing** setting.',
        ),
        'enableBulkDeletion?': type('string').describe(
          'The **Enable bulk deletion of records** setting.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The App name. The maximum character limit is 64.'),
        'theme?': type(
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        ).describe(
          'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
        ),
        'numberPrecision?': PreviewAppSettingsPutNumberPrecisionSchema.describe(
          'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
        ),
        'firstMonthOfFiscalYear?': type('string').describe(
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
        ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'enable?': 'boolean',
        'actions?': type(type(PreviewAppStatusGetActionFormSchema).array()).or('null'),
        'states?': type(type({ '[string]': PreviewAppStatusGetStateFormSchema })).or('null'),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'enable?': type('boolean').describe(
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
        ),
        'actions?': type(PreviewAppStatusPutActionFormSchema)
          .array()
          .describe('An array containing data of the Actions.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
          ),
        'states?': type({ '[string]': PreviewAppStatusPutStateFormSchema }).describe(
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
        ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'views?': type({
          '[string]': type(
            type(
              type(
                type(PreviewAppViewsGetBuiltinListViewOutputFormSchema).or(
                  PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
                ),
              ).or(PreviewAppViewsGetListViewOutputFormSchema),
            ).or(PreviewAppViewsGetCalendarViewOutputFormSchema),
          ).or(PreviewAppViewsGetCustomViewOutputFormSchema),
        }),
        'revision?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        views: type({
          '[string]': type(
            type(PreviewAppViewsPutListViewFormSchema).or(PreviewAppViewsPutCalendarViewFormSchema),
          )
            .or(PreviewAppViewsPutCustomViewFormSchema)
            .describe(
              'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
            ),
        }).describe(
          'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(
      type({ 'views?': type({ '[string]': PreviewAppViewsPutResultSchema }), revision: 'string' }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ 'rights?': type(PreviewFieldAclGetRightSchema).array(), 'revision?': 'string' }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewFieldAclPutRightSchema)
          .array()
          .describe('An array listing data of field permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'properties?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(PreviewFormGetLayoutPropertiesSchema).or(
                                                    PreviewFormGetLabelPropertiesSchema,
                                                  ),
                                                ).or(PreviewFormGetBultinPropertiesSchema),
                                              ).or(PreviewFormGetCalcSimplePropertiesSchema),
                                            ).or(PreviewFormGetDateSimplePropertiesSchema),
                                          ).or(PreviewFormGetDatetimeSimplePropertiesSchema),
                                        ).or(PreviewFormGetDecimalSimplePropertiesSchema),
                                      ).or(PreviewFormGetEditorSimplePropertiesSchema),
                                    ).or(PreviewFormGetFileSimplePropertiesSchema),
                                  ).or(PreviewFormGetLinkSimplePropertiesSchema),
                                ).or(PreviewFormGetMultipleLineTextSimplePropertiesSchema),
                              ).or(PreviewFormGetMultipleSelectSimplePropertiesSchema),
                            ).or(PreviewFormGetSingleLineTextSimplePropertiesSchema),
                          ).or(PreviewFormGetSingleSelectSimplePropertiesSchema),
                        ).or(PreviewFormGetTimeSimplePropertiesSchema),
                      ).or(PreviewFormGetUserSelectSimplePropertiesSchema),
                    ).or(PreviewFormGetOrganizationSelectSimplePropertiesSchema),
                  ).or(PreviewFormGetGroupSelectSimplePropertiesSchema),
                ).or(PreviewFormGetLookupSimplePropertiesSchema),
              ).or(PreviewFormGetReferenceTableLayoutPropertiesSchema),
            ).or(PreviewFormGetSubTableLayoutPropertiesSchema),
          ).or(PreviewFormGetSpacerPropertiesSchema),
        ).array(),
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({ 'rights?': type(PreviewRecordAclGetRightSchema).array(), 'revision?': 'string' }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewRecordAclPutRightFormSchema)
          .array()
          .describe('An array listing data of record permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ record: type({ '[string]': RecordObjectSchema }) })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type({ '[string]': RecordWritableObjectSchema }).describe(
          "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
        ),
      }),
    )
    .output(type({ id: 'string', revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'updateKey?': RecordPutUpdateKeySchema.describe(
          'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
        ),
        'record?': type({ '[string]': RecordWritableObjectSchema }).describe(
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(type({ rights: type(RecordAclGetRightSchema).array(), 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(RecordAclPutRightFormSchema)
          .array()
          .describe('An array listing data of record permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        assignees: type('string[]').describe(
          'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        comment: type({
          'mentions?': type(RecordCommentPostMentionFormSchema)
            .array()
            .describe('An array including information to mention other users.'),
          text: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
            )
            .describe('The comment text.\nThe maximum length is 65,535 characters.'),
        }).describe('An object including comment details.'),
      }),
    )
    .output(type({ id: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        comment: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Comment ID.'),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        record: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order?': type("'ASC' | 'DESC'"),
      }),
    )
    .output(
      type({
        newer: 'boolean',
        comments: type(RecordCommentsGetCommentOutputFormSchema).array(),
        older: 'boolean',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        action: type('string').describe(
          'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The record ID.'),
        'assignee?': type('string').describe(
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': type('string'),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'totalCount?': type('string'),
      }),
    )
    .output(
      type({
        records: type(type({ '[string]': RecordObjectSchema })).array(),
        'totalCount?': 'string | null',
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(type({ '[string]': RecordWritableObjectSchema }))
          .array()
          .describe(
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          ),
      }),
    )
    .output(type({ ids: 'string[]', revisions: 'string[]' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(RecordsPutRecordFormSchema)
          .array()
          .describe(
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          ),
        'upsert?': type('boolean').describe(
          'A mode where adding and updating records can be processed at the same time.',
        ),
      }),
    )
    .output(
      type({
        records: type(type(RecordsPutRecordBeanSchema).array()).or(
          type(RecordsPutUpsertRecordBeanSchema).array(),
        ),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The app ID.'),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          ),
        'revisions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
          ),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ 'rights?': type(RecordsAclEvaluateGetRightSchema).array() })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string'),
      }),
    )
    .output(
      type({ next: 'boolean', records: type(type({ '[string]': RecordObjectSchema })).array() }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
          ),
        'query?': type('string').describe(
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
        ),
        'fields?': type('string[]').describe(
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
        ),
      }),
    )
    .output(type({ id: 'string', totalCount: 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string').describe('The cursor ID.'),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(RecordsStatusPutRecordsStatusPutFormRecordSchema)
          .array()
          .describe(
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          ),
      }),
    )
    .output(
      type({ 'records?': type(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).array() }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'types?': type(
          "'RECORD' | 'RECORD_COMMENT' | 'SPACE' | 'THREAD' | 'THREAD_COMMENT' | 'PEOPLE_COMMENT' | 'MESSAGE_COMMENT' | 'ATTACHMENT'",
        )
          .array()
          .describe(
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          ),
        'excludeScopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          ),
        'creators?': type('string[]').describe(
          'The log in names of the creators.\nThe maximum limit is 20 log in names.',
        ),
        'includeSynonyms?': type('boolean').describe(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
        query: type(SearchPostQueryFormSchema)
          .array()
          .describe(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          ),
        'scopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
        'sort?': type({
          'by?': type("'RELEVANCE' | 'CREATED_AT'").describe(
            'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          ),
          'order?': type("'ASC' | 'DESC'").describe(
            'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          ),
        }).describe('The sort conditions.'),
        'pageToken?': type('string').describe(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      }),
    )
    .output(
      type({ 'hits?': type(SearchPostHitSchema).array(), 'nextPageToken?': 'string | null' }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'coverKey?': 'string',
        'creator?': type({ 'code?': 'string', 'name?': 'string' }),
        'isGuest?': 'boolean',
        'modifier?': type({ 'code?': 'string', 'name?': 'string' }),
        'memberCount?': 'string',
        'attachedApps?': type(SpaceGetAttachedAppSchema).array(),
        'isPrivate?': 'boolean',
        'body?': 'string | null',
        'showAppList?': 'boolean | null',
        'coverUrl?': 'string',
        'coverType?': "'BLOB' | 'PRESET'",
        'fixedMember?': 'boolean',
        'permissions?': type({ 'createApp?': "'EVERYONE' | 'ADMIN'" }),
        'name?': 'string',
        'useMultiThread?': 'boolean',
        'showMemberList?': 'boolean | null',
        'showRelatedLinkList?': 'boolean | null',
        'id?': 'string',
        'showAnnouncement?': 'boolean | null',
        'showThreadList?': 'boolean | null',
        'defaultThread?': 'string',
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fixedMember?': type('boolean').describe(
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
        ),
        'permissions?': type({
          'createApp?': type("'EVERYONE' | 'ADMIN'").describe(
            'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
          ),
        }).describe("An object containing information of the space's permission settings."),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Space.'),
        'useMultiThread?': type('boolean').describe(
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
        ),
        'showMemberList?': type('boolean').describe(
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
        ),
        'showRelatedLinkList?': type('boolean').describe(
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
        'isPrivate?': type('boolean').describe(
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
        ),
        'showAnnouncement?': type('boolean').describe(
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
        ),
        'showThreadList?': type('boolean').describe(
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
        ),
        'showAppList?': type('boolean').describe(
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
        body: type('string').describe(
          'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    )
    .output(type({})),
  putKGuestGuestSpaceIdV1SpaceGuestsJson: oc
    .route({
      method: 'PUT',
      path: '/k/guest/{guestSpaceId}/v1/space/guests.json',
      tags: ['SPACES'],
      summary: 'Put space guests (guest space)',
      successDescription: 'success case of space/guests/put',
    })
    .input(
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        guests: type('string.email[]'),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'members?': type(
          type(type(SpaceMembersGetUserBeanSchema).or(SpaceMembersGetOrganizationBeanSchema)).or(
            SpaceMembersGetGroupBeanSchema,
          ),
        ).array(),
      }),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'members?': type(SpaceMembersPutMemberFormSchema)
          .array()
          .describe(
            'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Thread.\nMust be between 1 - 128 characters.'),
        space: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    )
    .output(type({ 'id?': 'string' })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          ),
        'body?': type('string').describe(
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        comment: type({
          'mentions?': type(SpaceThreadCommentPostMentionFormSchema)
            .array()
            .describe('An array including mentions, that notify other Kintone users.'),
          'files?': type(SpaceThreadCommentPostFileFormSchema)
            .array()
            .describe(
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
            ),
          'text?': type('string').describe(
            'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
          ),
        }).describe('An object including comment details.'),
        thread: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Thread ID.'),
        space: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    )
    .output(type({ 'id?': 'string' })),
  getKGuestGuestSpaceIdV1SpacesStatisticsJson: oc
    .route({
      method: 'GET',
      path: '/k/guest/{guestSpaceId}/v1/spaces/statistics.json',
      tags: ['SPACES'],
      summary: 'Get spaces statistics (guest space)',
      successDescription: 'success case of spaces/statistics/get',
    })
    .input(
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string'),
        'limit?': type('string'),
      }),
    )
    .output(type({ 'spaces?': type(SpacesStatisticsGetSpaceFormSchema).array() })),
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
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fixedMember?': type('boolean').describe(
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
        ),
        'isGuest?': type('boolean').describe(
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
        ),
        'members?': type(TemplateSpacePostMemberFormSchema)
          .array()
          .describe(
            'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Space.'),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          ),
        'isPrivate?': type('boolean').describe(
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
        ),
      }),
    )
    .output(type({ 'id?': 'string' })),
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
      type({
        'types?': type(
          "'RECORD' | 'RECORD_COMMENT' | 'SPACE' | 'THREAD' | 'THREAD_COMMENT' | 'PEOPLE_COMMENT' | 'MESSAGE_COMMENT' | 'ATTACHMENT'",
        )
          .array()
          .describe(
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          ),
        'excludeScopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          ),
        'creators?': type('string[]').describe(
          'The log in names of the creators.\nThe maximum limit is 20 log in names.',
        ),
        'includeSynonyms?': type('boolean').describe(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
        query: type(SearchPostQueryFormSchema)
          .array()
          .describe(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          ),
        'scopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
        'sort?': type({
          'by?': type("'RELEVANCE' | 'CREATED_AT'").describe(
            'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          ),
          'order?': type("'ASC' | 'DESC'").describe(
            'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          ),
        }).describe('The sort conditions.'),
        'pageToken?': type('string').describe(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      }),
    )
    .output(
      type({ 'hits?': type(SearchPostHitSchema).array(), 'nextPageToken?': 'string | null' }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        threadId: 'string | null',
        spaceId: 'string | null',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        creator: type({ 'code?': 'string', 'name?': 'string' }),
        code: 'string',
        modifiedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        appId: 'string',
        modifier: type({ 'code?': 'string', 'name?': 'string' }),
        name: 'string',
        description: 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ rights: type(AppAclGetRightSchema).array(), 'revision?': 'string' })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(AppAclPutRightSchema)
          .array()
          .describe(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({ actions: type({ '[string]': AppActionsGetActionSchema }), 'revision?': 'string' }),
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
    .input(type({ app: type('string') }))
    .output(
      type({
        content: 'string',
        'includeInTemplateAndDuplicates?': 'boolean',
        'revision?': 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'desktop?': type({
          'css?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
          'js?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
        }),
        'scope?': "'ALL' | 'ADMIN' | 'NONE'",
        'mobile?': type({
          'css?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
          'js?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
        }),
        revision: 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              AppFormFieldsGetCalcFieldFormSchema,
                                                            ).or(
                                                              AppFormFieldsGetCategoryFieldFormSchema,
                                                            ),
                                                          ).or(AppFormFieldsGetDateFieldFormSchema),
                                                        ).or(
                                                          AppFormFieldsGetDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(AppFormFieldsGetDecimalFieldFormSchema),
                                                    ).or(AppFormFieldsGetEditorFieldFormSchema),
                                                  ).or(AppFormFieldsGetFileFieldFormSchema),
                                                ).or(AppFormFieldsGetGroupFieldFormSchema),
                                              ).or(AppFormFieldsGetGroupSelectFieldFormSchema),
                                            ).or(AppFormFieldsGetLinkFieldFormSchema),
                                          ).or(AppFormFieldsGetLookupFieldFormSchema),
                                        ).or(AppFormFieldsGetModifiedAtFieldFormSchema),
                                      ).or(AppFormFieldsGetModifierFieldFormSchema),
                                    ).or(AppFormFieldsGetMultipleCheckFieldFormSchema),
                                  ).or(AppFormFieldsGetMultipleLineTextFieldFormSchema),
                                ).or(AppFormFieldsGetMultipleSelectFieldFormSchema),
                              ).or(AppFormFieldsGetOrganizationSelectFieldFormSchema),
                            ).or(AppFormFieldsGetRecordIdFieldFormSchema),
                          ).or(AppFormFieldsGetReferenceTableFieldFormSchema),
                        ).or(AppFormFieldsGetSingleCheckFieldFormSchema),
                      ).or(AppFormFieldsGetSingleLineTextFieldFormSchema),
                    ).or(AppFormFieldsGetSingleSelectFieldFormSchema),
                  ).or(AppFormFieldsGetStatusAssigneeFieldFormSchema),
                ).or(AppFormFieldsGetStatusFieldFormSchema),
              ).or(AppFormFieldsGetTableFormSchema),
            ).or(AppFormFieldsGetTimeFieldFormSchema),
          ).or(AppFormFieldsGetUserSelectFieldFormSchema),
        }),
        revision: 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        layout: type(
          type(type(AppFormLayoutGetRowSchema).or(AppFormLayoutGetGroupRowSchema)).or(
            AppFormLayoutGetSubtableRowSchema,
          ),
        ).array(),
        'revision?': 'string',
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'space?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
          ),
      }),
    )
    .output(type({})),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'notifyToCommenter?': 'boolean',
        notifications: type(AppNotificationsGeneralGetNotificationSchema).array(),
        'revision?': 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        notifications: type(AppNotificationsPerRecordGetNotificationSchema).array(),
        'revision?': 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'timezone?': 'string | null',
        notifications: type(AppNotificationsReminderGetNotificationSchema).array(),
        'revision?': 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'JA' | 'EN' | 'ZH' | 'ES'"),
      }),
    )
    .output(
      type({ 'plugins?': type(AppPluginsGetPluginFormSchema).array(), 'revision?': 'string' }),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        reports: type({
          '[string]': type(AppReportsGetReportSchema).or(AppReportsGetReportWithChartModeSchema),
        }),
        'revision?': 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        enableComments: 'boolean',
        titleField: AppSettingsGetTitleFieldSchema,
        icon: type(AppSettingsGetIconPresetFormSchema).or(AppSettingsGetIconFileFormSchema),
        description: type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        enableThumbnails: 'boolean',
        enableDuplicateRecord: 'boolean',
        revision: 'string',
        enableInlineRecordEditing: 'boolean',
        enableBulkDeletion: 'boolean',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        theme:
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        numberPrecision: AppSettingsGetNumberPrecisionSchema,
        firstMonthOfFiscalYear: 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'enable?': 'boolean',
        'actions?': type(type(AppStatusGetActionFormSchema).array()).or('null'),
        'states?': type(type({ '[string]': AppStatusGetStateFormSchema })).or('null'),
        'revision?': 'string',
      }),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        views: type({
          '[string]': type(
            type(
              type(
                type(AppViewsGetBuiltinListViewOutputFormSchema).or(
                  AppViewsGetBuiltinCalendarViewOutputFormSchema,
                ),
              ).or(AppViewsGetListViewOutputFormSchema),
            ).or(AppViewsGetCalendarViewOutputFormSchema),
          ).or(AppViewsGetCustomViewOutputFormSchema),
        }),
        'revision?': 'string',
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
      type({
        'codes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'spaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ apps: type(AppsGetAppWithSpaceIdFormSchema).array() })),
  getKV1AppsStatisticsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/apps/statistics.json',
      tags: ['APPS'],
      summary: 'Get apps statistics',
      successDescription: 'success case of apps/statistics/get',
    })
    .input(type({ 'offset?': type('string'), 'limit?': type('string') }))
    .output(type({ 'apps?': type(AppsStatisticsGetAppFormSchema).array() })),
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
      type({
        requests: type(BulkRequestPostRequestFormSchema)
          .array()
          .describe('An array of requests. The maximum number of requests is 20.'),
      }),
    )
    .output(
      type({
        results: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(BulkRequestPostRecordPostOutputFormSchema).or(
                        BulkRequestPostRecordPutOutputFormSchema,
                      ),
                    ).or(BulkRequestPostRecordStatusPutOutputFormSchema),
                  ).or(BulkRequestPostRecordAssigneesPutOutputFormSchema),
                ).or(BulkRequestPostRecordsDeleteOutputFormSchema),
              ).or(BulkRequestPostRecordsPostOutputFormSchema),
            ).or(BulkRequestPostRecordsPutOutputFormSchema),
          ).or(BulkRequestPostRecordsStatusPutOutputFormSchema),
        ).array(),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ rights: type(FieldAclGetRightSchema).array(), 'revision?': 'string' })),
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
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(FieldAclPutRightSchema)
          .array()
          .describe('An array listing data of field permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
  getKV1FileJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/file.json',
      tags: ['FILES'],
      summary: 'Download file',
      description: 'Downloads files from an attachment field in an app.',
      successDescription: 'success case of file/get',
    })
    .input(type({ fileKey: type('string') })),
  postKV1FileJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/file.json',
      tags: ['FILES'],
      summary: 'Upload file',
      description: 'Uploads a file to Kintone.',
      successDescription: 'success case of file/post',
    })
    .output(type({ fileKey: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'properties?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(FormGetLayoutPropertiesSchema).or(
                                                    FormGetLabelPropertiesSchema,
                                                  ),
                                                ).or(FormGetBultinPropertiesSchema),
                                              ).or(FormGetCalcSimplePropertiesSchema),
                                            ).or(FormGetDateSimplePropertiesSchema),
                                          ).or(FormGetDatetimeSimplePropertiesSchema),
                                        ).or(FormGetDecimalSimplePropertiesSchema),
                                      ).or(FormGetEditorSimplePropertiesSchema),
                                    ).or(FormGetFileSimplePropertiesSchema),
                                  ).or(FormGetLinkSimplePropertiesSchema),
                                ).or(FormGetMultipleLineTextSimplePropertiesSchema),
                              ).or(FormGetMultipleSelectSimplePropertiesSchema),
                            ).or(FormGetSingleLineTextSimplePropertiesSchema),
                          ).or(FormGetSingleSelectSimplePropertiesSchema),
                        ).or(FormGetTimeSimplePropertiesSchema),
                      ).or(FormGetUserSelectSimplePropertiesSchema),
                    ).or(FormGetOrganizationSelectSimplePropertiesSchema),
                  ).or(FormGetGroupSelectSimplePropertiesSchema),
                ).or(FormGetLookupSimplePropertiesSchema),
              ).or(FormGetReferenceTableLayoutPropertiesSchema),
            ).or(FormGetSubTableLayoutPropertiesSchema),
          ).or(FormGetSpacerPropertiesSchema),
        ).array(),
      }),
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
      type({
        guests: type(GuestsPostGuestUserFormSchema).array().describe('A list of Guest user data.'),
      }),
    )
    .output(type({})),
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
      type({
        guests: type('string.email[]').describe(
          'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
      }),
    )
    .output(type({ 'id?': 'string', 'version?': 'string' })),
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
      type({
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
        id: type('string').describe('The ID of the plug-in to be updated.'),
      }),
    )
    .output(type({ 'id?': 'string', 'version?': 'string' })),
  deleteKV1PluginJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/plugin.json',
      tags: ['PLUGINS'],
      summary: 'Uninstall plugin',
      description: 'Uninstalls a plug-in from the Kintone environment.',
      successDescription: 'success case of plugin/delete',
    })
    .input(type({ id: type('string').describe('The ID of the plug-in.') }))
    .output(type({})),
  getKV1PluginAppsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/plugin/apps.json',
      tags: ['PLUGINS'],
      summary: 'Get plugin apps',
      description: 'Gets Apps that have the specified plug-In added.',
      successDescription: 'success case of plugin/apps/get',
    })
    .input(type({ 'offset?': type('string'), 'limit?': type('string'), id: type('string') }))
    .output(type({ 'apps?': type(PluginAppsGetAppDtoSchema).array() })),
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
      type({
        'offset?': type('string'),
        'limit?': type('string'),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ 'plugins?': type(PluginsGetPluginDtoSchema).array() })),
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
    .input(type({ 'offset?': type('string'), 'limit?': type('string') }))
    .output(type({ 'plugins?': type(PluginsRequiredGetPluginDtoSchema).array() })),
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
      type({
        name: type('string').describe('The App name.\nThe maximum length is 64 characters.'),
        'thread?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
          ),
        'space?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID of where the App will be created.'),
      }),
    )
    .output(type({ 'app?': 'string', 'revision?': 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ 'rights?': type(PreviewAppAclGetRightSchema).array(), 'revision?': 'string' })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewAppAclPutRightSchema)
          .array()
          .describe(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'actions?': type({ '[string]': PreviewAppActionsGetActionSchema }),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        actions: type({ '[string]': PreviewAppActionsPutActionSchema }).describe(
          "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
      }),
    )
    .output(
      type({
        'actions?': type({ '[string]': PreviewAppActionsPutActionResultSchema }),
        revision: 'string',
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
    .input(type({ app: type('string') }))
    .output(
      type({
        'content?': 'string',
        'includeInTemplateAndDuplicates?': 'boolean',
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
        'includeInTemplateAndDuplicates?': type('string').describe(
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
        ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'desktop?': type({
          'css?': type(
            type(PreviewAppCustomizeGetUrlContentFormSchema).or(
              PreviewAppCustomizeGetFileContentFormSchema,
            ),
          ).array(),
          'js?': type(
            type(PreviewAppCustomizeGetUrlContentFormSchema).or(
              PreviewAppCustomizeGetFileContentFormSchema,
            ),
          ).array(),
        }),
        'scope?': "'ALL' | 'ADMIN' | 'NONE'",
        'mobile?': type({
          'css?': type(
            type(PreviewAppCustomizeGetUrlContentFormSchema).or(
              PreviewAppCustomizeGetFileContentFormSchema,
            ),
          ).array(),
          'js?': type(
            type(PreviewAppCustomizeGetUrlContentFormSchema).or(
              PreviewAppCustomizeGetFileContentFormSchema,
            ),
          ).array(),
        }),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'desktop?': type({
          'css?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of CSS files for desktop.'),
          'js?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of JavaScript files.'),
        }).describe('An object containing data of JavaScript and CSS files for the desktop.'),
        'scope?': type("'ALL' | 'ADMIN' | 'NONE'").describe(
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
        ),
        'mobile?': type({
          'css?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of CSS files for mobile.'),
          'js?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of JavaScript files.'),
        }).describe('An object containing data of JavaScript and CSS files for the mobile.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        apps: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ apps: type(PreviewAppDeployGetAppFormSchema).array() })),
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
      type({
        'revert?': type('boolean').describe(
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
        ),
        apps: type(PreviewAppDeployPostAppFormSchema)
          .array()
          .describe(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
      }),
    )
    .output(type({})),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'properties?': type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsGetCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsGetCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsGetDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsGetDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsGetDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsGetEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsGetFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsGetGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsGetLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsGetLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsGetModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsGetModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsGetMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsGetMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsGetRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsGetReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsGetSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsGetSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsGetSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsGetStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsGetTableFormSchema),
            ).or(PreviewAppFormFieldsGetTimeFieldFormSchema),
          ).or(PreviewAppFormFieldsGetUserSelectFieldFormSchema),
        }),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsPostCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsPostCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsPostDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsPostDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsPostDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsPostEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsPostFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsPostGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsPostLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsPostLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsPostModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsPostModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsPostMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsPostMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsPostRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsPostReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsPostSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsPostSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsPostSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsPostStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsPostTableFormSchema),
            ).or(PreviewAppFormFieldsPostTimeFieldFormSchema),
          )
            .or(PreviewAppFormFieldsPostUserSelectFieldFormSchema)
            .describe(
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
            ),
        }).describe('An object with data of the field settings.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsPutCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsPutCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsPutDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsPutDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsPutDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsPutEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsPutFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsPutGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsPutLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsPutLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsPutModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsPutModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsPutMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsPutMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsPutRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsPutReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsPutSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsPutSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsPutSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsPutStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsPutTableFormSchema),
            ).or(PreviewAppFormFieldsPutTimeFieldFormSchema),
          )
            .or(PreviewAppFormFieldsPutUserSelectFieldFormSchema)
            .describe(
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
            ),
        }).describe('An object with data of the field settings.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        fields: type('string[]').describe(
          'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'layout?': type(
          type(type(PreviewAppFormLayoutGetRowSchema).or(PreviewAppFormLayoutGetGroupRowSchema)).or(
            PreviewAppFormLayoutGetSubtableRowSchema,
          ),
        ).array(),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        layout: type(
          type(type(PreviewAppFormLayoutPutRowSchema).or(PreviewAppFormLayoutPutGroupRowSchema)).or(
            PreviewAppFormLayoutPutSubtableRowSchema,
          ),
        )
          .array()
          .describe('A list of field layouts for each row.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'notifyToCommenter?': 'boolean',
        'notifications?': type(PreviewAppNotificationsGeneralGetNotificationSchema).array(),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'notifyToCommenter?': type('boolean').describe(
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
        ),
        'notifications?': type(PreviewAppNotificationsGeneralPutNotificationSchema)
          .array()
          .describe(
            'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'notifications?': type(PreviewAppNotificationsPerRecordGetNotificationSchema).array(),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        notifications: type(PreviewAppNotificationsPerRecordPutNotificationSchema)
          .array()
          .describe(
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'timezone?': 'string | null',
        'notifications?': type(PreviewAppNotificationsReminderGetNotificationSchema).array(),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'timezone?': type('string').describe(
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
        ),
        'notifications?': type(PreviewAppNotificationsReminderPutNotificationSchema)
          .array()
          .describe(
            'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'JA' | 'EN' | 'ZH' | 'ES'"),
      }),
    )
    .output(
      type({
        'plugins?': type(PreviewAppPluginsGetPluginFormSchema).array(),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        ids: type('string[]').describe('The Plug-in IDs that will be added to the App.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'reports?': type({
          '[string]': type(PreviewAppReportsGetReportSchema).or(
            PreviewAppReportsGetReportWithChartModeSchema,
          ),
        }),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        reports: type({
          '[string]': type(PreviewAppReportsPutReportSchema)
            .or(PreviewAppReportsPutReportWithChartModeSchema)
            .describe(
              'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
            ),
        }).describe(
          "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    )
    .output(
      type({
        'reports?': type({ '[string]': PreviewAppReportsPutReportResultSchema }),
        revision: 'string',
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'enableComments?': 'boolean',
        'titleField?': PreviewAppSettingsGetTitleFieldSchema,
        'icon?': type(PreviewAppSettingsGetIconPresetFormSchema).or(
          PreviewAppSettingsGetIconFileFormSchema,
        ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        'enableThumbnails?': 'boolean',
        'enableDuplicateRecord?': 'boolean',
        'revision?': 'string',
        'enableInlineRecordEditing?': 'boolean',
        'enableBulkDeletion?': 'boolean',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'theme?':
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        'numberPrecision?': PreviewAppSettingsGetNumberPrecisionSchema,
        'firstMonthOfFiscalYear?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'enableComments?': type('string').describe('The **Enable comments** setting.'),
        'titleField?': PreviewAppSettingsPutTitleFieldSchema.describe('The record title.'),
        'icon?': type(PreviewAppSettingsPutIconPresetFormSchema)
          .or(PreviewAppSettingsPutIconFileFormSchema)
          .describe('An object containing information of the App icon.'),
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The App description. The maximum character limit is 10,000. HTML tags can be used.',
          ),
        'enableThumbnails?': type('string').describe('The **Show thumbnails** setting.'),
        'enableDuplicateRecord?': type('string').describe(
          'The **Enable the feature to "duplicate record"** setting.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
        'enableInlineRecordEditing?': type('string').describe(
          'The **Enable inline record editing** setting.',
        ),
        'enableBulkDeletion?': type('string').describe(
          'The **Enable bulk deletion of records** setting.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The App name. The maximum character limit is 64.'),
        'theme?': type(
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        ).describe(
          'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
        ),
        'numberPrecision?': PreviewAppSettingsPutNumberPrecisionSchema.describe(
          'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
        ),
        'firstMonthOfFiscalYear?': type('string').describe(
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
        ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'enable?': 'boolean',
        'actions?': type(type(PreviewAppStatusGetActionFormSchema).array()).or('null'),
        'states?': type(type({ '[string]': PreviewAppStatusGetStateFormSchema })).or('null'),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'enable?': type('boolean').describe(
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
        ),
        'actions?': type(PreviewAppStatusPutActionFormSchema)
          .array()
          .describe('An array containing data of the Actions.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
          ),
        'states?': type({ '[string]': PreviewAppStatusPutStateFormSchema }).describe(
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
        ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({
        'views?': type({
          '[string]': type(
            type(
              type(
                type(PreviewAppViewsGetBuiltinListViewOutputFormSchema).or(
                  PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
                ),
              ).or(PreviewAppViewsGetListViewOutputFormSchema),
            ).or(PreviewAppViewsGetCalendarViewOutputFormSchema),
          ).or(PreviewAppViewsGetCustomViewOutputFormSchema),
        }),
        'revision?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        views: type({
          '[string]': type(
            type(PreviewAppViewsPutListViewFormSchema).or(PreviewAppViewsPutCalendarViewFormSchema),
          )
            .or(PreviewAppViewsPutCustomViewFormSchema)
            .describe(
              'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
            ),
        }).describe(
          'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(
      type({ 'views?': type({ '[string]': PreviewAppViewsPutResultSchema }), revision: 'string' }),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ 'rights?': type(PreviewFieldAclGetRightSchema).array(), 'revision?': 'string' }),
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
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewFieldAclPutRightSchema)
          .array()
          .describe('An array listing data of field permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'properties?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(PreviewFormGetLayoutPropertiesSchema).or(
                                                    PreviewFormGetLabelPropertiesSchema,
                                                  ),
                                                ).or(PreviewFormGetBultinPropertiesSchema),
                                              ).or(PreviewFormGetCalcSimplePropertiesSchema),
                                            ).or(PreviewFormGetDateSimplePropertiesSchema),
                                          ).or(PreviewFormGetDatetimeSimplePropertiesSchema),
                                        ).or(PreviewFormGetDecimalSimplePropertiesSchema),
                                      ).or(PreviewFormGetEditorSimplePropertiesSchema),
                                    ).or(PreviewFormGetFileSimplePropertiesSchema),
                                  ).or(PreviewFormGetLinkSimplePropertiesSchema),
                                ).or(PreviewFormGetMultipleLineTextSimplePropertiesSchema),
                              ).or(PreviewFormGetMultipleSelectSimplePropertiesSchema),
                            ).or(PreviewFormGetSingleLineTextSimplePropertiesSchema),
                          ).or(PreviewFormGetSingleSelectSimplePropertiesSchema),
                        ).or(PreviewFormGetTimeSimplePropertiesSchema),
                      ).or(PreviewFormGetUserSelectSimplePropertiesSchema),
                    ).or(PreviewFormGetOrganizationSelectSimplePropertiesSchema),
                  ).or(PreviewFormGetGroupSelectSimplePropertiesSchema),
                ).or(PreviewFormGetLookupSimplePropertiesSchema),
              ).or(PreviewFormGetReferenceTableLayoutPropertiesSchema),
            ).or(PreviewFormGetSubTableLayoutPropertiesSchema),
          ).or(PreviewFormGetSpacerPropertiesSchema),
        ).array(),
      }),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(
      type({ 'rights?': type(PreviewRecordAclGetRightSchema).array(), 'revision?': 'string' }),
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
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewRecordAclPutRightFormSchema)
          .array()
          .describe('An array listing data of record permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ record: type({ '[string]': RecordObjectSchema }) })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type({ '[string]': RecordWritableObjectSchema }).describe(
          "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
        ),
      }),
    )
    .output(type({ id: 'string', revision: 'string' })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'updateKey?': RecordPutUpdateKeySchema.describe(
          'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
        ),
        'record?': type({ '[string]': RecordWritableObjectSchema }).describe(
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
          ),
      }),
    )
    .output(type({ revision: 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': type("'default' | 'user' | 'ja' | 'en' | 'zh'"),
      }),
    )
    .output(type({ rights: type(RecordAclGetRightSchema).array(), 'revision?': 'string' })),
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
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(RecordAclPutRightFormSchema)
          .array()
          .describe('An array listing data of record permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        assignees: type('string[]').describe(
          'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
  postKV1RecordAsyncTokenJson: oc
    .route({
      method: 'POST',
      path: '/k/v1/record/async/token.json',
      tags: ['RECORDS'],
      summary: 'Post record async token',
      successDescription: 'success case of record/async/token/post',
    })
    .input(type({ app: 'string' }))
    .output(
      type({
        'expiresIn?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'token?': 'string',
      }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        comment: type({
          'mentions?': type(RecordCommentPostMentionFormSchema)
            .array()
            .describe('An array including information to mention other users.'),
          text: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
            )
            .describe('The comment text.\nThe maximum length is 65,535 characters.'),
        }).describe('An object including comment details.'),
      }),
    )
    .output(type({ id: 'string' })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        comment: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Comment ID.'),
      }),
    )
    .output(type({})),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        record: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order?': type("'ASC' | 'DESC'"),
      }),
    )
    .output(
      type({
        newer: 'boolean',
        comments: type(RecordCommentsGetCommentOutputFormSchema).array(),
        older: 'boolean',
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        action: type('string').describe(
          'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The record ID.'),
        'assignee?': type('string').describe(
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    )
    .output(type({ 'revision?': 'string' })),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': type('string'),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'totalCount?': type('string'),
      }),
    )
    .output(
      type({
        records: type(type({ '[string]': RecordObjectSchema })).array(),
        'totalCount?': 'string | null',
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(type({ '[string]': RecordWritableObjectSchema }))
          .array()
          .describe(
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          ),
      }),
    )
    .output(type({ ids: 'string[]', revisions: 'string[]' })),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(RecordsPutRecordFormSchema)
          .array()
          .describe(
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          ),
        'upsert?': type('boolean').describe(
          'A mode where adding and updating records can be processed at the same time.',
        ),
      }),
    )
    .output(
      type({
        records: type(type(RecordsPutRecordBeanSchema).array()).or(
          type(RecordsPutUpsertRecordBeanSchema).array(),
        ),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The app ID.'),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          ),
        'revisions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
          ),
      }),
    )
    .output(type({})),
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
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ 'rights?': type(RecordsAclEvaluateGetRightSchema).array() })),
  getKV1RecordsCursorJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/records/cursor.json',
      tags: ['RECORDS'],
      summary: 'Get records cursor',
      description: 'Retrieves multiple records from an App by specifying the cursor ID.',
      successDescription: 'success case of records/cursor/get',
    })
    .input(type({ id: type('string') }))
    .output(
      type({ next: 'boolean', records: type(type({ '[string]': RecordObjectSchema })).array() }),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
          ),
        'query?': type('string').describe(
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
        ),
        'fields?': type('string[]').describe(
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
        ),
      }),
    )
    .output(type({ id: 'string', totalCount: 'string' })),
  deleteKV1RecordsCursorJson: oc
    .route({
      method: 'DELETE',
      path: '/k/v1/records/cursor.json',
      tags: ['RECORDS'],
      summary: 'Delete records cursor',
      description: 'Deletes a cursor by specifying the cursor ID.',
      successDescription: 'success case of records/cursor/delete',
    })
    .input(type({ id: type('string').describe('The cursor ID.') }))
    .output(type({})),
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
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(RecordsStatusPutRecordsStatusPutFormRecordSchema)
          .array()
          .describe(
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          ),
      }),
    )
    .output(
      type({ 'records?': type(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).array() }),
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
      type({
        'types?': type(
          "'RECORD' | 'RECORD_COMMENT' | 'SPACE' | 'THREAD' | 'THREAD_COMMENT' | 'PEOPLE_COMMENT' | 'MESSAGE_COMMENT' | 'ATTACHMENT'",
        )
          .array()
          .describe(
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          ),
        'excludeScopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          ),
        'creators?': type('string[]').describe(
          'The log in names of the creators.\nThe maximum limit is 20 log in names.',
        ),
        'includeSynonyms?': type('boolean').describe(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
        query: type(SearchPostQueryFormSchema)
          .array()
          .describe(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          ),
        'scopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
        'sort?': type({
          'by?': type("'RELEVANCE' | 'CREATED_AT'").describe(
            'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          ),
          'order?': type("'ASC' | 'DESC'").describe(
            'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          ),
        }).describe('The sort conditions.'),
        'pageToken?': type('string').describe(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      }),
    )
    .output(
      type({ 'hits?': type(SearchPostHitSchema).array(), 'nextPageToken?': 'string | null' }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'coverKey?': 'string',
        'creator?': type({ 'code?': 'string', 'name?': 'string' }),
        'isGuest?': 'boolean',
        'modifier?': type({ 'code?': 'string', 'name?': 'string' }),
        'memberCount?': 'string',
        'attachedApps?': type(SpaceGetAttachedAppSchema).array(),
        'isPrivate?': 'boolean',
        'body?': 'string | null',
        'showAppList?': 'boolean | null',
        'coverUrl?': 'string',
        'coverType?': "'BLOB' | 'PRESET'",
        'fixedMember?': 'boolean',
        'permissions?': type({ 'createApp?': "'EVERYONE' | 'ADMIN'" }),
        'name?': 'string',
        'useMultiThread?': 'boolean',
        'showMemberList?': 'boolean | null',
        'showRelatedLinkList?': 'boolean | null',
        'id?': 'string',
        'showAnnouncement?': 'boolean | null',
        'showThreadList?': 'boolean | null',
        'defaultThread?': 'string',
      }),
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
      type({
        'fixedMember?': type('boolean').describe(
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
        ),
        'permissions?': type({
          'createApp?': type("'EVERYONE' | 'ADMIN'").describe(
            'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
          ),
        }).describe("An object containing information of the space's permission settings."),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Space.'),
        'useMultiThread?': type('boolean').describe(
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
        ),
        'showMemberList?': type('boolean').describe(
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
        ),
        'showRelatedLinkList?': type('boolean').describe(
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
        'isPrivate?': type('boolean').describe(
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
        ),
        'showAnnouncement?': type('boolean').describe(
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
        ),
        'showThreadList?': type('boolean').describe(
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
        ),
        'showAppList?': type('boolean').describe(
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    )
    .output(type({})),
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
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
        body: type('string').describe(
          'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'members?': type(
          type(type(SpaceMembersGetUserBeanSchema).or(SpaceMembersGetOrganizationBeanSchema)).or(
            SpaceMembersGetGroupBeanSchema,
          ),
        ).array(),
      }),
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
      type({
        'members?': type(SpaceMembersPutMemberFormSchema)
          .array()
          .describe(
            'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    )
    .output(type({})),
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
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Thread.\nMust be between 1 - 128 characters.'),
        space: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    )
    .output(type({ 'id?': 'string' })),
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
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          ),
        'body?': type('string').describe(
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    )
    .output(type({})),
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
      type({
        comment: type({
          'mentions?': type(SpaceThreadCommentPostMentionFormSchema)
            .array()
            .describe('An array including mentions, that notify other Kintone users.'),
          'files?': type(SpaceThreadCommentPostFileFormSchema)
            .array()
            .describe(
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
            ),
          'text?': type('string').describe(
            'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
          ),
        }).describe('An object including comment details.'),
        thread: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Thread ID.'),
        space: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    )
    .output(type({ 'id?': 'string' })),
  getKV1SpacesStatisticsJson: oc
    .route({
      method: 'GET',
      path: '/k/v1/spaces/statistics.json',
      tags: ['SPACES'],
      summary: 'Get spaces statistics',
      successDescription: 'success case of spaces/statistics/get',
    })
    .input(type({ 'offset?': type('string'), 'limit?': type('string') }))
    .output(type({ 'spaces?': type(SpacesStatisticsGetSpaceFormSchema).array() })),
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
      type({
        'fixedMember?': type('boolean').describe(
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
        ),
        'isGuest?': type('boolean').describe(
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
        ),
        'members?': type(TemplateSpacePostMemberFormSchema)
          .array()
          .describe(
            'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Space.'),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          ),
        'isPrivate?': type('boolean').describe(
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
        ),
      }),
    )
    .output(type({ 'id?': 'string' })),
}
