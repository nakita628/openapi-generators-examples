import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
  GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema,
  GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema,
  GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema,
  GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema,
  GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema,
  GoogleAppsDriveLabelsV2betaLabelLimitsSchema,
  GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
  GoogleAppsDriveLabelsV2betaLabelPropertiesSchema,
  GoogleAppsDriveLabelsV2betaLabelSchema,
  GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
  GoogleAppsDriveLabelsV2betaLifecycleSchema,
  GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema,
  GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema,
  GoogleAppsDriveLabelsV2betaListLabelsResponseSchema,
  GoogleAppsDriveLabelsV2betaLockStatusSchema,
  GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema,
  GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaUserInfoSchema,
  GoogleAppsDriveLabelsV2betaWriteControlSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const getV2betaLabels = os
  .route({
    method: 'GET',
    path: '/v2beta/labels',
    tags: ['labels'],
    description: 'List labels.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'customer?': type('string'),
      'languageCode?': type('string'),
      'minimumRole?': type(
        "'LABEL_ROLE_UNSPECIFIED' | 'READER' | 'APPLIER' | 'ORGANIZER' | 'EDITOR'",
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'publishedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': type("'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'"),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaListLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaLabels = os
  .route({
    method: 'POST',
    path: '/v2beta/labels',
    tags: ['labels'],
    description: 'Creates a new Label.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'languageCode?': type('string'),
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'appliedCapabilities?': GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema,
      'appliedLabelPolicy?': GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema,
      'createTime?': type('string').describe('Output only. The time this label was created.'),
      'creator?': GoogleAppsDriveLabelsV2betaUserInfoSchema,
      'customer?': type('string').describe(
        'Output only. The customer this label belongs to. For example: "customers/123abc789."',
      ),
      'disableTime?': type('string').describe(
        'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
      ),
      'disabler?': GoogleAppsDriveLabelsV2betaUserInfoSchema,
      'displayHints?': GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema,
      'id?': type('string').describe(
        'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
      ),
      'labelType?': type("'LABEL_TYPE_UNSPECIFIED' | 'SHARED' | 'ADMIN'").describe(
        'Required. The type of label.',
      ),
      'learnMoreUri?': type('string').describe(
        'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
      ),
      'lifecycle?': GoogleAppsDriveLabelsV2betaLifecycleSchema,
      'lockStatus?': GoogleAppsDriveLabelsV2betaLockStatusSchema,
      'name?': type('string').describe(
        'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
      ),
      'properties?': GoogleAppsDriveLabelsV2betaLabelPropertiesSchema,
      'publishTime?': type('string').describe(
        'Output only. The time this label was published. This value has no meaning when the label is not published.',
      ),
      'publisher?': GoogleAppsDriveLabelsV2betaUserInfoSchema,
      'revisionCreateTime?': type('string').describe(
        'Output only. The time this label revision was created.',
      ),
      'revisionCreator?': GoogleAppsDriveLabelsV2betaUserInfoSchema,
      'revisionId?': type('string').describe(
        'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
      ),
      'schemaCapabilities?': GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema,
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaLabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaLimitsLabel = os
  .route({
    method: 'GET',
    path: '/v2beta/limits/label',
    tags: ['limits'],
    description:
      'Get the constraints on the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaLabelLimitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaName = os
  .route({
    method: 'GET',
    path: '/v2beta/{name}',
    tags: ['users'],
    description: 'Gets the user capabilities.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'customer?': type('string'),
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': type("'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'"),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2betaName = os
  .route({
    method: 'DELETE',
    path: '/v2beta/{name}',
    tags: ['labels'],
    description:
      "Deletes a Label's permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'writeControl.requiredRevisionId?': type('string'),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaNameDelta = os
  .route({
    method: 'POST',
    path: '/v2beta/{name}:delta',
    tags: ['labels'],
    description:
      'Updates a single Label by applying a set of update requests resulting in a new draft revision. The batch update is all-or-nothing: If any of the update requests are invalid, no changes are applied. The resulting draft revision must be published before the changes may be used with Drive Items.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'languageCode?': type('string').describe(
        'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
      ),
      'requests?': type(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema)
        .array()
        .describe(
          'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
        ),
      'useAdminAccess?': type('boolean').describe(
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      ),
      'view?': type("'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'").describe(
        'When specified, only certain fields belonging to the indicated view will be returned.',
      ),
      'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema,
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaNameDisable = os
  .route({
    method: 'POST',
    path: '/v2beta/{name}:disable',
    tags: ['labels'],
    description:
      'Disable a published Label. Disabling a Label will result in a new disabled published revision based on the current published revision. If there is a draft revision, a new disabled draft revision will be created based on the latest draft revision. Older draft revisions will be deleted. Once disabled, a label may be deleted with `DeleteLabel`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'disabledPolicy?': GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
      'languageCode?': type('string').describe(
        'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      ),
      'updateMask?': type('string').describe(
        'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
      ),
      'useAdminAccess?': type('boolean').describe(
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      ),
      'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema,
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaLabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaNameEnable = os
  .route({
    method: 'POST',
    path: '/v2beta/{name}:enable',
    tags: ['labels'],
    description:
      'Enable a disabled Label and restore it to its published state. This will result in a new published revision based on the current disabled published revision. If there is an existing disabled draft revision, a new revision will be created based on that draft and will be enabled.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'languageCode?': type('string').describe(
        'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      ),
      'useAdminAccess?': type('boolean').describe(
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      ),
      'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema,
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaLabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaNamePublish = os
  .route({
    method: 'POST',
    path: '/v2beta/{name}:publish',
    tags: ['labels'],
    description:
      'Publish all draft changes to the Label. Once published, the Label may not return to its draft state. See `google.apps.drive.labels.v2.Lifecycle` for more information. Publishing a Label will result in a new published revision. All previous draft revisions will be deleted. Previous published revisions will be kept but are subject to automated deletion as needed. Once published, some changes are no longer permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the Label will be rejected. For example, the following changes to a Label will be rejected after the Label is published: * The label cannot be directly deleted. It must be disabled first, then deleted. * Field.FieldType cannot be changed. * Changes to Field validation options cannot reject something that was previously accepted. * Reducing the max entries.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'languageCode?': type('string').describe(
        'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      ),
      'useAdminAccess?': type('boolean').describe(
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      ),
      'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema,
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaLabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaNameUpdateLabelCopyMode = os
  .route({
    method: 'POST',
    path: '/v2beta/{name}:updateLabelCopyMode',
    tags: ['labels'],
    description:
      "Updates a Label's `CopyMode`. Changes to this policy are not revisioned, do not require publishing, and take effect immediately.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'copyMode?': type(
        "'COPY_MODE_UNSPECIFIED' | 'DO_NOT_COPY' | 'ALWAYS_COPY' | 'COPY_APPLIABLE'",
      ).describe(
        'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
      ),
      'languageCode?': type('string').describe(
        'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
      ),
      'useAdminAccess?': type('boolean').describe(
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
      ),
      'view?': type("'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'").describe(
        'When specified, only certain fields belonging to the indicated view will be returned.',
      ),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaLabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaParentLocks = os
  .route({
    method: 'GET',
    path: '/v2beta/{parent}/locks',
    tags: ['labels'],
    description: 'Lists the LabelLocks on a Label.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2betaParentPermissions = os
  .route({
    method: 'GET',
    path: '/v2beta/{parent}/permissions',
    tags: ['labels'],
    description: "Lists a Label's permissions.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaParentPermissions = os
  .route({
    method: 'POST',
    path: '/v2beta/{parent}/permissions',
    tags: ['labels'],
    description:
      "Updates a Label's permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'audience?': type('string').describe(
        'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
      ),
      'email?': type('string').describe(
        'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
      ),
      'group?': type('string').describe('Group resource name.'),
      'name?': type('string').describe('Resource name of this permission.'),
      'person?': type('string').describe('Person resource name.'),
      'role?': type(
        "'LABEL_ROLE_UNSPECIFIED' | 'READER' | 'APPLIER' | 'ORGANIZER' | 'EDITOR'",
      ).describe('The role the principal should have.'),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2betaParentPermissions = os
  .route({
    method: 'PATCH',
    path: '/v2beta/{parent}/permissions',
    tags: ['labels'],
    description:
      "Updates a Label's permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'useAdminAccess?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'audience?': type('string').describe(
        'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
      ),
      'email?': type('string').describe(
        'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
      ),
      'group?': type('string').describe('Group resource name.'),
      'name?': type('string').describe('Resource name of this permission.'),
      'person?': type('string').describe('Person resource name.'),
      'role?': type(
        "'LABEL_ROLE_UNSPECIFIED' | 'READER' | 'APPLIER' | 'ORGANIZER' | 'EDITOR'",
      ).describe('The role the principal should have.'),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaParentPermissionsBatchDelete = os
  .route({
    method: 'POST',
    path: '/v2beta/{parent}/permissions:batchDelete',
    tags: ['labels'],
    description:
      'Deletes Label permissions. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema)
        .array()
        .describe('Required. The request message specifying the resources to update.'),
      'useAdminAccess?': type('boolean').describe(
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
      ),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2betaParentPermissionsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/v2beta/{parent}/permissions:batchUpdate',
    tags: ['labels'],
    description:
      "Updates Label permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema)
        .array()
        .describe('Required. The request message specifying the resources to update.'),
      'useAdminAccess?': type('boolean').describe(
        "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
      ),
    }),
  )
  .output(GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
