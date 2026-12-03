import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ uuid: z.uuid() }))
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
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthAccessTokens = os
  .route({ method: 'GET', path: '/api/auth/access_tokens', tags: ['auth'], summary: 'List tokens' })
  .input(
    z.object({
      filter: z.string().exactOptional(),
      name: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      read_only: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z
        .string()
        .min(1)
        .max(50)
        .meta({ description: "A free-form name for the token. Doesn't have to be unique" })
        .exactOptional(),
      expiry_date: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
        })
        .exactOptional(),
      read_only: z.boolean().exactOptional(),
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
    z.object({
      credentials_type: z
        .enum([
          'KEY_SECRET_KEY_PAIR',
          'ACCOUNT_NAME_TOKEN_PAIR',
          'KEY_FILE_PATH',
          'ANONYMOUS_ACCESS',
          'CONNECTION_STRING',
        ])
        .exactOptional(),
      filter: z.string().exactOptional(),
      name: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      owner: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider_type: z
        .enum(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE'])
        .exactOptional(),
      resource: z.string().exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider_type: ProviderTypeEnumSchema,
      resource: z.string().min(1).max(222),
      display_name: z.string().min(1).max(63),
      owner: BasicUserRequestSchema.exactOptional(),
      credentials_type: CredentialsTypeEnumSchema,
      session_token: z.string().max(440).exactOptional(),
      account_name: z.string().max(24).exactOptional(),
      key: z.string().max(40).exactOptional(),
      secret_key: z.string().max(64).exactOptional(),
      connection_string: z.string().max(1024).exactOptional(),
      key_file: z.file().exactOptional(),
      specific_attributes: z.string().max(1024).exactOptional(),
      description: z.string().exactOptional(),
      manifests: z.array(z.string().min(1).max(1024)).default([]).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      provider_type: ProviderTypeEnumSchema.exactOptional(),
      resource: z.string().min(1).max(222).exactOptional(),
      display_name: z.string().min(1).max(63).exactOptional(),
      owner: BasicUserRequestSchema.exactOptional(),
      credentials_type: CredentialsTypeEnumSchema.exactOptional(),
      session_token: z.string().max(440).exactOptional(),
      account_name: z.string().max(24).exactOptional(),
      key: z.string().max(40).exactOptional(),
      secret_key: z.string().max(64).exactOptional(),
      connection_string: z.string().max(1024).exactOptional(),
      key_file: z.file().exactOptional(),
      specific_attributes: z.string().max(1024).exactOptional(),
      description: z.string().exactOptional(),
      manifests: z.array(z.string().min(1).max(1024)).default([]).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      manifest_path: z.string().exactOptional(),
      next_token: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      prefix: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiComments = os
  .route({ method: 'GET', path: '/api/comments', tags: ['comments'], summary: 'List comments' })
  .input(
    z.object({
      filter: z.string().exactOptional(),
      frame_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      issue_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      owner: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      issue: z.int(),
      message: z.string().min(1).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      message: z.string().min(1).exactOptional(),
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
    z.object({
      filter: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      iou_threshold: z
        .number()
        .min(0)
        .max(1)
        .meta({ description: 'Pairwise annotation matching IoU threshold' })
        .exactOptional(),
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
    z.object({
      action: z.literal('download').exactOptional(),
      filename: z.string().exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      query_id: z.string().exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      events: z.array(EventRequestSchema).default([]).exactOptional(),
      previous_event: EventRequestSchema.nullable().meta({ writeOnly: true }).exactOptional(),
      timestamp: z.iso.datetime({ offset: true }),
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
    z.object({
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrowth = os
  .route({ method: 'GET', path: '/api/growth', tags: ['growth'], summary: 'List growth data' })
  .input(
    z.object({
      filter: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGrowthId = os
  .route({ method: 'GET', path: '/api/growth/{id}', tags: ['growth'], summary: 'Get growth data' })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiGrowthId = os
  .route({
    method: 'PATCH',
    path: '/api/growth/{id}',
    tags: ['growth'],
    summary: 'Update growth data',
  })
  .input(
    z.object({
      id: z.string(),
      github_prompt_shown: z.boolean().exactOptional(),
      github_prompt_support_clicked: z.boolean().exactOptional(),
      promotion_notifications_allowed: z.boolean().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      task_id: z.int().nullable().exactOptional(),
      project_id: z.int().nullable().exactOptional(),
      markdown: z.string().exactOptional(),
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
    z.object({
      accepted: z.stringbool().exactOptional(),
      filter: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      owner: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      role: RoleEnumSchema,
      email: z.email().min(1),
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
  .input(z.object({ key: z.string() }))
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
  .input(z.object({ key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInvitationsKeyAccept = os
  .route({
    method: 'POST',
    path: '/api/invitations/{key}/accept',
    tags: ['invitations'],
    summary: 'Accept an invitation',
    successDescription: 'The invitation is accepted',
  })
  .input(z.object({ key: z.string() }))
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
  .input(z.object({ key: z.string() }))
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
  .input(z.object({ key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIssues = os
  .route({ method: 'GET', path: '/api/issues', tags: ['issues'], summary: 'List issues' })
  .input(
    z.object({
      assignee: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      frame_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      owner: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      resolved: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      frame: z.int().min(0).max(2147483647),
      position: z.array(z.number()),
      job: z.int(),
      assignee: z.int().nullable().exactOptional(),
      message: z.string().min(1),
      resolved: z.boolean().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      position: z.array(z.number()).exactOptional(),
      assignee: z.int().nullable().exactOptional(),
      resolved: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobs = os
  .route({ method: 'GET', path: '/api/jobs', tags: ['jobs'], summary: 'List jobs' })
  .input(
    z.object({
      assignee: z.string().exactOptional(),
      dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
      filter: z.string().exactOptional(),
      media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
      mode: z.enum(['annotation', 'interpolation']).exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parent_job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_name: z.string().exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      stage: z.enum(['annotation', 'validation', 'acceptance']).exactOptional(),
      state: z.enum(['new', 'in progress', 'completed', 'rejected']).exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      task_name: z.string().exactOptional(),
      type: z.enum(['annotation', 'ground_truth', 'replica']).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiJobsId = os
  .route({ method: 'PATCH', path: '/api/jobs/{id}', tags: ['jobs'], summary: 'Update a job' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      assignee: z.int().nullable().exactOptional(),
      stage: JobStageSchema.exactOptional(),
      state: OperationStatusSchema.exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      action: z.string().exactOptional(),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      format: z.string().exactOptional(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      format: z.string().exactOptional(),
      import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
      use_default_location: z.stringbool().default(true).exactOptional(),
      annotation_file: z.file(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      version: z.int().default(0).exactOptional(),
      tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
      shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
      tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
      intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      action: z.enum(['create', 'delete', 'update']),
      version: z.int().default(0).exactOptional(),
      tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
      shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
      tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
      intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      quality: z.enum(['compressed', 'original']).exactOptional(),
      type: z.enum(['chunk', 'context_image', 'frame']),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      deleted_frames: z.array(z.int().min(0)).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      format: z.string(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
      save_images: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      frame_selection_method: FrameSelectionMethodSchema.meta({
        description:
          'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
      }).exactOptional(),
      honeypot_real_frames: z
        .array(z.int().min(0))
        .meta({
          description:
            'The list of frame ids. Applicable only to the "manual" frame selection method\n',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabels = os
  .route({ method: 'GET', path: '/api/labels', tags: ['labels'], summary: 'List labels' })
  .input(
    z.object({
      color: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parent: z.string().exactOptional(),
      parent_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).max(64).exactOptional(),
      color: z
        .string()
        .meta({
          description:
            'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
        })
        .exactOptional(),
      attributes: z
        .array(AttributeRequestSchema)
        .default([])
        .meta({
          description:
            'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
        })
        .exactOptional(),
      deleted: z
        .boolean()
        .meta({
          description:
            'Delete the label. Only applicable in the PATCH methods of a project or a task.',
          writeOnly: true,
        })
        .exactOptional(),
      type: LabelTypeSchema.meta({
        description:
          'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
      }).exactOptional(),
      svg: z.string().exactOptional(),
      sublabels: z.array(SublabelRequestSchema).exactOptional(),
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
  .input(z.object({ func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) }))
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
    z.object({
      func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/),
      job: z.int().exactOptional(),
      task: z.int().exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      function: z.string().min(1).meta({ description: 'The name of the function to execute' }),
      task: z.int().meta({ description: 'The id of the task to be annotated' }),
      job: z.int().meta({ description: 'The id of the job to be annotated' }).exactOptional(),
      max_distance: z.int().exactOptional(),
      threshold: z.number().exactOptional(),
      cleanup: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether existing annotations should be removed' })
        .exactOptional(),
      convMaskToPoly: z
        .boolean()
        .meta({ description: 'Deprecated; use conv_mask_to_poly instead', writeOnly: true })
        .exactOptional(),
      conv_mask_to_poly: z
        .boolean()
        .meta({ description: 'Convert mask shapes to polygons' })
        .exactOptional(),
      mapping: z
        .record(z.string(), LabelMappingEntryRequestSchema)
        .meta({ description: 'Label mapping from the model to the task labels' })
        .exactOptional(),
      roi: z
        .array(z.int())
        .length(4)
        .meta({ description: 'Region of interest as [xtl, ytl, xbr, ybr]' })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMemberships = os
  .route({
    method: 'GET',
    path: '/api/memberships',
    tags: ['memberships'],
    summary: 'List memberships',
  })
  .input(
    z.object({
      filter: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      role: z.enum(['worker', 'supervisor', 'maintainer', 'owner']).exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      user: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      role: RoleEnumSchema.exactOptional(),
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
    z.object({
      filter: z.string().exactOptional(),
      name: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      sort: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(16)
        .exactOptional(),
      name: z.string().max(64).exactOptional(),
      description: z.string().exactOptional(),
      contact: z.any().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProjects = os
  .route({ method: 'GET', path: '/api/projects', tags: ['projects'], summary: 'List projects' })
  .input(
    z.object({
      assignee: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      name: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      owner: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().min(1).max(256),
      labels: z
        .array(PatchedLabelRequestSchema)
        .default([])
        .meta({ writeOnly: true })
        .exactOptional(),
      owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      bug_tracker: z.string().max(2000).exactOptional(),
      target_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
      source_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).max(256).exactOptional(),
      labels: z
        .array(PatchedLabelRequestSchema)
        .default([])
        .meta({ writeOnly: true })
        .exactOptional(),
      owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      bug_tracker: z.string().max(2000).exactOptional(),
      target_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
      source_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
      organization_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      lightweight: z.stringbool().default(true).exactOptional(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      format: z.string().exactOptional(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
      dataset_file: z.file(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      format: z.string(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
      save_images: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_file: z.file(),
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
    z.object({
      filter: z.string().exactOptional(),
      frame: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      report_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      severity: z.literal('error').exactOptional(),
      sort: z.string().exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: z
        .enum([
          'missing_annotation',
          'extra_annotation',
          'mismatching_label',
          'mismatching_direction',
          'mismatching_attributes',
          'mismatching_groups',
          'covered_annotation',
        ])
        .exactOptional(),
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
    z.object({
      filter: z.string().exactOptional(),
      include_legacy: z.stringbool().default(false).exactOptional(),
      job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parent_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      target: z.enum(['job', 'project', 'task']).exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      rq_id: z.string().exactOptional(),
      task_id: z.int().meta({ writeOnly: true }).exactOptional(),
      project_id: z.int().meta({ writeOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['csv', 'json']).default('json').exactOptional(),
      requirement: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.literal('json').default('json').exactOptional(),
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
    z.object({
      filter: z.string().exactOptional(),
      inherit: z.stringbool().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parent_type: z.enum(['project', 'task']).exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      job_filter: z
        .string()
        .max(1024)
        .meta({
          description:
            "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
        })
        .exactOptional(),
      inherit: z
        .boolean()
        .meta({
          description:
            'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
        })
        .exactOptional(),
      max_validations_per_job: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
        })
        .exactOptional(),
      requirements: z.array(QualityRequirementListItemRequestSchema).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      job_filter: z
        .string()
        .max(1024)
        .meta({
          description:
            "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
        })
        .exactOptional(),
      inherit: z
        .boolean()
        .meta({
          description:
            'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
        })
        .exactOptional(),
      max_validations_per_job: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
        })
        .exactOptional(),
      requirements: z.array(QualityRequirementListItemRequestSchema).exactOptional(),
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
    z.object({
      annotation_type: z
        .enum([
          'tag',
          'rectangle',
          'skeleton',
          'skeleton_keypoint',
          'points',
          'polyline',
          'mask',
          'polygon',
          'ellipse',
        ])
        .exactOptional(),
      enabled: z.stringbool().exactOptional(),
      filter: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      settings_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      settings_id: z.int().exactOptional(),
      name: z.string().min(1).max(250).exactOptional(),
      sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
      filter: z.string().exactOptional(),
      enabled: z.boolean().exactOptional(),
      annotation_type: z
        .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .exactOptional(),
      metric: z
        .xor([QualityTargetMetricSchema, NullEnumSchema])
        .nullable()
        .meta({
          description:
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        })
        .exactOptional(),
      required_score: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            'Defines the minimal quality requirements in terms of the selected target metric.',
        })
        .exactOptional(),
      parent_requirement: z
        .int()
        .nullable()
        .meta({
          description:
            'The parent requirement. Child requirements inherit comparison settings from it.',
        })
        .exactOptional(),
      similarity_metric: z
        .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .meta({
          description:
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        })
        .exactOptional(),
      iou_threshold: z
        .xor([z.number().min(0).max(1), SimilarityThresholdPolicyRequestSchema])
        .nullable()
        .meta({
          description:
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
        })
        .exactOptional(),
      oks_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        })
        .exactOptional(),
      boundary_f_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        })
        .exactOptional(),
      boundary_f_tolerance: z
        .number()
        .min(0)
        .nullable()
        .meta({
          description:
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        })
        .exactOptional(),
      point_size: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        })
        .exactOptional(),
      point_size_base: z
        .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .meta({
          description:
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        })
        .exactOptional(),
      line_thickness: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        })
        .exactOptional(),
      match_orientation: z
        .boolean()
        .nullable()
        .meta({ description: 'Enables or disables polyline orientation comparison' })
        .exactOptional(),
      line_orientation_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        })
        .exactOptional(),
      match_groups: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        })
        .exactOptional(),
      group_match_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        })
        .exactOptional(),
      check_covered_annotations: z
        .boolean()
        .nullable()
        .meta({
          description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
        })
        .exactOptional(),
      object_visibility_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        })
        .exactOptional(),
      panoptic_comparison: z
        .boolean()
        .nullable()
        .meta({
          description: 'Use only the visible part of the masks and polygons in comparisons\n',
        })
        .exactOptional(),
      attribute_comparison: AttributeComparisonRequestSchema.nullable()
        .meta({
          description:
            'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      settings_id: z.int().exactOptional(),
      name: z.string().min(1).max(250).exactOptional(),
      sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
      filter: z.string().exactOptional(),
      enabled: z.boolean().exactOptional(),
      annotation_type: z
        .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .exactOptional(),
      metric: z
        .xor([QualityTargetMetricSchema, NullEnumSchema])
        .nullable()
        .meta({
          description:
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        })
        .exactOptional(),
      required_score: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            'Defines the minimal quality requirements in terms of the selected target metric.',
        })
        .exactOptional(),
      parent_requirement: z
        .int()
        .nullable()
        .meta({
          description:
            'The parent requirement. Child requirements inherit comparison settings from it.',
        })
        .exactOptional(),
      similarity_metric: z
        .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .meta({
          description:
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        })
        .exactOptional(),
      iou_threshold: z
        .xor([z.number().min(0).max(1), SimilarityThresholdPolicyRequestSchema])
        .nullable()
        .meta({
          description:
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
        })
        .exactOptional(),
      oks_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        })
        .exactOptional(),
      boundary_f_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        })
        .exactOptional(),
      boundary_f_tolerance: z
        .number()
        .min(0)
        .nullable()
        .meta({
          description:
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        })
        .exactOptional(),
      point_size: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        })
        .exactOptional(),
      point_size_base: z
        .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .meta({
          description:
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        })
        .exactOptional(),
      line_thickness: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        })
        .exactOptional(),
      match_orientation: z
        .boolean()
        .nullable()
        .meta({ description: 'Enables or disables polyline orientation comparison' })
        .exactOptional(),
      line_orientation_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        })
        .exactOptional(),
      match_groups: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        })
        .exactOptional(),
      group_match_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        })
        .exactOptional(),
      check_covered_annotations: z
        .boolean()
        .nullable()
        .meta({
          description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
        })
        .exactOptional(),
      object_visibility_threshold: z
        .number()
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        })
        .exactOptional(),
      panoptic_comparison: z
        .boolean()
        .nullable()
        .meta({
          description: 'Use only the visible part of the masks and polygons in comparisons\n',
        })
        .exactOptional(),
      attribute_comparison: AttributeComparisonRequestSchema.nullable()
        .meta({
          description:
            'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
        })
        .exactOptional(),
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
    z.object({
      action: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      format: z.string().exactOptional(),
      job_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      status: z.enum(['queued', 'started', 'failed', 'finished']).exactOptional(),
      subresource: z.string().exactOptional(),
      target: z.string().exactOptional(),
      task_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiRequestsIdCancel = os
  .route({
    method: 'POST',
    path: '/api/requests/{id}/cancel',
    tags: ['requests'],
    summary: 'Cancel request',
    successDescription: 'The request has been cancelled',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      lang: z
        .enum([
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
        ])
        .exactOptional(),
      scheme: z.enum(['json', 'yaml']).exactOptional(),
    }),
  )
  .output(z.object({}))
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
  .input(z.object({ directory: z.string().exactOptional(), search: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasks = os
  .route({ method: 'GET', path: '/api/tasks', tags: ['tasks'], summary: 'List tasks' })
  .input(
    z.object({
      assignee: z.string().exactOptional(),
      dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
      filter: z.string().exactOptional(),
      media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
      mode: z.enum(['annotation', 'interpolation']).exactOptional(),
      name: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      owner: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_name: z.string().exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
      subset: z.string().exactOptional(),
      tracker_link: z.string().exactOptional(),
      validation_mode: z.enum(['gt', 'gt_pool']).exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().min(1).max(256),
      project_id: z.int().nullable().exactOptional(),
      owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      bug_tracker: z.string().max(2000).exactOptional(),
      overlap: z.int().min(0).max(2147483647).nullable().exactOptional(),
      segment_size: z.int().min(0).max(2147483647).exactOptional(),
      labels: z.array(PatchedLabelRequestSchema).exactOptional(),
      subset: z.string().max(64).exactOptional(),
      target_storage: StorageRequestSchema.exactOptional(),
      source_storage: StorageRequestSchema.exactOptional(),
      initial_replicas: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'The number of replica jobs for each annotation job. Configured at task creation',
        })
        .exactOptional(),
      consensus_replicas: z
        .int()
        .min(0)
        .meta({
          description:
            "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
          deprecated: true,
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksId = os
  .route({ method: 'GET', path: '/api/tasks/{id}', tags: ['tasks'], summary: 'Get task details' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTasksId = os
  .route({ method: 'PATCH', path: '/api/tasks/{id}', tags: ['tasks'], summary: 'Update a task' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).max(256).exactOptional(),
      project_id: z.int().nullable().exactOptional(),
      owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      bug_tracker: z.string().max(2000).exactOptional(),
      labels: z.array(PatchedLabelRequestSchema).exactOptional(),
      subset: z.string().max(64).exactOptional(),
      target_storage: StorageRequestSchema.exactOptional(),
      source_storage: StorageRequestSchema.exactOptional(),
      organization_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      format: z.string().exactOptional(),
      import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
      use_default_location: z.stringbool().default(true).exactOptional(),
      annotation_file: z.file(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      version: z.int().default(0).exactOptional(),
      tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
      shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
      tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
      intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      action: z.enum(['create', 'delete', 'update']),
      version: z.int().default(0).exactOptional(),
      tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
      shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
      tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
      intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      lightweight: z.stringbool().default(true).exactOptional(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      quality: z.enum(['compressed', 'original']).exactOptional(),
      type: z.enum(['chunk', 'context_image', 'frame']),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      chunk_size: z
        .int()
        .min(0)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Maximum number of frames per chunk' })
        .exactOptional(),
      image_quality: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description:
            'Image quality to use during annotation, required for image and video-based tasks',
        })
        .exactOptional(),
      start_frame: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({ description: 'First frame index' })
        .exactOptional(),
      stop_frame: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({ description: 'Last frame index' })
        .exactOptional(),
      frame_filter: z
        .string()
        .max(256)
        .meta({ description: "Frame filter. The only supported syntax is: 'step=N'" })
        .exactOptional(),
      client_files: z
        .array(z.file())
        .default([])
        .meta({
          description:
            '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        })
        .exactOptional(),
      server_files: z
        .array(z.string().min(1).max(1024))
        .default([])
        .meta({
          description:
            '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        })
        .exactOptional(),
      remote_files: z
        .array(z.string().min(1).max(1024))
        .default([])
        .meta({
          description:
            '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        })
        .exactOptional(),
      use_zip_chunks: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
        })
        .exactOptional(),
      server_files_exclude: z
        .array(z.string().min(1).max(1024))
        .default([])
        .meta({
          description:
            "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
        })
        .exactOptional(),
      cloud_storage_id: z
        .int()
        .nullable()
        .meta({
          description:
            'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
          writeOnly: true,
        })
        .exactOptional(),
      use_cache: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
        })
        .exactOptional(),
      copy_data: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
        })
        .exactOptional(),
      storage_method: StorageMethodSchema.exactOptional(),
      sorting_method: SortingMethodSchema.exactOptional(),
      filename_pattern: z
        .string()
        .min(1)
        .nullable()
        .meta({
          description:
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
        })
        .exactOptional(),
      job_file_mapping: z
        .array(z.array(z.string().min(1).max(1024)))
        .meta({
          description:
            '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
          writeOnly: true,
        })
        .exactOptional(),
      upload_file_order: z
        .array(z.string().min(1).max(1024))
        .meta({
          description:
            'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
          writeOnly: true,
        })
        .exactOptional(),
      validation_params: ValidationParamsRequestSchema.nullable().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      deleted_frames: z.array(z.int().min(0)).exactOptional(),
      cloud_storage_id: z.int().nullable().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      format: z.string(),
      location: z.enum(['cloud_storage', 'local']).exactOptional(),
      save_images: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      disabled_frames: z
        .array(z.int().min(0))
        .meta({ description: 'The list of frame ids to be excluded from validation\n' })
        .exactOptional(),
      frame_selection_method: FrameSelectionMethodSchema.meta({
        description:
          'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
      }).exactOptional(),
      honeypot_real_frames: z
        .array(z.int().min(0))
        .meta({
          description:
            'The list of frame ids. Applicable only to the "manual" frame selection method\n',
        })
        .exactOptional(),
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
    z.object({
      cloud_storage_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      task_file: z.file(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsers = os
  .route({ method: 'GET', path: '/api/users', tags: ['users'], summary: 'List users' })
  .input(
    z.object({
      filter: z.string().exactOptional(),
      first_name: z.string().exactOptional(),
      is_active: z.stringbool().exactOptional(),
      last_name: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      username: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersId = os
  .route({ method: 'GET', path: '/api/users/{id}', tags: ['users'], summary: 'Get user details' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersId = os
  .route({ method: 'PATCH', path: '/api/users/{id}', tags: ['users'], summary: 'Update a user' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      username: z
        .string()
        .regex(/^[\w.@+-]+$/)
        .min(1)
        .max(150)
        .meta({
          description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
        })
        .exactOptional(),
      first_name: z.string().max(150).exactOptional(),
      last_name: z.string().max(150).exactOptional(),
      email: z.email().max(254).exactOptional(),
      groups: z.array(z.string().min(1)).exactOptional(),
      is_staff: z
        .boolean()
        .meta({ description: 'Designates whether the user can log into this admin site.' })
        .exactOptional(),
      is_superuser: z
        .boolean()
        .meta({
          description:
            'Designates that this user has all permissions without explicitly assigning them.',
        })
        .exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description:
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        })
        .exactOptional(),
      cvat_usage_reason: z
        .xor([CvatUsageReasonEnumSchema, BlankEnumSchema])
        .meta({
          description:
            'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
        })
        .exactOptional(),
      primary_role: z
        .string()
        .max(255)
        .meta({ description: 'A predefined role code or custom role text.' })
        .exactOptional(),
      planned_activities: z
        .array(PlannedActivitiesEnumSchema)
        .max(6)
        .meta({ description: 'Predefined activity codes selected by the user.' })
        .exactOptional(),
      data_types: z
        .array(z.string().min(1).max(255))
        .max(6)
        .meta({ description: 'Predefined data type codes and optionally one custom value.' })
        .exactOptional(),
      discovery_source: z
        .string()
        .max(255)
        .meta({ description: 'A predefined discovery source code or custom text.' })
        .exactOptional(),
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
    z.object({
      filter: z.string().exactOptional(),
      org: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      org_id: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        )
        .exactOptional(),
      owner: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      target_url: z.string().exactOptional(),
      type: z.enum(['organization', 'project', 'server']).exactOptional(),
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
    z.object({
      org: z.string().exactOptional(),
      org_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      target_url: z.url().min(1).max(8192),
      description: z.string().max(128).exactOptional(),
      type: WebhookTypeSchema,
      content_type: WebhookContentTypeSchema.exactOptional(),
      secret: z.string().max(64).exactOptional(),
      is_active: z.boolean().exactOptional(),
      enable_ssl: z.boolean().exactOptional(),
      project_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      events: z.array(EventsEnumSchema).meta({ writeOnly: true }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      target_url: z.url().min(1).max(8192),
      description: z.string().max(128).exactOptional(),
      type: WebhookTypeSchema,
      content_type: WebhookContentTypeSchema.exactOptional(),
      secret: z.string().max(64).exactOptional(),
      is_active: z.boolean().exactOptional(),
      enable_ssl: z.boolean().exactOptional(),
      project_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      events: z.array(EventsEnumSchema).meta({ writeOnly: true }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      target_url: z.url().min(1).max(8192).exactOptional(),
      description: z.string().max(128).exactOptional(),
      content_type: WebhookContentTypeSchema.exactOptional(),
      secret: z.string().max(64).exactOptional(),
      is_active: z.boolean().exactOptional(),
      enable_ssl: z.boolean().exactOptional(),
      events: z.array(EventsEnumSchema).meta({ writeOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      delivery_id: z.string().regex(/^\d+$/),
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      delivery_id: z.string().regex(/^\d+$/),
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      type: z.enum(['all', 'organization', 'project', 'server']).default('all').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
