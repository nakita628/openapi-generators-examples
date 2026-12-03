import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApiAiEmbeddingIndexStatus: t.procedure.output(EmbeddingIndexStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAiProviderTypes: t.procedure.output(ListAIProviderTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAiProvidersProviderIdModels: t.procedure
    .input(z.object({ providerId: z.string() }))
    .output(ListAIProviderModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAiSuggestTags: t.procedure
    .input(SuggestTagsRequestSchema)
    .output(SuggestTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAiTranscribe: t.procedure
    .input(TranscribeRequestSchema)
    .output(TranscribeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAttachments: t.procedure
    .input(
      z.object({
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachments: t.procedure
    .input(
      z.object({
        attachmentId: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
          })
          .exactOptional(),
        creator: z
          .string()
          .meta({
            description:
              'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
            readOnly: true,
          })
          .exactOptional(),
        filename: z.string().meta({ description: 'Required. The filename of the attachment.' }),
        type: z
          .string()
          .meta({
            description:
              'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
          }),
        content: z
          .string()
          .meta({ description: 'Input only. The content of the attachment.', writeOnly: true })
          .exactOptional(),
        externalLink: z
          .string()
          .meta({
            description:
              'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
          })
          .exactOptional(),
        motionMedia: MotionMediaSchema.meta({
          description:
            'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
        }).exactOptional(),
        mediaMetadata: MediaMetadataSchema.meta({
          description:
            'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
        }).exactOptional(),
        memo: z
          .string()
          .meta({
            description:
              'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description: 'Output only. The size of the stored content in bytes.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Output only. The creation time.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAttachmentsAttachment: t.procedure
    .input(z.object({ attachment: z.string() }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAttachmentsAttachment: t.procedure
    .input(z.object({ attachment: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAttachmentsAttachment: t.procedure
    .input(
      z.object({
        attachment: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
          })
          .exactOptional(),
        creator: z
          .string()
          .meta({
            description:
              'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
            readOnly: true,
          })
          .exactOptional(),
        filename: z.string().meta({ description: 'Required. The filename of the attachment.' }),
        type: z
          .string()
          .meta({
            description:
              'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
          }),
        content: z
          .string()
          .meta({ description: 'Input only. The content of the attachment.', writeOnly: true })
          .exactOptional(),
        externalLink: z
          .string()
          .meta({
            description:
              'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
          })
          .exactOptional(),
        motionMedia: MotionMediaSchema.meta({
          description:
            'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
        }).exactOptional(),
        mediaMetadata: MediaMetadataSchema.meta({
          description:
            'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
        }).exactOptional(),
        memo: z
          .string()
          .meta({
            description:
              'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description: 'Output only. The size of the stored content in bytes.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Output only. The creation time.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachmentsBatchDelete: t.procedure
    .input(BatchDeleteAttachmentsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachmentsUpload: t.procedure
    .input(UploadAttachmentRequestSchema)
    .output(UploadAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthMe: t.procedure.output(GetCurrentUserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAuthRefresh: t.procedure
    .input(RefreshTokenRequestSchema)
    .output(RefreshTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthSignin: t.procedure
    .input(SignInRequestSchema)
    .output(SignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthSignout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIdentityProviders: t.procedure.output(ListIdentityProvidersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIdentityProviders: t.procedure
    .input(
      z.object({
        identityProviderId: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'OAUTH2'])
          .meta({ description: 'Required. The type of the identity provider.' }),
        title: z
          .string()
          .meta({ description: 'Required. The display title of the identity provider.' }),
        identifierFilter: z
          .string()
          .meta({
            description:
              'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
          })
          .exactOptional(),
        config: IdentityProviderConfigSchema.meta({
          description: 'Required. The type-specific configuration of the identity provider.',
        }),
      }),
    )
    .output(IdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProvidersIdentityProvider: t.procedure
    .input(z.object({ 'identity-provider': z.string() }))
    .output(IdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProvidersIdentityProvider: t.procedure
    .input(z.object({ 'identity-provider': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentityProvidersIdentityProvider: t.procedure
    .input(
      z.object({
        'identity-provider': z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'OAUTH2'])
          .meta({ description: 'Required. The type of the identity provider.' }),
        title: z
          .string()
          .meta({ description: 'Required. The display title of the identity provider.' }),
        identifierFilter: z
          .string()
          .meta({
            description:
              'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
          })
          .exactOptional(),
        config: IdentityProviderConfigSchema.meta({
          description: 'Required. The type-specific configuration of the identity provider.',
        }),
      }),
    )
    .output(IdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstanceConfiguration: t.procedure.output(ConfigurationStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiInstanceProfile: t.procedure.output(InstanceProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiInstanceSettingsNotificationTestEmail: t.procedure
    .input(TestInstanceEmailSettingRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInstanceSettingsBatchGet: t.procedure
    .input(BatchGetInstanceSettingsRequestSchema)
    .output(BatchGetInstanceSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstanceStats: t.procedure.output(InstanceStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiInstanceInstance: t.procedure
    .input(z.object({ instance: z.string() }))
    .output(InstanceSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInstanceInstance: t.procedure
    .input(
      z.object({
        instance: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
          })
          .exactOptional(),
        generalSetting: InstanceSettingGeneralSettingSchema.meta({
          description: 'The value of the GENERAL setting.',
        }).exactOptional(),
        storageSetting: InstanceSettingStorageSettingSchema.meta({
          description: 'The value of the STORAGE setting.',
        }).exactOptional(),
        tagsSetting: InstanceSettingTagsSettingSchema.meta({
          description: 'The value of the TAGS setting.',
        }).exactOptional(),
        notificationSetting: InstanceSettingNotificationSettingSchema.meta({
          description: 'The value of the NOTIFICATION setting.',
        }).exactOptional(),
        aiSetting: InstanceSettingAISettingSchema.meta({
          description: 'The value of the AI setting.',
        }).exactOptional(),
        accessSetting: InstanceSettingAccessSettingSchema.meta({
          description: 'The value of the ACCESS setting.',
        }).exactOptional(),
        usageLimitsSetting: InstanceSettingUsageLimitsSettingSchema.meta({
          description: 'The value of the USAGE_LIMITS setting.',
        }).exactOptional(),
      }),
    )
    .output(InstanceSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemos: t.procedure
    .input(
      z.object({
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
        state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
      }),
    )
    .output(ListMemosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemos: t.procedure
    .input(
      z.object({
        memoId: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
          })
          .exactOptional(),
        creator: z
          .string()
          .meta({
            description: 'Output only. The resource name of the creator.\n Format: users/{user}',
            readOnly: true,
          })
          .exactOptional(),
        space: z
          .string()
          .meta({
            description:
              'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
          })
          .exactOptional(),
        content: z
          .string()
          .meta({
            description:
              "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
          }),
        location: LocationSchema.meta({
          description: 'Optional. The location of the memo.',
        }).exactOptional(),
        visibility: z
          .enum(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'PROTECTED', 'PUBLIC', 'SPACE'])
          .meta({
            description:
              'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
          }),
        state: z
          .enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])
          .meta({
            description:
              'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
          }),
        pinned: z
          .boolean()
          .meta({
            description:
              'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description: 'Optional. The attachments of the memo. Setting it replaces the full set.',
          })
          .exactOptional(),
        relations: z
          .array(MemoRelationSchema)
          .meta({ description: 'Optional. The relations of the memo in both directions.' })
          .exactOptional(),
        reactions: z
          .array(ReactionSchema)
          .meta({ description: 'Output only. The reactions to the memo.', readOnly: true })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Output only. The tags extracted from the content.',
            readOnly: true,
          })
          .exactOptional(),
        property: MemoPropertySchema.meta({
          description: 'Output only. The properties computed from the content.',
          readOnly: true,
        }).exactOptional(),
        snippet: z
          .string()
          .meta({
            description: 'Output only. A plain-text snippet of the content.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional. The creation time. Defaults to the current time when unset on\n creation.',
          })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional. The last update time. Defaults to the current time when unset on\n creation.',
          })
          .exactOptional(),
        commentCount: z
          .int32()
          .meta({
            description:
              'Output only. The number of comments directly on this memo that the caller\n can read.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(MemoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosLinkMetadata: t.procedure
    .input(z.object({ url: z.string().exactOptional() }))
    .output(LinkMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosLinkMetadataBatchGet: t.procedure
    .input(BatchGetLinkMetadataRequestSchema)
    .output(BatchGetLinkMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemo: t.procedure
    .input(z.object({ memo: z.string() }))
    .output(MemoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemo: t.procedure
    .input(z.object({ memo: z.string(), force: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemo: t.procedure
    .input(
      z.object({
        memo: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
          })
          .exactOptional(),
        creator: z
          .string()
          .meta({
            description: 'Output only. The resource name of the creator.\n Format: users/{user}',
            readOnly: true,
          })
          .exactOptional(),
        space: z
          .string()
          .meta({
            description:
              'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
          })
          .exactOptional(),
        content: z
          .string()
          .meta({
            description:
              "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
          }),
        location: LocationSchema.meta({
          description: 'Optional. The location of the memo.',
        }).exactOptional(),
        visibility: z
          .enum(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'PROTECTED', 'PUBLIC', 'SPACE'])
          .meta({
            description:
              'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
          }),
        state: z
          .enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])
          .meta({
            description:
              'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
          }),
        pinned: z
          .boolean()
          .meta({
            description:
              'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
          })
          .exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description: 'Optional. The attachments of the memo. Setting it replaces the full set.',
          })
          .exactOptional(),
        relations: z
          .array(MemoRelationSchema)
          .meta({ description: 'Optional. The relations of the memo in both directions.' })
          .exactOptional(),
        reactions: z
          .array(ReactionSchema)
          .meta({ description: 'Output only. The reactions to the memo.', readOnly: true })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Output only. The tags extracted from the content.',
            readOnly: true,
          })
          .exactOptional(),
        property: MemoPropertySchema.meta({
          description: 'Output only. The properties computed from the content.',
          readOnly: true,
        }).exactOptional(),
        snippet: z
          .string()
          .meta({
            description: 'Output only. A plain-text snippet of the content.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional. The creation time. Defaults to the current time when unset on\n creation.',
          })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional. The last update time. Defaults to the current time when unset on\n creation.',
          })
          .exactOptional(),
        commentCount: z
          .int32()
          .meta({
            description:
              'Output only. The number of comments directly on this memo that the caller\n can read.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(MemoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoAttachments: t.procedure
    .input(
      z.object({
        memo: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListMemoAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemoAttachments: t.procedure
    .input(
      z.object({
        memo: z.string(),
        name: z
          .string()
          .meta({ description: 'Required. The resource name of the memo.\n Format: memos/{memo}' }),
        attachments: z
          .array(AttachmentSchema)
          .meta({ description: 'Required. The complete set of attachments for the memo.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoReactions: t.procedure
    .input(
      z.object({
        memo: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListMemoReactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosMemoReactions: t.procedure
    .input(
      z.object({
        memo: z.string(),
        parent: z
          .string()
          .meta({ description: 'Required. The resource name of the memo.\n Format: memos/{memo}' }),
        reaction: ReactionSchema.meta({
          description: 'Required. The reaction to upsert. Only reaction_type is used.',
        }),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemoReactionsReaction: t.procedure
    .input(z.object({ memo: z.string(), reaction: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoRelations: t.procedure
    .input(
      z.object({
        memo: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListMemoRelationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemoRelations: t.procedure
    .input(
      z.object({
        memo: z.string(),
        name: z
          .string()
          .meta({ description: 'Required. The resource name of the memo.\n Format: memos/{memo}' }),
        relations: z
          .array(MemoRelationSchema)
          .meta({ description: 'Required. The complete set of relations for the memo.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoShares: t.procedure
    .input(z.object({ memo: z.string() }))
    .output(ListMemoSharesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosMemoShares: t.procedure
    .input(
      z.object({
        memo: z.string(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
          })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Output only. The creation time.', readOnly: true })
          .exactOptional(),
        expireTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
          })
          .exactOptional(),
      }),
    )
    .output(MemoShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemoSharesShare: t.procedure
    .input(z.object({ memo: z.string(), share: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosSemanticSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
      }),
    )
    .output(SemanticSearchMemosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSharesShareTokenMemo: t.procedure
    .input(z.object({ shareToken: z.string() }))
    .output(MemoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpaces: t.procedure
    .input(z.object({ pageSize: z.int32().exactOptional(), pageToken: z.string().exactOptional() }))
    .output(ListSpacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpaces: t.procedure
    .input(
      z.object({
        spaceId: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Identifier. The resource name of the space.\n Format: spaces/{space}',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Required. The human-readable title.' }),
        description: z
          .string()
          .meta({ description: 'Optional. A description of the space.' })
          .exactOptional(),
        icon: SpaceIconSchema.meta({
          description:
            'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
        }).exactOptional(),
        currentUserRole: z
          .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
          .meta({
            description:
              "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
            readOnly: true,
          })
          .exactOptional(),
        memberCount: z
          .int32()
          .meta({
            description:
              'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpace: t.procedure
    .input(z.object({ space: z.string() }))
    .output(SpaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpace: t.procedure.input(z.object({ space: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiSpacesSpace: t.procedure
    .input(
      z.object({
        space: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Identifier. The resource name of the space.\n Format: spaces/{space}',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Required. The human-readable title.' }),
        description: z
          .string()
          .meta({ description: 'Optional. A description of the space.' })
          .exactOptional(),
        icon: SpaceIconSchema.meta({
          description:
            'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
        }).exactOptional(),
        currentUserRole: z
          .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
          .meta({
            description:
              "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
            readOnly: true,
          })
          .exactOptional(),
        memberCount: z
          .int32()
          .meta({
            description:
              'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceInvitations: t.procedure
    .input(
      z.object({
        space: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSpaceInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitations: t.procedure
    .input(
      z.object({
        space: z.string(),
        name: z
          .string()
          .meta({
            description:
              "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
          })
          .exactOptional(),
        invitee: z
          .string()
          .meta({ description: 'Required. The invited user.\n Format: users/{user}' }),
        role: z
          .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
          .meta({
            description: 'Required. The role the user receives after accepting the invitation.',
          }),
      }),
    )
    .output(SpaceInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceInvitationsInvitation: t.procedure
    .input(z.object({ space: z.string(), invitation: z.string() }))
    .output(SpaceInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpaceInvitationsInvitation: t.procedure
    .input(z.object({ space: z.string(), invitation: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitationsInvitationAccept: t.procedure
    .input(
      z.object({
        space: z.string(),
        invitation: z.string(),
        name: z
          .string()
          .meta({
            description:
              'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
          }),
      }),
    )
    .output(SpaceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitationsInvitationDecline: t.procedure
    .input(
      z.object({
        space: z.string(),
        invitation: z.string(),
        name: z
          .string()
          .meta({
            description:
              'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceMembers: t.procedure
    .input(
      z.object({
        space: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSpaceMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceMembersMember: t.procedure
    .input(z.object({ space: z.string(), member: z.string() }))
    .output(SpaceMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpaceMembersMember: t.procedure
    .input(z.object({ space: z.string(), member: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSpacesSpaceMembersMember: t.procedure
    .input(
      z.object({
        space: z.string(),
        member: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
          })
          .exactOptional(),
        user: z.string().meta({ description: 'Required. The member user.\n Format: users/{user}' }),
        role: z
          .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
          .meta({ description: "Required. The member's role within this space." }),
      }),
    )
    .output(SpaceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      z.object({
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
    .input(
      z.object({
        userId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        requestId: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'Required. The unique username, used to sign in.' }),
        displayName: z
          .string()
          .meta({ description: 'Optional. The display name of the user.' })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
          })
          .exactOptional(),
        avatarUrl: z
          .string()
          .meta({
            description:
              'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. The description of the user.' })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: 'Input only. The password of the user. Never returned.',
            writeOnly: true,
          })
          .exactOptional(),
        role: z
          .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
          .meta({ description: 'Required. The role of the user. Only admins can change it.' }),
        state: z
          .enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])
          .meta({ description: 'Required. The state of the user. Only admins can change it.' }),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Output only. The creation timestamp.', readOnly: true })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Output only. The last update timestamp.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUser: t.procedure
    .input(z.object({ user: z.string(), readMask: z.string().exactOptional() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUser: t.procedure
    .input(z.object({ user: z.string(), force: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUser: t.procedure
    .input(
      z.object({
        user: z.string(),
        updateMask: z.string().exactOptional(),
        allowMissing: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'Required. The unique username, used to sign in.' }),
        displayName: z
          .string()
          .meta({ description: 'Optional. The display name of the user.' })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
          })
          .exactOptional(),
        avatarUrl: z
          .string()
          .meta({
            description:
              'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. The description of the user.' })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: 'Input only. The password of the user. Never returned.',
            writeOnly: true,
          })
          .exactOptional(),
        role: z
          .enum(['ROLE_UNSPECIFIED', 'ADMIN', 'USER'])
          .meta({ description: 'Required. The role of the user. Only admins can change it.' }),
        state: z
          .enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])
          .meta({ description: 'Required. The state of the user. Only admins can change it.' }),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Output only. The creation timestamp.', readOnly: true })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Output only. The last update timestamp.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserLinkedIdentities: t.procedure
    .input(z.object({ user: z.string() }))
    .output(ListLinkedIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserLinkedIdentities: t.procedure
    .input(
      z.object({
        user: z.string(),
        parent: z
          .string()
          .meta({
            description:
              'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
          }),
        identityProvider: z
          .string()
          .meta({
            description:
              'Required. The identity provider to link.\n Format: identity-providers/{idp}',
          }),
        code: z
          .string()
          .meta({ description: 'Required. The authorization code from the identity provider.' }),
        redirectUri: z
          .string()
          .meta({
            description:
              "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
          }),
        codeVerifier: z
          .string()
          .meta({ description: 'Optional. The PKCE code verifier used in the OAuth flow.' })
          .exactOptional(),
      }),
    )
    .output(LinkedIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserLinkedIdentitiesLinkedIdentity: t.procedure
    .input(z.object({ user: z.string(), linkedIdentity: z.string() }))
    .output(LinkedIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserLinkedIdentitiesLinkedIdentity: t.procedure
    .input(z.object({ user: z.string(), linkedIdentity: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserNotifications: t.procedure
    .input(
      z.object({
        user: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(ListUserNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserNotificationsNotification: t.procedure
    .input(z.object({ user: z.string(), notification: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserNotificationsNotification: t.procedure
    .input(
      z.object({
        user: z.string(),
        notification: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
            readOnly: true,
          })
          .exactOptional(),
        sender: z
          .string()
          .meta({
            description:
              'Output only. The user who caused the notification.\n Format: users/{user}',
            readOnly: true,
          })
          .exactOptional(),
        senderUser: UserSchema.meta({
          description: 'Output only. The sender user details.',
          readOnly: true,
        }).exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'MEMO_COMMENT', 'MEMO_MENTION', 'SPACE_INVITATION'])
          .meta({ description: 'Output only. The type of the notification.', readOnly: true })
          .exactOptional(),
        memoComment: UserNotificationMemoCommentPayloadSchema.meta({
          description: 'Output only. Details of a MEMO_COMMENT notification.',
          readOnly: true,
        }).exactOptional(),
        memoMention: UserNotificationMemoMentionPayloadSchema.meta({
          description: 'Output only. Details of a MEMO_MENTION notification.',
          readOnly: true,
        }).exactOptional(),
        spaceInvitation: UserNotificationSpaceInvitationPayloadSchema.meta({
          description: 'Output only. Details of a SPACE_INVITATION notification.',
          readOnly: true,
        }).exactOptional(),
        status: z
          .enum(['STATUS_UNSPECIFIED', 'UNREAD', 'ARCHIVED'])
          .meta({ description: 'Optional. The status of the notification.' })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Output only. The creation timestamp.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(UserNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserPersonalAccessTokens: t.procedure
    .input(
      z.object({
        user: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPersonalAccessTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserPersonalAccessTokens: t.procedure
    .input(
      z.object({
        user: z.string(),
        parent: z
          .string()
          .meta({
            description:
              'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
          }),
        description: z
          .string()
          .meta({ description: 'Optional. The description of the token.' })
          .exactOptional(),
        expiresInDays: z
          .int32()
          .meta({
            description:
              'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
          })
          .exactOptional(),
      }),
    )
    .output(CreatePersonalAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserPersonalAccessTokensPersonalAccessToken: t.procedure
    .input(z.object({ user: z.string(), personalAccessToken: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSettings: t.procedure
    .input(
      z.object({
        user: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListUserSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSettingsSetting: t.procedure
    .input(z.object({ user: z.string(), setting: z.string() }))
    .output(UserSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserSettingsSetting: t.procedure
    .input(
      z.object({
        user: z.string(),
        setting: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
          })
          .exactOptional(),
        generalSetting: UserSettingGeneralSettingSchema.meta({
          description: 'The value of the GENERAL setting.',
        }).exactOptional(),
        webhooksSetting: UserSettingWebhooksSettingSchema.meta({
          description: 'The value of the WEBHOOKS setting.',
        }).exactOptional(),
        tagsSetting: UserSettingTagsSettingSchema.meta({
          description: 'The value of the TAGS setting.',
        }).exactOptional(),
        editorSetting: UserSettingEditorSettingSchema.meta({
          description: 'The value of the EDITOR setting.',
        }).exactOptional(),
      }),
    )
    .output(UserSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSpaceInvitations: t.procedure
    .input(
      z.object({
        user: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListUserSpaceInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserStats: t.procedure
    .input(
      z.object({
        user: z.string(),
        filter: z.string().exactOptional(),
        state: z.enum(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']).exactOptional(),
      }),
    )
    .output(ListUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserUsage: t.procedure
    .input(z.object({ user: z.string() }))
    .output(UserUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserViews: t.procedure
    .input(z.object({ user: z.string() }))
    .output(ListMemoViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserViews: t.procedure
    .input(
      z.object({
        user: z.string(),
        validateOnly: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Required. The title of the memo view.' }),
        filter: z
          .string()
          .meta({
            description:
              'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
          }),
        icon: MemoViewIconSchema.meta({
          description:
            'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
        }).exactOptional(),
      }),
    )
    .output(MemoViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserViewsView: t.procedure
    .input(z.object({ user: z.string(), view: z.string() }))
    .output(MemoViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserViewsView: t.procedure
    .input(z.object({ user: z.string(), view: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserViewsView: t.procedure
    .input(
      z.object({
        user: z.string(),
        view: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Required. The title of the memo view.' }),
        filter: z
          .string()
          .meta({
            description:
              'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
          }),
        icon: MemoViewIconSchema.meta({
          description:
            'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
        }).exactOptional(),
      }),
    )
    .output(MemoViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserViewsReorder: t.procedure
    .input(
      z.object({
        user: z.string(),
        parent: z
          .string()
          .meta({
            description:
              'Required. The user whose memo views are reordered.\n Format: users/{user}',
          }),
        names: z
          .array(z.string())
          .meta({
            description:
              "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
          }),
      }),
    )
    .output(ReorderMemoViewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserWebhooks: t.procedure
    .input(z.object({ user: z.string() }))
    .output(ListUserWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserWebhooks: t.procedure
    .input(
      z.object({
        user: z.string(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'A human-readable name for the webhook.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL the webhook request is sent to. Required on create.' })
          .exactOptional(),
        signingSecret: z
          .string()
          .meta({
            description:
              'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
            writeOnly: true,
          })
          .exactOptional(),
        signingSecretSet: z
          .boolean()
          .meta({
            description: 'Output only. Whether a signing secret is configured for this webhook.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Output only. The creation timestamp. Currently never set.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Output only. The last update timestamp. Currently never set.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(UserWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserWebhooksWebhook: t.procedure
    .input(z.object({ user: z.string(), webhook: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserWebhooksWebhook: t.procedure
    .input(
      z.object({
        user: z.string(),
        webhook: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'A human-readable name for the webhook.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL the webhook request is sent to. Required on create.' })
          .exactOptional(),
        signingSecret: z
          .string()
          .meta({
            description:
              'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
            writeOnly: true,
          })
          .exactOptional(),
        signingSecretSet: z
          .boolean()
          .meta({
            description: 'Output only. Whether a signing secret is configured for this webhook.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Output only. The creation timestamp. Currently never set.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Output only. The last update timestamp. Currently never set.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(UserWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserWebhooksWebhookGetSigningSecret: t.procedure
    .input(z.object({ user: z.string(), webhook: z.string() }))
    .output(GetUserWebhookSigningSecretResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserGetStats: t.procedure
    .input(z.object({ user: z.string(), filter: z.string().exactOptional() }))
    .output(UserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserImportMemos: t.procedure
    .input(
      z.object({
        user: z.string(),
        name: z
          .string()
          .meta({
            description:
              'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
          }),
        spec: ImportMemosSpecSchema.meta({
          description: 'Starts a new upload. The same call may also carry data and finish_write.',
        }).exactOptional(),
        uploadId: z
          .string()
          .meta({ description: 'Continues the upload identified by a previous response.' })
          .exactOptional(),
        writeOffset: z
          .string()
          .meta({
            description:
              'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
          }),
        data: z
          .string()
          .meta({
            description:
              'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
          })
          .exactOptional(),
        finishWrite: z
          .boolean()
          .meta({
            description:
              'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
          })
          .exactOptional(),
        conflictPolicy: z
          .enum(['CONFLICT_POLICY_UNSPECIFIED', 'SKIP', 'REPLACE', 'DUPLICATE'])
          .meta({
            description:
              'Optional. Read on the finishing call that imports. Unspecified means SKIP.',
          })
          .exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
          })
          .exactOptional(),
      }),
    )
    .output(ImportMemosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersBatchGet: t.procedure
    .input(BatchGetUsersRequestSchema)
    .output(BatchGetUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
