import { os } from '@orpc/server'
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

export const getKGuestGuestSpaceIdV1AppJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppAclJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/acl.json',
    tags: ['APPS'],
    summary: 'Get app acl (guest space)',
    description: 'Gets the App permissions of an App.',
    successDescription: 'success case of app/acl/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(z.object({ rights: z.array(AppAclGetRightSchema), revision: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1AppAclJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/app/acl.json',
    tags: ['APPS'],
    summary: 'Put app acl (guest space)',
    description: 'Updates the App permissions of an App.',
    successDescription: 'success case of app/acl/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppActionsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/actions.json',
    tags: ['APPS'],
    summary: 'Get app actions (guest space)',
    description: 'Gets the Action settings of the App.',
    successDescription: 'success case of app/actions/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      actions: z.record(z.string(), AppActionsGetActionSchema),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppAdminNotesJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/adminNotes.json',
    tags: ['APPS'],
    summary: 'Get app admin notes (guest space)',
    description: 'Gets notes for app administrator and their settings.',
    successDescription: 'success case of app/adminNotes/get',
  })
  .input(z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()), app: z.string() }))
  .output(
    z.object({
      content: z.string(),
      includeInTemplateAndDuplicates: z.boolean().exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppCustomizeJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/customize.json',
    tags: ['APPS'],
    summary: 'Get app customize (guest space)',
    description: 'Gets the JavaScript and CSS Customization settings of an App.',
    successDescription: 'success case of app/customize/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      desktop: z
        .object({
          css: z
            .array(
              z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
            )
            .exactOptional(),
          js: z
            .array(
              z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
            )
            .exactOptional(),
        })
        .exactOptional(),
      scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
      mobile: z
        .object({
          css: z
            .array(
              z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
            )
            .exactOptional(),
          js: z
            .array(
              z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
            )
            .exactOptional(),
        })
        .exactOptional(),
      revision: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppFormFieldsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/form/fields.json',
    tags: ['APPS'],
    summary: 'Get app form fields (guest space)',
    description: 'Gets the list of fields and field settings of an App.',
    successDescription: 'success case of app/form/fields/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppFormLayoutJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/form/layout.json',
    tags: ['APPS'],
    summary: 'Get app form layout (guest space)',
    description: 'Gets the field layout info of a form in an App.',
    successDescription: 'success case of app/form/layout/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1AppMoveJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/app/move.json',
    tags: ['APPS'],
    summary: 'Post app move (guest space)',
    description: 'Changes the Space where an App belongs to.',
    successDescription: 'success case of app/move/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppNotificationsGeneralJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/notifications/general.json',
    tags: ['APPS'],
    summary: 'Get app notifications general (guest space)',
    description: 'Gets the General Notification settings of the App.',
    successDescription: 'success case of app/notifications/general/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      notifyToCommenter: z.boolean().exactOptional(),
      notifications: z.array(AppNotificationsGeneralGetNotificationSchema),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppNotificationsPerRecordJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/notifications/perRecord.json',
    tags: ['APPS'],
    summary: 'Get app notifications per record (guest space)',
    description: 'Gets the Per Record Notification settings of the App.',
    successDescription: 'success case of app/notifications/perRecord/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      notifications: z.array(AppNotificationsPerRecordGetNotificationSchema),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppNotificationsReminderJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/notifications/reminder.json',
    tags: ['APPS'],
    summary: 'Get app notifications reminder (guest space)',
    description: 'Gets the Reminder Notification settings of the App.',
    successDescription: 'success case of app/notifications/reminder/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppPluginsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/plugins.json',
    tags: ['APPS'],
    summary: 'Get app plugins (guest space)',
    description: 'Gets the list of Plug-ins added to an App.',
    successDescription: 'success case of app/plugins/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
    }),
  )
  .output(
    z.object({
      plugins: z.array(AppPluginsGetPluginFormSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppReportsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/reports.json',
    tags: ['APPS'],
    summary: 'Get app reports (guest space)',
    description: 'Gets the Graph settings of the App.',
    successDescription: 'success case of app/reports/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppSettingsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/settings.json',
    tags: ['APPS'],
    summary: 'Get app settings (guest space)',
    description: 'Gets the description, name, icon, revision and color theme of an App.',
    successDescription: 'success case of app/settings/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppStatusJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/status.json',
    tags: ['APPS'],
    summary: 'Get app status (guest space)',
    description: 'Gets the process management settings of an App.',
    successDescription: 'success case of app/status/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppViewsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/app/views.json',
    tags: ['APPS'],
    summary: 'Get app views (guest space)',
    description: 'Gets the View settings of an App.',
    successDescription: 'success case of app/views/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppsJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      codes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      name: z.string().max(64).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      spaceIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ apps: z.array(AppsGetAppWithSpaceIdFormSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1AppsStatisticsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/apps/statistics.json',
    tags: ['APPS'],
    summary: 'Get apps statistics (guest space)',
    successDescription: 'success case of apps/statistics/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      offset: z.string().exactOptional(),
      limit: z.string().exactOptional(),
    }),
  )
  .output(z.object({ apps: z.array(AppsStatisticsGetAppFormSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1BulkRequestJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/bulkRequest.json',
    tags: ['BULKREQUESTS'],
    summary: 'Post bulk request (guest space)',
    description: 'Runs multiple API requests sequentially to multiple Apps.',
    successDescription: 'success case of bulkRequest/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1FieldAclJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/field/acl.json',
    tags: ['FIELDS'],
    summary: 'Get field acl (guest space)',
    description: 'Gets the Field permission settings of an App.',
    successDescription: 'success case of field/acl/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({ rights: z.array(FieldAclGetRightSchema), revision: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1FieldAclJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/field/acl.json',
    tags: ['FIELDS'],
    summary: 'Put field acl (guest space)',
    description: 'Updates the Field permission settings of an App.',
    successDescription: 'success case of field/acl/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1FileJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/file.json',
    tags: ['FILES'],
    summary: 'Download file (guest space)',
    description: 'Downloads files from an attachment field in an app.',
    successDescription: 'success case of file/get',
  })
  .input(z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()), fileKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1FileJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/file.json',
    tags: ['FILES'],
    summary: 'Upload file (guest space)',
    description: 'Uploads a file to Kintone.',
    successDescription: 'success case of file/post',
  })
  .input(z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ fileKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1FormJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/form.json',
    tags: ['FORMS'],
    summary: 'Get form (guest space)',
    description: 'Retrieves the form details of an app.',
    successDescription: 'success case of form/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1GuestsJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/guests.json',
    tags: ['GUESTS'],
    summary: 'Post guests (guest space)',
    description: 'Adds Guest users to Kintone.',
    successDescription: 'success case of guests/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      guests: z
        .array(GuestsPostGuestUserFormSchema)
        .meta({ description: 'A list of Guest user data.' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKGuestGuestSpaceIdV1GuestsJson = os
  .route({
    method: 'DELETE',
    path: '/k/guest/{guestSpaceId}/v1/guests.json',
    tags: ['GUESTS'],
    summary: 'Delete guests (guest space)',
    description: 'Deletes a Guest user from Kintone.',
    successDescription: 'success case of guests/delete',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      guests: z
        .array(z.email())
        .meta({
          description:
            'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1PluginJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/plugin.json',
    tags: ['PLUGINS'],
    summary: 'Install plugin (guest space)',
    description: 'Imports a plug-in into Kintone.',
    successDescription: 'success case of plugin/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      fileKey: z
        .string()
        .meta({
          description:
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        }),
    }),
  )
  .output(z.object({ id: z.string().exactOptional(), version: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PluginJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/plugin.json',
    tags: ['PLUGINS'],
    summary: 'Put plugin (guest space)',
    description: 'Updates an imported plug-in in Kintone.',
    successDescription: 'success case of plugin/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKGuestGuestSpaceIdV1PluginJson = os
  .route({
    method: 'DELETE',
    path: '/k/guest/{guestSpaceId}/v1/plugin.json',
    tags: ['PLUGINS'],
    summary: 'Uninstall plugin (guest space)',
    description: 'Uninstalls a plug-in from the Kintone environment.',
    successDescription: 'success case of plugin/delete',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      id: z.string().meta({ description: 'The ID of the plug-in.' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PluginAppsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/plugin/apps.json',
    tags: ['PLUGINS'],
    summary: 'Get plugin apps (guest space)',
    description: 'Gets Apps that have the specified plug-In added.',
    successDescription: 'success case of plugin/apps/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      offset: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      id: z.string(),
    }),
  )
  .output(z.object({ apps: z.array(PluginAppsGetAppDtoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PluginsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/plugins.json',
    tags: ['PLUGINS'],
    summary: 'Get plugins (guest space)',
    description: 'Gets the list of plug-ins imported into Kintone.',
    successDescription: 'success case of plugins/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      offset: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ plugins: z.array(PluginsGetPluginDtoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PluginsRequiredJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      offset: z.string().exactOptional(),
      limit: z.string().exactOptional(),
    }),
  )
  .output(z.object({ plugins: z.array(PluginsRequiredGetPluginDtoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1PreviewAppJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/preview/app.json',
    tags: ['PREVIEWS'],
    summary: 'Post preview app (guest space)',
    description: 'Creates a preview App.',
    successDescription: 'success case of preview/app/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      name: z.string().meta({ description: 'The App name.\nThe maximum length is 64 characters.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppAclJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app acl (guest space)',
    description: 'Gets the App permissions of an App.',
    successDescription: 'success case of preview/app/acl/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      rights: z.array(PreviewAppAclGetRightSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppAclJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app acl (guest space)',
    description: 'Updates the App permissions of an App.',
    successDescription: 'success case of preview/app/acl/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppActionsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/actions.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app actions (guest space)',
    description: 'Gets the Action settings of the App.',
    successDescription: 'success case of preview/app/actions/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      actions: z.record(z.string(), PreviewAppActionsGetActionSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppActionsJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/actions.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app actions (guest space)',
    description: 'Updates the Action settings of the App.',
    successDescription: 'success case of preview/app/actions/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppAdminNotesJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app admin notes (guest space)',
    description: 'Gets notes for app administrator and their settings.',
    successDescription: 'success case of preview/app/adminNotes/get',
  })
  .input(z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()), app: z.string() }))
  .output(
    z.object({
      content: z.string().exactOptional(),
      includeInTemplateAndDuplicates: z.boolean().exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppAdminNotesJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app admin notes (guest space)',
    description: 'Update the notes for App administrators and their settings.',
    successDescription: 'success case of preview/app/adminNotes/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppCustomizeJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/customize.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app customize (guest space)',
    description: 'Gets the JavaScript and CSS Customization settings of an App.',
    successDescription: 'success case of preview/app/customize/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppCustomizeJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/customize.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app customize (guest space)',
    description: 'Updates the JavaScript and CSS Customization settings of an App.',
    successDescription: 'success case of preview/app/customize/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppDeployJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/deploy.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app deploy (guest space)',
    description: 'Gets the deployment status of the App settings for multiple Apps.',
    successDescription: 'success case of preview/app/deploy/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      apps: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.object({ apps: z.array(PreviewAppDeployGetAppFormSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1PreviewAppDeployJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/deploy.json',
    tags: ['PREVIEWS'],
    summary: 'Deploy app (guest space)',
    description: 'Updates the settings of a pre-live App to the live App.',
    successDescription: 'success case of preview/app/deploy/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppFormFieldsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app form fields (guest space)',
    description: 'Gets the list of fields and field settings of an App.',
    successDescription: 'success case of preview/app/form/fields/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1PreviewAppFormFieldsJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json',
    tags: ['PREVIEWS'],
    summary: 'Post preview app form fields (guest space)',
    description: 'Adds fields to a form of an App.',
    successDescription: 'success case of preview/app/form/fields/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppFormFieldsJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app form fields (guest space)',
    description: 'Updates the field settings of fields in a form of an App.',
    successDescription: 'success case of preview/app/form/fields/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJson = os
  .route({
    method: 'DELETE',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json',
    tags: ['PREVIEWS'],
    summary: 'Delete preview app form fields (guest space)',
    description: 'Deletes fields from a form of an App.',
    successDescription: 'success case of preview/app/form/fields/delete',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppFormLayoutJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app form layout (guest space)',
    description: 'Gets the field layout info of a form in an App.',
    successDescription: 'success case of preview/app/form/layout/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppFormLayoutJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app form layout (guest space)',
    description: 'Updates the field layout info of a form in an App.',
    successDescription: 'success case of preview/app/form/layout/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app notifications general (guest space)',
    description: 'Gets the General Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/general/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      notifyToCommenter: z.boolean().exactOptional(),
      notifications: z.array(PreviewAppNotificationsGeneralGetNotificationSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app notifications general (guest space)',
    description: 'Updates the General Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/general/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app notifications per record (guest space)',
    description: 'Gets the Per Record Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/perRecord/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      notifications: z.array(PreviewAppNotificationsPerRecordGetNotificationSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app notifications per record (guest space)',
    description: 'Updates the Per Record Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/perRecord/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app notifications reminder (guest space)',
    description: 'Gets the Reminder Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/reminder/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      timezone: z.string().nullable().exactOptional(),
      notifications: z.array(PreviewAppNotificationsReminderGetNotificationSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app notifications reminder (guest space)',
    description: 'Updates the Reminder Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/reminder/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppPluginsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/plugins.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app plugins (guest space)',
    description: 'Gets the list of Plug-ins added to an App.',
    successDescription: 'success case of preview/app/plugins/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
    }),
  )
  .output(
    z.object({
      plugins: z.array(PreviewAppPluginsGetPluginFormSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1PreviewAppPluginsJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/plugins.json',
    tags: ['PREVIEWS'],
    summary: 'Post preview app plugins (guest space)',
    description: 'Adds Plug-ins to an App.',
    successDescription: 'success case of preview/app/plugins/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppReportsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/reports.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app reports (guest space)',
    description: 'Gets the Graph settings of the App.',
    successDescription: 'success case of preview/app/reports/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppReportsJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/reports.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app reports (guest space)',
    description: 'Updates the Graph settings of the App.',
    successDescription: 'success case of preview/app/reports/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppSettingsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/settings.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app settings (guest space)',
    description: 'Gets the description, name, icon, revision and color theme of an App.',
    successDescription: 'success case of preview/app/settings/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      enableComments: z.boolean().exactOptional(),
      titleField: PreviewAppSettingsGetTitleFieldSchema.exactOptional(),
      icon: z
        .union([PreviewAppSettingsGetIconPresetFormSchema, PreviewAppSettingsGetIconFileFormSchema])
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppSettingsJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/settings.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app settings (guest space)',
    description: 'Updates the description, name, icon, revision and color theme of an App.',
    successDescription: 'success case of preview/app/settings/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
        .union([PreviewAppSettingsPutIconPresetFormSchema, PreviewAppSettingsPutIconFileFormSchema])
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppStatusJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/status.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app status (guest space)',
    description: 'Gets the process management settings of an App.',
    successDescription: 'success case of preview/app/status/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppStatusJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/status.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app status (guest space)',
    description: 'Updates the process management settings of an App.',
    successDescription: 'success case of preview/app/status/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewAppViewsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/views.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app views (guest space)',
    description: 'Gets the View settings of an App.',
    successDescription: 'success case of preview/app/views/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewAppViewsJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/app/views.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app views (guest space)',
    description: 'Updates the View settings of an App.',
    successDescription: 'success case of preview/app/views/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewFieldAclJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/field/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview field acl (guest space)',
    description: 'Gets the Field permission settings of an App.',
    successDescription: 'success case of preview/field/acl/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      rights: z.array(PreviewFieldAclGetRightSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewFieldAclJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/field/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview field acl (guest space)',
    description: 'Updates the Field permission settings of an App.',
    successDescription: 'success case of preview/field/acl/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewFormJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/form.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview form (guest space)',
    description: 'Retrieves the form details of an app.',
    successDescription: 'success case of preview/form/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1PreviewRecordAclJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/preview/record/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview record acl (guest space)',
    description: 'Gets the Record permission settings of an App.',
    successDescription: 'success case of preview/record/acl/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      rights: z.array(PreviewRecordAclGetRightSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1PreviewRecordAclJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/preview/record/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview record acl (guest space)',
    description: 'Updates the Record permission settings of an App.',
    successDescription: 'success case of preview/record/acl/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1RecordJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(z.object({ record: z.record(z.string(), RecordObjectSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1RecordJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/record.json',
    tags: ['RECORDS'],
    summary: 'Post record (guest space)',
    description: 'Adds 1 record to an App.',
    successDescription: 'success case of record/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1RecordJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1RecordAclJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/record/acl.json',
    tags: ['RECORDS'],
    summary: 'Get record acl (guest space)',
    description: 'Gets the Record permission settings of an App.',
    successDescription: 'success case of record/acl/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({ rights: z.array(RecordAclGetRightSchema), revision: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1RecordAclJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/record/acl.json',
    tags: ['RECORDS'],
    summary: 'Put record acl (guest space)',
    description: 'Updates the Record permission settings of an App.',
    successDescription: 'success case of record/acl/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1RecordAssigneesJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1RecordCommentJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/record/comment.json',
    tags: ['RECORDS'],
    summary: 'Post record comment (guest space)',
    description: 'Add a comment to a record in an App.',
    successDescription: 'success case of record/comment/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKGuestGuestSpaceIdV1RecordCommentJson = os
  .route({
    method: 'DELETE',
    path: '/k/guest/{guestSpaceId}/v1/record/comment.json',
    tags: ['RECORDS'],
    summary: 'Delete record comment (guest space)',
    description: 'Delete a comment in a record in an app.',
    successDescription: 'success case of record/comment/delete',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1RecordCommentsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/record/comments.json',
    tags: ['RECORDS'],
    summary: 'Get record comments (guest space)',
    description: 'Retrieves multiple comments from a record in an app.',
    successDescription: 'success case of record/comments/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      record: z.coerce.bigint().pipe(z.int64()),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1RecordStatusJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1RecordsJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      query: z.string().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      totalCount: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      records: z.array(z.record(z.string(), RecordObjectSchema)),
      totalCount: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1RecordsJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/records.json',
    tags: ['RECORDS'],
    summary: 'Post records (guest space)',
    description: 'Adds multiple records to an App.',
    successDescription: 'success case of records/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1RecordsJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKGuestGuestSpaceIdV1RecordsJson = os
  .route({
    method: 'DELETE',
    path: '/k/guest/{guestSpaceId}/v1/records.json',
    tags: ['RECORDS'],
    summary: 'Delete records (guest space)',
    description: 'Deletes multiple records in an app.',
    successDescription: 'success case of records/delete',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1RecordsAclEvaluateJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/records/acl/evaluate.json',
    tags: ['RECORDS'],
    summary: 'Get records acl evaluate (guest space)',
    description: "Evaluates the API users permission's for records and fields within an App.",
    successDescription: 'success case of records/acl/evaluate/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      app: z.coerce.bigint().pipe(z.int64()),
      ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.object({ rights: z.array(RecordsAclEvaluateGetRightSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1RecordsCursorJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/records/cursor.json',
    tags: ['RECORDS'],
    summary: 'Get records cursor (guest space)',
    description: 'Retrieves multiple records from an App by specifying the cursor ID.',
    successDescription: 'success case of records/cursor/get',
  })
  .input(z.object({ guestSpaceId: z.coerce.bigint().pipe(z.int64()), id: z.string() }))
  .output(
    z.object({ next: z.boolean(), records: z.array(z.record(z.string(), RecordObjectSchema)) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1RecordsCursorJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/records/cursor.json',
    tags: ['RECORDS'],
    summary: 'Post records cursor (guest space)',
    description: 'Adds a cursor so that large amount of records can be obtained from an App.',
    successDescription: 'success case of records/cursor/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKGuestGuestSpaceIdV1RecordsCursorJson = os
  .route({
    method: 'DELETE',
    path: '/k/guest/{guestSpaceId}/v1/records/cursor.json',
    tags: ['RECORDS'],
    summary: 'Delete records cursor (guest space)',
    description: 'Deletes a cursor by specifying the cursor ID.',
    successDescription: 'success case of records/cursor/delete',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      id: z.string().meta({ description: 'The cursor ID.' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1RecordsStatusJson = os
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
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1SearchJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/search.json',
    tags: ['SEARCHS'],
    summary: 'Post search (guest space)',
    description: 'Searches across Kintone, including App records and Thread posts.',
    successDescription: 'success case of search/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1SpaceJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/space.json',
    tags: ['SPACES'],
    summary: 'Get space (guest space)',
    description: 'Gets information of a Space.',
    successDescription: 'success case of space/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1SpaceJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/space.json',
    tags: ['SPACES'],
    summary: 'Put space (guest space)',
    description: 'Updates the settings of a Space.',
    successDescription: 'success case of space/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKGuestGuestSpaceIdV1SpaceJson = os
  .route({
    method: 'DELETE',
    path: '/k/guest/{guestSpaceId}/v1/space.json',
    tags: ['SPACES'],
    summary: 'Delete space (guest space)',
    description: 'Deletes a Space.',
    successDescription: 'success case of space/delete',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The Space ID.' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1SpaceBodyJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/space/body.json',
    tags: ['SPACES'],
    summary: 'Put space body (guest space)',
    description: 'Updates the body of a Space.',
    successDescription: 'success case of space/body/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1SpaceGuestsJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/space/guests.json',
    tags: ['SPACES'],
    summary: 'Put space guests (guest space)',
    successDescription: 'success case of space/guests/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      guests: z.array(z.email()),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1SpaceMembersJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/space/members.json',
    tags: ['SPACES'],
    summary: 'Get space members (guest space)',
    description: 'Gets the list of Space Members of a Space.',
    successDescription: 'success case of space/members/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1SpaceMembersJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/space/members.json',
    tags: ['SPACES'],
    summary: 'Put space members (guest space)',
    description: 'Updates the Members of a Space.',
    successDescription: 'success case of space/members/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1SpaceThreadJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/space/thread.json',
    tags: ['SPACES'],
    summary: 'Post space thread (guest space)',
    description: 'Adds a Thread in a Space.',
    successDescription: 'success case of space/thread/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      name: z
        .string()
        .min(1)
        .max(128)
        .meta({ description: 'The new name of the Thread.\nMust be between 1 - 128 characters.' }),
      space: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The Space ID.' }),
    }),
  )
  .output(z.object({ id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKGuestGuestSpaceIdV1SpaceThreadJson = os
  .route({
    method: 'PUT',
    path: '/k/guest/{guestSpaceId}/v1/space/thread.json',
    tags: ['SPACES'],
    summary: 'Put space thread (guest space)',
    description: 'Updates a Thread of a Space.',
    successDescription: 'success case of space/thread/put',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1SpaceThreadCommentJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/space/thread/comment.json',
    tags: ['SPACES'],
    summary: 'Post space thread comment (guest space)',
    description: 'Adds a comment to a Thread of a Space.',
    successDescription: 'success case of space/thread/comment/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      comment: z
        .object({
          mentions: z
            .array(SpaceThreadCommentPostMentionFormSchema)
            .meta({ description: 'An array including mentions, that notify other Kintone users.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKGuestGuestSpaceIdV1SpacesStatisticsJson = os
  .route({
    method: 'GET',
    path: '/k/guest/{guestSpaceId}/v1/spaces/statistics.json',
    tags: ['SPACES'],
    summary: 'Get spaces statistics (guest space)',
    successDescription: 'success case of spaces/statistics/get',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
      offset: z.string().exactOptional(),
      limit: z.string().exactOptional(),
    }),
  )
  .output(z.object({ spaces: z.array(SpacesStatisticsGetSpaceFormSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestGuestSpaceIdV1TemplateSpaceJson = os
  .route({
    method: 'POST',
    path: '/k/guest/{guestSpaceId}/v1/template/space.json',
    tags: ['TEMPLATES'],
    summary: 'Post template space (guest space)',
    description: 'Creates a Space from a Space template.',
    successDescription: 'success case of template/space/post',
  })
  .input(
    z.object({
      guestSpaceId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKGuestV1SearchJson = os
  .route({
    method: 'POST',
    path: '/k/guest/v1/search.json',
    tags: ['SEARCHS'],
    summary: 'Post search (all participating guest spaces)',
    description: 'Searches across Kintone, including App records and Thread posts.',
    successDescription: 'success case of search/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app.json',
    tags: ['APPS'],
    summary: 'Get app',
    description:
      'Gets general information of an App, including the name, description, related Space, creator and updater information.',
    successDescription: 'success case of app/get',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppAclJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/acl.json',
    tags: ['APPS'],
    summary: 'Get app acl',
    description: 'Gets the App permissions of an App.',
    successDescription: 'success case of app/acl/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ rights: z.array(AppAclGetRightSchema), revision: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1AppAclJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/app/acl.json',
    tags: ['APPS'],
    summary: 'Put app acl',
    description: 'Updates the App permissions of an App.',
    successDescription: 'success case of app/acl/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppActionsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/actions.json',
    tags: ['APPS'],
    summary: 'Get app actions',
    description: 'Gets the Action settings of the App.',
    successDescription: 'success case of app/actions/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      actions: z.record(z.string(), AppActionsGetActionSchema),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppAdminNotesJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/adminNotes.json',
    tags: ['APPS'],
    summary: 'Get app admin notes',
    description: 'Gets notes for app administrator and their settings.',
    successDescription: 'success case of app/adminNotes/get',
  })
  .input(z.object({ app: z.string() }))
  .output(
    z.object({
      content: z.string(),
      includeInTemplateAndDuplicates: z.boolean().exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppCustomizeJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/customize.json',
    tags: ['APPS'],
    summary: 'Get app customize',
    description: 'Gets the JavaScript and CSS Customization settings of an App.',
    successDescription: 'success case of app/customize/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      desktop: z
        .object({
          css: z
            .array(
              z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
            )
            .exactOptional(),
          js: z
            .array(
              z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
            )
            .exactOptional(),
        })
        .exactOptional(),
      scope: z.enum(['ALL', 'ADMIN', 'NONE']).exactOptional(),
      mobile: z
        .object({
          css: z
            .array(
              z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
            )
            .exactOptional(),
          js: z
            .array(
              z.union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
            )
            .exactOptional(),
        })
        .exactOptional(),
      revision: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppFormFieldsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/form/fields.json',
    tags: ['APPS'],
    summary: 'Get app form fields',
    description: 'Gets the list of fields and field settings of an App.',
    successDescription: 'success case of app/form/fields/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppFormLayoutJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/form/layout.json',
    tags: ['APPS'],
    summary: 'Get app form layout',
    description: 'Gets the field layout info of a form in an App.',
    successDescription: 'success case of app/form/layout/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1AppMoveJson = os
  .route({
    method: 'POST',
    path: '/k/v1/app/move.json',
    tags: ['APPS'],
    summary: 'Post app move',
    description: 'Changes the Space where an App belongs to.',
    successDescription: 'success case of app/move/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppNotificationsGeneralJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/notifications/general.json',
    tags: ['APPS'],
    summary: 'Get app notifications general',
    description: 'Gets the General Notification settings of the App.',
    successDescription: 'success case of app/notifications/general/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      notifyToCommenter: z.boolean().exactOptional(),
      notifications: z.array(AppNotificationsGeneralGetNotificationSchema),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppNotificationsPerRecordJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/notifications/perRecord.json',
    tags: ['APPS'],
    summary: 'Get app notifications per record',
    description: 'Gets the Per Record Notification settings of the App.',
    successDescription: 'success case of app/notifications/perRecord/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      notifications: z.array(AppNotificationsPerRecordGetNotificationSchema),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppNotificationsReminderJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/notifications/reminder.json',
    tags: ['APPS'],
    summary: 'Get app notifications reminder',
    description: 'Gets the Reminder Notification settings of the App.',
    successDescription: 'success case of app/notifications/reminder/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppPluginsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/plugins.json',
    tags: ['APPS'],
    summary: 'Get app plugins',
    description: 'Gets the list of Plug-ins added to an App.',
    successDescription: 'success case of app/plugins/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
    }),
  )
  .output(
    z.object({
      plugins: z.array(AppPluginsGetPluginFormSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppReportsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/reports.json',
    tags: ['APPS'],
    summary: 'Get app reports',
    description: 'Gets the Graph settings of the App.',
    successDescription: 'success case of app/reports/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppSettingsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/settings.json',
    tags: ['APPS'],
    summary: 'Get app settings',
    description: 'Gets the description, name, icon, revision and color theme of an App.',
    successDescription: 'success case of app/settings/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppStatusJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/status.json',
    tags: ['APPS'],
    summary: 'Get app status',
    description: 'Gets the process management settings of an App.',
    successDescription: 'success case of app/status/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppViewsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/app/views.json',
    tags: ['APPS'],
    summary: 'Get app views',
    description: 'Gets the View settings of an App.',
    successDescription: 'success case of app/views/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppsJson = os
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
    z.object({
      codes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      name: z.string().max(64).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      spaceIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ apps: z.array(AppsGetAppWithSpaceIdFormSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1AppsStatisticsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/apps/statistics.json',
    tags: ['APPS'],
    summary: 'Get apps statistics',
    successDescription: 'success case of apps/statistics/get',
  })
  .input(z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }))
  .output(z.object({ apps: z.array(AppsStatisticsGetAppFormSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1BulkRequestJson = os
  .route({
    method: 'POST',
    path: '/k/v1/bulkRequest.json',
    tags: ['BULKREQUESTS'],
    summary: 'Post bulk request',
    description: 'Runs multiple API requests sequentially to multiple Apps.',
    successDescription: 'success case of bulkRequest/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1FieldAclJson = os
  .route({
    method: 'GET',
    path: '/k/v1/field/acl.json',
    tags: ['FIELDS'],
    summary: 'Get field acl',
    description: 'Gets the Field permission settings of an App.',
    successDescription: 'success case of field/acl/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({ rights: z.array(FieldAclGetRightSchema), revision: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1FieldAclJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/field/acl.json',
    tags: ['FIELDS'],
    summary: 'Put field acl',
    description: 'Updates the Field permission settings of an App.',
    successDescription: 'success case of field/acl/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1FileJson = os
  .route({
    method: 'GET',
    path: '/k/v1/file.json',
    tags: ['FILES'],
    summary: 'Download file',
    description: 'Downloads files from an attachment field in an app.',
    successDescription: 'success case of file/get',
  })
  .input(z.object({ fileKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1FileJson = os
  .route({
    method: 'POST',
    path: '/k/v1/file.json',
    tags: ['FILES'],
    summary: 'Upload file',
    description: 'Uploads a file to Kintone.',
    successDescription: 'success case of file/post',
  })
  .output(z.object({ fileKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1FormJson = os
  .route({
    method: 'GET',
    path: '/k/v1/form.json',
    tags: ['FORMS'],
    summary: 'Get form',
    description: 'Retrieves the form details of an app.',
    successDescription: 'success case of form/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1GuestsJson = os
  .route({
    method: 'POST',
    path: '/k/v1/guests.json',
    tags: ['GUESTS'],
    summary: 'Post guests',
    description: 'Adds Guest users to Kintone.',
    successDescription: 'success case of guests/post',
  })
  .input(
    z.object({
      guests: z
        .array(GuestsPostGuestUserFormSchema)
        .meta({ description: 'A list of Guest user data.' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKV1GuestsJson = os
  .route({
    method: 'DELETE',
    path: '/k/v1/guests.json',
    tags: ['GUESTS'],
    summary: 'Delete guests',
    description: 'Deletes a Guest user from Kintone.',
    successDescription: 'success case of guests/delete',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1PluginJson = os
  .route({
    method: 'POST',
    path: '/k/v1/plugin.json',
    tags: ['PLUGINS'],
    summary: 'Install plugin',
    description: 'Imports a plug-in into Kintone.',
    successDescription: 'success case of plugin/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PluginJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/plugin.json',
    tags: ['PLUGINS'],
    summary: 'Put plugin',
    description: 'Updates an imported plug-in in Kintone.',
    successDescription: 'success case of plugin/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKV1PluginJson = os
  .route({
    method: 'DELETE',
    path: '/k/v1/plugin.json',
    tags: ['PLUGINS'],
    summary: 'Uninstall plugin',
    description: 'Uninstalls a plug-in from the Kintone environment.',
    successDescription: 'success case of plugin/delete',
  })
  .input(z.object({ id: z.string().meta({ description: 'The ID of the plug-in.' }) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PluginAppsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/plugin/apps.json',
    tags: ['PLUGINS'],
    summary: 'Get plugin apps',
    description: 'Gets Apps that have the specified plug-In added.',
    successDescription: 'success case of plugin/apps/get',
  })
  .input(
    z.object({
      offset: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      id: z.string(),
    }),
  )
  .output(z.object({ apps: z.array(PluginAppsGetAppDtoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PluginsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/plugins.json',
    tags: ['PLUGINS'],
    summary: 'Get plugins',
    description: 'Gets the list of plug-ins imported into Kintone.',
    successDescription: 'success case of plugins/get',
  })
  .input(
    z.object({
      offset: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ plugins: z.array(PluginsGetPluginDtoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PluginsRequiredJson = os
  .route({
    method: 'GET',
    path: '/k/v1/plugins/required.json',
    tags: ['PLUGINS'],
    summary: 'Get plugins required',
    description:
      'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.',
    successDescription: 'success case of plugins/required/get',
  })
  .input(z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }))
  .output(z.object({ plugins: z.array(PluginsRequiredGetPluginDtoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1PreviewAppJson = os
  .route({
    method: 'POST',
    path: '/k/v1/preview/app.json',
    tags: ['PREVIEWS'],
    summary: 'Post preview app',
    description: 'Creates a preview App.',
    successDescription: 'success case of preview/app/post',
  })
  .input(
    z.object({
      name: z.string().meta({ description: 'The App name.\nThe maximum length is 64 characters.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppAclJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app acl',
    description: 'Gets the App permissions of an App.',
    successDescription: 'success case of preview/app/acl/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      rights: z.array(PreviewAppAclGetRightSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppAclJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app acl',
    description: 'Updates the App permissions of an App.',
    successDescription: 'success case of preview/app/acl/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppActionsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/actions.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app actions',
    description: 'Gets the Action settings of the App.',
    successDescription: 'success case of preview/app/actions/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      actions: z.record(z.string(), PreviewAppActionsGetActionSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppActionsJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/actions.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app actions',
    description: 'Updates the Action settings of the App.',
    successDescription: 'success case of preview/app/actions/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppAdminNotesJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/adminNotes.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app admin notes',
    description: 'Gets notes for app administrator and their settings.',
    successDescription: 'success case of preview/app/adminNotes/get',
  })
  .input(z.object({ app: z.string() }))
  .output(
    z.object({
      content: z.string().exactOptional(),
      includeInTemplateAndDuplicates: z.boolean().exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppAdminNotesJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/adminNotes.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app admin notes',
    description: 'Update the notes for App administrators and their settings.',
    successDescription: 'success case of preview/app/adminNotes/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppCustomizeJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/customize.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app customize',
    description: 'Gets the JavaScript and CSS Customization settings of an App.',
    successDescription: 'success case of preview/app/customize/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppCustomizeJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/customize.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app customize',
    description: 'Updates the JavaScript and CSS Customization settings of an App.',
    successDescription: 'success case of preview/app/customize/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppDeployJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/deploy.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app deploy',
    description: 'Gets the deployment status of the App settings for multiple Apps.',
    successDescription: 'success case of preview/app/deploy/get',
  })
  .input(
    z.object({
      apps: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.object({ apps: z.array(PreviewAppDeployGetAppFormSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1PreviewAppDeployJson = os
  .route({
    method: 'POST',
    path: '/k/v1/preview/app/deploy.json',
    tags: ['PREVIEWS'],
    summary: 'Deploy app',
    description: 'Updates the settings of a pre-live App to the live App.',
    successDescription: 'success case of preview/app/deploy/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppFormFieldsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/form/fields.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app form fields',
    description: 'Gets the list of fields and field settings of an App.',
    successDescription: 'success case of preview/app/form/fields/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1PreviewAppFormFieldsJson = os
  .route({
    method: 'POST',
    path: '/k/v1/preview/app/form/fields.json',
    tags: ['PREVIEWS'],
    summary: 'Post preview app form fields',
    description: 'Adds fields to a form of an App.',
    successDescription: 'success case of preview/app/form/fields/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppFormFieldsJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/form/fields.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app form fields',
    description: 'Updates the field settings of fields in a form of an App.',
    successDescription: 'success case of preview/app/form/fields/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKV1PreviewAppFormFieldsJson = os
  .route({
    method: 'DELETE',
    path: '/k/v1/preview/app/form/fields.json',
    tags: ['PREVIEWS'],
    summary: 'Delete preview app form fields',
    description: 'Deletes fields from a form of an App.',
    successDescription: 'success case of preview/app/form/fields/delete',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppFormLayoutJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/form/layout.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app form layout',
    description: 'Gets the field layout info of a form in an App.',
    successDescription: 'success case of preview/app/form/layout/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppFormLayoutJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/form/layout.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app form layout',
    description: 'Updates the field layout info of a form in an App.',
    successDescription: 'success case of preview/app/form/layout/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppNotificationsGeneralJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/notifications/general.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app notifications general',
    description: 'Gets the General Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/general/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      notifyToCommenter: z.boolean().exactOptional(),
      notifications: z.array(PreviewAppNotificationsGeneralGetNotificationSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppNotificationsGeneralJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/notifications/general.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app notifications general',
    description: 'Updates the General Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/general/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppNotificationsPerRecordJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/notifications/perRecord.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app notifications per record',
    description: 'Gets the Per Record Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/perRecord/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      notifications: z.array(PreviewAppNotificationsPerRecordGetNotificationSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppNotificationsPerRecordJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/notifications/perRecord.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app notifications per record',
    description: 'Updates the Per Record Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/perRecord/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppNotificationsReminderJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/notifications/reminder.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app notifications reminder',
    description: 'Gets the Reminder Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/reminder/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      timezone: z.string().nullable().exactOptional(),
      notifications: z.array(PreviewAppNotificationsReminderGetNotificationSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppNotificationsReminderJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/notifications/reminder.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app notifications reminder',
    description: 'Updates the Reminder Notification settings of the App.',
    successDescription: 'success case of preview/app/notifications/reminder/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppPluginsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/plugins.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app plugins',
    description: 'Gets the list of Plug-ins added to an App.',
    successDescription: 'success case of preview/app/plugins/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['JA', 'EN', 'ZH', 'ES']).exactOptional(),
    }),
  )
  .output(
    z.object({
      plugins: z.array(PreviewAppPluginsGetPluginFormSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1PreviewAppPluginsJson = os
  .route({
    method: 'POST',
    path: '/k/v1/preview/app/plugins.json',
    tags: ['PREVIEWS'],
    summary: 'Post preview app plugins',
    description: 'Adds Plug-ins to an App.',
    successDescription: 'success case of preview/app/plugins/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppReportsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/reports.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app reports',
    description: 'Gets the Graph settings of the App.',
    successDescription: 'success case of preview/app/reports/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppReportsJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/reports.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app reports',
    description: 'Updates the Graph settings of the App.',
    successDescription: 'success case of preview/app/reports/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppSettingsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/settings.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app settings',
    description: 'Gets the description, name, icon, revision and color theme of an App.',
    successDescription: 'success case of preview/app/settings/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      enableComments: z.boolean().exactOptional(),
      titleField: PreviewAppSettingsGetTitleFieldSchema.exactOptional(),
      icon: z
        .union([PreviewAppSettingsGetIconPresetFormSchema, PreviewAppSettingsGetIconFileFormSchema])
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppSettingsJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/settings.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app settings',
    description: 'Updates the description, name, icon, revision and color theme of an App.',
    successDescription: 'success case of preview/app/settings/put',
  })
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
        .union([PreviewAppSettingsPutIconPresetFormSchema, PreviewAppSettingsPutIconFileFormSchema])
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppStatusJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/status.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app status',
    description: 'Gets the process management settings of an App.',
    successDescription: 'success case of preview/app/status/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppStatusJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/status.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app status',
    description: 'Updates the process management settings of an App.',
    successDescription: 'success case of preview/app/status/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewAppViewsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/app/views.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview app views',
    description: 'Gets the View settings of an App.',
    successDescription: 'success case of preview/app/views/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewAppViewsJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/app/views.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview app views',
    description: 'Updates the View settings of an App.',
    successDescription: 'success case of preview/app/views/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewFieldAclJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/field/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview field acl',
    description: 'Gets the Field permission settings of an App.',
    successDescription: 'success case of preview/field/acl/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      rights: z.array(PreviewFieldAclGetRightSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewFieldAclJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/field/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview field acl',
    description: 'Updates the Field permission settings of an App.',
    successDescription: 'success case of preview/field/acl/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewFormJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/form.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview form',
    description: 'Retrieves the form details of an app.',
    successDescription: 'success case of preview/form/get',
  })
  .input(z.object({ app: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1PreviewRecordAclJson = os
  .route({
    method: 'GET',
    path: '/k/v1/preview/record/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Get preview record acl',
    description: 'Gets the Record permission settings of an App.',
    successDescription: 'success case of preview/record/acl/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({
      rights: z.array(PreviewRecordAclGetRightSchema).exactOptional(),
      revision: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1PreviewRecordAclJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/preview/record/acl.json',
    tags: ['PREVIEWS'],
    summary: 'Put preview record acl',
    description: 'Updates the Record permission settings of an App.',
    successDescription: 'success case of preview/record/acl/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1RecordJson = os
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
    z.object({ app: z.coerce.bigint().pipe(z.int64()), id: z.coerce.bigint().pipe(z.int64()) }),
  )
  .output(z.object({ record: z.record(z.string(), RecordObjectSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1RecordJson = os
  .route({
    method: 'POST',
    path: '/k/v1/record.json',
    tags: ['RECORDS'],
    summary: 'Post record',
    description: 'Adds 1 record to an App.',
    successDescription: 'success case of record/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1RecordJson = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1RecordAclJson = os
  .route({
    method: 'GET',
    path: '/k/v1/record/acl.json',
    tags: ['RECORDS'],
    summary: 'Get record acl',
    description: 'Gets the Record permission settings of an App.',
    successDescription: 'success case of record/acl/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      lang: z.enum(['default', 'user', 'ja', 'en', 'zh']).exactOptional(),
    }),
  )
  .output(
    z.object({ rights: z.array(RecordAclGetRightSchema), revision: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1RecordAclJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/record/acl.json',
    tags: ['RECORDS'],
    summary: 'Put record acl',
    description: 'Updates the Record permission settings of an App.',
    successDescription: 'success case of record/acl/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1RecordAssigneesJson = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1RecordAsyncTokenJson = os
  .route({
    method: 'POST',
    path: '/k/v1/record/async/token.json',
    tags: ['RECORDS'],
    summary: 'Post record async token',
    successDescription: 'success case of record/async/token/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1RecordCommentJson = os
  .route({
    method: 'POST',
    path: '/k/v1/record/comment.json',
    tags: ['RECORDS'],
    summary: 'Post record comment',
    description: 'Add a comment to a record in an App.',
    successDescription: 'success case of record/comment/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKV1RecordCommentJson = os
  .route({
    method: 'DELETE',
    path: '/k/v1/record/comment.json',
    tags: ['RECORDS'],
    summary: 'Delete record comment',
    description: 'Delete a comment in a record in an app.',
    successDescription: 'success case of record/comment/delete',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1RecordCommentsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/record/comments.json',
    tags: ['RECORDS'],
    summary: 'Get record comments',
    description: 'Retrieves multiple comments from a record in an app.',
    successDescription: 'success case of record/comments/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      record: z.coerce.bigint().pipe(z.int64()),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1RecordStatusJson = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1RecordsJson = os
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
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      query: z.string().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      totalCount: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      records: z.array(z.record(z.string(), RecordObjectSchema)),
      totalCount: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1RecordsJson = os
  .route({
    method: 'POST',
    path: '/k/v1/records.json',
    tags: ['RECORDS'],
    summary: 'Post records',
    description: 'Adds multiple records to an App.',
    successDescription: 'success case of records/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1RecordsJson = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKV1RecordsJson = os
  .route({
    method: 'DELETE',
    path: '/k/v1/records.json',
    tags: ['RECORDS'],
    summary: 'Delete records',
    description: 'Deletes multiple records in an app.',
    successDescription: 'success case of records/delete',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1RecordsAclEvaluateJson = os
  .route({
    method: 'GET',
    path: '/k/v1/records/acl/evaluate.json',
    tags: ['RECORDS'],
    summary: 'Get records acl evaluate',
    description: "Evaluates the API users permission's for records and fields within an App.",
    successDescription: 'success case of records/acl/evaluate/get',
  })
  .input(
    z.object({
      app: z.coerce.bigint().pipe(z.int64()),
      ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.object({ rights: z.array(RecordsAclEvaluateGetRightSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1RecordsCursorJson = os
  .route({
    method: 'GET',
    path: '/k/v1/records/cursor.json',
    tags: ['RECORDS'],
    summary: 'Get records cursor',
    description: 'Retrieves multiple records from an App by specifying the cursor ID.',
    successDescription: 'success case of records/cursor/get',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({ next: z.boolean(), records: z.array(z.record(z.string(), RecordObjectSchema)) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1RecordsCursorJson = os
  .route({
    method: 'POST',
    path: '/k/v1/records/cursor.json',
    tags: ['RECORDS'],
    summary: 'Post records cursor',
    description: 'Adds a cursor so that large amount of records can be obtained from an App.',
    successDescription: 'success case of records/cursor/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKV1RecordsCursorJson = os
  .route({
    method: 'DELETE',
    path: '/k/v1/records/cursor.json',
    tags: ['RECORDS'],
    summary: 'Delete records cursor',
    description: 'Deletes a cursor by specifying the cursor ID.',
    successDescription: 'success case of records/cursor/delete',
  })
  .input(z.object({ id: z.string().meta({ description: 'The cursor ID.' }) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1RecordsStatusJson = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1SearchJson = os
  .route({
    method: 'POST',
    path: '/k/v1/search.json',
    tags: ['SEARCHS'],
    summary: 'Post search',
    description: 'Searches across Kintone, including App records and Thread posts.',
    successDescription: 'success case of search/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1SpaceJson = os
  .route({
    method: 'GET',
    path: '/k/v1/space.json',
    tags: ['SPACES'],
    summary: 'Get space',
    description: 'Gets information of a Space.',
    successDescription: 'success case of space/get',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1SpaceJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/space.json',
    tags: ['SPACES'],
    summary: 'Put space',
    description: 'Updates the settings of a Space.',
    successDescription: 'success case of space/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKV1SpaceJson = os
  .route({
    method: 'DELETE',
    path: '/k/v1/space.json',
    tags: ['SPACES'],
    summary: 'Delete space',
    description: 'Deletes a Space.',
    successDescription: 'success case of space/delete',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1SpaceBodyJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/space/body.json',
    tags: ['SPACES'],
    summary: 'Put space body',
    description: 'Updates the body of a Space.',
    successDescription: 'success case of space/body/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1SpaceMembersJson = os
  .route({
    method: 'GET',
    path: '/k/v1/space/members.json',
    tags: ['SPACES'],
    summary: 'Get space members',
    description: 'Gets the list of Space Members of a Space.',
    successDescription: 'success case of space/members/get',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1SpaceMembersJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/space/members.json',
    tags: ['SPACES'],
    summary: 'Put space members',
    description: 'Updates the Members of a Space.',
    successDescription: 'success case of space/members/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1SpaceThreadJson = os
  .route({
    method: 'POST',
    path: '/k/v1/space/thread.json',
    tags: ['SPACES'],
    summary: 'Post space thread',
    description: 'Adds a Thread in a Space.',
    successDescription: 'success case of space/thread/post',
  })
  .input(
    z.object({
      name: z
        .string()
        .min(1)
        .max(128)
        .meta({ description: 'The new name of the Thread.\nMust be between 1 - 128 characters.' }),
      space: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The Space ID.' }),
    }),
  )
  .output(z.object({ id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKV1SpaceThreadJson = os
  .route({
    method: 'PUT',
    path: '/k/v1/space/thread.json',
    tags: ['SPACES'],
    summary: 'Put space thread',
    description: 'Updates a Thread of a Space.',
    successDescription: 'success case of space/thread/put',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1SpaceThreadCommentJson = os
  .route({
    method: 'POST',
    path: '/k/v1/space/thread/comment.json',
    tags: ['SPACES'],
    summary: 'Post space thread comment',
    description: 'Adds a comment to a Thread of a Space.',
    successDescription: 'success case of space/thread/comment/post',
  })
  .input(
    z.object({
      comment: z
        .object({
          mentions: z
            .array(SpaceThreadCommentPostMentionFormSchema)
            .meta({ description: 'An array including mentions, that notify other Kintone users.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKV1SpacesStatisticsJson = os
  .route({
    method: 'GET',
    path: '/k/v1/spaces/statistics.json',
    tags: ['SPACES'],
    summary: 'Get spaces statistics',
    successDescription: 'success case of spaces/statistics/get',
  })
  .input(z.object({ offset: z.string().exactOptional(), limit: z.string().exactOptional() }))
  .output(z.object({ spaces: z.array(SpacesStatisticsGetSpaceFormSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKV1TemplateSpaceJson = os
  .route({
    method: 'POST',
    path: '/k/v1/template/space.json',
    tags: ['TEMPLATES'],
    summary: 'Post template space',
    description: 'Creates a Space from a Space template.',
    successDescription: 'success case of template/space/post',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
