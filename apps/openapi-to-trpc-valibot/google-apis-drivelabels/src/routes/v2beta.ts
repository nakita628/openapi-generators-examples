import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v2betaRouter = t.router({
  getV2betaLabels: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customer: v.string(),
          languageCode: v.string(),
          minimumRole: v.picklist([
            'LABEL_ROLE_UNSPECIFIED',
            'READER',
            'APPLIER',
            'ORGANIZER',
            'EDITOR',
          ]),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          publishedOnly: v.boolean(),
          useAdminAccess: v.boolean(),
          view: v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
        }),
      ),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaLabels: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          languageCode: v.string(),
          useAdminAccess: v.boolean(),
          appliedCapabilities: v.pipe(
            GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema,
            v.description(
              'Output only. The capabilities related to this label on applied metadata.',
            ),
            v.metadata({ readOnly: true }),
          ),
          appliedLabelPolicy: v.pipe(
            GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema,
            v.description("Output only. Behavior of this label when it's applied to Drive items."),
            v.metadata({ readOnly: true }),
          ),
          createTime: v.pipe(
            v.string(),
            v.description('Output only. The time this label was created.'),
            v.metadata({ readOnly: true }),
          ),
          creator: v.pipe(
            GoogleAppsDriveLabelsV2betaUserInfoSchema,
            v.description('Output only. The user who created this label.'),
            v.metadata({ readOnly: true }),
          ),
          customer: v.pipe(
            v.string(),
            v.description(
              'Output only. The customer this label belongs to. For example: "customers/123abc789."',
            ),
            v.metadata({ readOnly: true }),
          ),
          disableTime: v.pipe(
            v.string(),
            v.description(
              'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
            ),
            v.metadata({ readOnly: true }),
          ),
          disabler: v.pipe(
            GoogleAppsDriveLabelsV2betaUserInfoSchema,
            v.description(
              'Output only. The user who disabled this label. This value has no meaning when the label is not disabled.',
            ),
            v.metadata({ readOnly: true }),
          ),
          displayHints: v.pipe(
            GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema,
            v.description('Output only. UI display hints for rendering the label.'),
            v.metadata({ readOnly: true }),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
            ),
            v.metadata({ readOnly: true }),
          ),
          labelType: v.pipe(
            v.picklist(['LABEL_TYPE_UNSPECIFIED', 'SHARED', 'ADMIN']),
            v.description('Required. The type of label.'),
          ),
          learnMoreUri: v.pipe(
            v.string(),
            v.description(
              'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
            ),
          ),
          lifecycle: v.pipe(
            GoogleAppsDriveLabelsV2betaLifecycleSchema,
            v.description(
              "Output only. The lifecycle state of the label including whether it's published, deprecated, and has draft changes.",
            ),
            v.metadata({ readOnly: true }),
          ),
          lockStatus: v.pipe(
            GoogleAppsDriveLabelsV2betaLockStatusSchema,
            v.description('Output only. The LockStatus of this label.'),
            v.metadata({ readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
            ),
            v.metadata({ readOnly: true }),
          ),
          properties: v.pipe(
            GoogleAppsDriveLabelsV2betaLabelPropertiesSchema,
            v.description('Required. The basic properties of the label.'),
          ),
          publishTime: v.pipe(
            v.string(),
            v.description(
              'Output only. The time this label was published. This value has no meaning when the label is not published.',
            ),
            v.metadata({ readOnly: true }),
          ),
          publisher: v.pipe(
            GoogleAppsDriveLabelsV2betaUserInfoSchema,
            v.description(
              'Output only. The user who published this label. This value has no meaning when the label is not published.',
            ),
            v.metadata({ readOnly: true }),
          ),
          revisionCreateTime: v.pipe(
            v.string(),
            v.description('Output only. The time this label revision was created.'),
            v.metadata({ readOnly: true }),
          ),
          revisionCreator: v.pipe(
            GoogleAppsDriveLabelsV2betaUserInfoSchema,
            v.description('Output only. The user who created this label revision.'),
            v.metadata({ readOnly: true }),
          ),
          revisionId: v.pipe(
            v.string(),
            v.description(
              'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
            ),
            v.metadata({ readOnly: true }),
          ),
          schemaCapabilities: v.pipe(
            GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema,
            v.description('Output only. The capabilities the user has on this label.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaLimitsLabel: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        customer: v.optional(v.string()),
        useAdminAccess: v.optional(v.boolean()),
        view: v.optional(v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL'])),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        useAdminAccess: v.optional(v.boolean()),
        'writeControl.requiredRevisionId': v.optional(v.string()),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameDelta: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
        writeControl: v.optional(
          v.pipe(
            GoogleAppsDriveLabelsV2betaWriteControlSchema,
            v.description('Provides control over how write requests are executed.'),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameDisable: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        disabledPolicy: v.optional(
          v.pipe(
            GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
            v.description('Disabled policy to use.'),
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
        writeControl: v.optional(
          v.pipe(
            GoogleAppsDriveLabelsV2betaWriteControlSchema,
            v.description(
              'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameEnable: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
        writeControl: v.optional(
          v.pipe(
            GoogleAppsDriveLabelsV2betaWriteControlSchema,
            v.description(
              'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNamePublish: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
        writeControl: v.optional(
          v.pipe(
            GoogleAppsDriveLabelsV2betaWriteControlSchema,
            v.description(
              'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameUpdateLabelCopyMode: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentLocks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        useAdminAccess: v.optional(v.boolean()),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        useAdminAccess: v.optional(v.boolean()),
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
    .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2betaParentPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        useAdminAccess: v.optional(v.boolean()),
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
    .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissionsBatchDelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissionsBatchUpdate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
