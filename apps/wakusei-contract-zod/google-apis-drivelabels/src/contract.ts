import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        minimumRole: z
          .enum(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR'])
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        publishedOnly: z.stringbool().exactOptional(),
        useAdminAccess: z.stringbool().exactOptional(),
        view: z.enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        useAdminAccess: z.stringbool().exactOptional(),
        appliedCapabilities:
          GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema.exactOptional(),
        appliedLabelPolicy:
          GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time this label was created.', readOnly: true })
          .exactOptional(),
        creator: GoogleAppsDriveLabelsV2betaUserInfoSchema.exactOptional(),
        customer: z
          .string()
          .meta({
            description:
              'Output only. The customer this label belongs to. For example: "customers/123abc789."',
            readOnly: true,
          })
          .exactOptional(),
        disableTime: z
          .string()
          .meta({
            description:
              'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
            readOnly: true,
          })
          .exactOptional(),
        disabler: GoogleAppsDriveLabelsV2betaUserInfoSchema.exactOptional(),
        displayHints: GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
            readOnly: true,
          })
          .exactOptional(),
        labelType: z
          .enum(['LABEL_TYPE_UNSPECIFIED', 'SHARED', 'ADMIN'])
          .meta({ description: 'Required. The type of label.' })
          .exactOptional(),
        learnMoreUri: z
          .string()
          .meta({
            description:
              'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
          })
          .exactOptional(),
        lifecycle: GoogleAppsDriveLabelsV2betaLifecycleSchema.exactOptional(),
        lockStatus: GoogleAppsDriveLabelsV2betaLockStatusSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
            readOnly: true,
          })
          .exactOptional(),
        properties: GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.exactOptional(),
        publishTime: z
          .string()
          .meta({
            description:
              'Output only. The time this label was published. This value has no meaning when the label is not published.',
            readOnly: true,
          })
          .exactOptional(),
        publisher: GoogleAppsDriveLabelsV2betaUserInfoSchema.exactOptional(),
        revisionCreateTime: z
          .string()
          .meta({
            description: 'Output only. The time this label revision was created.',
            readOnly: true,
          })
          .exactOptional(),
        revisionCreator: GoogleAppsDriveLabelsV2betaUserInfoSchema.exactOptional(),
        revisionId: z
          .string()
          .meta({
            description:
              'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
            readOnly: true,
          })
          .exactOptional(),
        schemaCapabilities:
          GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema.exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        useAdminAccess: z.stringbool().exactOptional(),
        view: z.enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useAdminAccess: z.stringbool().exactOptional(),
        'writeControl.requiredRevisionId': z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
          })
          .exactOptional(),
        requests: z
          .array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema)
          .meta({
            description:
              'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
          })
          .exactOptional(),
        useAdminAccess: z
          .boolean()
          .meta({
            description:
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
          })
          .exactOptional(),
        view: z
          .enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])
          .meta({
            description:
              'When specified, only certain fields belonging to the indicated view will be returned.',
          })
          .exactOptional(),
        writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        disabledPolicy: GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
          })
          .exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
          })
          .exactOptional(),
        useAdminAccess: z
          .boolean()
          .meta({
            description:
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
          })
          .exactOptional(),
        writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
          })
          .exactOptional(),
        useAdminAccess: z
          .boolean()
          .meta({
            description:
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
          })
          .exactOptional(),
        writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
          })
          .exactOptional(),
        useAdminAccess: z
          .boolean()
          .meta({
            description:
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
          })
          .exactOptional(),
        writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        copyMode: z
          .enum(['COPY_MODE_UNSPECIFIED', 'DO_NOT_COPY', 'ALWAYS_COPY', 'COPY_APPLIABLE'])
          .meta({
            description:
              'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
          })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
          })
          .exactOptional(),
        useAdminAccess: z
          .boolean()
          .meta({
            description:
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
          })
          .exactOptional(),
        view: z
          .enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])
          .meta({
            description:
              'When specified, only certain fields belonging to the indicated view will be returned.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        useAdminAccess: z.stringbool().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useAdminAccess: z.stringbool().exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
          })
          .exactOptional(),
        group: z.string().meta({ description: 'Group resource name.' }).exactOptional(),
        name: z.string().meta({ description: 'Resource name of this permission.' }).exactOptional(),
        person: z.string().meta({ description: 'Person resource name.' }).exactOptional(),
        role: z
          .enum(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR'])
          .meta({ description: 'The role the principal should have.' })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useAdminAccess: z.stringbool().exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
          })
          .exactOptional(),
        group: z.string().meta({ description: 'Group resource name.' }).exactOptional(),
        name: z.string().meta({ description: 'Resource name of this permission.' }).exactOptional(),
        person: z.string().meta({ description: 'Person resource name.' }).exactOptional(),
        role: z
          .enum(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR'])
          .meta({ description: 'The role the principal should have.' })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requests: z
          .array(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema)
          .meta({
            description: 'Required. The request message specifying the resources to update.',
          })
          .exactOptional(),
        useAdminAccess: z
          .boolean()
          .meta({
            description:
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requests: z
          .array(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema)
          .meta({
            description: 'Required. The request message specifying the resources to update.',
          })
          .exactOptional(),
        useAdminAccess: z
          .boolean()
          .meta({
            description:
              "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
          })
          .exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema),
}
