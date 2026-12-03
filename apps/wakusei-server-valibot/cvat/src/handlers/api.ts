import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccessTokenWriteRequestSchema,
  AnnotationGuideWriteRequestSchema,
  AnnotationTypeEnumSchema,
  AttributeComparisonRequestSchema,
  AttributeRequestSchema,
  BasicUserRequestSchema,
  BlankEnumSchema,
  ConsensusMergeCreateRequestSchema,
  CredentialsTypeEnumSchema,
  CvatUsageReasonEnumSchema,
  EventRequestSchema,
  EventsEnumSchema,
  FrameSelectionMethodSchema,
  JobStageSchema,
  JobWriteRequestSchema,
  LabelMappingEntryRequestSchema,
  LabelTypeSchema,
  LabeledImageRequestSchema,
  LabeledIntervalRequestSchema,
  LabeledShapeRequestSchema,
  LabeledTrackRequestSchema,
  LoginSerializerExRequestSchema,
  NullEnumSchema,
  OperationStatusSchema,
  OrganizationWriteRequestSchema,
  PasswordChangeRequestSchema,
  PasswordResetConfirmRequestSchema,
  PasswordResetSerializerExRequestSchema,
  PatchedLabelRequestSchema,
  PlannedActivitiesEnumSchema,
  ProviderTypeEnumSchema,
  QualityPointSizeBaseSchema,
  QualityReportConfusionMatrixSchema,
  QualityRequirementBulkCreateRequestSchema,
  QualityRequirementListItemRequestSchema,
  QualityRequirementRequestSchema,
  QualityTargetMetricSchema,
  RegisterSerializerExRequestSchema,
  RoleEnumSchema,
  SimilarityMetricEnumSchema,
  SimilarityThresholdPolicyRequestSchema,
  SortingMethodSchema,
  StorageMethodSchema,
  StorageRequestSchema,
  SublabelRequestSchema,
  ValidationParamsRequestSchema,
  WebhookContentTypeSchema,
  WebhookTypeSchema,
} from '../components'

