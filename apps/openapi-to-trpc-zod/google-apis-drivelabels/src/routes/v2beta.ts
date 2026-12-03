import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v2betaRouter = t.router({
  getV2betaLabels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        minimumRole: z
          .enum(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR'])
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        publishedOnly: z.boolean().exactOptional(),
        useAdminAccess: z.boolean().exactOptional(),
        view: z.enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaLabels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        useAdminAccess: z.boolean().exactOptional(),
        appliedCapabilities: GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema.meta({
          description: 'Output only. The capabilities related to this label on applied metadata.',
          readOnly: true,
        }).exactOptional(),
        appliedLabelPolicy: GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema.meta({
          description: "Output only. Behavior of this label when it's applied to Drive items.",
          readOnly: true,
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time this label was created.', readOnly: true })
          .exactOptional(),
        creator: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
          description: 'Output only. The user who created this label.',
          readOnly: true,
        }).exactOptional(),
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
        disabler: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
          description:
            'Output only. The user who disabled this label. This value has no meaning when the label is not disabled.',
          readOnly: true,
        }).exactOptional(),
        displayHints: GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema.meta({
          description: 'Output only. UI display hints for rendering the label.',
          readOnly: true,
        }).exactOptional(),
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
        lifecycle: GoogleAppsDriveLabelsV2betaLifecycleSchema.meta({
          description:
            "Output only. The lifecycle state of the label including whether it's published, deprecated, and has draft changes.",
          readOnly: true,
        }).exactOptional(),
        lockStatus: GoogleAppsDriveLabelsV2betaLockStatusSchema.meta({
          description: 'Output only. The LockStatus of this label.',
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
            readOnly: true,
          })
          .exactOptional(),
        properties: GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.meta({
          description: 'Required. The basic properties of the label.',
        }).exactOptional(),
        publishTime: z
          .string()
          .meta({
            description:
              'Output only. The time this label was published. This value has no meaning when the label is not published.',
            readOnly: true,
          })
          .exactOptional(),
        publisher: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
          description:
            'Output only. The user who published this label. This value has no meaning when the label is not published.',
          readOnly: true,
        }).exactOptional(),
        revisionCreateTime: z
          .string()
          .meta({
            description: 'Output only. The time this label revision was created.',
            readOnly: true,
          })
          .exactOptional(),
        revisionCreator: GoogleAppsDriveLabelsV2betaUserInfoSchema.meta({
          description: 'Output only. The user who created this label revision.',
          readOnly: true,
        }).exactOptional(),
        revisionId: z
          .string()
          .meta({
            description:
              'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
            readOnly: true,
          })
          .exactOptional(),
        schemaCapabilities: GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema.meta({
          description: 'Output only. The capabilities the user has on this label.',
          readOnly: true,
        }).exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaLimitsLabel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        customer: z.string().exactOptional(),
        useAdminAccess: z.boolean().exactOptional(),
        view: z.enum(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2betaName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        useAdminAccess: z.boolean().exactOptional(),
        'writeControl.requiredRevisionId': z.string().exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameDelta: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
        writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.meta({
          description: 'Provides control over how write requests are executed.',
        }).exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameDisable: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        disabledPolicy: GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.meta({
          description: 'Disabled policy to use.',
        }).exactOptional(),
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
        writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.meta({
          description:
            'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        }).exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameEnable: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
        writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.meta({
          description:
            'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        }).exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNamePublish: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
        writeControl: GoogleAppsDriveLabelsV2betaWriteControlSchema.meta({
          description:
            'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        }).exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameUpdateLabelCopyMode: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentLocks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        useAdminAccess: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        useAdminAccess: z.boolean().exactOptional(),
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
    .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2betaParentPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        useAdminAccess: z.boolean().exactOptional(),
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
    .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissionsBatchDelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissionsBatchUpdate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
