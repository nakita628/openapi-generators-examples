import { os } from '@orpc/server'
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

export const getApiAiEmbeddingIndexStatus = os
  .route({
    method: 'GET',
    path: '/api/ai/embeddingIndexStatus',
    tags: ['AIService'],
    description:
      'GetEmbeddingIndexStatus reports how far the instance has indexed its memos for\n MemoService.SemanticSearchMemos. The caller must be an administrator.',
  })
  .output(EmbeddingIndexStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAiProviderTypes = os
  .route({
    method: 'GET',
    path: '/api/ai/providerTypes',
    tags: ['AIService'],
    description:
      "ListAIProviderTypes describes the AI provider types this server supports: each type's default endpoint,\n key rules and capabilities. The caller must be an administrator.",
  })
  .output(ListAIProviderTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAiProvidersProviderIdModels = os
  .route({
    method: 'GET',
    path: '/api/ai/providers/{providerId}/models',
    tags: ['AIService'],
    description:
      'ListAIProviderModels lists the models a configured provider reports. Errors carry the AI failure reasons of\n InstanceService.UpdateInstanceSetting. The caller must be an administrator.',
  })
  .input(v.object({ providerId: v.string() }))
  .output(ListAIProviderModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAiSuggestTags = os
  .route({
    method: 'POST',
    path: '/api/ai:suggestTags',
    tags: ['AIService'],
    description:
      "SuggestTags recommends tags for a Markdown draft, preferring the caller's existing vocabulary.",
  })
  .input(SuggestTagsRequestSchema)
  .output(SuggestTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAiTranscribe = os
  .route({
    method: 'POST',
    path: '/api/ai:transcribe',
    tags: ['AIService'],
    description:
      "Transcribe transcribes an audio file with the instance's configured\n transcription provider. The caller must be signed in, and requests are rate limited per user.",
  })
  .input(TranscribeRequestSchema)
  .output(TranscribeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAttachments = os
  .route({
    method: 'GET',
    path: '/api/attachments',
    tags: ['AttachmentService'],
    description:
      "ListAttachments lists attachments linked to memos the caller can read, plus the caller's unlinked uploads.",
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
      filter: v.optional(v.string()),
      orderBy: v.optional(v.string()),
    }),
  )
  .output(ListAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAttachments = os
  .route({
    method: 'POST',
    path: '/api/attachments',
    tags: ['AttachmentService'],
    description: 'CreateAttachment creates an attachment from inline content.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAttachmentsAttachment = os
  .route({
    method: 'GET',
    path: '/api/attachments/{attachment}',
    tags: ['AttachmentService'],
    description:
      'GetAttachment gets an attachment by name. An unlinked attachment is visible only to its uploader and admins;\n a linked attachment follows the read access of its memo.',
  })
  .input(v.object({ attachment: v.string() }))
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAttachmentsAttachment = os
  .route({
    method: 'DELETE',
    path: '/api/attachments/{attachment}',
    tags: ['AttachmentService'],
    description: 'DeleteAttachment deletes an attachment uploaded by the caller.',
  })
  .input(v.object({ attachment: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAttachmentsAttachment = os
  .route({
    method: 'PATCH',
    path: '/api/attachments/{attachment}',
    tags: ['AttachmentService'],
    description:
      'UpdateAttachment updates an attachment. Only `filename` can be updated. The caller must be the uploader or an\n admin.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAttachmentsBatchDelete = os
  .route({
    method: 'POST',
    path: '/api/attachments:batchDelete',
    tags: ['AttachmentService'],
    description:
      'BatchDeleteAttachments deletes up to 100 attachments in one atomic request. The caller must be the uploader of\n each attachment or an admin.',
  })
  .input(BatchDeleteAttachmentsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAttachmentsUpload = os
  .route({
    method: 'POST',
    path: '/api/attachments:upload',
    tags: ['AttachmentService'],
    description:
      'UploadAttachment uploads a file in bounded chunks. The first call carries the spec and returns an upload_id;\n later calls carry that upload_id. Uploads are bound to the authenticated user, expire after 30 minutes of\n inactivity, and do not survive a server restart.',
  })
  .input(UploadAttachmentRequestSchema)
  .output(UploadAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthMe = os
  .route({
    method: 'GET',
    path: '/api/auth/me',
    tags: ['AuthService'],
    description:
      "GetCurrentUser returns the authenticated user, similar to OIDC's /userinfo endpoint.\n When the caller is not signed in or the account is no longer active, clears the refresh token cookie and returns\n UNAUTHENTICATED.",
  })
  .output(GetCurrentUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthRefresh = os
  .route({
    method: 'POST',
    path: '/api/auth/refresh',
    tags: ['AuthService'],
    description:
      'RefreshToken exchanges the refresh token for a new access token.\n The refresh token is read from the HttpOnly cookie and rotated: the old token is revoked and a new one with a\n fresh 30-day expiry is set in the cookie.\n Public, so it can be called after the access token has expired.',
  })
  .input(RefreshTokenRequestSchema)
  .output(RefreshTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthSignin = os
  .route({
    method: 'POST',
    path: '/api/auth/signin',
    tags: ['AuthService'],
    description:
      'SignIn authenticates a user with password or SSO credentials.\n On success, returns a short-lived access token and sets a refresh token in an HttpOnly cookie.\n Public. Attempts are rate limited. Archived users cannot sign in.',
  })
  .input(SignInRequestSchema)
  .output(SignInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthSignout = os
  .route({
    method: 'POST',
    path: '/api/auth/signout',
    tags: ['AuthService'],
    description:
      'SignOut ends the current session.\n Revokes the refresh token from the cookie and clears the cookie.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProviders = os
  .route({
    method: 'GET',
    path: '/api/identity-providers',
    tags: ['IdentityProviderService'],
    description:
      'ListIdentityProviders lists identity providers.\n Public, so the sign-in page can show SSO options. Client secrets are never returned.',
  })
  .output(ListIdentityProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityProviders = os
  .route({
    method: 'POST',
    path: '/api/identity-providers',
    tags: ['IdentityProviderService'],
    description:
      'CreateIdentityProvider creates an identity provider.\n Requires the admin role. Fails with FAILED_PRECONDITION when the ID belongs to a provider configured by the\n deployment.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProvidersIdentityProvider = os
  .route({
    method: 'GET',
    path: '/api/identity-providers/{identity-provider}',
    tags: ['IdentityProviderService'],
    description:
      'GetIdentityProvider gets an identity provider.\n The client secret is never returned.',
  })
  .input(v.object({ 'identity-provider': v.string() }))
  .output(IdentityProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiIdentityProvidersIdentityProvider = os
  .route({
    method: 'DELETE',
    path: '/api/identity-providers/{identity-provider}',
    tags: ['IdentityProviderService'],
    description:
      'DeleteIdentityProvider deletes an identity provider.\n Requires the admin role. Providers configured by the deployment cannot be deleted. Fails with\n FAILED_PRECONDITION when password sign-in is disabled for regular users and no other effective provider remains.',
  })
  .input(v.object({ 'identity-provider': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiIdentityProvidersIdentityProvider = os
  .route({
    method: 'PATCH',
    path: '/api/identity-providers/{identity-provider}',
    tags: ['IdentityProviderService'],
    description:
      'UpdateIdentityProvider updates an identity provider.\n Requires the admin role. Providers configured by the deployment cannot be updated.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInstanceConfiguration = os
  .route({
    method: 'GET',
    path: '/api/instance/configuration',
    tags: ['InstanceService'],
    description:
      'GetConfigurationStatus gets what declarative configuration manages: the managed resources and the last apply.\n Admin only. It carries resource names and field paths, never a configured value.',
  })
  .output(ConfigurationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInstanceProfile = os
  .route({
    method: 'GET',
    path: '/api/instance/profile',
    tags: ['InstanceService'],
    description:
      'GetInstanceProfile gets the instance profile. Available without authentication, including on a private instance.',
  })
  .output(InstanceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInstanceSettingsNotificationTestEmail = os
  .route({
    method: 'POST',
    path: '/api/instance/settings/notification:testEmail',
    tags: ['InstanceService'],
    description:
      'TestInstanceEmailSetting sends a test email with the provided or stored SMTP settings. Admin only.',
  })
  .input(TestInstanceEmailSettingRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInstanceSettingsBatchGet = os
  .route({
    method: 'POST',
    path: '/api/instance/settings:batchGet',
    tags: ['InstanceService'],
    description:
      'BatchGetInstanceSettings gets up to 100 instance settings in request order, with the same access rules as\n GetInstanceSetting. The call fails if any setting cannot be returned.',
  })
  .input(BatchGetInstanceSettingsRequestSchema)
  .output(BatchGetInstanceSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInstanceStats = os
  .route({
    method: 'GET',
    path: '/api/instance/stats',
    tags: ['InstanceService'],
    description:
      'GetInstanceStats gets resource usage statistics for the instance. Admin only. Results are cached for 60 seconds.',
  })
  .output(InstanceStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInstanceInstance = os
  .route({
    method: 'GET',
    path: '/api/instance/{instance}/*',
    tags: ['InstanceService'],
    description:
      'GetInstanceSetting gets an instance setting. Available without authentication, except STORAGE, NOTIFICATION,\n USAGE_LIMITS and AI, which are admin only.',
  })
  .input(v.object({ instance: v.string() }))
  .output(InstanceSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiInstanceInstance = os
  .route({
    method: 'PATCH',
    path: '/api/instance/{instance}/*',
    tags: ['InstanceService'],
    description:
      'UpdateInstanceSetting replaces an instance setting. Admin only. Fields declarative configuration manages cannot be\n changed. Empty write-only credentials keep the stored values.\n\n Saving the AI setting lists the models of each provider that is new or whose type, endpoint or key changed. A\n rejected key, an unreachable or redirecting endpoint, or no answer in time refuses the save with a\n google.rpc.ErrorInfo in the "memos.api" domain: AI_PROVIDER_AUTH_FAILED or AI_PROVIDER_REDIRECTED with\n FAILED_PRECONDITION, AI_PROVIDER_UNREACHABLE with UNAVAILABLE, AI_PROVIDER_TIMEOUT with DEADLINE_EXCEEDED.\n Metadata "upstream_status" carries the provider\'s HTTP status when there was one. Other provider answers do not\n refuse the save.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemos = os
  .route({
    method: 'GET',
    path: '/api/memos',
    tags: ['MemoService'],
    description:
      'ListMemos lists the memos the caller can read, comments included. Narrow\n to top-level memos with the filter `parent == null`. Anonymous callers can\n list only when the instance allows public access.',
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
      filter: v.optional(v.string()),
      orderBy: v.optional(v.string()),
      showDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      state: v.optional(v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
    }),
  )
  .output(ListMemosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMemos = os
  .route({
    method: 'POST',
    path: '/api/memos',
    tags: ['MemoService'],
    description:
      'CreateMemo creates a memo owned by the authenticated user. The request body\n is a Memo; set its Markdown content and visibility (defaults to PRIVATE).\n Set memo.parent to create a comment on that memo, which must be readable by\n the caller and not archived. Requires authentication.',
  })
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
          v.description('Optional. The attachments of the memo. Setting it replaces the full set.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemosLinkMetadata = os
  .route({
    method: 'GET',
    path: '/api/memos/-/linkMetadata',
    tags: ['MemoService'],
    description: 'GetLinkMetadata fetches the title, description, and image of a link.',
  })
  .input(v.object({ url: v.optional(v.string()) }))
  .output(LinkMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMemosLinkMetadataBatchGet = os
  .route({
    method: 'POST',
    path: '/api/memos/-/linkMetadata:batchGet',
    tags: ['MemoService'],
    description: 'BatchGetLinkMetadata fetches the metadata of up to 10 links.',
  })
  .input(BatchGetLinkMetadataRequestSchema)
  .output(BatchGetLinkMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemosMemo = os
  .route({
    method: 'GET',
    path: '/api/memos/{memo}',
    tags: ['MemoService'],
    description: 'GetMemo gets a memo. Requires read access to the memo.',
  })
  .input(v.object({ memo: v.string() }))
  .output(MemoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMemosMemo = os
  .route({
    method: 'DELETE',
    path: '/api/memos/{memo}',
    tags: ['MemoService'],
    description:
      'DeleteMemo deletes the named memo and its comment subtree, including nested\n replies and their owned resources. It removes incident relations for all\n deleted memos. Requires the memo creator or an instance administrator.',
  })
  .input(
    v.object({
      memo: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMemosMemo = os
  .route({
    method: 'PATCH',
    path: '/api/memos/{memo}',
    tags: ['MemoService'],
    description:
      'UpdateMemo updates the memo fields listed in update_mask. Requires the memo\n creator or an instance administrator.',
  })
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
          v.description('Optional. The attachments of the memo. Setting it replaces the full set.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemosMemoAttachments = os
  .route({
    method: 'GET',
    path: '/api/memos/{memo}/attachments',
    tags: ['MemoService'],
    description:
      'ListMemoAttachments lists the attachments of a memo. Requires read access\n to the memo.',
  })
  .input(
    v.object({
      memo: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListMemoAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMemosMemoAttachments = os
  .route({
    method: 'PATCH',
    path: '/api/memos/{memo}/attachments',
    tags: ['MemoService'],
    description:
      'SetMemoAttachments replaces the full set of attachments on a memo with the\n provided list (not an append). Pass the complete desired set; an empty list\n clears all attachments. Idempotent. Requires the memo creator or an\n instance administrator.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemosMemoReactions = os
  .route({
    method: 'GET',
    path: '/api/memos/{memo}/reactions',
    tags: ['MemoService'],
    description:
      'ListMemoReactions lists the reactions on a memo. Requires read access to\n the memo.',
  })
  .input(
    v.object({
      memo: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListMemoReactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMemosMemoReactions = os
  .route({
    method: 'POST',
    path: '/api/memos/{memo}/reactions',
    tags: ['MemoService'],
    description:
      "UpsertMemoReaction adds or updates the authenticated user's reaction on a\n memo. Requires read access to the memo.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMemosMemoReactionsReaction = os
  .route({
    method: 'DELETE',
    path: '/api/memos/{memo}/reactions/{reaction}',
    tags: ['MemoService'],
    description:
      'DeleteMemoReaction deletes a reaction. Requires the reaction creator or an\n instance administrator.',
  })
  .input(v.object({ memo: v.string(), reaction: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemosMemoRelations = os
  .route({
    method: 'GET',
    path: '/api/memos/{memo}/relations',
    tags: ['MemoService'],
    description:
      'ListMemoRelations lists the relations of a memo in both directions.\n Requires read access to the memo.',
  })
  .input(
    v.object({
      memo: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListMemoRelationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMemosMemoRelations = os
  .route({
    method: 'PATCH',
    path: '/api/memos/{memo}/relations',
    tags: ['MemoService'],
    description:
      'SetMemoRelations replaces the full set of relations on a memo with the\n provided list. An empty list clears them. Requires the memo creator or an\n instance administrator.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemosMemoShares = os
  .route({
    method: 'GET',
    path: '/api/memos/{memo}/shares',
    tags: ['MemoService'],
    description:
      'ListMemoShares lists all share links for a memo. Requires the memo creator\n or an instance administrator.',
  })
  .input(v.object({ memo: v.string() }))
  .output(ListMemoSharesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMemosMemoShares = os
  .route({
    method: 'POST',
    path: '/api/memos/{memo}/shares',
    tags: ['MemoService'],
    description:
      'CreateMemoShare creates a share link for a memo. Requires the memo creator\n or an instance administrator. Only active memos without SPACE visibility\n can be shared.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMemosMemoSharesShare = os
  .route({
    method: 'DELETE',
    path: '/api/memos/{memo}/shares/{share}',
    tags: ['MemoService'],
    description:
      'DeleteMemoShare revokes a share link. Requires the memo creator or an\n instance administrator.',
  })
  .input(v.object({ memo: v.string(), share: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemosSemanticSearch = os
  .route({
    method: 'GET',
    path: '/api/memos:semanticSearch',
    tags: ['MemoService'],
    description:
      'SemanticSearchMemos lists the memos closest in meaning to a phrase or a\n natural-language description, closest first, among the memos the caller can\n read. It does not match words; use ListMemos with a content.contains filter\n for that. Requires authentication and an embedding model on the instance.',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
      filter: v.optional(v.string()),
      state: v.optional(v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
    }),
  )
  .output(SemanticSearchMemosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSharesShareTokenMemo = os
  .route({
    method: 'GET',
    path: '/api/shares/{shareToken}/memo',
    tags: ['MemoService'],
    description:
      'GetSharedMemo resolves a share token to its memo. No authentication is\n required. Returns NOT_FOUND if the token is invalid or expired.',
  })
  .input(v.object({ shareToken: v.string() }))
  .output(MemoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSpaces = os
  .route({
    method: 'GET',
    path: '/api/spaces',
    tags: ['SpaceService'],
    description: 'ListSpaces lists the spaces of which the authenticated caller is a member.',
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListSpacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSpaces = os
  .route({
    method: 'POST',
    path: '/api/spaces',
    tags: ['SpaceService'],
    description:
      'CreateSpace creates a space and makes the authenticated caller its first\n administrator.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSpacesSpace = os
  .route({
    method: 'GET',
    path: '/api/spaces/{space}',
    tags: ['SpaceService'],
    description:
      'GetSpace gets a space of which the authenticated caller is a member.\n Spaces the caller is not a member of are reported as not found.',
  })
  .input(v.object({ space: v.string() }))
  .output(SpaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSpacesSpace = os
  .route({
    method: 'DELETE',
    path: '/api/spaces/{space}',
    tags: ['SpaceService'],
    description:
      'DeleteSpace permanently deletes a space and every memo currently placed\n in it. It never follows memo relations to other memos. Only a space\n administrator can delete a space.',
  })
  .input(v.object({ space: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiSpacesSpace = os
  .route({
    method: 'PATCH',
    path: '/api/spaces/{space}',
    tags: ['SpaceService'],
    description:
      'UpdateSpace updates space metadata. Only a space administrator can update\n a space.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSpacesSpaceInvitations = os
  .route({
    method: 'GET',
    path: '/api/spaces/{space}/invitations',
    tags: ['SpaceService'],
    description:
      'ListSpaceInvitations lists the pending invitations for a space. Only a\n space administrator can list them.',
  })
  .input(
    v.object({
      space: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListSpaceInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSpacesSpaceInvitations = os
  .route({
    method: 'POST',
    path: '/api/spaces/{space}/invitations',
    tags: ['SpaceService'],
    description:
      'CreateSpaceInvitation invites an existing active user to a space. Only a\n space administrator can invite. The invitee gets no space access until\n they accept.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSpacesSpaceInvitationsInvitation = os
  .route({
    method: 'GET',
    path: '/api/spaces/{space}/invitations/{invitation}',
    tags: ['SpaceService'],
    description:
      'GetSpaceInvitation gets one pending invitation. Only the invitee or a\n space administrator can get it.',
  })
  .input(v.object({ space: v.string(), invitation: v.string() }))
  .output(SpaceInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSpacesSpaceInvitationsInvitation = os
  .route({
    method: 'DELETE',
    path: '/api/spaces/{space}/invitations/{invitation}',
    tags: ['SpaceService'],
    description:
      'DeleteSpaceInvitation revokes a pending invitation. Only a space\n administrator can revoke it.',
  })
  .input(v.object({ space: v.string(), invitation: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSpacesSpaceInvitationsInvitationAccept = os
  .route({
    method: 'POST',
    path: '/api/spaces/{space}/invitations/{invitation}:accept',
    tags: ['SpaceService'],
    description:
      'AcceptSpaceInvitation accepts a pending invitation and creates a\n membership with the invited role. Only the invitee can accept it.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSpacesSpaceInvitationsInvitationDecline = os
  .route({
    method: 'POST',
    path: '/api/spaces/{space}/invitations/{invitation}:decline',
    tags: ['SpaceService'],
    description:
      'DeclineSpaceInvitation declines a pending invitation without creating a\n membership. Only the invitee can decline it.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSpacesSpaceMembers = os
  .route({
    method: 'GET',
    path: '/api/spaces/{space}/members',
    tags: ['SpaceService'],
    description:
      'ListSpaceMembers lists the members of a space. The caller must be a member\n of the space.',
  })
  .input(
    v.object({
      space: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListSpaceMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSpacesSpaceMembersMember = os
  .route({
    method: 'GET',
    path: '/api/spaces/{space}/members/{member}',
    tags: ['SpaceService'],
    description:
      'GetSpaceMember gets one membership in a space. The caller must be a member\n of the space.',
  })
  .input(v.object({ space: v.string(), member: v.string() }))
  .output(SpaceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSpacesSpaceMembersMember = os
  .route({
    method: 'DELETE',
    path: '/api/spaces/{space}/members/{member}',
    tags: ['SpaceService'],
    description:
      'DeleteSpaceMember removes a member. A space administrator can remove any\n member, and a member may delete their own membership to leave the space.\n A space must keep at least one administrator.',
  })
  .input(v.object({ space: v.string(), member: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiSpacesSpaceMembersMember = os
  .route({
    method: 'PATCH',
    path: '/api/spaces/{space}/members/{member}',
    tags: ['SpaceService'],
    description:
      "UpdateSpaceMember changes a member's space role. Only a space administrator\n can change roles, and a space must keep at least one administrator.",
  })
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
      user: v.pipe(v.string(), v.description('Required. The member user.\n Format: users/{user}')),
      role: v.pipe(
        v.picklist(['ROLE_UNSPECIFIED', 'ADMIN', 'USER']),
        v.description("Required. The member's role within this space."),
      ),
    }),
  )
  .output(SpaceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsers = os
  .route({
    method: 'GET',
    path: '/api/users',
    tags: ['UserService'],
    description: 'ListUsers lists users in every state. Only admins may call it.',
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
      filter: v.optional(v.string()),
      showDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsers = os
  .route({
    method: 'POST',
    path: '/api/users',
    tags: ['UserService'],
    description:
      'CreateUser creates a user. The first user of an instance becomes an admin.\n Otherwise, unless an admin calls it, the instance must allow user\n registration and password sign-up, and the new user gets the USER role.',
  })
  .input(
    v.object({
      userId: v.optional(v.string()),
      validateOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUser = os
  .route({
    method: 'GET',
    path: '/api/users/{user}',
    tags: ['UserService'],
    description: 'GetUser gets a user by resource name.',
  })
  .input(v.object({ user: v.string(), readMask: v.optional(v.string()) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersUser = os
  .route({
    method: 'DELETE',
    path: '/api/users/{user}',
    tags: ['UserService'],
    description:
      'DeleteUser deletes a user. Users may delete themselves; admins may delete\n anyone. A user who belongs to any space cannot be deleted.',
  })
  .input(
    v.object({
      user: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersUser = os
  .route({
    method: 'PATCH',
    path: '/api/users/{user}',
    tags: ['UserService'],
    description:
      "UpdateUser updates a user. Users may update themselves; admins may update\n anyone. Changing the password ends the user's other sessions.",
  })
  .input(
    v.object({
      user: v.string(),
      updateMask: v.optional(v.string()),
      allowMissing: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserLinkedIdentities = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/linkedIdentities',
    tags: ['UserService'],
    description:
      'ListLinkedIdentities lists the SSO identities linked to a user. The user\n and admins may call it.',
  })
  .input(v.object({ user: v.string() }))
  .output(ListLinkedIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersUserLinkedIdentities = os
  .route({
    method: 'POST',
    path: '/api/users/{user}/linkedIdentities',
    tags: ['UserService'],
    description:
      'CreateLinkedIdentity completes an OAuth flow and links the resulting SSO\n identity to the authenticated user, who must be the parent.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserLinkedIdentitiesLinkedIdentity = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/linkedIdentities/{linkedIdentity}',
    tags: ['UserService'],
    description:
      'GetLinkedIdentity gets an SSO identity linked to a user. The user and\n admins may call it.',
  })
  .input(v.object({ user: v.string(), linkedIdentity: v.string() }))
  .output(LinkedIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersUserLinkedIdentitiesLinkedIdentity = os
  .route({
    method: 'DELETE',
    path: '/api/users/{user}/linkedIdentities/{linkedIdentity}',
    tags: ['UserService'],
    description:
      'DeleteLinkedIdentity unlinks an SSO identity from a user. The user and\n admins may call it.',
  })
  .input(v.object({ user: v.string(), linkedIdentity: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserNotifications = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/notifications',
    tags: ['UserService'],
    description:
      "ListUserNotifications lists a user's notifications. Only the user may call\n it. Notifications whose memos or space invitation the user can no longer\n read are left out.",
  })
  .input(
    v.object({
      user: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
      filter: v.optional(v.string()),
    }),
  )
  .output(ListUserNotificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersUserNotificationsNotification = os
  .route({
    method: 'DELETE',
    path: '/api/users/{user}/notifications/{notification}',
    tags: ['UserService'],
    description:
      'DeleteUserNotification permanently deletes a notification. Only the\n receiver may call it.',
  })
  .input(v.object({ user: v.string(), notification: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersUserNotificationsNotification = os
  .route({
    method: 'PATCH',
    path: '/api/users/{user}/notifications/{notification}',
    tags: ['UserService'],
    description:
      "UpdateUserNotification updates a notification's status. Only the receiver\n may call it.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserPersonalAccessTokens = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/personalAccessTokens',
    tags: ['UserService'],
    description:
      "ListPersonalAccessTokens lists a user's personal access tokens (PATs),\n without their token values. PATs are long-lived tokens for API and script\n access, distinct from short-lived JWT access tokens. The user and admins\n may call it.",
  })
  .input(
    v.object({
      user: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListPersonalAccessTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersUserPersonalAccessTokens = os
  .route({
    method: 'POST',
    path: '/api/users/{user}/personalAccessTokens',
    tags: ['UserService'],
    description:
      'CreatePersonalAccessToken creates a personal access token for a user.\n Only the user may call it. The token value is returned only once, in the\n response.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersUserPersonalAccessTokensPersonalAccessToken = os
  .route({
    method: 'DELETE',
    path: '/api/users/{user}/personalAccessTokens/{personalAccessToken}',
    tags: ['UserService'],
    description:
      'DeletePersonalAccessToken deletes a personal access token, which stops\n working immediately. Only the owner may call it.',
  })
  .input(v.object({ user: v.string(), personalAccessToken: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserSettings = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/settings',
    tags: ['UserService'],
    description:
      'ListUserSettings lists the settings of a user. Only the user may call it.\n The GENERAL setting is always included, with defaults when it was never\n saved.',
  })
  .input(
    v.object({
      user: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListUserSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserSettingsSetting = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/settings/{setting}',
    tags: ['UserService'],
    description: 'GetUserSetting gets a user setting. Only the user may call it.',
  })
  .input(v.object({ user: v.string(), setting: v.string() }))
  .output(UserSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersUserSettingsSetting = os
  .route({
    method: 'PATCH',
    path: '/api/users/{user}/settings/{setting}',
    tags: ['UserService'],
    description:
      'UpdateUserSetting updates a user setting. Only the user may call it, and\n only the GENERAL and TAGS settings can be updated.',
  })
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
        v.pipe(UserSettingGeneralSettingSchema, v.description('The value of the GENERAL setting.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserSpaceInvitations = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/spaceInvitations',
    tags: ['SpaceService'],
    description:
      "ListUserSpaceInvitations lists the authenticated user's pending space\n invitations. A user cannot list another user's invitations.",
  })
  .input(
    v.object({
      user: v.string(),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(ListUserSpaceInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserStats = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/stats',
    tags: ['UserService'],
    description:
      'ListUserStats returns memo statistics for every user who created at least\n one matching memo the caller can read. Use the parent users/- for all\n users, or users/{user} for one user.',
  })
  .input(
    v.object({
      user: v.string(),
      filter: v.optional(v.string()),
      state: v.optional(v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED'])),
    }),
  )
  .output(ListUserStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserUsage = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/usage',
    tags: ['UserService'],
    description:
      "GetUserUsage returns a user's usage and the usage limits in effect for the\n user. Only the user or an admin may call it.",
  })
  .input(v.object({ user: v.string() }))
  .output(UserUsageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserViews = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/views',
    tags: ['UserService'],
    description:
      "ListMemoViews lists a user's memo views. Each view is a named, reusable\n CEL filter (see MemoView.filter); pass its filter string directly to the\n ListMemos `filter` argument. Only the user may call it.",
  })
  .input(v.object({ user: v.string() }))
  .output(ListMemoViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersUserViews = os
  .route({
    method: 'POST',
    path: '/api/users/{user}/views',
    tags: ['UserService'],
    description: 'CreateMemoView creates a memo view for a user. Only the user may call it.',
  })
  .input(
    v.object({
      user: v.string(),
      validateOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserViewsView = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/views/{view}',
    tags: ['UserService'],
    description: 'GetMemoView gets a memo view. Only the owner may call it.',
  })
  .input(v.object({ user: v.string(), view: v.string() }))
  .output(MemoViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersUserViewsView = os
  .route({
    method: 'DELETE',
    path: '/api/users/{user}/views/{view}',
    tags: ['UserService'],
    description: 'DeleteMemoView deletes a memo view. Only the owner may call it.',
  })
  .input(v.object({ user: v.string(), view: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersUserViewsView = os
  .route({
    method: 'PATCH',
    path: '/api/users/{user}/views/{view}',
    tags: ['UserService'],
    description: 'UpdateMemoView updates a memo view. Only the owner may call it.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersUserViewsReorder = os
  .route({
    method: 'POST',
    path: '/api/users/{user}/views:reorder',
    tags: ['UserService'],
    description:
      "ReorderMemoViews sets the order of a user's memo views, which is the order\n ListMemoViews returns them in. Only the user may call it.",
  })
  .input(
    v.object({
      user: v.string(),
      parent: v.pipe(
        v.string(),
        v.description('Required. The user whose memo views are reordered.\n Format: users/{user}'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserWebhooks = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/webhooks',
    tags: ['UserService'],
    description: "ListUserWebhooks lists a user's webhooks. Only the user may call it.",
  })
  .input(v.object({ user: v.string() }))
  .output(ListUserWebhooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersUserWebhooks = os
  .route({
    method: 'POST',
    path: '/api/users/{user}/webhooks',
    tags: ['UserService'],
    description:
      'CreateUserWebhook creates a webhook for a user. Only the user may call it.\n The service generates a signing secret when none is given.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersUserWebhooksWebhook = os
  .route({
    method: 'DELETE',
    path: '/api/users/{user}/webhooks/{webhook}',
    tags: ['UserService'],
    description: 'DeleteUserWebhook deletes a webhook. Only the owner may call it.',
  })
  .input(v.object({ user: v.string(), webhook: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersUserWebhooksWebhook = os
  .route({
    method: 'PATCH',
    path: '/api/users/{user}/webhooks/{webhook}',
    tags: ['UserService'],
    description: 'UpdateUserWebhook updates a webhook. Only the owner may call it.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserWebhooksWebhookGetSigningSecret = os
  .route({
    method: 'GET',
    path: '/api/users/{user}/webhooks/{webhook}:getSigningSecret',
    tags: ['UserService'],
    description:
      'GetUserWebhookSigningSecret returns the signing secret of a webhook. Only\n the owner may call it. The secret is returned only through this call; it\n is never included in List, Create or Update responses.',
  })
  .input(v.object({ user: v.string(), webhook: v.string() }))
  .output(GetUserWebhookSigningSecretResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersUserGetStats = os
  .route({
    method: 'GET',
    path: '/api/users/{user}:getStats',
    tags: ['UserService'],
    description:
      "GetUserStats returns memo statistics for one user, counting the user's\n memos that the caller can read.",
  })
  .input(v.object({ user: v.string(), filter: v.optional(v.string()) }))
  .output(UserStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersUserImportMemos = os
  .route({
    method: 'POST',
    path: '/api/users/{user}:importMemos',
    tags: ['UserService'],
    description:
      "ImportMemos uploads a Memos export file in bounded chunks and imports it\n into the user's memos. The first call carries the spec and returns an\n upload_id; later calls carry that upload_id. A finishing call with\n validate_only returns the plan and keeps the archive staged; a finishing\n call without it imports and returns the report. Uploads are bound to the\n authenticated user, expire after 30 minutes of inactivity, and do not\n survive a server restart.",
  })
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
          v.description('Starts a new upload. The same call may also carry data and finish_write.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersBatchGet = os
  .route({
    method: 'POST',
    path: '/api/users:batchGet',
    tags: ['UserService'],
    description:
      'BatchGetUsers gets active users by username. Usernames that match no\n active user are omitted from the response.',
  })
  .input(BatchGetUsersRequestSchema)
  .output(BatchGetUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