export const postApiAssets = os
  .route({
    method: 'POST',
    path: '/api/assets',
    tags: ['assets'],
    summary: 'Create an asset',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAssetsUuid = os
  .route({
    method: 'GET',
    path: '/api/assets/{uuid}',
    tags: ['assets'],
    summary: 'Get an asset',
    successDescription: 'Asset file',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAssetsUuid = os
  .route({
    method: 'DELETE',
    path: '/api/assets/{uuid}',
    tags: ['assets'],
    summary: 'Delete an asset',
    successStatus: 204,
    successDescription: 'The asset has been deleted',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthAccessTokens = os
  .route({ method: 'GET', path: '/api/auth/access_tokens', tags: ['auth'], summary: 'List tokens' })
  .input(
    v.object({
      filter: v.optional(v.string()),
      name: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      read_only: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthAccessTokens = os
  .route({
    method: 'POST',
    path: '/api/auth/access_tokens',
    tags: ['auth'],
    summary: 'Create a token',
    successStatus: 201,
  })
  .input(AccessTokenWriteRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthAccessTokensId = os
  .route({
    method: 'GET',
    path: '/api/auth/access_tokens/{id}',
    tags: ['auth'],
    summary: 'Get token details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAuthAccessTokensId = os
  .route({
    method: 'DELETE',
    path: '/api/auth/access_tokens/{id}',
    tags: ['auth'],
    summary: 'Revoke token',
    successStatus: 204,
    successDescription: 'The token was successfully revoked',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAuthAccessTokensId = os
  .route({
    method: 'PATCH',
    path: '/api/auth/access_tokens/{id}',
    tags: ['auth'],
    summary: 'Update a token',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description("A free-form name for the token. Doesn't have to be unique"),
        ),
      ),
      expiry_date: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
          ),
        ),
      ),
      read_only: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthAccessTokensSelf = os
  .route({
    method: 'GET',
    path: '/api/auth/access_tokens/self',
    tags: ['auth'],
    summary: 'Get current token details',
    description:
      'Get details of the token used for the current request.\nThis endpoint is only allowed if the request is performed using an access token.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthLogin = os
  .route({
    method: 'POST',
    path: '/api/auth/login',
    tags: ['auth'],
    description:
      "Check the credentials and return the REST Token\nif the credentials are valid and authenticated.\nIf email verification is enabled and the user has the unverified email,\nan email with a confirmation link will be sent.\nCalls Django Auth login method to register User ID\nin Django session framework.\n\nAccept the following POST parameters: username, email, password\nReturn the REST Framework Token Object's key.",
  })
  .input(LoginSerializerExRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthLogout = os
  .route({
    method: 'POST',
    path: '/api/auth/logout',
    tags: ['auth'],
    description:
      'Calls Django logout method and delete the Token object\nassigned to the current User object.\n\nAccepts/Returns nothing.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthPasswordChange = os
  .route({
    method: 'POST',
    path: '/api/auth/password/change',
    tags: ['auth'],
    description:
      'Calls Django Auth SetPasswordForm save method.\n\nAccepts the following POST parameters: new_password1, new_password2\nReturns the success/fail message.',
  })
  .input(PasswordChangeRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthPasswordReset = os
  .route({
    method: 'POST',
    path: '/api/auth/password/reset',
    tags: ['auth'],
    description:
      'Calls Django Auth PasswordResetForm save method.\n\nAccepts the following POST parameters: email\nReturns the success/fail message.',
  })
  .input(PasswordResetSerializerExRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthPasswordResetConfirm = os
  .route({
    method: 'POST',
    path: '/api/auth/password/reset/confirm',
    tags: ['auth'],
    description:
      "Password reset e-mail link is confirmed, therefore\nthis resets the user's password.\n\nAccepts the following POST parameters: token, uid,\n    new_password1, new_password2\nReturns the success/fail message.",
  })
  .input(PasswordResetConfirmRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthRegister = os
  .route({
    method: 'POST',
    path: '/api/auth/register',
    tags: ['auth'],
    description:
      'Registers a new user.\n\nAccepts the following POST parameters: username, email, password1, password2.',
    successStatus: 201,
  })
  .input(RegisterSerializerExRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthRules = os
  .route({
    method: 'GET',
    path: '/api/auth/rules',
    tags: ['auth'],
    successDescription: 'No response body',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCloudstorages = os
  .route({
    method: 'GET',
    path: '/api/cloudstorages',
    tags: ['cloudstorages'],
    summary: 'List cloud storages',
  })
  .input(
    v.object({
      credentials_type: v.optional(
        v.picklist([
          'KEY_SECRET_KEY_PAIR',
          'ACCOUNT_NAME_TOKEN_PAIR',
          'KEY_FILE_PATH',
          'ANONYMOUS_ACCESS',
          'CONNECTION_STRING',
        ]),
      ),
      filter: v.optional(v.string()),
      name: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      owner: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider_type: v.optional(
        v.picklist(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE']),
      ),
      resource: v.optional(v.string()),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCloudstorages = os
  .route({
    method: 'POST',
    path: '/api/cloudstorages',
    tags: ['cloudstorages'],
    summary: 'Create a cloud storage',
    successStatus: 201,
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider_type: ProviderTypeEnumSchema,
      resource: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222)),
      display_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
      owner: v.optional(BasicUserRequestSchema),
      credentials_type: CredentialsTypeEnumSchema,
      session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
      account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
      key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
      secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
      key_file: v.optional(v.file()),
      specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
      description: v.optional(v.string()),
      manifests: v.optional(
        v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCloudstoragesId = os
  .route({
    method: 'GET',
    path: '/api/cloudstorages/{id}',
    tags: ['cloudstorages'],
    summary: 'Get cloud storage details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCloudstoragesId = os
  .route({
    method: 'DELETE',
    path: '/api/cloudstorages/{id}',
    tags: ['cloudstorages'],
    summary: 'Delete a cloud storage',
    successStatus: 204,
    successDescription: 'The cloud storage has been removed',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiCloudstoragesId = os
  .route({
    method: 'PATCH',
    path: '/api/cloudstorages/{id}',
    tags: ['cloudstorages'],
    summary: 'Update a cloud storage',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      provider_type: v.optional(ProviderTypeEnumSchema),
      resource: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222))),
      display_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))),
      owner: v.optional(BasicUserRequestSchema),
      credentials_type: v.optional(CredentialsTypeEnumSchema),
      session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
      account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
      key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
      secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
      key_file: v.optional(v.file()),
      specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
      description: v.optional(v.string()),
      manifests: v.optional(
        v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCloudstoragesIdActions = os
  .route({
    method: 'GET',
    path: '/api/cloudstorages/{id}/actions',
    tags: ['cloudstorages'],
    summary: 'Get allowed actions for a cloud storage',
    description:
      "Method return allowed actions for cloud storage. It's required for reading/writing",
    successDescription: 'Cloud Storage actions (GET | PUT | DELETE)',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCloudstoragesIdContentV2 = os
  .route({
    method: 'GET',
    path: '/api/cloudstorages/{id}/content-v2',
    tags: ['cloudstorages'],
    summary: 'Get cloud storage content',
    successDescription: 'A manifest content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      manifest_path: v.optional(v.string()),
      next_token: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      prefix: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCloudstoragesIdPreview = os
  .route({
    method: 'GET',
    path: '/api/cloudstorages/{id}/preview',
    tags: ['cloudstorages'],
    summary: 'Get a preview image for a cloud storage',
    successDescription: 'Cloud Storage preview',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCloudstoragesIdStatus = os
  .route({
    method: 'GET',
    path: '/api/cloudstorages/{id}/status',
    tags: ['cloudstorages'],
    summary: 'Get the status of a cloud storage',
    successDescription: 'Cloud Storage Status',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiComments = os
  .route({ method: 'GET', path: '/api/comments', tags: ['comments'], summary: 'List comments' })
  .input(
    v.object({
      filter: v.optional(v.string()),
      frame_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      issue_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      owner: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiComments = os
  .route({
    method: 'POST',
    path: '/api/comments',
    tags: ['comments'],
    summary: 'Create a comment',
    successStatus: 201,
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      issue: v.pipe(v.number(), v.integer()),
      message: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCommentsId = os
  .route({
    method: 'GET',
    path: '/api/comments/{id}',
    tags: ['comments'],
    summary: 'Get comment details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCommentsId = os
  .route({
    method: 'DELETE',
    path: '/api/comments/{id}',
    tags: ['comments'],
    summary: 'Delete a comment',
    successStatus: 204,
    successDescription: 'The comment has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiCommentsId = os
  .route({
    method: 'PATCH',
    path: '/api/comments/{id}',
    tags: ['comments'],
    summary: 'Update a comment',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      message: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConsensusMerges = os
  .route({
    method: 'POST',
    path: '/api/consensus/merges',
    tags: ['consensus'],
    summary: 'Create a consensus merge',
    successStatus: 202,
    successDescription:
      'A consensus merge request has been enqueued, the request id is returned.\nThe request status can be checked by using common requests API: GET /api/requests/<rq_id>\n',
  })
  .input(ConsensusMergeCreateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConsensusSettings = os
  .route({
    method: 'GET',
    path: '/api/consensus/settings',
    tags: ['consensus'],
    summary: 'List consensus settings instances',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConsensusSettingsId = os
  .route({
    method: 'GET',
    path: '/api/consensus/settings/{id}',
    tags: ['consensus'],
    summary: 'Get consensus settings instance details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiConsensusSettingsId = os
  .route({
    method: 'PATCH',
    path: '/api/consensus/settings/{id}',
    tags: ['consensus'],
    summary: 'Update a consensus settings instance',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      iou_threshold: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          v.description('Pairwise annotation matching IoU threshold'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEvents = os
  .route({
    method: 'GET',
    path: '/api/events',
    tags: ['events'],
    summary: 'Get an event log',
    description: 'The log is returned in the CSV format.',
    deprecated: true,
    successDescription: 'Download of file started',
  })
  .input(
    v.object({
      action: v.optional(v.literal('download')),
      filename: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      query_id: v.optional(v.string()),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEvents = os
  .route({
    method: 'POST',
    path: '/api/events',
    tags: ['events'],
    summary: 'Log client events',
    description: 'Sends logs to the Clickhouse if it is connected',
    successStatus: 201,
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      events: v.optional(v.optional(v.array(EventRequestSchema), [])),
      previous_event: v.optional(
        v.pipe(v.nullable(EventRequestSchema), v.metadata({ writeOnly: true })),
      ),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEventsExport = os
  .route({
    method: 'POST',
    path: '/api/events/export',
    tags: ['events'],
    summary: 'Initiate a process to export events',
    successStatus: 202,
  })
  .input(
    v.object({
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrowth = os
  .route({ method: 'GET', path: '/api/growth', tags: ['growth'], summary: 'List growth data' })
  .input(
    v.object({
      filter: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrowthId = os
  .route({ method: 'GET', path: '/api/growth/{id}', tags: ['growth'], summary: 'Get growth data' })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiGrowthId = os
  .route({
    method: 'PATCH',
    path: '/api/growth/{id}',
    tags: ['growth'],
    summary: 'Update growth data',
  })
  .input(
    v.object({
      id: v.string(),
      github_prompt_shown: v.optional(v.boolean()),
      github_prompt_support_clicked: v.optional(v.boolean()),
      promotion_notifications_allowed: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGuides = os
  .route({
    method: 'POST',
    path: '/api/guides',
    tags: ['guides'],
    summary: 'Create an annotation guide',
    description:
      'The new guide will be bound either to a project or a task, depending on parameters.',
    successStatus: 201,
  })
  .input(AnnotationGuideWriteRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGuidesId = os
  .route({
    method: 'GET',
    path: '/api/guides/{id}',
    tags: ['guides'],
    summary: 'Get annotation guide details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiGuidesId = os
  .route({
    method: 'DELETE',
    path: '/api/guides/{id}',
    tags: ['guides'],
    summary: 'Delete an annotation guide',
    description: 'This also deletes all assets attached to the guide.',
    successStatus: 204,
    successDescription: 'The annotation guide has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiGuidesId = os
  .route({
    method: 'PATCH',
    path: '/api/guides/{id}',
    tags: ['guides'],
    summary: 'Update an annotation guide',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      task_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      markdown: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInvitations = os
  .route({
    method: 'GET',
    path: '/api/invitations',
    tags: ['invitations'],
    summary: 'List invitations',
  })
  .input(
    v.object({
      accepted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      filter: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      owner: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvitations = os
  .route({
    method: 'POST',
    path: '/api/invitations',
    tags: ['invitations'],
    summary: 'Create an invitation',
    successStatus: 201,
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      role: RoleEnumSchema,
      email: v.pipe(v.string(), v.email(), v.minCodePoints(1)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInvitationsKey = os
  .route({
    method: 'GET',
    path: '/api/invitations/{key}',
    tags: ['invitations'],
    summary: 'Get invitation details',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiInvitationsKey = os
  .route({
    method: 'DELETE',
    path: '/api/invitations/{key}',
    tags: ['invitations'],
    summary: 'Delete an invitation',
    successStatus: 204,
    successDescription: 'The invitation has been deleted',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvitationsKeyAccept = os
  .route({
    method: 'POST',
    path: '/api/invitations/{key}/accept',
    tags: ['invitations'],
    summary: 'Accept an invitation',
    successDescription: 'The invitation is accepted',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvitationsKeyDecline = os
  .route({
    method: 'POST',
    path: '/api/invitations/{key}/decline',
    tags: ['invitations'],
    summary: 'Decline an invitation',
    successStatus: 204,
    successDescription: 'The invitation has been declined',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvitationsKeyResend = os
  .route({
    method: 'POST',
    path: '/api/invitations/{key}/resend',
    tags: ['invitations'],
    summary: 'Resend an invitation',
    successStatus: 204,
    successDescription: 'Invitation has been sent',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIssues = os
  .route({ method: 'GET', path: '/api/issues', tags: ['issues'], summary: 'List issues' })
  .input(
    v.object({
      assignee: v.optional(v.string()),
      filter: v.optional(v.string()),
      frame_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      owner: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      resolved: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIssues = os
  .route({
    method: 'POST',
    path: '/api/issues',
    tags: ['issues'],
    summary: 'Create an issue',
    successStatus: 201,
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      frame: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      position: v.array(v.number()),
      job: v.pipe(v.number(), v.integer()),
      assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      message: v.pipe(v.string(), v.minCodePoints(1)),
      resolved: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIssuesId = os
  .route({
    method: 'GET',
    path: '/api/issues/{id}',
    tags: ['issues'],
    summary: 'Get issue details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiIssuesId = os
  .route({
    method: 'DELETE',
    path: '/api/issues/{id}',
    tags: ['issues'],
    summary: 'Delete an issue',
    successStatus: 204,
    successDescription: 'The issue has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiIssuesId = os
  .route({
    method: 'PATCH',
    path: '/api/issues/{id}',
    tags: ['issues'],
    summary: 'Update an issue',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      position: v.optional(v.array(v.number())),
      assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      resolved: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobs = os
  .route({ method: 'GET', path: '/api/jobs', tags: ['jobs'], summary: 'List jobs' })
  .input(
    v.object({
      assignee: v.optional(v.string()),
      dimension: v.optional(v.picklist(['1d', '2d', '3d'])),
      filter: v.optional(v.string()),
      media_type: v.optional(v.picklist(['image', 'point_cloud', 'audio'])),
      mode: v.optional(v.picklist(['annotation', 'interpolation'])),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parent_job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_name: v.optional(v.string()),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      stage: v.optional(v.picklist(['annotation', 'validation', 'acceptance'])),
      state: v.optional(v.picklist(['new', 'in progress', 'completed', 'rejected'])),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      task_name: v.optional(v.string()),
      type: v.optional(v.picklist(['annotation', 'ground_truth', 'replica'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJobs = os
  .route({
    method: 'POST',
    path: '/api/jobs',
    tags: ['jobs'],
    summary: 'Create a job',
    successStatus: 201,
  })
  .input(JobWriteRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsId = os
  .route({ method: 'GET', path: '/api/jobs/{id}', tags: ['jobs'], summary: 'Get job details' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiJobsId = os
  .route({
    method: 'DELETE',
    path: '/api/jobs/{id}',
    tags: ['jobs'],
    summary: 'Delete a job',
    description:
      'Related annotations will be deleted as well.\n\nPlease note, that not every job can be removed. Currently,\nit is only available for Ground Truth and replica jobs.\n',
    successStatus: 204,
    successDescription: 'The job has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiJobsId = os
  .route({ method: 'PATCH', path: '/api/jobs/{id}', tags: ['jobs'], summary: 'Update a job' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      stage: v.optional(JobStageSchema),
      state: v.optional(OperationStatusSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsIdAnnotations = os
  .route({
    method: 'GET',
    path: '/api/jobs/{id}/annotations/',
    tags: ['jobs'],
    summary: 'Get job annotations',
    description:
      'Deprecation warning:\n\nUtilizing this endpoint to export job dataset in a specific format\nis no longer possible.\n\nConsider using new API:\n- `POST /api/jobs/<job_id>/dataset/export?save_images=True` to initiate export process\n- `GET /api/requests/<rq_id>` to check process status,\n    where `rq_id` is request id returned on initializing request\n- `GET result_url` to download a prepared file,\n    where `result_url` can be found in the response on checking status request\n',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      action: v.optional(v.string()),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      format: v.optional(v.string()),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJobsIdAnnotations = os
  .route({
    method: 'POST',
    path: '/api/jobs/{id}/annotations/',
    tags: ['jobs'],
    summary: 'Import annotations into a job',
    description:
      '\nThe request POST /api/jobs/id/annotations initiates a background process to import annotations into a job.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
    successStatus: 201,
    successDescription: 'Uploading has finished',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      format: v.optional(v.string()),
      import_mode: v.optional(v.optional(v.picklist(['append', 'replace']), 'replace')),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
      use_default_location: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      annotation_file: v.file(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiJobsIdAnnotations = os
  .route({
    method: 'PUT',
    path: '/api/jobs/{id}/annotations/',
    tags: ['jobs'],
    summary: 'Replace job annotations',
    successDescription: 'Annotations have been replaced',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      version: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
      tags: v.optional(v.optional(v.array(LabeledImageRequestSchema), [])),
      shapes: v.optional(v.optional(v.array(LabeledShapeRequestSchema), [])),
      tracks: v.optional(v.optional(v.array(LabeledTrackRequestSchema), [])),
      intervals: v.optional(v.optional(v.array(LabeledIntervalRequestSchema), [])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiJobsIdAnnotations = os
  .route({
    method: 'DELETE',
    path: '/api/jobs/{id}/annotations/',
    tags: ['jobs'],
    summary: 'Delete job annotations',
    successStatus: 204,
    successDescription: 'The annotation has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiJobsIdAnnotations = os
  .route({
    method: 'PATCH',
    path: '/api/jobs/{id}/annotations/',
    tags: ['jobs'],
    summary: 'Update job annotations',
    successDescription: 'Annotations successfully uploaded',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      action: v.picklist(['create', 'delete', 'update']),
      version: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
      tags: v.optional(v.optional(v.array(LabeledImageRequestSchema), [])),
      shapes: v.optional(v.optional(v.array(LabeledShapeRequestSchema), [])),
      tracks: v.optional(v.optional(v.array(LabeledTrackRequestSchema), [])),
      intervals: v.optional(v.optional(v.array(LabeledIntervalRequestSchema), [])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsIdData = os
  .route({
    method: 'GET',
    path: '/api/jobs/{id}/data',
    tags: ['jobs'],
    summary: 'Get data of a job',
    successDescription: 'Data of a specific type',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      index: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      quality: v.optional(v.picklist(['compressed', 'original'])),
      type: v.picklist(['chunk', 'context_image', 'frame']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsIdDataMeta = os
  .route({
    method: 'GET',
    path: '/api/jobs/{id}/data/meta',
    tags: ['jobs'],
    summary: 'Get metainformation for media files in a job',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiJobsIdDataMeta = os
  .route({
    method: 'PATCH',
    path: '/api/jobs/{id}/data/meta',
    tags: ['jobs'],
    summary: 'Update metainformation for media files in a job',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      deleted_frames: v.optional(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJobsIdDatasetExport = os
  .route({
    method: 'POST',
    path: '/api/jobs/{id}/dataset/export',
    tags: ['jobs'],
    summary: 'Initialize process to export resource as a dataset in a specific format',
    description:
      'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
    successStatus: 202,
    successDescription: 'Exporting has been started',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      format: v.string(),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
      save_images: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsIdPreview = os
  .route({
    method: 'GET',
    path: '/api/jobs/{id}/preview',
    tags: ['jobs'],
    summary: 'Get a preview image for a job',
    successDescription: 'Job image preview',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsIdValidationLayout = os
  .route({
    method: 'GET',
    path: '/api/jobs/{id}/validation_layout',
    tags: ['jobs'],
    summary: 'Allows getting current validation configuration',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiJobsIdValidationLayout = os
  .route({
    method: 'PATCH',
    path: '/api/jobs/{id}/validation_layout',
    tags: ['jobs'],
    summary: 'Allows updating current validation configuration',
    description:
      "\nWARNING: this operation is not protected from race conditions.\nIt's up to the user to ensure no parallel calls to this operation happen.\nIt affects image access, including exports with images, backups, chunk downloading etc.\n",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      frame_selection_method: v.optional(
        v.pipe(
          FrameSelectionMethodSchema,
          v.description(
            'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
          ),
        ),
      ),
      honeypot_real_frames: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'The list of frame ids. Applicable only to the "manual" frame selection method\n',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabels = os
  .route({ method: 'GET', path: '/api/labels', tags: ['labels'], summary: 'List labels' })
  .input(
    v.object({
      color: v.optional(v.string()),
      filter: v.optional(v.string()),
      job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.optional(v.string()),
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parent: v.optional(v.string()),
      parent_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(
        v.picklist([
          'any',
          'cuboid',
          'ellipse',
          'mask',
          'points',
          'polygon',
          'polyline',
          'rectangle',
          'skeleton',
          'interval',
          'tag',
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabelsId = os
  .route({
    method: 'GET',
    path: '/api/labels/{id}',
    tags: ['labels'],
    summary: 'Get label details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLabelsId = os
  .route({
    method: 'DELETE',
    path: '/api/labels/{id}',
    tags: ['labels'],
    summary: 'Delete a label',
    description: 'To delete a sublabel, please use the PATCH method of the parent label.',
    successStatus: 204,
    successDescription: 'The label has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiLabelsId = os
  .route({
    method: 'PATCH',
    path: '/api/labels/{id}',
    tags: ['labels'],
    summary: 'Update a label',
    description: 'To modify a sublabel, please use the PATCH method of the parent label.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
      color: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
          ),
        ),
      ),
      attributes: v.optional(
        v.pipe(
          v.optional(v.array(AttributeRequestSchema), []),
          v.description(
            'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
          ),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Delete the label. Only applicable in the PATCH methods of a project or a task.',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      type: v.optional(
        v.pipe(
          LabelTypeSchema,
          v.description(
            'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
          ),
        ),
      ),
      svg: v.optional(v.string()),
      sublabels: v.optional(v.array(SublabelRequestSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLambdaFunctions = os
  .route({
    method: 'GET',
    path: '/api/lambda/functions',
    tags: ['lambda'],
    summary: 'Method returns a list of functions',
    successDescription: 'No response body',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLambdaFunctionsFuncId = os
  .route({
    method: 'GET',
    path: '/api/lambda/functions/{func_id}',
    tags: ['lambda'],
    summary: 'Method returns the information about the function',
    successDescription: 'Information about the function',
  })
  .input(v.object({ func_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLambdaFunctionsFuncId = os
  .route({
    method: 'POST',
    path: '/api/lambda/functions/{func_id}',
    tags: ['lambda'],
    description:
      "Allows to execute a function for immediate computation.\n\nIntended for short-lived executions, useful for interactive calls.\n\nWhen executed for interactive annotation, the job id must be specified\nin the 'job' input field. The task id is not required in this case,\nbut if it is specified, it must match the job task id.\n",
    successDescription: 'Returns function invocation results',
  })
  .input(
    v.object({
      func_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)),
      job: v.optional(v.pipe(v.number(), v.integer())),
      task: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLambdaRequests = os
  .route({
    method: 'GET',
    path: '/api/lambda/requests',
    tags: ['lambda'],
    summary: 'Method returns a list of requests',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLambdaRequests = os
  .route({
    method: 'POST',
    path: '/api/lambda/requests',
    tags: ['lambda'],
    summary: 'Method calls the function',
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      function: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the function to execute'),
      ),
      task: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the task to be annotated'),
      ),
      job: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('The id of the job to be annotated')),
      ),
      max_distance: v.optional(v.pipe(v.number(), v.integer())),
      threshold: v.optional(v.number()),
      cleanup: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether existing annotations should be removed'),
        ),
      ),
      convMaskToPoly: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Deprecated; use conv_mask_to_poly instead'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      conv_mask_to_poly: v.optional(
        v.pipe(v.boolean(), v.description('Convert mask shapes to polygons')),
      ),
      mapping: v.optional(
        v.pipe(
          v.record(v.string(), LabelMappingEntryRequestSchema),
          v.description('Label mapping from the model to the task labels'),
        ),
      ),
      roi: v.optional(
        v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(4)),
          v.description('Region of interest as [xtl, ytl, xbr, ybr]'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLambdaRequestsId = os
  .route({
    method: 'GET',
    path: '/api/lambda/requests/{id}',
    tags: ['lambda'],
    summary: 'Method returns the status of the request',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLambdaRequestsId = os
  .route({
    method: 'DELETE',
    path: '/api/lambda/requests/{id}',
    tags: ['lambda'],
    summary: 'Method cancels the request',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemberships = os
  .route({
    method: 'GET',
    path: '/api/memberships',
    tags: ['memberships'],
    summary: 'List memberships',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      role: v.optional(v.picklist(['worker', 'supervisor', 'maintainer', 'owner'])),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      user: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMembershipsId = os
  .route({
    method: 'GET',
    path: '/api/memberships/{id}',
    tags: ['memberships'],
    summary: 'Get membership details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMembershipsId = os
  .route({
    method: 'DELETE',
    path: '/api/memberships/{id}',
    tags: ['memberships'],
    summary: 'Delete a membership',
    successStatus: 204,
    successDescription: 'The membership has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMembershipsId = os
  .route({
    method: 'PATCH',
    path: '/api/memberships/{id}',
    tags: ['memberships'],
    summary: 'Update a membership',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      role: v.optional(RoleEnumSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizations = os
  .route({
    method: 'GET',
    path: '/api/organizations',
    tags: ['organizations'],
    summary: 'List organizations',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrganizations = os
  .route({
    method: 'POST',
    path: '/api/organizations',
    tags: ['organizations'],
    summary: 'Create an organization',
    successStatus: 201,
  })
  .input(OrganizationWriteRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsId = os
  .route({
    method: 'GET',
    path: '/api/organizations/{id}',
    tags: ['organizations'],
    summary: 'Get organization details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiOrganizationsId = os
  .route({
    method: 'DELETE',
    path: '/api/organizations/{id}',
    tags: ['organizations'],
    summary: 'Delete an organization',
    successStatus: 204,
    successDescription: 'The organization has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiOrganizationsId = os
  .route({
    method: 'PATCH',
    path: '/api/organizations/{id}',
    tags: ['organizations'],
    summary: 'Update an organization',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      slug: v.optional(
        v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(16)),
      ),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      description: v.optional(v.string()),
      contact: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProjects = os
  .route({ method: 'GET', path: '/api/projects', tags: ['projects'], summary: 'List projects' })
  .input(
    v.object({
      assignee: v.optional(v.string()),
      filter: v.optional(v.string()),
      name: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      owner: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      status: v.optional(v.picklist(['annotation', 'validation', 'completed'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProjects = os
  .route({
    method: 'POST',
    path: '/api/projects',
    tags: ['projects'],
    summary: 'Create a project',
    successStatus: 201,
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      labels: v.optional(
        v.pipe(v.optional(v.array(PatchedLabelRequestSchema), []), v.metadata({ writeOnly: true })),
      ),
      owner_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      assignee_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
      target_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
      source_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProjectsId = os
  .route({
    method: 'GET',
    path: '/api/projects/{id}',
    tags: ['projects'],
    summary: 'Get project details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiProjectsId = os
  .route({
    method: 'DELETE',
    path: '/api/projects/{id}',
    tags: ['projects'],
    summary: 'Delete a project',
    successStatus: 204,
    successDescription: 'The project has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiProjectsId = os
  .route({
    method: 'PATCH',
    path: '/api/projects/{id}',
    tags: ['projects'],
    summary: 'Update a project',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
      labels: v.optional(
        v.pipe(v.optional(v.array(PatchedLabelRequestSchema), []), v.metadata({ writeOnly: true })),
      ),
      owner_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      assignee_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
      target_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
      source_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
      organization_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProjectsIdBackupExport = os
  .route({
    method: 'POST',
    path: '/api/projects/{id}/backup/export',
    tags: ['projects'],
    summary: 'Initiate process to backup resource',
    description:
      'The request `POST /api/<projects|tasks>/id/backup/export` will initialize\na background process to backup a resource. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
    successStatus: 202,
    successDescription: 'Creating a backup file has been started',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      lightweight: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProjectsIdDataset = os
  .route({
    method: 'POST',
    path: '/api/projects/{id}/dataset/',
    tags: ['projects'],
    summary: 'Import a dataset into a project',
    description:
      '\nThe request POST /api/projects/id/dataset initiates a background process to import dataset into a project.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
    successStatus: 202,
    successDescription: 'Importing has been started',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      format: v.optional(v.string()),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
      dataset_file: v.file(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProjectsIdDatasetExport = os
  .route({
    method: 'POST',
    path: '/api/projects/{id}/dataset/export',
    tags: ['projects'],
    summary: 'Initialize process to export resource as a dataset in a specific format',
    description:
      'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
    successStatus: 202,
    successDescription: 'Exporting has been started',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      format: v.string(),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
      save_images: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProjectsIdPreview = os
  .route({
    method: 'GET',
    path: '/api/projects/{id}/preview',
    tags: ['projects'],
    summary: 'Get a preview image for a project',
    successDescription: 'Project image preview',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProjectsBackup = os
  .route({
    method: 'POST',
    path: '/api/projects/backup/',
    tags: ['projects'],
    summary: 'Recreate a project from a backup',
    description:
      '\nThe backup import process is as follows:\n\nThe first request POST /api/projects/backup schedules a background job on the server\nin which the process of creating a project from the uploaded backup is carried out.\n\nTo check the status of the import process, use GET /api/requests/rq_id,\nwhere rq_id is the request ID obtained from the response to the previous request.\n\nOnce the import completes successfully, the response will contain the ID\nof the newly created project in the result_id field.\n',
    successStatus: 202,
    successDescription: 'Import of the backup file has started',
  })
  .input(
    v.object({
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      location: v.optional(v.optional(v.picklist(['cloud_storage', 'local']), 'local')),
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_file: v.file(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualityConflicts = os
  .route({
    method: 'GET',
    path: '/api/quality/conflicts',
    tags: ['quality'],
    summary: 'List annotation conflicts in a quality report',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      frame: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      report_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      severity: v.optional(v.literal('error')),
      sort: v.optional(v.string()),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(
        v.picklist([
          'missing_annotation',
          'extra_annotation',
          'mismatching_label',
          'mismatching_direction',
          'mismatching_attributes',
          'mismatching_groups',
          'covered_annotation',
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualityReports = os
  .route({
    method: 'GET',
    path: '/api/quality/reports',
    tags: ['quality'],
    summary: 'Method returns a paginated list of quality reports.',
    description:
      'The "target" parameter is required when the "task_id" or "project_id"\nfilter is used.\n\nThe "parent_id" filter requires the "target" parameter. Valid parent\nreport target to requested target combinations are: task to job,\nproject to task, and project to job.\n\nPlease note that a report can be reused in several parent reports,\nbut the "parent_id" field in responses will include only the first parent report id.\nFiltering project report children with target "job" still returns all the relevant\nnested job reports, even though their response "parent_id" values refer to task reports.\n',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      include_legacy: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parent_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
      target: v.optional(v.picklist(['job', 'project', 'task'])),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiQualityReports = os
  .route({
    method: 'POST',
    path: '/api/quality/reports',
    tags: ['quality'],
    summary: 'Create a quality report',
    description:
      'Deprecation warning: Utilizing this endpoint to check the computation status is no longer possible.\nConsider using common requests API: GET /api/requests/<rq_id>\n',
    successStatus: 201,
  })
  .input(
    v.object({
      rq_id: v.optional(v.string()),
      task_id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ writeOnly: true }))),
      project_id: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ writeOnly: true })),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualityReportsId = os
  .route({
    method: 'GET',
    path: '/api/quality/reports/{id}',
    tags: ['quality'],
    summary: 'Get quality report details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualityReportsIdConfusion = os
  .route({
    method: 'GET',
    path: '/api/quality/reports/{id}/confusion',
    tags: ['quality'],
    summary: 'Download quality report confusion matrices',
    successDescription: 'ZIP archive with per-requirement confusion matrices',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualityReportsIdConfusionMatrix = os
  .route({
    method: 'GET',
    path: '/api/quality/reports/{id}/confusion/matrix',
    tags: ['quality'],
    summary: 'Get a quality report requirement confusion matrix',
    successDescription: 'JSON confusion matrix for the requested quality requirement',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['csv', 'json']), 'json')),
      requirement: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(QualityReportConfusionMatrixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualityReportsIdData = os
  .route({
    method: 'GET',
    path: '/api/quality/reports/{id}/data',
    tags: ['quality'],
    summary: 'Get quality report contents',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.literal('json'), 'json')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualitySettings = os
  .route({
    method: 'GET',
    path: '/api/quality/settings',
    tags: ['quality'],
    summary: 'List quality settings instances',
    description:
      'Please note that child task settings are included by default\nif the "project_id" filter is used.\nIf you want to restrict results only to a specific parent type, use the "parent_type" parameter.\n',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      inherit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parent_type: v.optional(v.picklist(['project', 'task'])),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualitySettingsId = os
  .route({
    method: 'GET',
    path: '/api/quality/settings/{id}',
    tags: ['quality'],
    summary: 'Get quality settings instance details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiQualitySettingsId = os
  .route({
    method: 'PUT',
    path: '/api/quality/settings/{id}',
    tags: ['quality'],
    summary: 'Replace a quality settings instance',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      job_filter: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
          ),
        ),
      ),
      inherit: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
          ),
        ),
      ),
      max_validations_per_job: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
          ),
        ),
      ),
      requirements: v.optional(v.array(QualityRequirementListItemRequestSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiQualitySettingsId = os
  .route({
    method: 'PATCH',
    path: '/api/quality/settings/{id}',
    tags: ['quality'],
    summary: 'Update a quality settings instance',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      job_filter: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
          ),
        ),
      ),
      inherit: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
          ),
        ),
      ),
      max_validations_per_job: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
          ),
        ),
      ),
      requirements: v.optional(v.array(QualityRequirementListItemRequestSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualitySettingsRequirements = os
  .route({
    method: 'GET',
    path: '/api/quality/settings/requirements',
    tags: ['quality'],
    summary: 'List quality requirements',
  })
  .input(
    v.object({
      annotation_type: v.optional(
        v.picklist([
          'tag',
          'rectangle',
          'skeleton',
          'skeleton_keypoint',
          'points',
          'polyline',
          'mask',
          'polygon',
          'ellipse',
        ]),
      ),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      filter: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      settings_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiQualitySettingsRequirements = os
  .route({
    method: 'POST',
    path: '/api/quality/settings/requirements',
    tags: ['quality'],
    summary: 'Create a quality requirement',
    successStatus: 201,
  })
  .input(QualityRequirementRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQualitySettingsRequirementsId = os
  .route({
    method: 'GET',
    path: '/api/quality/settings/requirements/{id}',
    tags: ['quality'],
    summary: 'Get quality requirement details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiQualitySettingsRequirementsId = os
  .route({
    method: 'PUT',
    path: '/api/quality/settings/requirements/{id}',
    tags: ['quality'],
    summary: 'Replace a quality requirement',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      settings_id: v.optional(v.pipe(v.number(), v.integer())),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      sort_order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      filter: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      annotation_type: v.optional(
        v.nullable(v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
      ),
      metric: v.optional(
        v.pipe(
          v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
          v.description(
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
          ),
        ),
      ),
      required_score: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            'Defines the minimal quality requirements in terms of the selected target metric.',
          ),
        ),
      ),
      parent_requirement: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The parent requirement. Child requirements inherit comparison settings from it.',
          ),
        ),
      ),
      similarity_metric: v.optional(
        v.pipe(
          v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
          v.description(
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
          ),
        ),
      ),
      iou_threshold: v.optional(
        v.pipe(
          v.nullable(
            v.union([
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              SimilarityThresholdPolicyRequestSchema,
            ]),
          ),
          v.description(
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          ),
        ),
      ),
      oks_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
          ),
        ),
      ),
      boundary_f_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
          ),
        ),
      ),
      boundary_f_tolerance: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0))),
          v.description(
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
          ),
        ),
      ),
      point_size: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
          ),
        ),
      ),
      point_size_base: v.optional(
        v.pipe(
          v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
          v.description(
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
          ),
        ),
      ),
      line_thickness: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
          ),
        ),
      ),
      match_orientation: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Enables or disables polyline orientation comparison'),
        ),
      ),
      line_orientation_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
          ),
        ),
      ),
      match_groups: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
          ),
        ),
      ),
      group_match_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
          ),
        ),
      ),
      check_covered_annotations: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Check for partially-covered annotations, useful in segmentation tasks\n'),
        ),
      ),
      object_visibility_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
          ),
        ),
      ),
      panoptic_comparison: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Use only the visible part of the masks and polygons in comparisons\n'),
        ),
      ),
      attribute_comparison: v.optional(
        v.pipe(
          v.nullable(AttributeComparisonRequestSchema),
          v.description(
            'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiQualitySettingsRequirementsId = os
  .route({
    method: 'DELETE',
    path: '/api/quality/settings/requirements/{id}',
    tags: ['quality'],
    summary: 'Delete a quality requirement',
    successStatus: 204,
    successDescription: 'Requirement deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiQualitySettingsRequirementsId = os
  .route({
    method: 'PATCH',
    path: '/api/quality/settings/requirements/{id}',
    tags: ['quality'],
    summary: 'Update a quality requirement',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      settings_id: v.optional(v.pipe(v.number(), v.integer())),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      sort_order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      filter: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      annotation_type: v.optional(
        v.nullable(v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
      ),
      metric: v.optional(
        v.pipe(
          v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
          v.description(
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
          ),
        ),
      ),
      required_score: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            'Defines the minimal quality requirements in terms of the selected target metric.',
          ),
        ),
      ),
      parent_requirement: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The parent requirement. Child requirements inherit comparison settings from it.',
          ),
        ),
      ),
      similarity_metric: v.optional(
        v.pipe(
          v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
          v.description(
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
          ),
        ),
      ),
      iou_threshold: v.optional(
        v.pipe(
          v.nullable(
            v.union([
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              SimilarityThresholdPolicyRequestSchema,
            ]),
          ),
          v.description(
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          ),
        ),
      ),
      oks_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
          ),
        ),
      ),
      boundary_f_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
          ),
        ),
      ),
      boundary_f_tolerance: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0))),
          v.description(
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
          ),
        ),
      ),
      point_size: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
          ),
        ),
      ),
      point_size_base: v.optional(
        v.pipe(
          v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
          v.description(
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
          ),
        ),
      ),
      line_thickness: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
          ),
        ),
      ),
      match_orientation: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Enables or disables polyline orientation comparison'),
        ),
      ),
      line_orientation_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
          ),
        ),
      ),
      match_groups: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
          ),
        ),
      ),
      group_match_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
          ),
        ),
      ),
      check_covered_annotations: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Check for partially-covered annotations, useful in segmentation tasks\n'),
        ),
      ),
      object_visibility_threshold: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
          v.description(
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
          ),
        ),
      ),
      panoptic_comparison: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Use only the visible part of the masks and polygons in comparisons\n'),
        ),
      ),
      attribute_comparison: v.optional(
        v.pipe(
          v.nullable(AttributeComparisonRequestSchema),
          v.description(
            'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiQualitySettingsRequirementsBulk = os
  .route({
    method: 'POST',
    path: '/api/quality/settings/requirements/bulk',
    tags: ['quality'],
    summary: 'Create a hierarchy of quality requirements',
    successStatus: 201,
  })
  .input(QualityRequirementBulkCreateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRequests = os
  .route({ method: 'GET', path: '/api/requests', tags: ['requests'], summary: 'List requests' })
  .input(
    v.object({
      action: v.optional(v.string()),
      filter: v.optional(v.string()),
      format: v.optional(v.string()),
      job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
      status: v.optional(v.picklist(['queued', 'started', 'failed', 'finished'])),
      subresource: v.optional(v.string()),
      target: v.optional(v.string()),
      task_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRequestsId = os
  .route({
    method: 'GET',
    path: '/api/requests/{id}',
    tags: ['requests'],
    summary: 'Get request details',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRequestsIdCancel = os
  .route({
    method: 'POST',
    path: '/api/requests/{id}/cancel',
    tags: ['requests'],
    summary: 'Cancel request',
    successDescription: 'The request has been cancelled',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSchema = os
  .route({
    method: 'GET',
    path: '/api/schema/',
    tags: ['schema'],
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
  })
  .input(
    v.object({
      lang: v.optional(
        v.picklist([
          'af',
          'ar',
          'ar-dz',
          'ast',
          'az',
          'be',
          'bg',
          'bn',
          'br',
          'bs',
          'ca',
          'ckb',
          'cs',
          'cy',
          'da',
          'de',
          'dsb',
          'el',
          'en',
          'en-au',
          'en-gb',
          'eo',
          'es',
          'es-ar',
          'es-co',
          'es-mx',
          'es-ni',
          'es-ve',
          'et',
          'eu',
          'fa',
          'fi',
          'fr',
          'fy',
          'ga',
          'gd',
          'gl',
          'he',
          'hi',
          'hr',
          'hsb',
          'hu',
          'hy',
          'ia',
          'id',
          'ig',
          'io',
          'is',
          'it',
          'ja',
          'ka',
          'kab',
          'kk',
          'km',
          'kn',
          'ko',
          'ky',
          'lb',
          'lt',
          'lv',
          'mk',
          'ml',
          'mn',
          'mr',
          'ms',
          'my',
          'nb',
          'ne',
          'nl',
          'nn',
          'os',
          'pa',
          'pl',
          'pt',
          'pt-br',
          'ro',
          'ru',
          'sk',
          'sl',
          'sq',
          'sr',
          'sr-latn',
          'sv',
          'sw',
          'ta',
          'te',
          'tg',
          'th',
          'tk',
          'tr',
          'tt',
          'udm',
          'ug',
          'uk',
          'ur',
          'uz',
          'vi',
          'zh-hans',
          'zh-hant',
        ]),
      ),
      scheme: v.optional(v.picklist(['json', 'yaml'])),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServerAbout = os
  .route({
    method: 'GET',
    path: '/api/server/about',
    tags: ['server'],
    summary: 'Get basic CVAT information',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServerAnnotationFormats = os
  .route({
    method: 'GET',
    path: '/api/server/annotation/formats',
    tags: ['server'],
    summary: 'Get supported annotation formats',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServerPlugins = os
  .route({
    method: 'GET',
    path: '/api/server/plugins',
    tags: ['server'],
    summary: 'Get enabled plugins',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServerShare = os
  .route({
    method: 'GET',
    path: '/api/server/share',
    tags: ['server'],
    summary: 'List files/directories in the mounted share',
  })
  .input(v.object({ directory: v.optional(v.string()), search: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasks = os
  .route({ method: 'GET', path: '/api/tasks', tags: ['tasks'], summary: 'List tasks' })
  .input(
    v.object({
      assignee: v.optional(v.string()),
      dimension: v.optional(v.picklist(['1d', '2d', '3d'])),
      filter: v.optional(v.string()),
      media_type: v.optional(v.picklist(['image', 'point_cloud', 'audio'])),
      mode: v.optional(v.picklist(['annotation', 'interpolation'])),
      name: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      owner: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_name: v.optional(v.string()),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      status: v.optional(v.picklist(['annotation', 'validation', 'completed'])),
      subset: v.optional(v.string()),
      tracker_link: v.optional(v.string()),
      validation_mode: v.optional(v.picklist(['gt', 'gt_pool'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTasks = os
  .route({
    method: 'POST',
    path: '/api/tasks',
    tags: ['tasks'],
    summary: 'Create a task',
    description:
      'The new task will not have any attached images or videos.\nTo attach them, use the /api/tasks/<id>/data endpoint.\n',
    successStatus: 201,
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      owner_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      assignee_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
      overlap: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      ),
      segment_size: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      labels: v.optional(v.array(PatchedLabelRequestSchema)),
      subset: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      target_storage: v.optional(StorageRequestSchema),
      source_storage: v.optional(StorageRequestSchema),
      initial_replicas: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'The number of replica jobs for each annotation job. Configured at task creation',
          ),
        ),
      ),
      consensus_replicas: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
          ),
          v.metadata({ deprecated: true, writeOnly: true }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksId = os
  .route({ method: 'GET', path: '/api/tasks/{id}', tags: ['tasks'], summary: 'Get task details' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTasksId = os
  .route({
    method: 'DELETE',
    path: '/api/tasks/{id}',
    tags: ['tasks'],
    summary: 'Delete a task',
    description: 'All attached jobs, annotations and data will be deleted as well.',
    successStatus: 204,
    successDescription: 'The task has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTasksId = os
  .route({ method: 'PATCH', path: '/api/tasks/{id}', tags: ['tasks'], summary: 'Update a task' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
      project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      owner_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      assignee_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
      labels: v.optional(v.array(PatchedLabelRequestSchema)),
      subset: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      target_storage: v.optional(StorageRequestSchema),
      source_storage: v.optional(StorageRequestSchema),
      organization_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksIdAnnotations = os
  .route({
    method: 'GET',
    path: '/api/tasks/{id}/annotations/',
    tags: ['tasks'],
    summary: 'Get task annotations',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTasksIdAnnotations = os
  .route({
    method: 'POST',
    path: '/api/tasks/{id}/annotations/',
    tags: ['tasks'],
    summary: 'Import annotations into a task',
    description:
      '\nThe request POST /api/tasks/id/annotations initiates a background process to import annotations into a task.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
    successStatus: 201,
    successDescription: 'Uploading has finished',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      format: v.optional(v.string()),
      import_mode: v.optional(v.optional(v.picklist(['append', 'replace']), 'replace')),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
      use_default_location: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      annotation_file: v.file(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTasksIdAnnotations = os
  .route({
    method: 'PUT',
    path: '/api/tasks/{id}/annotations/',
    tags: ['tasks'],
    summary: 'Replace task annotations',
    successDescription: 'Annotations have been replaced',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      version: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
      tags: v.optional(v.optional(v.array(LabeledImageRequestSchema), [])),
      shapes: v.optional(v.optional(v.array(LabeledShapeRequestSchema), [])),
      tracks: v.optional(v.optional(v.array(LabeledTrackRequestSchema), [])),
      intervals: v.optional(v.optional(v.array(LabeledIntervalRequestSchema), [])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTasksIdAnnotations = os
  .route({
    method: 'DELETE',
    path: '/api/tasks/{id}/annotations/',
    tags: ['tasks'],
    summary: 'Delete task annotations',
    successStatus: 204,
    successDescription: 'The annotation has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTasksIdAnnotations = os
  .route({
    method: 'PATCH',
    path: '/api/tasks/{id}/annotations/',
    tags: ['tasks'],
    summary: 'Update task annotations',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      action: v.picklist(['create', 'delete', 'update']),
      version: v.optional(v.optional(v.pipe(v.number(), v.integer()), 0)),
      tags: v.optional(v.optional(v.array(LabeledImageRequestSchema), [])),
      shapes: v.optional(v.optional(v.array(LabeledShapeRequestSchema), [])),
      tracks: v.optional(v.optional(v.array(LabeledTrackRequestSchema), [])),
      intervals: v.optional(v.optional(v.array(LabeledIntervalRequestSchema), [])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTasksIdBackupExport = os
  .route({
    method: 'POST',
    path: '/api/tasks/{id}/backup/export',
    tags: ['tasks'],
    summary: 'Initiate process to backup resource',
    description:
      'The request `POST /api/<projects|tasks>/id/backup/export` will initialize\na background process to backup a resource. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
    successStatus: 202,
    successDescription: 'Creating a backup file has been started',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      lightweight: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksIdData = os
  .route({
    method: 'GET',
    path: '/api/tasks/{id}/data/',
    tags: ['tasks'],
    summary: 'Get data of a task',
    successDescription: 'Data of a specific type',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      quality: v.optional(v.picklist(['compressed', 'original'])),
      type: v.picklist(['chunk', 'context_image', 'frame']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTasksIdData = os
  .route({
    method: 'POST',
    path: '/api/tasks/{id}/data/',
    tags: ['tasks'],
    summary: 'Attach data to a task',
    description:
      "Allows to upload data (images, video, etc.) to a task.\nSupports the TUS open file uploading protocol (https://tus.io/).\n\nSupports the following protocols:\n\n1. A single Data request\n\nand\n\n2.1. An Upload-Start request\n2.2.a. Regular TUS protocol requests (Upload-Length + Chunks)\n2.2.b. Upload-Multiple requests\n2.3. An Upload-Finish request\n\nRequests:\n- Data - POST, no extra headers or 'Upload-Start' + 'Upload-Finish' headers.\n  Contains data in the body.\n- Upload-Start - POST, has an 'Upload-Start' header. No body is expected.\n- Upload-Length - POST, has an 'Upload-Length' header (see the TUS specification)\n- Chunk - HEAD/PATCH (see the TUS specification). Sent to /data/<file id> endpoints.\n- Upload-Finish - POST, has an 'Upload-Finish' header. Can contain data in the body.\n- Upload-Multiple - POST, has an 'Upload-Multiple' header. Contains data in the body.\n\nThe 'Upload-Finish' request allows to specify the uploaded files should be ordered.\nThis may be needed if the files can be sent unordered. To state that the input files\nare sent ordered, pass an empty list of files in the 'upload_file_order' field.\nIf the files are sent unordered, the ordered file list is expected\nin the 'upload_file_order' field. It must be a list of string file paths,\nrelative to the dataset root.\n\nExample:\nfiles = [\n    \"cats/cat_1.jpg\",\n    \"dogs/dog2.jpg\",\n    \"image_3.png\",\n    ...\n]\n\nIndependently of the file declaration field used\n('client_files', 'server_files', etc.), when the 'predefined'\nsorting method is selected, the uploaded files will be ordered according\nto the '.jsonl' manifest file, if it is found in the list of files.\nFor archives (e.g. '.zip'), a manifest file ('*.jsonl') is required when using\nthe 'predefined' file ordering. Such file must be provided next to the archive\nin the list of files. Read more about manifest files here:\nhttps://docs.cvat.ai/docs/manual/advanced/dataset_manifest/\n\nAfter all data is sent, the operation status can be retrieved via\nthe `GET /api/requests/<rq_id>`, where **rq_id** is request ID returned for this request.\n\nOnce data is attached to a task, it cannot be detached or replaced.\n",
    successStatus: 202,
    successDescription: 'Request to attach a data to a task has been accepted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      chunk_size: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
          v.description('Maximum number of frames per chunk'),
        ),
      ),
      image_quality: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description(
            'Image quality to use during annotation, required for image and video-based tasks',
          ),
        ),
      ),
      start_frame: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('First frame index'),
        ),
      ),
      stop_frame: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('Last frame index'),
        ),
      ),
      frame_filter: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description("Frame filter. The only supported syntax is: 'step=N'"),
        ),
      ),
      client_files: v.optional(
        v.pipe(
          v.optional(v.array(v.file()), []),
          v.description(
            '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        ),
      ),
      server_files: v.optional(
        v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
          v.description(
            '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        ),
      ),
      remote_files: v.optional(
        v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
          v.description(
            '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        ),
      ),
      use_zip_chunks: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
          ),
        ),
      ),
      server_files_exclude: v.optional(
        v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
          v.description(
            "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
          ),
        ),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      use_cache: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
          ),
        ),
      ),
      copy_data: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
          ),
        ),
      ),
      storage_method: v.optional(StorageMethodSchema),
      sorting_method: v.optional(SortingMethodSchema),
      filename_pattern: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
          ),
        ),
      ),
      job_file_mapping: v.optional(
        v.pipe(
          v.array(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)))),
          v.description(
            '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      upload_file_order: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          v.description(
            'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
      validation_params: v.optional(v.nullable(ValidationParamsRequestSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksIdDataMeta = os
  .route({
    method: 'GET',
    path: '/api/tasks/{id}/data/meta',
    tags: ['tasks'],
    summary: 'Get metainformation for media files in a task',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTasksIdDataMeta = os
  .route({
    method: 'PATCH',
    path: '/api/tasks/{id}/data/meta',
    tags: ['tasks'],
    summary: 'Update metainformation for media files in a task',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      deleted_frames: v.optional(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      cloud_storage_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTasksIdDatasetExport = os
  .route({
    method: 'POST',
    path: '/api/tasks/{id}/dataset/export',
    tags: ['tasks'],
    summary: 'Initialize process to export resource as a dataset in a specific format',
    description:
      'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
    successStatus: 202,
    successDescription: 'Exporting has been started',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      format: v.string(),
      location: v.optional(v.picklist(['cloud_storage', 'local'])),
      save_images: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksIdPreview = os
  .route({
    method: 'GET',
    path: '/api/tasks/{id}/preview',
    tags: ['tasks'],
    summary: 'Get a preview image for a task',
    successDescription: 'Task image preview',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksIdStatus = os
  .route({
    method: 'GET',
    path: '/api/tasks/{id}/status',
    tags: ['tasks'],
    summary: 'Get the creation status of a task',
    description:
      'This method is deprecated and will be removed in one of the next releases. To check status of task creation, use new common API for managing background operations: GET /api/requests/?action=create&task_id=<task_id>',
    deprecated: true,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksIdValidationLayout = os
  .route({
    method: 'GET',
    path: '/api/tasks/{id}/validation_layout',
    tags: ['tasks'],
    summary: 'Allows getting current validation configuration',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTasksIdValidationLayout = os
  .route({
    method: 'PATCH',
    path: '/api/tasks/{id}/validation_layout',
    tags: ['tasks'],
    summary: 'Allows updating current validation configuration',
    description:
      "\nWARNING: this operation is not protected from race conditions.\nIt's up to the user to ensure no parallel calls to this operation happen.\nIt affects image access, including exports with images, backups, chunk downloading etc.\n",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      disabled_frames: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('The list of frame ids to be excluded from validation\n'),
        ),
      ),
      frame_selection_method: v.optional(
        v.pipe(
          FrameSelectionMethodSchema,
          v.description(
            'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
          ),
        ),
      ),
      honeypot_real_frames: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'The list of frame ids. Applicable only to the "manual" frame selection method\n',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTasksBackup = os
  .route({
    method: 'POST',
    path: '/api/tasks/backup/',
    tags: ['tasks'],
    summary: 'Recreate a task from a backup',
    description:
      '\nThe backup import process is as follows:\n\nThe first request POST /api/tasks/backup creates a background job on the server\nin which the process of a task creating from an uploaded backup is carried out.\n\nTo check the status of the import process, use GET /api/requests/rq_id,\nwhere rq_id is the request ID obtained from the response to the previous request.\n\nOnce the import completes successfully, the response will contain the ID\nof the newly created task in the result_id field.\n',
    successStatus: 202,
    successDescription: 'Import of the backup file has started',
  })
  .input(
    v.object({
      cloud_storage_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      location: v.optional(v.optional(v.picklist(['cloud_storage', 'local']), 'local')),
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      task_file: v.file(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsers = os
  .route({ method: 'GET', path: '/api/users', tags: ['users'], summary: 'List users' })
  .input(
    v.object({
      filter: v.optional(v.string()),
      first_name: v.optional(v.string()),
      is_active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_name: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersId = os
  .route({ method: 'GET', path: '/api/users/{id}', tags: ['users'], summary: 'Get user details' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersId = os
  .route({
    method: 'DELETE',
    path: '/api/users/{id}',
    tags: ['users'],
    summary: 'Delete a user',
    successStatus: 204,
    successDescription: 'The user has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersId = os
  .route({ method: 'PATCH', path: '/api/users/{id}', tags: ['users'], summary: 'Update a user' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
          v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
        ),
      ),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      groups: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      is_staff: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Designates whether the user can log into this admin site.'),
        ),
      ),
      is_superuser: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Designates that this user has all permissions without explicitly assigning them.',
          ),
        ),
      ),
      is_active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          ),
        ),
      ),
      cvat_usage_reason: v.optional(
        v.pipe(
          v.union([CvatUsageReasonEnumSchema, BlankEnumSchema]),
          v.description(
            'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
          ),
        ),
      ),
      primary_role: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('A predefined role code or custom role text.'),
        ),
      ),
      planned_activities: v.optional(
        v.pipe(
          v.pipe(v.array(PlannedActivitiesEnumSchema), v.maxLength(6)),
          v.description('Predefined activity codes selected by the user.'),
        ),
      ),
      data_types: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            v.maxLength(6),
          ),
          v.description('Predefined data type codes and optionally one custom value.'),
        ),
      ),
      discovery_source: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('A predefined discovery source code or custom text.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersSelf = os
  .route({
    method: 'GET',
    path: '/api/users/self',
    tags: ['users'],
    summary: 'Get details of the current user',
    description: 'Method returns an instance of a user who is currently authenticated',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebhooks = os
  .route({ method: 'GET', path: '/api/webhooks', tags: ['webhooks'], summary: 'List webhooks' })
  .input(
    v.object({
      filter: v.optional(v.string()),
      org: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      org_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      owner: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      sort: v.optional(v.string()),
      target_url: v.optional(v.string()),
      type: v.optional(v.picklist(['organization', 'project', 'server'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebhooks = os
  .route({
    method: 'POST',
    path: '/api/webhooks',
    tags: ['webhooks'],
    summary: 'Create a webhook',
    successStatus: 201,
  })
  .input(
    v.object({
      org: v.optional(v.string()),
      org_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      target_url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(8192)),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
      type: WebhookTypeSchema,
      content_type: v.optional(WebhookContentTypeSchema),
      secret: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      is_active: v.optional(v.boolean()),
      enable_ssl: v.optional(v.boolean()),
      project_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      events: v.pipe(v.array(EventsEnumSchema), v.metadata({ writeOnly: true })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebhooksId = os
  .route({
    method: 'GET',
    path: '/api/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Get webhook details',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiWebhooksId = os
  .route({
    method: 'PUT',
    path: '/api/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Replace a webhook',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      target_url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(8192)),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
      type: WebhookTypeSchema,
      content_type: v.optional(WebhookContentTypeSchema),
      secret: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      is_active: v.optional(v.boolean()),
      enable_ssl: v.optional(v.boolean()),
      project_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
      ),
      events: v.pipe(v.array(EventsEnumSchema), v.metadata({ writeOnly: true })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/api/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Delete a webhook',
    successStatus: 204,
    successDescription: 'The webhook has been deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiWebhooksId = os
  .route({
    method: 'PATCH',
    path: '/api/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Update a webhook',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      target_url: v.optional(
        v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(8192)),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
      content_type: v.optional(WebhookContentTypeSchema),
      secret: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      is_active: v.optional(v.boolean()),
      enable_ssl: v.optional(v.boolean()),
      events: v.optional(v.pipe(v.array(EventsEnumSchema), v.metadata({ writeOnly: true }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebhooksIdDeliveries = os
  .route({
    method: 'GET',
    path: '/api/webhooks/{id}/deliveries',
    tags: ['webhooks'],
    summary: 'List deliveries for a webhook',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebhooksIdDeliveriesDeliveryId = os
  .route({
    method: 'GET',
    path: '/api/webhooks/{id}/deliveries/{delivery_id}',
    tags: ['webhooks'],
    summary: 'Get details of a webhook delivery',
  })
  .input(
    v.object({
      delivery_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebhooksIdDeliveriesDeliveryIdRedelivery = os
  .route({
    method: 'POST',
    path: '/api/webhooks/{id}/deliveries/{delivery_id}/redelivery',
    tags: ['webhooks'],
    summary: 'Redeliver a webhook delivery',
    successDescription: 'No response body',
  })
  .input(
    v.object({
      delivery_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebhooksIdPing = os
  .route({
    method: 'POST',
    path: '/api/webhooks/{id}/ping',
    tags: ['webhooks'],
    summary: 'Send a ping webhook',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebhooksEvents = os
  .route({
    method: 'GET',
    path: '/api/webhooks/events',
    tags: ['webhooks'],
    summary: 'List available webhook events',
  })
  .input(
    v.object({
      type: v.optional(v.optional(v.picklist(['all', 'organization', 'project', 'server']), 'all')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
