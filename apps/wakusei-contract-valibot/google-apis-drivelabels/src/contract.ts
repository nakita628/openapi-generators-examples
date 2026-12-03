import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV2betaLabels: oc
    .route({
      method: 'GET',
      path: '/v2beta/labels',
      tags: ['labels'],
      description: 'List labels.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.optional(v.string()),
        languageCode: v.optional(v.string()),
        minimumRole: v.optional(
          v.picklist(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR']),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        publishedOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        useAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        view: v.optional(v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelsResponseSchema),
  postV2betaLabels: oc
    .route({
      method: 'POST',
      path: '/v2beta/labels',
      tags: ['labels'],
      description: 'Creates a new Label.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        languageCode: v.optional(v.string()),
        useAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        appliedCapabilities: v.optional(GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema),
        appliedLabelPolicy: v.optional(GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this label was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creator: v.optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
        customer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The customer this label belongs to. For example: "customers/123abc789."',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        disableTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        disabler: v.optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
        displayHints: v.optional(GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labelType: v.optional(
          v.pipe(
            v.picklist(['LABEL_TYPE_UNSPECIFIED', 'SHARED', 'ADMIN']),
            v.description('Required. The type of label.'),
          ),
        ),
        learnMoreUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
            ),
          ),
        ),
        lifecycle: v.optional(GoogleAppsDriveLabelsV2betaLifecycleSchema),
        lockStatus: v.optional(GoogleAppsDriveLabelsV2betaLockStatusSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        properties: v.optional(GoogleAppsDriveLabelsV2betaLabelPropertiesSchema),
        publishTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this label was published. This value has no meaning when the label is not published.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        publisher: v.optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
        revisionCreateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this label revision was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionCreator: v.optional(GoogleAppsDriveLabelsV2betaUserInfoSchema),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        schemaCapabilities: v.optional(GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema),
  getV2betaLimitsLabel: oc
    .route({
      method: 'GET',
      path: '/v2beta/limits/label',
      tags: ['limits'],
      description:
        'Get the constraints on the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelLimitsSchema),
  getV2betaName: oc
    .route({
      method: 'GET',
      path: '/v2beta/{name}',
      tags: ['users'],
      description: 'Gets the user capabilities.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.optional(v.string()),
        useAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        view: v.optional(v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema),
  deleteV2betaName: oc
    .route({
      method: 'DELETE',
      path: '/v2beta/{name}',
      tags: ['labels'],
      description:
        "Deletes a Label's permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        useAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'writeControl.requiredRevisionId': v.optional(v.string()),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV2betaNameDelta: oc
    .route({
      method: 'POST',
      path: '/v2beta/{name}:delta',
      tags: ['labels'],
      description:
        'Updates a single Label by applying a set of update requests resulting in a new draft revision. The batch update is all-or-nothing: If any of the update requests are invalid, no changes are applied. The resulting draft revision must be published before the changes may be used with Drive Items.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
            ),
          ),
        ),
        requests: v.optional(
          v.pipe(
            v.array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema),
            v.description(
              'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
            ),
          ),
        ),
        useAdminAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            ),
          ),
        ),
        view: v.optional(
          v.pipe(
            v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
            v.description(
              'When specified, only certain fields belonging to the indicated view will be returned.',
            ),
          ),
        ),
        writeControl: v.optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema),
  postV2betaNameDisable: oc
    .route({
      method: 'POST',
      path: '/v2beta/{name}:disable',
      tags: ['labels'],
      description:
        'Disable a published Label. Disabling a Label will result in a new disabled published revision based on the current published revision. If there is a draft revision, a new disabled draft revision will be created based on the latest draft revision. Older draft revisions will be deleted. Once disabled, a label may be deleted with `DeleteLabel`.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        disabledPolicy: v.optional(GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
            ),
          ),
        ),
        useAdminAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            ),
          ),
        ),
        writeControl: v.optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema),
  postV2betaNameEnable: oc
    .route({
      method: 'POST',
      path: '/v2beta/{name}:enable',
      tags: ['labels'],
      description:
        'Enable a disabled Label and restore it to its published state. This will result in a new published revision based on the current disabled published revision. If there is an existing disabled draft revision, a new revision will be created based on that draft and will be enabled.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
            ),
          ),
        ),
        useAdminAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            ),
          ),
        ),
        writeControl: v.optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema),
  postV2betaNamePublish: oc
    .route({
      method: 'POST',
      path: '/v2beta/{name}:publish',
      tags: ['labels'],
      description:
        'Publish all draft changes to the Label. Once published, the Label may not return to its draft state. See `google.apps.drive.labels.v2.Lifecycle` for more information. Publishing a Label will result in a new published revision. All previous draft revisions will be deleted. Previous published revisions will be kept but are subject to automated deletion as needed. Once published, some changes are no longer permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the Label will be rejected. For example, the following changes to a Label will be rejected after the Label is published: * The label cannot be directly deleted. It must be disabled first, then deleted. * Field.FieldType cannot be changed. * Changes to Field validation options cannot reject something that was previously accepted. * Reducing the max entries.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
            ),
          ),
        ),
        useAdminAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            ),
          ),
        ),
        writeControl: v.optional(GoogleAppsDriveLabelsV2betaWriteControlSchema),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema),
  postV2betaNameUpdateLabelCopyMode: oc
    .route({
      method: 'POST',
      path: '/v2beta/{name}:updateLabelCopyMode',
      tags: ['labels'],
      description:
        "Updates a Label's `CopyMode`. Changes to this policy are not revisioned, do not require publishing, and take effect immediately.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        copyMode: v.optional(
          v.pipe(
            v.picklist(['COPY_MODE_UNSPECIFIED', 'DO_NOT_COPY', 'ALWAYS_COPY', 'COPY_APPLIABLE']),
            v.description(
              'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
            ),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
            ),
          ),
        ),
        useAdminAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            ),
          ),
        ),
        view: v.optional(
          v.pipe(
            v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
            v.description(
              'When specified, only certain fields belonging to the indicated view will be returned.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema),
  getV2betaParentLocks: oc
    .route({
      method: 'GET',
      path: '/v2beta/{parent}/locks',
      tags: ['labels'],
      description: 'Lists the LabelLocks on a Label.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema),
  getV2betaParentPermissions: oc
    .route({
      method: 'GET',
      path: '/v2beta/{parent}/permissions',
      tags: ['labels'],
      description: "Lists a Label's permissions.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        useAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema),
  postV2betaParentPermissions: oc
    .route({
      method: 'POST',
      path: '/v2beta/{parent}/permissions',
      tags: ['labels'],
      description:
        "Updates a Label's permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        useAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
            ),
          ),
        ),
        group: v.optional(v.pipe(v.string(), v.description('Group resource name.'))),
        name: v.optional(v.pipe(v.string(), v.description('Resource name of this permission.'))),
        person: v.optional(v.pipe(v.string(), v.description('Person resource name.'))),
        role: v.optional(
          v.pipe(
            v.picklist(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR']),
            v.description('The role the principal should have.'),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
  patchV2betaParentPermissions: oc
    .route({
      method: 'PATCH',
      path: '/v2beta/{parent}/permissions',
      tags: ['labels'],
      description:
        "Updates a Label's permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        useAdminAccess: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
            ),
          ),
        ),
        group: v.optional(v.pipe(v.string(), v.description('Group resource name.'))),
        name: v.optional(v.pipe(v.string(), v.description('Resource name of this permission.'))),
        person: v.optional(v.pipe(v.string(), v.description('Person resource name.'))),
        role: v.optional(
          v.pipe(
            v.picklist(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR']),
            v.description('The role the principal should have.'),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
  postV2betaParentPermissionsBatchDelete: oc
    .route({
      method: 'POST',
      path: '/v2beta/{parent}/permissions:batchDelete',
      tags: ['labels'],
      description:
        'Deletes Label permissions. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema),
            v.description('Required. The request message specifying the resources to update.'),
          ),
        ),
        useAdminAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV2betaParentPermissionsBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/v2beta/{parent}/permissions:batchUpdate',
      tags: ['labels'],
      description:
        "Updates Label permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema),
            v.description('Required. The request message specifying the resources to update.'),
          ),
        ),
        useAdminAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema),
}
