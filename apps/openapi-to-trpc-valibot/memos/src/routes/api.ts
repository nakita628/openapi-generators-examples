import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ providerId: v.string() }))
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
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          orderBy: v.string(),
        }),
      ),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachments: t.procedure
    .input(
      v.object({
        attachmentId: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
            ),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        filename: v.pipe(v.string(), v.description('Required. The filename of the attachment.')),
        type: v.pipe(
          v.string(),
          v.description(
            'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
          ),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('Input only. The content of the attachment.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        externalLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
            ),
          ),
        ),
        motionMedia: v.optional(
          v.pipe(
            MotionMediaSchema,
            v.description(
              'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
            ),
          ),
        ),
        mediaMetadata: v.optional(
          v.pipe(
            MediaMetadataSchema,
            v.description(
              'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
            ),
          ),
        ),
        memo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The size of the stored content in bytes.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAttachmentsAttachment: t.procedure
    .input(v.object({ attachment: v.string() }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAttachmentsAttachment: t.procedure
    .input(v.object({ attachment: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAttachmentsAttachment: t.procedure
    .input(
      v.object({
        attachment: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
            ),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        filename: v.pipe(v.string(), v.description('Required. The filename of the attachment.')),
        type: v.pipe(
          v.string(),
          v.description(
            'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
          ),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('Input only. The content of the attachment.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        externalLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
            ),
          ),
        ),
        motionMedia: v.optional(
          v.pipe(
            MotionMediaSchema,
            v.description(
              'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
            ),
          ),
        ),
        mediaMetadata: v.optional(
          v.pipe(
            MediaMetadataSchema,
            v.description(
              'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
            ),
          ),
        ),
        memo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The size of the stored content in bytes.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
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
      v.object({
        identityProviderId: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'OAUTH2']),
          v.description('Required. The type of the identity provider.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('Required. The display title of the identity provider.'),
        ),
        identifierFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
            ),
          ),
        ),
        config: v.pipe(
          IdentityProviderConfigSchema,
          v.description('Required. The type-specific configuration of the identity provider.'),
        ),
      }),
    )
    .output(IdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProvidersIdentityProvider: t.procedure
    .input(v.object({ 'identity-provider': v.string() }))
    .output(IdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProvidersIdentityProvider: t.procedure
    .input(v.object({ 'identity-provider': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentityProvidersIdentityProvider: t.procedure
    .input(
      v.object({
        'identity-provider': v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'OAUTH2']),
          v.description('Required. The type of the identity provider.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('Required. The display title of the identity provider.'),
        ),
        identifierFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
            ),
          ),
        ),
        config: v.pipe(
          IdentityProviderConfigSchema,
          v.description('Required. The type-specific configuration of the identity provider.'),
        ),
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
    .input(v.object({ instance: v.string() }))
    .output(InstanceSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInstanceInstance: t.procedure
    .input(
      v.object({
        instance: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
            ),
          ),
        ),
        generalSetting: v.optional(
          v.pipe(
            InstanceSettingGeneralSettingSchema,
            v.description('The value of the GENERAL setting.'),
          ),
        ),
        storageSetting: v.optional(
          v.pipe(
            InstanceSettingStorageSettingSchema,
            v.description('The value of the STORAGE setting.'),
          ),
        ),
        tagsSetting: v.optional(
          v.pipe(InstanceSettingTagsSettingSchema, v.description('The value of the TAGS setting.')),
        ),
        notificationSetting: v.optional(
          v.pipe(
            InstanceSettingNotificationSettingSchema,
            v.description('The value of the NOTIFICATION setting.'),
          ),
        ),
        aiSetting: v.optional(
          v.pipe(InstanceSettingAISettingSchema, v.description('The value of the AI setting.')),
        ),
        accessSetting: v.optional(
          v.pipe(
            InstanceSettingAccessSettingSchema,
            v.description('The value of the ACCESS setting.'),
          ),
        ),
        usageLimitsSetting: v.optional(
          v.pipe(
            InstanceSettingUsageLimitsSettingSchema,
            v.description('The value of the USAGE_LIMITS setting.'),
          ),
        ),
      }),
    )
    .output(InstanceSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemos: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          showDeleted: v.boolean(),
          state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
        }),
      ),
    )
    .output(ListMemosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemos: t.procedure
    .input(
      v.object({
        memoId: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
            ),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the creator.\n Format: users/{user}'),
            v.metadata({ readOnly: true }),
          ),
        ),
        space: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
            ),
          ),
        ),
        content: v.pipe(
          v.string(),
          v.description(
            "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
          ),
        ),
        location: v.optional(
          v.pipe(LocationSchema, v.description('Optional. The location of the memo.')),
        ),
        visibility: v.pipe(
          v.picklist(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'PROTECTED', 'PUBLIC', 'SPACE']),
          v.description(
            'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
          v.description(
            'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
          ),
        ),
        pinned: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'Optional. The attachments of the memo. Setting it replaces the full set.',
            ),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.array(MemoRelationSchema),
            v.description('Optional. The relations of the memo in both directions.'),
          ),
        ),
        reactions: v.optional(
          v.pipe(
            v.array(ReactionSchema),
            v.description('Output only. The reactions to the memo.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. The tags extracted from the content.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        property: v.optional(
          v.pipe(
            MemoPropertySchema,
            v.description('Output only. The properties computed from the content.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A plain-text snippet of the content.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Optional. The creation time. Defaults to the current time when unset on\n creation.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Optional. The last update time. Defaults to the current time when unset on\n creation.',
            ),
          ),
        ),
        commentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of comments directly on this memo that the caller\n can read.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(MemoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosLinkMetadata: t.procedure
    .input(v.partial(v.object({ url: v.string() })))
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
    .input(v.object({ memo: v.string() }))
    .output(MemoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemo: t.procedure
    .input(v.object({ memo: v.string(), force: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemo: t.procedure
    .input(
      v.object({
        memo: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
            ),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the creator.\n Format: users/{user}'),
            v.metadata({ readOnly: true }),
          ),
        ),
        space: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
            ),
          ),
        ),
        content: v.pipe(
          v.string(),
          v.description(
            "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
          ),
        ),
        location: v.optional(
          v.pipe(LocationSchema, v.description('Optional. The location of the memo.')),
        ),
        visibility: v.pipe(
          v.picklist(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'PROTECTED', 'PUBLIC', 'SPACE']),
          v.description(
            'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
          v.description(
            'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
          ),
        ),
        pinned: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'Optional. The attachments of the memo. Setting it replaces the full set.',
            ),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.array(MemoRelationSchema),
            v.description('Optional. The relations of the memo in both directions.'),
          ),
        ),
        reactions: v.optional(
          v.pipe(
            v.array(ReactionSchema),
            v.description('Output only. The reactions to the memo.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. The tags extracted from the content.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        property: v.optional(
          v.pipe(
            MemoPropertySchema,
            v.description('Output only. The properties computed from the content.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A plain-text snippet of the content.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Optional. The creation time. Defaults to the current time when unset on\n creation.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Optional. The last update time. Defaults to the current time when unset on\n creation.',
            ),
          ),
        ),
        commentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of comments directly on this memo that the caller\n can read.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(MemoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoAttachments: t.procedure
    .input(
      v.object({
        memo: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListMemoAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemoAttachments: t.procedure
    .input(
      v.object({
        memo: v.string(),
        name: v.pipe(
          v.string(),
          v.description('Required. The resource name of the memo.\n Format: memos/{memo}'),
        ),
        attachments: v.pipe(
          v.array(AttachmentSchema),
          v.description('Required. The complete set of attachments for the memo.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoReactions: t.procedure
    .input(
      v.object({
        memo: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListMemoReactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosMemoReactions: t.procedure
    .input(
      v.object({
        memo: v.string(),
        parent: v.pipe(
          v.string(),
          v.description('Required. The resource name of the memo.\n Format: memos/{memo}'),
        ),
        reaction: v.pipe(
          ReactionSchema,
          v.description('Required. The reaction to upsert. Only reaction_type is used.'),
        ),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemoReactionsReaction: t.procedure
    .input(v.object({ memo: v.string(), reaction: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoRelations: t.procedure
    .input(
      v.object({
        memo: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListMemoRelationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemoRelations: t.procedure
    .input(
      v.object({
        memo: v.string(),
        name: v.pipe(
          v.string(),
          v.description('Required. The resource name of the memo.\n Format: memos/{memo}'),
        ),
        relations: v.pipe(
          v.array(MemoRelationSchema),
          v.description('Required. The complete set of relations for the memo.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoShares: t.procedure
    .input(v.object({ memo: v.string() }))
    .output(ListMemoSharesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosMemoShares: t.procedure
    .input(
      v.object({
        memo: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
            ),
          ),
        ),
      }),
    )
    .output(MemoShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemoSharesShare: t.procedure
    .input(v.object({ memo: v.string(), share: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosSemanticSearch: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
        }),
      ),
    )
    .output(SemanticSearchMemosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSharesShareTokenMemo: t.procedure
    .input(v.object({ shareToken: v.string() }))
    .output(MemoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpaces: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListSpacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpaces: t.procedure
    .input(
      v.object({
        spaceId: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier. The resource name of the space.\n Format: spaces/{space}'),
          ),
        ),
        title: v.pipe(v.string(), v.description('Required. The human-readable title.')),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. A description of the space.')),
        ),
        icon: v.optional(
          v.pipe(
            SpaceIconSchema,
            v.description(
              'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
            ),
          ),
        ),
        currentUserRole: v.optional(
          v.pipe(
            v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
            v.description(
              "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        memberCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpace: t.procedure
    .input(v.object({ space: v.string() }))
    .output(SpaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpace: t.procedure.input(v.object({ space: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiSpacesSpace: t.procedure
    .input(
      v.object({
        space: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier. The resource name of the space.\n Format: spaces/{space}'),
          ),
        ),
        title: v.pipe(v.string(), v.description('Required. The human-readable title.')),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. A description of the space.')),
        ),
        icon: v.optional(
          v.pipe(
            SpaceIconSchema,
            v.description(
              'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
            ),
          ),
        ),
        currentUserRole: v.optional(
          v.pipe(
            v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
            v.description(
              "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        memberCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceInvitations: t.procedure
    .input(
      v.object({
        space: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListSpaceInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitations: t.procedure
    .input(
      v.object({
        space: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
            ),
          ),
        ),
        invitee: v.pipe(
          v.string(),
          v.description('Required. The invited user.\n Format: users/{user}'),
        ),
        role: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
          v.description('Required. The role the user receives after accepting the invitation.'),
        ),
      }),
    )
    .output(SpaceInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceInvitationsInvitation: t.procedure
    .input(v.object({ space: v.string(), invitation: v.string() }))
    .output(SpaceInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpaceInvitationsInvitation: t.procedure
    .input(v.object({ space: v.string(), invitation: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitationsInvitationAccept: t.procedure
    .input(
      v.object({
        space: v.string(),
        invitation: v.string(),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
          ),
        ),
      }),
    )
    .output(SpaceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitationsInvitationDecline: t.procedure
    .input(
      v.object({
        space: v.string(),
        invitation: v.string(),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceMembers: t.procedure
    .input(
      v.object({
        space: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListSpaceMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceMembersMember: t.procedure
    .input(v.object({ space: v.string(), member: v.string() }))
    .output(SpaceMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpaceMembersMember: t.procedure
    .input(v.object({ space: v.string(), member: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSpacesSpaceMembersMember: t.procedure
    .input(
      v.object({
        space: v.string(),
        member: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
            ),
          ),
        ),
        user: v.pipe(
          v.string(),
          v.description('Required. The member user.\n Format: users/{user}'),
        ),
        role: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
          v.description("Required. The member's role within this space."),
        ),
      }),
    )
    .output(SpaceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          showDeleted: v.boolean(),
        }),
      ),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
    .input(
      v.object({
        userId: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        requestId: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
            ),
          ),
        ),
        username: v.pipe(
          v.string(),
          v.description('Required. The unique username, used to sign in.'),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. The display name of the user.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
            ),
          ),
        ),
        avatarUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. The description of the user.')),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('Input only. The password of the user. Never returned.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        role: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
          v.description('Required. The role of the user. Only admins can change it.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
          v.description('Required. The state of the user. Only admins can change it.'),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUser: t.procedure
    .input(v.object({ user: v.string(), readMask: v.optional(v.string()) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUser: t.procedure
    .input(v.object({ user: v.string(), force: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUser: t.procedure
    .input(
      v.object({
        user: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(v.boolean()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
            ),
          ),
        ),
        username: v.pipe(
          v.string(),
          v.description('Required. The unique username, used to sign in.'),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. The display name of the user.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
            ),
          ),
        ),
        avatarUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. The description of the user.')),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('Input only. The password of the user. Never returned.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        role: v.pipe(
          v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
          v.description('Required. The role of the user. Only admins can change it.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
          v.description('Required. The state of the user. Only admins can change it.'),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserLinkedIdentities: t.procedure
    .input(v.object({ user: v.string() }))
    .output(ListLinkedIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserLinkedIdentities: t.procedure
    .input(
      v.object({
        user: v.string(),
        parent: v.pipe(
          v.string(),
          v.description(
            'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
          ),
        ),
        identityProvider: v.pipe(
          v.string(),
          v.description(
            'Required. The identity provider to link.\n Format: identity-providers/{idp}',
          ),
        ),
        code: v.pipe(
          v.string(),
          v.description('Required. The authorization code from the identity provider.'),
        ),
        redirectUri: v.pipe(
          v.string(),
          v.description(
            "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
          ),
        ),
        codeVerifier: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The PKCE code verifier used in the OAuth flow.'),
          ),
        ),
      }),
    )
    .output(LinkedIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserLinkedIdentitiesLinkedIdentity: t.procedure
    .input(v.object({ user: v.string(), linkedIdentity: v.string() }))
    .output(LinkedIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserLinkedIdentitiesLinkedIdentity: t.procedure
    .input(v.object({ user: v.string(), linkedIdentity: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserNotifications: t.procedure
    .input(
      v.object({
        user: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListUserNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserNotificationsNotification: t.procedure
    .input(v.object({ user: v.string(), notification: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserNotificationsNotification: t.procedure
    .input(
      v.object({
        user: v.string(),
        notification: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        sender: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The user who caused the notification.\n Format: users/{user}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        senderUser: v.optional(
          v.pipe(
            UserSchema,
            v.description('Output only. The sender user details.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'MEMO_COMMENT', 'MEMO_MENTION', 'SPACE_INVITATION']),
            v.description('Output only. The type of the notification.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        memoComment: v.optional(
          v.pipe(
            UserNotificationMemoCommentPayloadSchema,
            v.description('Output only. Details of a MEMO_COMMENT notification.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        memoMention: v.optional(
          v.pipe(
            UserNotificationMemoMentionPayloadSchema,
            v.description('Output only. Details of a MEMO_MENTION notification.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        spaceInvitation: v.optional(
          v.pipe(
            UserNotificationSpaceInvitationPayloadSchema,
            v.description('Output only. Details of a SPACE_INVITATION notification.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['STATUS_UNSPECIFIED', 'UNREAD', 'ARCHIVED']),
            v.description('Optional. The status of the notification.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserPersonalAccessTokens: t.procedure
    .input(
      v.object({
        user: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPersonalAccessTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserPersonalAccessTokens: t.procedure
    .input(
      v.object({
        user: v.string(),
        parent: v.pipe(
          v.string(),
          v.description(
            'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. The description of the token.')),
        ),
        expiresInDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
            ),
          ),
        ),
      }),
    )
    .output(CreatePersonalAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserPersonalAccessTokensPersonalAccessToken: t.procedure
    .input(v.object({ user: v.string(), personalAccessToken: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSettings: t.procedure
    .input(
      v.object({
        user: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUserSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSettingsSetting: t.procedure
    .input(v.object({ user: v.string(), setting: v.string() }))
    .output(UserSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserSettingsSetting: t.procedure
    .input(
      v.object({
        user: v.string(),
        setting: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
            ),
          ),
        ),
        generalSetting: v.optional(
          v.pipe(
            UserSettingGeneralSettingSchema,
            v.description('The value of the GENERAL setting.'),
          ),
        ),
        webhooksSetting: v.optional(
          v.pipe(
            UserSettingWebhooksSettingSchema,
            v.description('The value of the WEBHOOKS setting.'),
          ),
        ),
        tagsSetting: v.optional(
          v.pipe(UserSettingTagsSettingSchema, v.description('The value of the TAGS setting.')),
        ),
        editorSetting: v.optional(
          v.pipe(UserSettingEditorSettingSchema, v.description('The value of the EDITOR setting.')),
        ),
      }),
    )
    .output(UserSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSpaceInvitations: t.procedure
    .input(
      v.object({
        user: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUserSpaceInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserStats: t.procedure
    .input(
      v.object({
        user: v.string(),
        filter: v.optional(v.string()),
        state: v.optional(v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
      }),
    )
    .output(ListUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserUsage: t.procedure
    .input(v.object({ user: v.string() }))
    .output(UserUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserViews: t.procedure
    .input(v.object({ user: v.string() }))
    .output(ListMemoViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserViews: t.procedure
    .input(
      v.object({
        user: v.string(),
        validateOnly: v.optional(v.boolean()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
            ),
          ),
        ),
        title: v.pipe(v.string(), v.description('Required. The title of the memo view.')),
        filter: v.pipe(
          v.string(),
          v.description(
            'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
          ),
        ),
        icon: v.optional(
          v.pipe(
            MemoViewIconSchema,
            v.description(
              'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
            ),
          ),
        ),
      }),
    )
    .output(MemoViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserViewsView: t.procedure
    .input(v.object({ user: v.string(), view: v.string() }))
    .output(MemoViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserViewsView: t.procedure
    .input(v.object({ user: v.string(), view: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserViewsView: t.procedure
    .input(
      v.object({
        user: v.string(),
        view: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
            ),
          ),
        ),
        title: v.pipe(v.string(), v.description('Required. The title of the memo view.')),
        filter: v.pipe(
          v.string(),
          v.description(
            'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
          ),
        ),
        icon: v.optional(
          v.pipe(
            MemoViewIconSchema,
            v.description(
              'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
            ),
          ),
        ),
      }),
    )
    .output(MemoViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserViewsReorder: t.procedure
    .input(
      v.object({
        user: v.string(),
        parent: v.pipe(
          v.string(),
          v.description(
            'Required. The user whose memo views are reordered.\n Format: users/{user}',
          ),
        ),
        names: v.pipe(
          v.array(v.string()),
          v.description(
            "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
          ),
        ),
      }),
    )
    .output(ReorderMemoViewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserWebhooks: t.procedure
    .input(v.object({ user: v.string() }))
    .output(ListUserWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserWebhooks: t.procedure
    .input(
      v.object({
        user: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('A human-readable name for the webhook.')),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL the webhook request is sent to. Required on create.'),
          ),
        ),
        signingSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        signingSecretSet: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Whether a signing secret is configured for this webhook.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The creation timestamp. Currently never set.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The last update timestamp. Currently never set.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserWebhooksWebhook: t.procedure
    .input(v.object({ user: v.string(), webhook: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserWebhooksWebhook: t.procedure
    .input(
      v.object({
        user: v.string(),
        webhook: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('A human-readable name for the webhook.')),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL the webhook request is sent to. Required on create.'),
          ),
        ),
        signingSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        signingSecretSet: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Whether a signing secret is configured for this webhook.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The creation timestamp. Currently never set.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. The last update timestamp. Currently never set.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserWebhooksWebhookGetSigningSecret: t.procedure
    .input(v.object({ user: v.string(), webhook: v.string() }))
    .output(GetUserWebhookSigningSecretResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserGetStats: t.procedure
    .input(v.object({ user: v.string(), filter: v.optional(v.string()) }))
    .output(UserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserImportMemos: t.procedure
    .input(
      v.object({
        user: v.string(),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
          ),
        ),
        spec: v.optional(
          v.pipe(
            ImportMemosSpecSchema,
            v.description(
              'Starts a new upload. The same call may also carry data and finish_write.',
            ),
          ),
        ),
        uploadId: v.optional(
          v.pipe(
            v.string(),
            v.description('Continues the upload identified by a previous response.'),
          ),
        ),
        writeOffset: v.pipe(
          v.string(),
          v.description(
            'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
          ),
        ),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
            ),
          ),
        ),
        finishWrite: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
            ),
          ),
        ),
        conflictPolicy: v.optional(
          v.pipe(
            v.picklist(['CONFLICT_POLICY_UNSPECIFIED', 'SKIP', 'REPLACE', 'DUPLICATE']),
            v.description(
              'Optional. Read on the finishing call that imports. Unspecified means SKIP.',
            ),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
            ),
          ),
        ),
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
