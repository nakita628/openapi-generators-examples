import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(Schema.String),
          minimumRole: Schema.optionalKey(
            Schema.Literals(['LABEL_ROLE_UNSPECIFIED', 'READER', 'APPLIER', 'ORGANIZER', 'EDITOR']),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          publishedOnly: Schema.optionalKey(Schema.Boolean),
          useAdminAccess: Schema.optionalKey(Schema.Boolean),
          view: Schema.optionalKey(Schema.Literals(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaListLabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(Schema.String),
          useAdminAccess: Schema.optionalKey(Schema.Boolean),
          appliedCapabilities: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema.annotate({
              description:
                'Output only. The capabilities related to this label on applied metadata.',
              readOnly: true,
            }),
          ),
          appliedLabelPolicy: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema.annotate({
              description: "Output only. Behavior of this label when it's applied to Drive items.",
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time this label was created.',
              readOnly: true,
            }),
          ),
          creator: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
              description: 'Output only. The user who created this label.',
              readOnly: true,
            }),
          ),
          customer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The customer this label belongs to. For example: "customers/123abc789."',
              readOnly: true,
            }),
          ),
          disableTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
              readOnly: true,
            }),
          ),
          disabler: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
              description:
                'Output only. The user who disabled this label. This value has no meaning when the label is not disabled.',
              readOnly: true,
            }),
          ),
          displayHints: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema.annotate({
              description: 'Output only. UI display hints for rendering the label.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
              readOnly: true,
            }),
          ),
          labelType: Schema.optionalKey(
            Schema.Literals(['LABEL_TYPE_UNSPECIFIED', 'SHARED', 'ADMIN']).annotate({
              description: 'Required. The type of label.',
            }),
          ),
          learnMoreUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
            }),
          ),
          lifecycle: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaLifecycleSchema.annotate({
              description:
                "Output only. The lifecycle state of the label including whether it's published, deprecated, and has draft changes.",
              readOnly: true,
            }),
          ),
          lockStatus: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaLockStatusSchema.annotate({
              description: 'Output only. The LockStatus of this label.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
              readOnly: true,
            }),
          ),
          properties: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.annotate({
              description: 'Required. The basic properties of the label.',
            }),
          ),
          publishTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time this label was published. This value has no meaning when the label is not published.',
              readOnly: true,
            }),
          ),
          publisher: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
              description:
                'Output only. The user who published this label. This value has no meaning when the label is not published.',
              readOnly: true,
            }),
          ),
          revisionCreateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time this label revision was created.',
              readOnly: true,
            }),
          ),
          revisionCreator: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaUserInfoSchema.annotate({
              description: 'Output only. The user who created this label revision.',
              readOnly: true,
            }),
          ),
          revisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
              readOnly: true,
            }),
          ),
          schemaCapabilities: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema.annotate({
              description: 'Output only. The capabilities the user has on this label.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaLimitsLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelLimitsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          customer: Schema.optionalKey(Schema.String),
          useAdminAccess: Schema.optionalKey(Schema.Boolean),
          view: Schema.optionalKey(Schema.Literals(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2betaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          useAdminAccess: Schema.optionalKey(Schema.Boolean),
          'writeControl.requiredRevisionId': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
            }),
          ),
          requests: Schema.optionalKey(
            Schema.Array(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema).annotate({
              description:
                'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
            }),
          ),
          useAdminAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            }),
          ),
          view: Schema.optionalKey(
            Schema.Literals(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).annotate({
              description:
                'When specified, only certain fields belonging to the indicated view will be returned.',
            }),
          ),
          writeControl: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaWriteControlSchema.annotate({
              description: 'Provides control over how write requests are executed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          disabledPolicy: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.annotate({
              description: 'Disabled policy to use.',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
            }),
          ),
          useAdminAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            }),
          ),
          writeControl: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaWriteControlSchema.annotate({
              description:
                'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
            }),
          ),
          useAdminAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            }),
          ),
          writeControl: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaWriteControlSchema.annotate({
              description:
                'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNamePublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
            }),
          ),
          useAdminAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            }),
          ),
          writeControl: Schema.optionalKey(
            GoogleAppsDriveLabelsV2betaWriteControlSchema.annotate({
              description:
                'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameUpdateLabelCopyMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          copyMode: Schema.optionalKey(
            Schema.Literals([
              'COPY_MODE_UNSPECIFIED',
              'DO_NOT_COPY',
              'ALWAYS_COPY',
              'COPY_APPLIABLE',
            ]).annotate({
              description:
                'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
            }),
          ),
          useAdminAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
            }),
          ),
          view: Schema.optionalKey(
            Schema.Literals(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']).annotate({
              description:
                'When specified, only certain fields belonging to the indicated view will be returned.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentLocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          useAdminAccess: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          useAdminAccess: Schema.optionalKey(Schema.Boolean),
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
            }),
          ),
          group: Schema.optionalKey(
            Schema.String.annotate({ description: 'Group resource name.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Resource name of this permission.' }),
          ),
          person: Schema.optionalKey(
            Schema.String.annotate({ description: 'Person resource name.' }),
          ),
          role: Schema.optionalKey(
            Schema.Literals([
              'LABEL_ROLE_UNSPECIFIED',
              'READER',
              'APPLIER',
              'ORGANIZER',
              'EDITOR',
            ]).annotate({ description: 'The role the principal should have.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2betaParentPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          useAdminAccess: Schema.optionalKey(Schema.Boolean),
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
            }),
          ),
          group: Schema.optionalKey(
            Schema.String.annotate({ description: 'Group resource name.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Resource name of this permission.' }),
          ),
          person: Schema.optionalKey(
            Schema.String.annotate({ description: 'Person resource name.' }),
          ),
          role: Schema.optionalKey(
            Schema.Literals([
              'LABEL_ROLE_UNSPECIFIED',
              'READER',
              'APPLIER',
              'ORGANIZER',
              'EDITOR',
            ]).annotate({ description: 'The role the principal should have.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAppsDriveLabelsV2betaLabelPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissionsBatchDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema).annotate({
              description: 'Required. The request message specifying the resources to update.',
            }),
          ),
          useAdminAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissionsBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema).annotate({
              description: 'Required. The request message specifying the resources to update.',
            }),
          ),
          useAdminAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
