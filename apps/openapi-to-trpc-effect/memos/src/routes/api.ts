import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachmentSchema,
  BatchDeleteAttachmentsRequestSchema,
  BatchGetInstanceSettingsRequestSchema,
  BatchGetInstanceSettingsResponseSchema,
  BatchGetLinkMetadataRequestSchema,
  BatchGetLinkMetadataResponseSchema,
  BatchGetUsersRequestSchema,
  BatchGetUsersResponseSchema,
  ConfigurationStatusSchema,
  CreatePersonalAccessTokenResponseSchema,
  EmbeddingIndexStatusSchema,
  GetCurrentUserResponseSchema,
  GetUserWebhookSigningSecretResponseSchema,
  IdentityProviderConfigSchema,
  IdentityProviderSchema,
  ImportMemosResponseSchema,
  ImportMemosSpecSchema,
  InstanceProfileSchema,
  InstanceSettingAISettingSchema,
  InstanceSettingAccessSettingSchema,
  InstanceSettingGeneralSettingSchema,
  InstanceSettingNotificationSettingSchema,
  InstanceSettingSchema,
  InstanceSettingStorageSettingSchema,
  InstanceSettingTagsSettingSchema,
  InstanceSettingUsageLimitsSettingSchema,
  InstanceStatsSchema,
  LinkMetadataSchema,
  LinkedIdentitySchema,
  ListAIProviderModelsResponseSchema,
  ListAIProviderTypesResponseSchema,
  ListAttachmentsResponseSchema,
  ListIdentityProvidersResponseSchema,
  ListLinkedIdentitiesResponseSchema,
  ListMemoAttachmentsResponseSchema,
  ListMemoReactionsResponseSchema,
  ListMemoRelationsResponseSchema,
  ListMemoSharesResponseSchema,
  ListMemoViewsResponseSchema,
  ListMemosResponseSchema,
  ListPersonalAccessTokensResponseSchema,
  ListSpaceInvitationsResponseSchema,
  ListSpaceMembersResponseSchema,
  ListSpacesResponseSchema,
  ListUserNotificationsResponseSchema,
  ListUserSettingsResponseSchema,
  ListUserSpaceInvitationsResponseSchema,
  ListUserStatsResponseSchema,
  ListUserWebhooksResponseSchema,
  ListUsersResponseSchema,
  LocationSchema,
  MediaMetadataSchema,
  MemoPropertySchema,
  MemoRelationSchema,
  MemoSchema,
  MemoShareSchema,
  MemoViewIconSchema,
  MemoViewSchema,
  MotionMediaSchema,
  ReactionSchema,
  RefreshTokenRequestSchema,
  RefreshTokenResponseSchema,
  ReorderMemoViewsResponseSchema,
  SemanticSearchMemosResponseSchema,
  SignInRequestSchema,
  SignInResponseSchema,
  SpaceIconSchema,
  SpaceInvitationSchema,
  SpaceMemberSchema,
  SpaceSchema,
  SuggestTagsRequestSchema,
  SuggestTagsResponseSchema,
  TestInstanceEmailSettingRequestSchema,
  TranscribeRequestSchema,
  TranscribeResponseSchema,
  UploadAttachmentRequestSchema,
  UploadAttachmentResponseSchema,
  UserNotificationMemoCommentPayloadSchema,
  UserNotificationMemoMentionPayloadSchema,
  UserNotificationSchema,
  UserNotificationSpaceInvitationPayloadSchema,
  UserSchema,
  UserSettingEditorSettingSchema,
  UserSettingGeneralSettingSchema,
  UserSettingSchema,
  UserSettingTagsSettingSchema,
  UserSettingWebhooksSettingSchema,
  UserStatsSchema,
  UserUsageSchema,
  UserWebhookSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAiEmbeddingIndexStatus: t.procedure
    .output(Schema.toStandardSchemaV1(EmbeddingIndexStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAiProviderTypes: t.procedure
    .output(Schema.toStandardSchemaV1(ListAIProviderTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAiProvidersProviderIdModels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListAIProviderModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAiSuggestTags: t.procedure
    .input(Schema.toStandardSchemaV1(SuggestTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(SuggestTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAiTranscribe: t.procedure
    .input(Schema.toStandardSchemaV1(TranscribeRequestSchema))
    .output(Schema.toStandardSchemaV1(TranscribeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAttachmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
            }),
          ),
          creator: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
              readOnly: true,
            }),
          ),
          filename: Schema.String.annotate({
            description: 'Required. The filename of the attachment.',
          }),
          type: Schema.String.annotate({
            description:
              'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
          }),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Input only. The content of the attachment.',
              writeOnly: true,
            }),
          ),
          externalLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
            }),
          ),
          motionMedia: Schema.optionalKey(
            MotionMediaSchema.annotate({
              description:
                'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
            }),
          ),
          mediaMetadata: Schema.optionalKey(
            MediaMetadataSchema.annotate({
              description:
                'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
            }),
          ),
          memo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
            }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The size of the stored content in bytes.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. The creation time.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAttachmentsAttachment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attachment: Schema.String })))
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAttachmentsAttachment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attachment: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAttachmentsAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
            }),
          ),
          creator: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
              readOnly: true,
            }),
          ),
          filename: Schema.String.annotate({
            description: 'Required. The filename of the attachment.',
          }),
          type: Schema.String.annotate({
            description:
              'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
          }),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Input only. The content of the attachment.',
              writeOnly: true,
            }),
          ),
          externalLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
            }),
          ),
          motionMedia: Schema.optionalKey(
            MotionMediaSchema.annotate({
              description:
                'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
            }),
          ),
          mediaMetadata: Schema.optionalKey(
            MediaMetadataSchema.annotate({
              description:
                'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
            }),
          ),
          memo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
            }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The size of the stored content in bytes.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. The creation time.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachmentsBatchDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteAttachmentsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachmentsUpload: t.procedure
    .input(Schema.toStandardSchemaV1(UploadAttachmentRequestSchema))
    .output(Schema.toStandardSchemaV1(UploadAttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthMe: t.procedure
    .output(Schema.toStandardSchemaV1(GetCurrentUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(RefreshTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthSignin: t.procedure
    .input(Schema.toStandardSchemaV1(SignInRequestSchema))
    .output(Schema.toStandardSchemaV1(SignInResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthSignout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIdentityProviders: t.procedure
    .output(Schema.toStandardSchemaV1(ListIdentityProvidersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
            }),
          ),
          type: Schema.Literals(['TYPE_UNSPECIFIED', 'OAUTH2']).annotate({
            description: 'Required. The type of the identity provider.',
          }),
          title: Schema.String.annotate({
            description: 'Required. The display title of the identity provider.',
          }),
          identifierFilter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
            }),
          ),
          config: IdentityProviderConfigSchema.annotate({
            description: 'Required. The type-specific configuration of the identity provider.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProvidersIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'identity-provider': Schema.String })))
    .output(Schema.toStandardSchemaV1(IdentityProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProvidersIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'identity-provider': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentityProvidersIdentityProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'identity-provider': Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
            }),
          ),
          type: Schema.Literals(['TYPE_UNSPECIFIED', 'OAUTH2']).annotate({
            description: 'Required. The type of the identity provider.',
          }),
          title: Schema.String.annotate({
            description: 'Required. The display title of the identity provider.',
          }),
          identifierFilter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
            }),
          ),
          config: IdentityProviderConfigSchema.annotate({
            description: 'Required. The type-specific configuration of the identity provider.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstanceConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(ConfigurationStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstanceProfile: t.procedure
    .output(Schema.toStandardSchemaV1(InstanceProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInstanceSettingsNotificationTestEmail: t.procedure
    .input(Schema.toStandardSchemaV1(TestInstanceEmailSettingRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInstanceSettingsBatchGet: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetInstanceSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetInstanceSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstanceStats: t.procedure
    .output(Schema.toStandardSchemaV1(InstanceStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstanceInstance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ instance: Schema.String })))
    .output(Schema.toStandardSchemaV1(InstanceSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInstanceInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
            }),
          ),
          generalSetting: Schema.optionalKey(
            InstanceSettingGeneralSettingSchema.annotate({
              description: 'The value of the GENERAL setting.',
            }),
          ),
          storageSetting: Schema.optionalKey(
            InstanceSettingStorageSettingSchema.annotate({
              description: 'The value of the STORAGE setting.',
            }),
          ),
          tagsSetting: Schema.optionalKey(
            InstanceSettingTagsSettingSchema.annotate({
              description: 'The value of the TAGS setting.',
            }),
          ),
          notificationSetting: Schema.optionalKey(
            InstanceSettingNotificationSettingSchema.annotate({
              description: 'The value of the NOTIFICATION setting.',
            }),
          ),
          aiSetting: Schema.optionalKey(
            InstanceSettingAISettingSchema.annotate({
              description: 'The value of the AI setting.',
            }),
          ),
          accessSetting: Schema.optionalKey(
            InstanceSettingAccessSettingSchema.annotate({
              description: 'The value of the ACCESS setting.',
            }),
          ),
          usageLimitsSetting: Schema.optionalKey(
            InstanceSettingUsageLimitsSettingSchema.annotate({
              description: 'The value of the USAGE_LIMITS setting.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstanceSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          state: Schema.optionalKey(Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMemosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memoId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
            }),
          ),
          creator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The resource name of the creator.\n Format: users/{user}',
              readOnly: true,
            }),
          ),
          space: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
            }),
          ),
          content: Schema.String.annotate({
            description:
              "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
          }),
          location: Schema.optionalKey(
            LocationSchema.annotate({ description: 'Optional. The location of the memo.' }),
          ),
          visibility: Schema.Literals([
            'VISIBILITY_UNSPECIFIED',
            'PRIVATE',
            'PROTECTED',
            'PUBLIC',
            'SPACE',
          ]).annotate({
            description:
              'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
          }),
          state: Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).annotate({
            description:
              'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
          }),
          pinned: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
            }),
          ),
          attachments: Schema.optionalKey(
            Schema.Array(AttachmentSchema).annotate({
              description:
                'Optional. The attachments of the memo. Setting it replaces the full set.',
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(MemoRelationSchema).annotate({
              description: 'Optional. The relations of the memo in both directions.',
            }),
          ),
          reactions: Schema.optionalKey(
            Schema.Array(ReactionSchema).annotate({
              description: 'Output only. The reactions to the memo.',
              readOnly: true,
            }),
          ),
          parent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. The tags extracted from the content.',
              readOnly: true,
            }),
          ),
          property: Schema.optionalKey(
            MemoPropertySchema.annotate({
              description: 'Output only. The properties computed from the content.',
              readOnly: true,
            }),
          ),
          snippet: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. A plain-text snippet of the content.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Optional. The creation time. Defaults to the current time when unset on\n creation.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Optional. The last update time. Defaults to the current time when unset on\n creation.',
            }),
          ),
          commentCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The number of comments directly on this memo that the caller\n can read.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosLinkMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(LinkMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosLinkMetadataBatchGet: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetLinkMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetLinkMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String })))
    .output(Schema.toStandardSchemaV1(MemoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ memo: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memo: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
            }),
          ),
          creator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The resource name of the creator.\n Format: users/{user}',
              readOnly: true,
            }),
          ),
          space: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
            }),
          ),
          content: Schema.String.annotate({
            description:
              "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
          }),
          location: Schema.optionalKey(
            LocationSchema.annotate({ description: 'Optional. The location of the memo.' }),
          ),
          visibility: Schema.Literals([
            'VISIBILITY_UNSPECIFIED',
            'PRIVATE',
            'PROTECTED',
            'PUBLIC',
            'SPACE',
          ]).annotate({
            description:
              'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
          }),
          state: Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).annotate({
            description:
              'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
          }),
          pinned: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
            }),
          ),
          attachments: Schema.optionalKey(
            Schema.Array(AttachmentSchema).annotate({
              description:
                'Optional. The attachments of the memo. Setting it replaces the full set.',
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(MemoRelationSchema).annotate({
              description: 'Optional. The relations of the memo in both directions.',
            }),
          ),
          reactions: Schema.optionalKey(
            Schema.Array(ReactionSchema).annotate({
              description: 'Output only. The reactions to the memo.',
              readOnly: true,
            }),
          ),
          parent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. The tags extracted from the content.',
              readOnly: true,
            }),
          ),
          property: Schema.optionalKey(
            MemoPropertySchema.annotate({
              description: 'Output only. The properties computed from the content.',
              readOnly: true,
            }),
          ),
          snippet: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. A plain-text snippet of the content.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Optional. The creation time. Defaults to the current time when unset on\n creation.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Optional. The last update time. Defaults to the current time when unset on\n creation.',
            }),
          ),
          commentCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The number of comments directly on this memo that the caller\n can read.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memo: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMemoAttachmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemoAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memo: Schema.String,
          name: Schema.String.annotate({
            description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
          }),
          attachments: Schema.Array(AttachmentSchema).annotate({
            description: 'Required. The complete set of attachments for the memo.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memo: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMemoReactionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosMemoReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memo: Schema.String,
          parent: Schema.String.annotate({
            description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
          }),
          reaction: ReactionSchema.annotate({
            description: 'Required. The reaction to upsert. Only reaction_type is used.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemoReactionsReaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String, reaction: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoRelations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memo: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMemoRelationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemoRelations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memo: Schema.String,
          name: Schema.String.annotate({
            description: 'Required. The resource name of the memo.\n Format: memos/{memo}',
          }),
          relations: Schema.Array(MemoRelationSchema).annotate({
            description: 'Required. The complete set of relations for the memo.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoShares: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListMemoSharesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosMemoShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          memo: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. The creation time.', readOnly: true }),
          ),
          expireTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemoShareSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemoSharesShare: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ memo: Schema.String, share: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosSemanticSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SemanticSearchMemosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSharesShareTokenMemo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shareToken: Schema.String })))
    .output(Schema.toStandardSchemaV1(MemoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSpacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier. The resource name of the space.\n Format: spaces/{space}',
            }),
          ),
          title: Schema.String.annotate({ description: 'Required. The human-readable title.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional. A description of the space.' }),
          ),
          icon: Schema.optionalKey(
            SpaceIconSchema.annotate({
              description:
                'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
            }),
          ),
          currentUserRole: Schema.optionalKey(
            Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
              description:
                "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
              readOnly: true,
            }),
          ),
          memberCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSpacesSpace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          space: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier. The resource name of the space.\n Format: spaces/{space}',
            }),
          ),
          title: Schema.String.annotate({ description: 'Required. The human-readable title.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional. A description of the space.' }),
          ),
          icon: Schema.optionalKey(
            SpaceIconSchema.annotate({
              description:
                'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
            }),
          ),
          currentUserRole: Schema.optionalKey(
            Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
              description:
                "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
              readOnly: true,
            }),
          ),
          memberCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          space: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSpaceInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          space: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
            }),
          ),
          invitee: Schema.String.annotate({
            description: 'Required. The invited user.\n Format: users/{user}',
          }),
          role: Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
            description: 'Required. The role the user receives after accepting the invitation.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceInvitationsInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, invitation: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(SpaceInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpaceInvitationsInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, invitation: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitationsInvitationAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          space: Schema.String,
          invitation: Schema.String,
          name: Schema.String.annotate({
            description:
              'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitationsInvitationDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          space: Schema.String,
          invitation: Schema.String,
          name: Schema.String.annotate({
            description:
              'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          space: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSpaceMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceMembersMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, member: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(SpaceMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpaceMembersMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ space: Schema.String, member: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSpacesSpaceMembersMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          space: Schema.String,
          member: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
            }),
          ),
          user: Schema.String.annotate({
            description: 'Required. The member user.\n Format: users/{user}',
          }),
          role: Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
            description: "Required. The member's role within this space.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          requestId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
            }),
          ),
          username: Schema.String.annotate({
            description: 'Required. The unique username, used to sign in.',
          }),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional. The display name of the user.' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
            }),
          ),
          avatarUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional. The description of the user.' }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Input only. The password of the user. Never returned.',
              writeOnly: true,
            }),
          ),
          role: Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
            description: 'Required. The role of the user. Only admins can change it.',
          }),
          state: Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).annotate({
            description: 'Required. The state of the user. Only admins can change it.',
          }),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. The creation timestamp.', readOnly: true }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. The last update timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, readMask: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          allowMissing: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
            }),
          ),
          username: Schema.String.annotate({
            description: 'Required. The unique username, used to sign in.',
          }),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional. The display name of the user.' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
            }),
          ),
          avatarUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional. The description of the user.' }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Input only. The password of the user. Never returned.',
              writeOnly: true,
            }),
          ),
          role: Schema.Literals(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']).annotate({
            description: 'Required. The role of the user. Only admins can change it.',
          }),
          state: Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).annotate({
            description: 'Required. The state of the user. Only admins can change it.',
          }),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. The creation timestamp.', readOnly: true }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. The last update timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserLinkedIdentities: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListLinkedIdentitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserLinkedIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          parent: Schema.String.annotate({
            description:
              'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
          }),
          identityProvider: Schema.String.annotate({
            description:
              'Required. The identity provider to link.\n Format: identity-providers/{idp}',
          }),
          code: Schema.String.annotate({
            description: 'Required. The authorization code from the identity provider.',
          }),
          redirectUri: Schema.String.annotate({
            description:
              "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
          }),
          codeVerifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. The PKCE code verifier used in the OAuth flow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkedIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserLinkedIdentitiesLinkedIdentity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, linkedIdentity: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkedIdentitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserLinkedIdentitiesLinkedIdentity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, linkedIdentity: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUserNotificationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserNotificationsNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, notification: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserNotificationsNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          notification: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
              readOnly: true,
            }),
          ),
          sender: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The user who caused the notification.\n Format: users/{user}',
              readOnly: true,
            }),
          ),
          senderUser: Schema.optionalKey(
            UserSchema.annotate({
              description: 'Output only. The sender user details.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'TYPE_UNSPECIFIED',
              'MEMO_COMMENT',
              'MEMO_MENTION',
              'SPACE_INVITATION',
            ]).annotate({
              description: 'Output only. The type of the notification.',
              readOnly: true,
            }),
          ),
          memoComment: Schema.optionalKey(
            UserNotificationMemoCommentPayloadSchema.annotate({
              description: 'Output only. Details of a MEMO_COMMENT notification.',
              readOnly: true,
            }),
          ),
          memoMention: Schema.optionalKey(
            UserNotificationMemoMentionPayloadSchema.annotate({
              description: 'Output only. Details of a MEMO_MENTION notification.',
              readOnly: true,
            }),
          ),
          spaceInvitation: Schema.optionalKey(
            UserNotificationSpaceInvitationPayloadSchema.annotate({
              description: 'Output only. Details of a SPACE_INVITATION notification.',
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['STATUS_UNSPECIFIED', 'UNREAD', 'ARCHIVED']).annotate({
              description: 'Optional. The status of the notification.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Output only. The creation timestamp.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserPersonalAccessTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPersonalAccessTokensResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserPersonalAccessTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          parent: Schema.String.annotate({
            description:
              'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional. The description of the token.' }),
          ),
          expiresInDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePersonalAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserPersonalAccessTokensPersonalAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, personalAccessToken: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUserSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSettingsSetting: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, setting: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(UserSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserSettingsSetting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          setting: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
            }),
          ),
          generalSetting: Schema.optionalKey(
            UserSettingGeneralSettingSchema.annotate({
              description: 'The value of the GENERAL setting.',
            }),
          ),
          webhooksSetting: Schema.optionalKey(
            UserSettingWebhooksSettingSchema.annotate({
              description: 'The value of the WEBHOOKS setting.',
            }),
          ),
          tagsSetting: Schema.optionalKey(
            UserSettingTagsSettingSchema.annotate({
              description: 'The value of the TAGS setting.',
            }),
          ),
          editorSetting: Schema.optionalKey(
            UserSettingEditorSettingSchema.annotate({
              description: 'The value of the EDITOR setting.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSpaceInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUserSpaceInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUserStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserUsage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserViews: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListMemoViewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          validateOnly: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
            }),
          ),
          title: Schema.String.annotate({ description: 'Required. The title of the memo view.' }),
          filter: Schema.String.annotate({
            description:
              'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
          }),
          icon: Schema.optionalKey(
            MemoViewIconSchema.annotate({
              description:
                'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemoViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserViewsView: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, view: Schema.String })))
    .output(Schema.toStandardSchemaV1(MemoViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserViewsView: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, view: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserViewsView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          view: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
            }),
          ),
          title: Schema.String.annotate({ description: 'Required. The title of the memo view.' }),
          filter: Schema.String.annotate({
            description:
              'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
          }),
          icon: Schema.optionalKey(
            MemoViewIconSchema.annotate({
              description:
                'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemoViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserViewsReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          parent: Schema.String.annotate({
            description:
              'Required. The user whose memo views are reordered.\n Format: users/{user}',
          }),
          names: Schema.Array(Schema.String).annotate({
            description:
              "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReorderMemoViewsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListUserWebhooksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'A human-readable name for the webhook.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL the webhook request is sent to. Required on create.',
            }),
          ),
          signingSecret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
              writeOnly: true,
            }),
          ),
          signingSecretSet: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Whether a signing secret is configured for this webhook.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Output only. The creation timestamp. Currently never set.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Output only. The last update timestamp. Currently never set.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserWebhooksWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, webhook: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserWebhooksWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          webhook: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'A human-readable name for the webhook.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL the webhook request is sent to. Required on create.',
            }),
          ),
          signingSecret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
              writeOnly: true,
            }),
          ),
          signingSecretSet: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Whether a signing secret is configured for this webhook.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Output only. The creation timestamp. Currently never set.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Output only. The last update timestamp. Currently never set.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserWebhooksWebhookGetSigningSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, webhook: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GetUserWebhookSigningSecretResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserGetStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, filter: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserImportMemos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          name: Schema.String.annotate({
            description:
              'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
          }),
          spec: Schema.optionalKey(
            ImportMemosSpecSchema.annotate({
              description:
                'Starts a new upload. The same call may also carry data and finish_write.',
            }),
          ),
          uploadId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Continues the upload identified by a previous response.',
            }),
          ),
          writeOffset: Schema.String.annotate({
            description:
              'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
          }),
          data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
            }),
          ),
          finishWrite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
            }),
          ),
          conflictPolicy: Schema.optionalKey(
            Schema.Literals([
              'CONFLICT_POLICY_UNSPECIFIED',
              'SKIP',
              'REPLACE',
              'DUPLICATE',
            ]).annotate({
              description:
                'Optional. Read on the finishing call that imports. Unspecified means SKIP.',
            }),
          ),
          validateOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportMemosResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersBatchGet: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetUsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
