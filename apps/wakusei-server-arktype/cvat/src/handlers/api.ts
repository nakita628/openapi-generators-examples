import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ uuid: type('string.uuid') }))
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
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthAccessTokens = os
  .route({ method: 'GET', path: '/api/auth/access_tokens', tags: ['auth'], summary: 'List tokens' })
  .input(
    type({
      'filter?': type('string'),
      'name?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'read_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'sort?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe("A free-form name for the token. Doesn't have to be unique"),
      'expiry_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
        ),
      'read_only?': type('boolean'),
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
    type({
      'credentials_type?': type(
        "'KEY_SECRET_KEY_PAIR' | 'ACCOUNT_NAME_TOKEN_PAIR' | 'KEY_FILE_PATH' | 'ANONYMOUS_ACCESS' | 'CONNECTION_STRING'",
      ),
      'filter?': type('string'),
      'name?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'owner?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider_type?': type("'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'"),
      'resource?': type('string'),
      'search?': type('string'),
      'sort?': type('string'),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      provider_type: ProviderTypeEnumSchema,
      resource: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
      display_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'owner?': BasicUserRequestSchema,
      credentials_type: CredentialsTypeEnumSchema,
      'session_token?': type('string').narrow(
        (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
      ),
      'account_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
      ),
      'key?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'secret_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'connection_string?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'key_file?': type('File'),
      'specific_attributes?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'description?': type('string'),
      'manifests?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      ).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider_type?': ProviderTypeEnumSchema,
      'resource?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
      'display_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'owner?': BasicUserRequestSchema,
      'credentials_type?': CredentialsTypeEnumSchema,
      'session_token?': type('string').narrow(
        (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
      ),
      'account_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
      ),
      'key?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'secret_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'connection_string?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'key_file?': type('File'),
      'specific_attributes?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'description?': type('string'),
      'manifests?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      ).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'manifest_path?': type('string'),
      'next_token?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'prefix?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiComments = os
  .route({ method: 'GET', path: '/api/comments', tags: ['comments'], summary: 'List comments' })
  .input(
    type({
      'filter?': type('string'),
      'frame_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'issue_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'owner?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      issue: type('number.integer'),
      'message?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'message?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
    type({
      'filter?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'iou_threshold?': type('number >= 0 & number <= 1').describe(
        'Pairwise annotation matching IoU threshold',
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
    type({
      'action?': type("'download'"),
      'filename?': type('string'),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query_id?': type('string'),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'events?': type(EventRequestSchema).array(),
      'previous_event?': type(EventRequestSchema).or('null'),
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'location?': type("'cloud_storage' | 'local'"),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrowth = os
  .route({ method: 'GET', path: '/api/growth', tags: ['growth'], summary: 'List growth data' })
  .input(
    type({
      'filter?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrowthId = os
  .route({ method: 'GET', path: '/api/growth/{id}', tags: ['growth'], summary: 'Get growth data' })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiGrowthId = os
  .route({
    method: 'PATCH',
    path: '/api/growth/{id}',
    tags: ['growth'],
    summary: 'Update growth data',
  })
  .input(
    type({
      id: type('string'),
      'github_prompt_shown?': type('boolean'),
      'github_prompt_support_clicked?': type('boolean'),
      'promotion_notifications_allowed?': type('boolean'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task_id?': type('number.integer | null'),
      'project_id?': type('number.integer | null'),
      'markdown?': type('string'),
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
    type({
      'accepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'owner?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
      'user_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      role: RoleEnumSchema,
      email: type('string.email').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ key: type('string') }))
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
  .input(type({ key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvitationsKeyAccept = os
  .route({
    method: 'POST',
    path: '/api/invitations/{key}/accept',
    tags: ['invitations'],
    summary: 'Accept an invitation',
    successDescription: 'The invitation is accepted',
  })
  .input(type({ key: type('string') }))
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
  .input(type({ key: type('string') }))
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
  .input(type({ key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIssues = os
  .route({ method: 'GET', path: '/api/issues', tags: ['issues'], summary: 'List issues' })
  .input(
    type({
      'assignee?': type('string'),
      'filter?': type('string'),
      'frame_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'owner?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'sort?': type('string'),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      frame: type('number.integer >= 0 & number.integer <= 2147483647'),
      position: type('number[]'),
      job: type('number.integer'),
      'assignee?': type('number.integer | null'),
      message: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'resolved?': type('boolean'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'position?': type('number[]'),
      'assignee?': type('number.integer | null'),
      'resolved?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobs = os
  .route({ method: 'GET', path: '/api/jobs', tags: ['jobs'], summary: 'List jobs' })
  .input(
    type({
      'assignee?': type('string'),
      'dimension?': type("'1d' | '2d' | '3d'"),
      'filter?': type('string'),
      'media_type?': type("'image' | 'point_cloud' | 'audio'"),
      'mode?': type("'annotation' | 'interpolation'"),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent_job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_name?': type('string'),
      'search?': type('string'),
      'sort?': type('string'),
      'stage?': type("'annotation' | 'validation' | 'acceptance'"),
      'state?': type("'new' | 'in progress' | 'completed' | 'rejected'"),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task_name?': type('string'),
      'type?': type("'annotation' | 'ground_truth' | 'replica'"),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiJobsId = os
  .route({ method: 'PATCH', path: '/api/jobs/{id}', tags: ['jobs'], summary: 'Update a job' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'assignee?': type('number.integer | null'),
      'stage?': JobStageSchema,
      'state?': OperationStatusSchema,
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'action?': type('string'),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'format?': type('string'),
      'location?': type("'cloud_storage' | 'local'"),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'format?': type('string'),
      'import_mode?': type("'append' | 'replace'"),
      'location?': type("'cloud_storage' | 'local'"),
      'use_default_location?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      annotation_file: type('File'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'version?': type('number.integer'),
      'tags?': type(LabeledImageRequestSchema).array(),
      'shapes?': type(LabeledShapeRequestSchema).array(),
      'tracks?': type(LabeledTrackRequestSchema).array(),
      'intervals?': type(LabeledIntervalRequestSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      action: type("'create' | 'delete' | 'update'"),
      'version?': type('number.integer'),
      'tags?': type(LabeledImageRequestSchema).array(),
      'shapes?': type(LabeledShapeRequestSchema).array(),
      'tracks?': type(LabeledTrackRequestSchema).array(),
      'intervals?': type(LabeledIntervalRequestSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'quality?': type("'compressed' | 'original'"),
      type: type("'chunk' | 'context_image' | 'frame'"),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deleted_frames?': type('number.integer >= 0[]'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      format: type('string'),
      'location?': type("'cloud_storage' | 'local'"),
      'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'frame_selection_method?': FrameSelectionMethodSchema.describe(
        'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
      ),
      'honeypot_real_frames?': type('number.integer >= 0[]').describe(
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabels = os
  .route({ method: 'GET', path: '/api/labels', tags: ['labels'], summary: 'List labels' })
  .input(
    type({
      'color?': type('string'),
      'filter?': type('string'),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent?': type('string'),
      'parent_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type(
        "'any' | 'cuboid' | 'ellipse' | 'mask' | 'points' | 'polygon' | 'polyline' | 'rectangle' | 'skeleton' | 'interval' | 'tag'",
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'color?': type('string').describe(
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      ),
      'attributes?': type(AttributeRequestSchema)
        .array()
        .describe(
          'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
        ),
      'deleted?': type('boolean').describe(
        'Delete the label. Only applicable in the PATCH methods of a project or a task.',
      ),
      'type?': LabelTypeSchema.describe(
        'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
      ),
      'svg?': type('string'),
      'sublabels?': type(SublabelRequestSchema).array(),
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
  .input(type({ func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) }))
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
    type({
      func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/),
      'job?': type('number.integer'),
      'task?': type('number.integer'),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      function: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The name of the function to execute'),
      task: type('number.integer').describe('The id of the task to be annotated'),
      'job?': type('number.integer').describe('The id of the job to be annotated'),
      'max_distance?': type('number.integer'),
      'threshold?': type('number'),
      'cleanup?': type('boolean').describe('Whether existing annotations should be removed'),
      'convMaskToPoly?': type('boolean').describe('Deprecated; use conv_mask_to_poly instead'),
      'conv_mask_to_poly?': type('boolean').describe('Convert mask shapes to polygons'),
      'mapping?': type({ '[string]': LabelMappingEntryRequestSchema }).describe(
        'Label mapping from the model to the task labels',
      ),
      'roi?': type('number.integer[]')
        .and(type('unknown[] == 4'))
        .describe('Region of interest as [xtl, ytl, xbr, ybr]'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemberships = os
  .route({
    method: 'GET',
    path: '/api/memberships',
    tags: ['memberships'],
    summary: 'List memberships',
  })
  .input(
    type({
      'filter?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'role?': type("'worker' | 'supervisor' | 'maintainer' | 'owner'"),
      'search?': type('string'),
      'sort?': type('string'),
      'user?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'role?': RoleEnumSchema,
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
    type({
      'filter?': type('string'),
      'name?': type('string'),
      'owner?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'slug?': type('string'),
      'sort?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'slug?': type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'description?': type('string'),
      'contact?': type('unknown'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProjects = os
  .route({ method: 'GET', path: '/api/projects', tags: ['projects'], summary: 'List projects' })
  .input(
    type({
      'assignee?': type('string'),
      'filter?': type('string'),
      'name?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'owner?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
      'status?': type("'annotation' | 'validation' | 'completed'"),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'labels?': type(PatchedLabelRequestSchema).array(),
      'owner_id?': type('number.integer | null'),
      'assignee_id?': type('number.integer | null'),
      'bug_tracker?': type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
      'target_storage?': StorageRequestSchema,
      'source_storage?': StorageRequestSchema,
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'labels?': type(PatchedLabelRequestSchema).array(),
      'owner_id?': type('number.integer | null'),
      'assignee_id?': type('number.integer | null'),
      'bug_tracker?': type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
      'target_storage?': StorageRequestSchema,
      'source_storage?': StorageRequestSchema,
      'organization_id?': type('number.integer | null'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'lightweight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'location?': type("'cloud_storage' | 'local'"),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'format?': type('string'),
      'location?': type("'cloud_storage' | 'local'"),
      dataset_file: type('File'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      format: type('string'),
      'location?': type("'cloud_storage' | 'local'"),
      'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'location?': type("'cloud_storage' | 'local'"),
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      project_file: type('File'),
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
    type({
      'filter?': type('string'),
      'frame?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'report_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'severity?': type("'error'"),
      'sort?': type('string'),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type(
        "'missing_annotation' | 'extra_annotation' | 'mismatching_label' | 'mismatching_direction' | 'mismatching_attributes' | 'mismatching_groups' | 'covered_annotation'",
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
    type({
      'filter?': type('string'),
      'include_legacy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'target?': type("'job' | 'project' | 'task'"),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'rq_id?': type('string'),
      'task_id?': type('number.integer'),
      'project_id?': type('number.integer'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'csv' | 'json'"),
      requirement: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json'"),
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
    type({
      'filter?': type('string'),
      'inherit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent_type?': type("'project' | 'task'"),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'job_filter?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
        ),
      'inherit?': type('boolean').describe(
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
      ),
      'max_validations_per_job?': type(
        'number.integer >= 0 & number.integer <= 2147483647',
      ).describe(
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
      ),
      'requirements?': type(QualityRequirementListItemRequestSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'job_filter?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
        ),
      'inherit?': type('boolean').describe(
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
      ),
      'max_validations_per_job?': type(
        'number.integer >= 0 & number.integer <= 2147483647',
      ).describe(
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
      ),
      'requirements?': type(QualityRequirementListItemRequestSchema).array(),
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
    type({
      'annotation_type?': type(
        "'tag' | 'rectangle' | 'skeleton' | 'skeleton_keypoint' | 'points' | 'polyline' | 'mask' | 'polygon' | 'ellipse'",
      ),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'settings_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'settings_id?': type('number.integer'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'sort_order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': type('string'),
      'enabled?': type('boolean'),
      'annotation_type?': type(
        type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
      ).or('null'),
      'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
        .or('null')
        .describe(
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        ),
      'required_score?': type('number >= 0 & number <= 1 | null').describe(
        'Defines the minimal quality requirements in terms of the selected target metric.',
      ),
      'parent_requirement?': type('number.integer | null').describe(
        'The parent requirement. Child requirements inherit comparison settings from it.',
      ),
      'similarity_metric?': type(
        type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
      )
        .or('null')
        .describe(
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        ),
      'iou_threshold?': type(
        type('number >= 0 & number <= 1').or(SimilarityThresholdPolicyRequestSchema),
      )
        .or('null')
        .describe(
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
        ),
      'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      ),
      'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      ),
      'boundary_f_tolerance?': type('number >= 0 | null').describe(
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      ),
      'point_size?': type('number >= 0 & number <= 1 | null').describe(
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      ),
      'point_size_base?': type(
        type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
      )
        .or('null')
        .describe(
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        ),
      'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      ),
      'match_orientation?': type('boolean | null').describe(
        'Enables or disables polyline orientation comparison',
      ),
      'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      ),
      'match_groups?': type('boolean | null').describe(
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      ),
      'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      ),
      'check_covered_annotations?': type('boolean | null').describe(
        'Check for partially-covered annotations, useful in segmentation tasks\n',
      ),
      'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      ),
      'panoptic_comparison?': type('boolean | null').describe(
        'Use only the visible part of the masks and polygons in comparisons\n',
      ),
      'attribute_comparison?': type(AttributeComparisonRequestSchema)
        .or('null')
        .describe(
          'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'settings_id?': type('number.integer'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'sort_order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': type('string'),
      'enabled?': type('boolean'),
      'annotation_type?': type(
        type(type(AnnotationTypeEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
      ).or('null'),
      'metric?': type(type(QualityTargetMetricSchema).or(NullEnumSchema))
        .or('null')
        .describe(
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        ),
      'required_score?': type('number >= 0 & number <= 1 | null').describe(
        'Defines the minimal quality requirements in terms of the selected target metric.',
      ),
      'parent_requirement?': type('number.integer | null').describe(
        'The parent requirement. Child requirements inherit comparison settings from it.',
      ),
      'similarity_metric?': type(
        type(type(SimilarityMetricEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
      )
        .or('null')
        .describe(
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        ),
      'iou_threshold?': type(
        type('number >= 0 & number <= 1').or(SimilarityThresholdPolicyRequestSchema),
      )
        .or('null')
        .describe(
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
        ),
      'oks_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      ),
      'boundary_f_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      ),
      'boundary_f_tolerance?': type('number >= 0 | null').describe(
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      ),
      'point_size?': type('number >= 0 & number <= 1 | null').describe(
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      ),
      'point_size_base?': type(
        type(type(QualityPointSizeBaseSchema).or(BlankEnumSchema)).or(NullEnumSchema),
      )
        .or('null')
        .describe(
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        ),
      'line_thickness?': type('number >= 0 & number <= 1 | null').describe(
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      ),
      'match_orientation?': type('boolean | null').describe(
        'Enables or disables polyline orientation comparison',
      ),
      'line_orientation_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      ),
      'match_groups?': type('boolean | null').describe(
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      ),
      'group_match_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      ),
      'check_covered_annotations?': type('boolean | null').describe(
        'Check for partially-covered annotations, useful in segmentation tasks\n',
      ),
      'object_visibility_threshold?': type('number >= 0 & number <= 1 | null').describe(
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      ),
      'panoptic_comparison?': type('boolean | null').describe(
        'Use only the visible part of the masks and polygons in comparisons\n',
      ),
      'attribute_comparison?': type(AttributeComparisonRequestSchema)
        .or('null')
        .describe(
          'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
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
    type({
      'action?': type('string'),
      'filter?': type('string'),
      'format?': type('string'),
      'job_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'status?': type("'queued' | 'started' | 'failed' | 'finished'"),
      'subresource?': type('string'),
      'target?': type('string'),
      'task_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRequestsIdCancel = os
  .route({
    method: 'POST',
    path: '/api/requests/{id}/cancel',
    tags: ['requests'],
    summary: 'Cancel request',
    successDescription: 'The request has been cancelled',
  })
  .input(type({ id: type('string') }))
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
    type({
      'lang?': type.enumerated(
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
      ),
      'scheme?': type("'json' | 'yaml'"),
    }),
  )
  .output(type({}))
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
  .input(type({ 'directory?': type('string'), 'search?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasks = os
  .route({ method: 'GET', path: '/api/tasks', tags: ['tasks'], summary: 'List tasks' })
  .input(
    type({
      'assignee?': type('string'),
      'dimension?': type("'1d' | '2d' | '3d'"),
      'filter?': type('string'),
      'media_type?': type("'image' | 'point_cloud' | 'audio'"),
      'mode?': type("'annotation' | 'interpolation'"),
      'name?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'owner?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_name?': type('string'),
      'search?': type('string'),
      'sort?': type('string'),
      'status?': type("'annotation' | 'validation' | 'completed'"),
      'subset?': type('string'),
      'tracker_link?': type('string'),
      'validation_mode?': type("'gt' | 'gt_pool'"),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'project_id?': type('number.integer | null'),
      'owner_id?': type('number.integer | null'),
      'assignee_id?': type('number.integer | null'),
      'bug_tracker?': type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
      'overlap?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'segment_size?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'labels?': type(PatchedLabelRequestSchema).array(),
      'subset?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'target_storage?': StorageRequestSchema,
      'source_storage?': StorageRequestSchema,
      'initial_replicas?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'The number of replica jobs for each annotation job. Configured at task creation',
      ),
      'consensus_replicas?': type('number.integer >= 0').describe(
        "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksId = os
  .route({ method: 'GET', path: '/api/tasks/{id}', tags: ['tasks'], summary: 'Get task details' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTasksId = os
  .route({ method: 'PATCH', path: '/api/tasks/{id}', tags: ['tasks'], summary: 'Update a task' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'project_id?': type('number.integer | null'),
      'owner_id?': type('number.integer | null'),
      'assignee_id?': type('number.integer | null'),
      'bug_tracker?': type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
      'labels?': type(PatchedLabelRequestSchema).array(),
      'subset?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'target_storage?': StorageRequestSchema,
      'source_storage?': StorageRequestSchema,
      'organization_id?': type('number.integer | null'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'format?': type('string'),
      'import_mode?': type("'append' | 'replace'"),
      'location?': type("'cloud_storage' | 'local'"),
      'use_default_location?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      annotation_file: type('File'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'version?': type('number.integer'),
      'tags?': type(LabeledImageRequestSchema).array(),
      'shapes?': type(LabeledShapeRequestSchema).array(),
      'tracks?': type(LabeledTrackRequestSchema).array(),
      'intervals?': type(LabeledIntervalRequestSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      action: type("'create' | 'delete' | 'update'"),
      'version?': type('number.integer'),
      'tags?': type(LabeledImageRequestSchema).array(),
      'shapes?': type(LabeledShapeRequestSchema).array(),
      'tracks?': type(LabeledTrackRequestSchema).array(),
      'intervals?': type(LabeledIntervalRequestSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'lightweight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'location?': type("'cloud_storage' | 'local'"),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'quality?': type("'compressed' | 'original'"),
      type: type("'chunk' | 'context_image' | 'frame'"),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'chunk_size?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
        'Maximum number of frames per chunk',
      ),
      'image_quality?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Image quality to use during annotation, required for image and video-based tasks',
      ),
      'start_frame?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'First frame index',
      ),
      'stop_frame?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'Last frame index',
      ),
      'frame_filter?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("Frame filter. The only supported syntax is: 'step=N'"),
      'client_files?': type('File[]').describe(
        '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
      ),
      'server_files?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      )
        .array()
        .describe(
          '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
      'remote_files?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      )
        .array()
        .describe(
          '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        ),
      'use_zip_chunks?': type('boolean').describe(
        'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
      ),
      'server_files_exclude?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      )
        .array()
        .describe(
          "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
        ),
      'cloud_storage_id?': type('number.integer | null').describe(
        'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
      ),
      'use_cache?': type('boolean').describe(
        'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
      ),
      'copy_data?': type('boolean').describe(
        'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
      ),
      'storage_method?': StorageMethodSchema,
      'sorting_method?': SortingMethodSchema,
      'filename_pattern?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
        ),
      'job_file_mapping?': type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        ).array(),
      )
        .array()
        .describe(
          '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
        ),
      'upload_file_order?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      )
        .array()
        .describe(
          'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
        ),
      'validation_params?': type(ValidationParamsRequestSchema).or('null'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deleted_frames?': type('number.integer >= 0[]'),
      'cloud_storage_id?': type('number.integer | null'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      format: type('string'),
      'location?': type("'cloud_storage' | 'local'"),
      'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'disabled_frames?': type('number.integer >= 0[]').describe(
        'The list of frame ids to be excluded from validation\n',
      ),
      'frame_selection_method?': FrameSelectionMethodSchema.describe(
        'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
      ),
      'honeypot_real_frames?': type('number.integer >= 0[]').describe(
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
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
    type({
      'cloud_storage_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'location?': type("'cloud_storage' | 'local'"),
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      task_file: type('File'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsers = os
  .route({ method: 'GET', path: '/api/users', tags: ['users'], summary: 'List users' })
  .input(
    type({
      'filter?': type('string'),
      'first_name?': type('string'),
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_name?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
      'username?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersId = os
  .route({ method: 'GET', path: '/api/users/{id}', tags: ['users'], summary: 'Get user details' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersId = os
  .route({ method: 'PATCH', path: '/api/users/{id}', tags: ['users'], summary: 'Update a user' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'username?': type('string')
        .and(/^[\w.@+-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
        .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
      'first_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
      'last_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'groups?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'is_staff?': type('boolean').describe(
        'Designates whether the user can log into this admin site.',
      ),
      'is_superuser?': type('boolean').describe(
        'Designates that this user has all permissions without explicitly assigning them.',
      ),
      'is_active?': type('boolean').describe(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
      'cvat_usage_reason?': type(CvatUsageReasonEnumSchema)
        .or(BlankEnumSchema)
        .describe(
          'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
        ),
      'primary_role?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A predefined role code or custom role text.'),
      'planned_activities?': type(type(PlannedActivitiesEnumSchema).array())
        .and(type('unknown[] <= 6'))
        .describe('Predefined activity codes selected by the user.'),
      'data_types?': type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).array(),
      )
        .and(type('unknown[] <= 6'))
        .describe('Predefined data type codes and optionally one custom value.'),
      'discovery_source?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A predefined discovery source code or custom text.'),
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
    type({
      'filter?': type('string'),
      'org?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'org_id?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      ),
      'owner?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'project_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'sort?': type('string'),
      'target_url?': type('string'),
      'type?': type("'organization' | 'project' | 'server'"),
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
    type({
      'org?': type('string'),
      'org_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      target_url: type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      type: WebhookTypeSchema,
      'content_type?': WebhookContentTypeSchema,
      'secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'is_active?': type('boolean'),
      'enable_ssl?': type('boolean'),
      'project_id?': type('number.integer | null'),
      events: type(EventsEnumSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      target_url: type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      type: WebhookTypeSchema,
      'content_type?': WebhookContentTypeSchema,
      'secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'is_active?': type('boolean'),
      'enable_ssl?': type('boolean'),
      'project_id?': type('number.integer | null'),
      events: type(EventsEnumSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'target_url?': type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'content_type?': WebhookContentTypeSchema,
      'secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'is_active?': type('boolean'),
      'enable_ssl?': type('boolean'),
      'events?': type(EventsEnumSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      delivery_id: type('string').and(/^\d+$/),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      delivery_id: type('string').and(/^\d+$/),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ 'type?': type("'all' | 'organization' | 'project' | 'server'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
