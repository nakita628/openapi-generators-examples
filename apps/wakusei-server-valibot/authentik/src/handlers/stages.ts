import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountLockdownStageRequestSchema,
  AccountLockdownStageSchema,
  AuthTypeEnumSchema,
  AuthenticatorAttachmentEnumSchema,
  AuthenticatorDuoStageDeviceImportResponseSchema,
  AuthenticatorDuoStageRequestSchema,
  AuthenticatorDuoStageSchema,
  AuthenticatorEmailStageRequestSchema,
  AuthenticatorEmailStageSchema,
  AuthenticatorEndpointGDTCStageRequestSchema,
  AuthenticatorEndpointGDTCStageSchema,
  AuthenticatorSMSStageRequestSchema,
  AuthenticatorSMSStageSchema,
  AuthenticatorStaticStageRequestSchema,
  AuthenticatorStaticStageSchema,
  AuthenticatorTOTPStageRequestSchema,
  AuthenticatorTOTPStageSchema,
  AuthenticatorValidateStageRequestSchema,
  AuthenticatorValidateStageSchema,
  AuthenticatorWebAuthnStageRequestSchema,
  AuthenticatorWebAuthnStageSchema,
  BackendsEnumSchema,
  CaptchaStageRequestSchema,
  CaptchaStageSchema,
  CertAttributeEnumSchema,
  ConsentModeEnumSchema,
  ConsentStageRequestSchema,
  ConsentStageSchema,
  DenyStageRequestSchema,
  DenyStageSchema,
  DeviceClassesEnumSchema,
  DigitsEnumSchema,
  DummyStageRequestSchema,
  DummyStageSchema,
  DuoDeviceEnrollmentStatusSchema,
  EmailStageRequestSchema,
  EmailStageSchema,
  EndpointStageRequestSchema,
  EndpointStageSchema,
  GeoipBindingEnumSchema,
  IdentificationStageRequestSchema,
  IdentificationStageSchema,
  InvitationRequestSchema,
  InvitationSchema,
  InvitationStageRequestSchema,
  InvitationStageSchema,
  MutualTLSStageRequestSchema,
  MutualTLSStageSchema,
  NetworkBindingEnumSchema,
  NotConfiguredActionEnumSchema,
  PaginatedAccountLockdownStageListSchema,
  PaginatedAuthenticatorDuoStageListSchema,
  PaginatedAuthenticatorEmailStageListSchema,
  PaginatedAuthenticatorEndpointGDTCStageListSchema,
  PaginatedAuthenticatorSMSStageListSchema,
  PaginatedAuthenticatorStaticStageListSchema,
  PaginatedAuthenticatorTOTPStageListSchema,
  PaginatedAuthenticatorValidateStageListSchema,
  PaginatedAuthenticatorWebAuthnStageListSchema,
  PaginatedCaptchaStageListSchema,
  PaginatedConsentStageListSchema,
  PaginatedDenyStageListSchema,
  PaginatedDummyStageListSchema,
  PaginatedEmailStageListSchema,
  PaginatedEndpointStageListSchema,
  PaginatedIdentificationStageListSchema,
  PaginatedInvitationListSchema,
  PaginatedInvitationStageListSchema,
  PaginatedMutualTLSStageListSchema,
  PaginatedPasswordStageListSchema,
  PaginatedPromptListSchema,
  PaginatedPromptStageListSchema,
  PaginatedRedirectStageListSchema,
  PaginatedSourceStageListSchema,
  PaginatedStageListSchema,
  PaginatedUserDeleteStageListSchema,
  PaginatedUserLoginStageListSchema,
  PaginatedUserLogoutStageListSchema,
  PaginatedUserWriteStageListSchema,
  PaginatedWebAuthnDeviceTypeListSchema,
  PasswordStageRequestSchema,
  PasswordStageSchema,
  PromptChallengeSchema,
  PromptRequestSchema,
  PromptSchema,
  PromptStageRequestSchema,
  PromptStageSchema,
  PromptTypeEnumSchema,
  ProviderEnumSchema,
  RedirectStageModeEnumSchema,
  RedirectStageRequestSchema,
  RedirectStageSchema,
  RequestContentTypeEnumSchema,
  ResumeOnMatchFailuresEnumSchema,
  SourceStageRequestSchema,
  SourceStageSchema,
  StageModeEnumSchema,
  StageSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserAttributeEnumSchema,
  UserCreationModeEnumSchema,
  UserDeleteStageRequestSchema,
  UserDeleteStageSchema,
  UserFieldsEnumSchema,
  UserLoginStageRequestSchema,
  UserLoginStageSchema,
  UserLogoutStageRequestSchema,
  UserLogoutStageSchema,
  UserSettingSchema,
  UserTypeEnumSchema,
  UserVerificationEnumSchema,
  UserWriteStageRequestSchema,
  UserWriteStageSchema,
  WebAuthnDeviceTypeSchema,
  WebAuthnHintEnumSchema,
} from '../components'

export const getStagesAccountLockdown = os
  .route({
    method: 'GET',
    path: '/stages/account_lockdown/',
    tags: ['stages'],
    description: 'AccountLockdownStage Viewset',
  })
  .input(
    v.object({
      deactivate_user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      delete_sessions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      revoke_tokens: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      self_service_completion_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      set_unusable_password: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedAccountLockdownStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAccountLockdown = os
  .route({
    method: 'POST',
    path: '/stages/account_lockdown/',
    tags: ['stages'],
    description: 'AccountLockdownStage Viewset',
    successStatus: 201,
  })
  .input(AccountLockdownStageRequestSchema)
  .output(AccountLockdownStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAccountLockdownStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/account_lockdown/{stage_uuid}/',
    tags: ['stages'],
    description: 'AccountLockdownStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AccountLockdownStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAccountLockdownStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/account_lockdown/{stage_uuid}/',
    tags: ['stages'],
    description: 'AccountLockdownStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      deactivate_user: v.optional(
        v.pipe(v.boolean(), v.description('Deactivate the user account (set is_active to False)')),
      ),
      set_unusable_password: v.optional(
        v.pipe(v.boolean(), v.description('Set an unusable password for the user')),
      ),
      delete_sessions: v.optional(
        v.pipe(v.boolean(), v.description('Delete all active sessions for the user')),
      ),
      revoke_tokens: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
          ),
        ),
      ),
      self_service_completion_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
          ),
        ),
      ),
    }),
  )
  .output(AccountLockdownStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAccountLockdownStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/account_lockdown/{stage_uuid}/',
    tags: ['stages'],
    description: 'AccountLockdownStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAccountLockdownStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/account_lockdown/{stage_uuid}/',
    tags: ['stages'],
    description: 'AccountLockdownStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      deactivate_user: v.optional(
        v.pipe(v.boolean(), v.description('Deactivate the user account (set is_active to False)')),
      ),
      set_unusable_password: v.optional(
        v.pipe(v.boolean(), v.description('Set an unusable password for the user')),
      ),
      delete_sessions: v.optional(
        v.pipe(v.boolean(), v.description('Delete all active sessions for the user')),
      ),
      revoke_tokens: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
          ),
        ),
      ),
      self_service_completion_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
          ),
        ),
      ),
    }),
  )
  .output(AccountLockdownStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAccountLockdownStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/account_lockdown/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAll = os
  .route({ method: 'GET', path: '/stages/all/', tags: ['stages'], description: 'Stage Viewset' })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAllStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/all/{stage_uuid}/',
    tags: ['stages'],
    description: 'Stage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(StageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAllStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/all/{stage_uuid}/',
    tags: ['stages'],
    description: 'Stage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAllStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/all/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAllTypes = os
  .route({
    method: 'GET',
    path: '/stages/all/types/',
    tags: ['stages'],
    description: 'Get all creatable types',
  })
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAllUserSettings = os
  .route({
    method: 'GET',
    path: '/stages/all/user_settings/',
    tags: ['stages'],
    description: 'Get all stages the user can configure',
  })
  .output(v.array(UserSettingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorDuo = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/duo/',
    tags: ['stages'],
    description: 'AuthenticatorDuoStage Viewset',
  })
  .input(
    v.object({
      api_hostname: v.optional(v.string()),
      client_id: v.optional(v.string()),
      configure_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedAuthenticatorDuoStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorDuo = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/duo/',
    tags: ['stages'],
    description: 'AuthenticatorDuoStage Viewset',
    successStatus: 201,
  })
  .input(AuthenticatorDuoStageRequestSchema)
  .output(AuthenticatorDuoStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorDuoStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/duo/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorDuoStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorDuoStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAuthenticatorDuoStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/authenticator/duo/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorDuoStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      client_id: v.pipe(v.string(), v.minCodePoints(1)),
      client_secret: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ writeOnly: true }),
      ),
      api_hostname: v.pipe(v.string(), v.minCodePoints(1)),
      admin_integration_key: v.optional(v.string()),
      admin_secret_key: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
    }),
  )
  .output(AuthenticatorDuoStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAuthenticatorDuoStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/authenticator/duo/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorDuoStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorDuoStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/duo/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorDuoStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      client_secret: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      api_hostname: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      admin_integration_key: v.optional(v.string()),
      admin_secret_key: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
    }),
  )
  .output(AuthenticatorDuoStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorDuoStageUuidEnrollmentStatus = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/duo/{stage_uuid}/enrollment_status/',
    tags: ['stages'],
    description: 'Check enrollment status of user details in current session',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DuoDeviceEnrollmentStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorDuoStageUuidImportDeviceManual = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/duo/{stage_uuid}/import_device_manual/',
    tags: ['stages'],
    description: 'Import duo devices into authentik',
    successStatus: 204,
    successDescription: 'Enrollment successful',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      duo_user_id: v.pipe(v.string(), v.minCodePoints(1)),
      username: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorDuoStageUuidImportDevicesAutomatic = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/duo/{stage_uuid}/import_devices_automatic/',
    tags: ['stages'],
    description: 'Import duo devices into authentik',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorDuoStageDeviceImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorDuoStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/duo/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorEmail = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/email/',
    tags: ['stages'],
    description: 'AuthenticatorEmailStage Viewset',
  })
  .input(
    v.object({
      configure_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      from_address: v.optional(v.string()),
      host: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      password: v.optional(v.string()),
      port: v.optional(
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      subject: v.optional(v.string()),
      template: v.optional(v.string()),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      token_expiry: v.optional(v.string()),
      use_global_settings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      use_ssl: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      use_tls: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      username: v.optional(v.string()),
    }),
  )
  .output(PaginatedAuthenticatorEmailStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorEmail = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/email/',
    tags: ['stages'],
    description: 'AuthenticatorEmailStage Viewset',
    successStatus: 201,
  })
  .input(AuthenticatorEmailStageRequestSchema)
  .output(AuthenticatorEmailStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorEmailStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEmailStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorEmailStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAuthenticatorEmailStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/authenticator/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEmailStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      use_global_settings: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
          ),
        ),
      ),
      host: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      port: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      username: v.optional(v.string()),
      password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      use_tls: v.optional(v.boolean()),
      use_ssl: v.optional(v.boolean()),
      timeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      from_address: v.optional(
        v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254)),
      ),
      subject: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      token_expiry: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        ),
      ),
      template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(AuthenticatorEmailStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAuthenticatorEmailStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/authenticator/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEmailStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorEmailStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEmailStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      use_global_settings: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
          ),
        ),
      ),
      host: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      port: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      username: v.optional(v.string()),
      password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      use_tls: v.optional(v.boolean()),
      use_ssl: v.optional(v.boolean()),
      timeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      from_address: v.optional(
        v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254)),
      ),
      subject: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      token_expiry: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        ),
      ),
      template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(AuthenticatorEmailStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorEmailStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/email/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorEndpointGdtc = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/endpoint_gdtc/',
    tags: ['stages'],
    description: 'AuthenticatorEndpointGDTCStage Viewset',
  })
  .input(
    v.object({
      configure_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedAuthenticatorEndpointGDTCStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorEndpointGdtc = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/endpoint_gdtc/',
    tags: ['stages'],
    description: 'AuthenticatorEndpointGDTCStage Viewset',
    successStatus: 201,
  })
  .input(AuthenticatorEndpointGDTCStageRequestSchema)
  .output(AuthenticatorEndpointGDTCStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorEndpointGdtcStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEndpointGDTCStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorEndpointGDTCStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAuthenticatorEndpointGdtcStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEndpointGDTCStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      credentials: v.record(v.string(), v.any()),
    }),
  )
  .output(AuthenticatorEndpointGDTCStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAuthenticatorEndpointGdtcStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEndpointGDTCStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorEndpointGdtcStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEndpointGDTCStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      credentials: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(AuthenticatorEndpointGDTCStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorEndpointGdtcStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorSms = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/sms/',
    tags: ['stages'],
    description: 'AuthenticatorSMSStage Viewset',
  })
  .input(
    v.object({
      account_sid: v.optional(v.string()),
      auth: v.optional(v.string()),
      auth_password: v.optional(v.string()),
      auth_type: v.optional(AuthTypeEnumSchema),
      configure_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      from_number: v.optional(v.string()),
      mapping: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      provider: v.optional(ProviderEnumSchema),
      search: v.optional(v.string()),
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      verify_only: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PaginatedAuthenticatorSMSStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorSms = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/sms/',
    tags: ['stages'],
    description: 'AuthenticatorSMSStage Viewset',
    successStatus: 201,
  })
  .input(AuthenticatorSMSStageRequestSchema)
  .output(AuthenticatorSMSStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorSmsStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/sms/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorSMSStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorSMSStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAuthenticatorSmsStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/authenticator/sms/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorSMSStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      provider: ProviderEnumSchema,
      from_number: v.pipe(v.string(), v.minCodePoints(1)),
      account_sid: v.pipe(v.string(), v.minCodePoints(1)),
      auth: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      auth_password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      auth_type: v.optional(AuthTypeEnumSchema),
      verify_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
          ),
        ),
      ),
      mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optionally modify the payload being sent to custom providers.'),
        ),
      ),
    }),
  )
  .output(AuthenticatorSMSStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAuthenticatorSmsStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/authenticator/sms/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorSMSStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorSmsStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/sms/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorSMSStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      provider: v.optional(ProviderEnumSchema),
      from_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      account_sid: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      auth: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      auth_password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      auth_type: v.optional(AuthTypeEnumSchema),
      verify_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
          ),
        ),
      ),
      mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optionally modify the payload being sent to custom providers.'),
        ),
      ),
    }),
  )
  .output(AuthenticatorSMSStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorSmsStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/sms/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorStatic = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/static/',
    tags: ['stages'],
    description: 'AuthenticatorStaticStage Viewset',
  })
  .input(
    v.object({
      configure_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      token_count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      token_length: v.optional(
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
  .output(PaginatedAuthenticatorStaticStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorStatic = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/static/',
    tags: ['stages'],
    description: 'AuthenticatorStaticStage Viewset',
    successStatus: 201,
  })
  .input(AuthenticatorStaticStageRequestSchema)
  .output(AuthenticatorStaticStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorStaticStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/static/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorStaticStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorStaticStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAuthenticatorStaticStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/authenticator/static/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorStaticStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      token_count: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      token_length: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
    }),
  )
  .output(AuthenticatorStaticStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAuthenticatorStaticStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/authenticator/static/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorStaticStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorStaticStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/static/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorStaticStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      token_count: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      token_length: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
    }),
  )
  .output(AuthenticatorStaticStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorStaticStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/static/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorTotp = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/totp/',
    tags: ['stages'],
    description: 'AuthenticatorTOTPStage Viewset',
  })
  .input(
    v.object({
      configure_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      digits: v.optional(DigitsEnumSchema),
      friendly_name: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedAuthenticatorTOTPStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorTotp = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/totp/',
    tags: ['stages'],
    description: 'AuthenticatorTOTPStage Viewset',
    successStatus: 201,
  })
  .input(AuthenticatorTOTPStageRequestSchema)
  .output(AuthenticatorTOTPStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorTotpStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/totp/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorTOTPStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorTOTPStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAuthenticatorTotpStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/authenticator/totp/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorTOTPStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      digits: DigitsEnumSchema,
    }),
  )
  .output(AuthenticatorTOTPStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAuthenticatorTotpStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/authenticator/totp/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorTOTPStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorTotpStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/totp/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorTOTPStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      digits: v.optional(DigitsEnumSchema),
    }),
  )
  .output(AuthenticatorTOTPStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorTotpStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/totp/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorValidate = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/validate/',
    tags: ['stages'],
    description: 'AuthenticatorValidateStage Viewset',
  })
  .input(
    v.object({
      configuration_stages: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      name: v.optional(v.string()),
      not_configured_action: v.optional(NotConfiguredActionEnumSchema),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedAuthenticatorValidateStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorValidate = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/validate/',
    tags: ['stages'],
    description: 'AuthenticatorValidateStage Viewset',
    successStatus: 201,
  })
  .input(AuthenticatorValidateStageRequestSchema)
  .output(AuthenticatorValidateStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorValidateStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/validate/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorValidateStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorValidateStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAuthenticatorValidateStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/authenticator/validate/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorValidateStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      not_configured_action: v.optional(NotConfiguredActionEnumSchema),
      device_classes: v.optional(
        v.pipe(
          v.array(DeviceClassesEnumSchema),
          v.description('Device classes which can be used to authenticate'),
        ),
      ),
      configuration_stages: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
          ),
        ),
      ),
      last_auth_threshold: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "If any of the user's device has been used within this threshold, this stage will be skipped",
          ),
        ),
      ),
      webauthn_user_verification: v.optional(
        v.pipe(
          UserVerificationEnumSchema,
          v.description('Enforce user verification for WebAuthn devices.'),
        ),
      ),
      webauthn_hints: v.optional(v.array(WebAuthnHintEnumSchema)),
      webauthn_additional_accepted_origins: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
        ),
      ),
      webauthn_allowed_device_types: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      email_otp_throttling_factor: v.optional(v.number()),
      sms_otp_throttling_factor: v.optional(v.number()),
      totp_otp_throttling_factor: v.optional(v.number()),
      static_otp_throttling_factor: v.optional(v.number()),
    }),
  )
  .output(AuthenticatorValidateStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAuthenticatorValidateStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/authenticator/validate/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorValidateStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorValidateStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/validate/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorValidateStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      not_configured_action: v.optional(NotConfiguredActionEnumSchema),
      device_classes: v.optional(
        v.pipe(
          v.array(DeviceClassesEnumSchema),
          v.description('Device classes which can be used to authenticate'),
        ),
      ),
      configuration_stages: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
          ),
        ),
      ),
      last_auth_threshold: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "If any of the user's device has been used within this threshold, this stage will be skipped",
          ),
        ),
      ),
      webauthn_user_verification: v.optional(
        v.pipe(
          UserVerificationEnumSchema,
          v.description('Enforce user verification for WebAuthn devices.'),
        ),
      ),
      webauthn_hints: v.optional(v.array(WebAuthnHintEnumSchema)),
      webauthn_additional_accepted_origins: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
        ),
      ),
      webauthn_allowed_device_types: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      email_otp_throttling_factor: v.optional(v.number()),
      sms_otp_throttling_factor: v.optional(v.number()),
      totp_otp_throttling_factor: v.optional(v.number()),
      static_otp_throttling_factor: v.optional(v.number()),
    }),
  )
  .output(AuthenticatorValidateStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorValidateStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/validate/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorWebauthn = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/webauthn/',
    tags: ['stages'],
    description: 'AuthenticatorWebAuthnStage Viewset',
  })
  .input(
    v.object({
      authenticator_attachment: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(AuthenticatorAttachmentEnumSchema),
        ),
      ),
      configure_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      device_type_restrictions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      max_attempts: v.optional(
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
      ordering: v.optional(v.string()),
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
      resident_key_requirement: v.optional(UserVerificationEnumSchema),
      search: v.optional(v.string()),
      user_verification: v.optional(UserVerificationEnumSchema),
    }),
  )
  .output(PaginatedAuthenticatorWebAuthnStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorWebauthn = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/webauthn/',
    tags: ['stages'],
    description: 'AuthenticatorWebAuthnStage Viewset',
    successStatus: 201,
  })
  .input(AuthenticatorWebAuthnStageRequestSchema)
  .output(AuthenticatorWebAuthnStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorWebauthnStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/webauthn/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorWebAuthnStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AuthenticatorWebAuthnStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesAuthenticatorWebauthnStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/authenticator/webauthn/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorWebAuthnStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      user_verification: v.optional(UserVerificationEnumSchema),
      authenticator_attachment: v.optional(v.nullable(AuthenticatorAttachmentEnumSchema)),
      resident_key_requirement: v.optional(UserVerificationEnumSchema),
      hints: v.optional(v.array(WebAuthnHintEnumSchema)),
      additional_accepted_origins: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('Additional trusted origins for WebAuthn registration. Matched exactly.'),
        ),
      ),
      device_type_restrictions: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      max_attempts: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(AuthenticatorWebAuthnStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesAuthenticatorWebauthnStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/authenticator/webauthn/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorWebAuthnStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorWebauthnStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/webauthn/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorWebAuthnStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      friendly_name: v.optional(v.string()),
      user_verification: v.optional(UserVerificationEnumSchema),
      authenticator_attachment: v.optional(v.nullable(AuthenticatorAttachmentEnumSchema)),
      resident_key_requirement: v.optional(UserVerificationEnumSchema),
      hints: v.optional(v.array(WebAuthnHintEnumSchema)),
      additional_accepted_origins: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('Additional trusted origins for WebAuthn registration. Matched exactly.'),
        ),
      ),
      device_type_restrictions: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      max_attempts: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(AuthenticatorWebAuthnStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorWebauthnStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/webauthn/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorWebauthnDeviceTypes = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/webauthn_device_types/',
    tags: ['stages'],
    description: 'WebAuthnDeviceType Viewset',
  })
  .input(
    v.object({
      aaguid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      description: v.optional(v.string()),
      icon: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedWebAuthnDeviceTypeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorWebauthnDeviceTypesAaguid = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/webauthn_device_types/{aaguid}/',
    tags: ['stages'],
    description: 'WebAuthnDeviceType Viewset',
  })
  .input(
    v.object({
      aaguid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(WebAuthnDeviceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesCaptcha = os
  .route({
    method: 'GET',
    path: '/stages/captcha/',
    tags: ['stages'],
    description: 'CaptchaStage Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      public_key: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(PaginatedCaptchaStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesCaptcha = os
  .route({
    method: 'POST',
    path: '/stages/captcha/',
    tags: ['stages'],
    description: 'CaptchaStage Viewset',
    successStatus: 201,
  })
  .input(CaptchaStageRequestSchema)
  .output(CaptchaStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesCaptchaStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/captcha/{stage_uuid}/',
    tags: ['stages'],
    description: 'CaptchaStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(CaptchaStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesCaptchaStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/captcha/{stage_uuid}/',
    tags: ['stages'],
    description: 'CaptchaStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      public_key: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Public key, acquired your captcha Provider.'),
      ),
      private_key: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Private key, acquired your captcha Provider.'),
        v.metadata({ writeOnly: true }),
      ),
      js_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      api_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      request_content_type: v.optional(RequestContentTypeEnumSchema),
      interactive: v.optional(v.boolean()),
      score_min_threshold: v.optional(v.number()),
      score_max_threshold: v.optional(v.number()),
      error_on_invalid_score: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
          ),
        ),
      ),
    }),
  )
  .output(CaptchaStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesCaptchaStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/captcha/{stage_uuid}/',
    tags: ['stages'],
    description: 'CaptchaStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesCaptchaStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/captcha/{stage_uuid}/',
    tags: ['stages'],
    description: 'CaptchaStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      public_key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Public key, acquired your captcha Provider.'),
        ),
      ),
      private_key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Private key, acquired your captcha Provider.'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      js_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      api_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      request_content_type: v.optional(RequestContentTypeEnumSchema),
      interactive: v.optional(v.boolean()),
      score_min_threshold: v.optional(v.number()),
      score_max_threshold: v.optional(v.number()),
      error_on_invalid_score: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
          ),
        ),
      ),
    }),
  )
  .output(CaptchaStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesCaptchaStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/captcha/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesConsent = os
  .route({
    method: 'GET',
    path: '/stages/consent/',
    tags: ['stages'],
    description: 'ConsentStage Viewset',
  })
  .input(
    v.object({
      consent_expire_in: v.optional(v.string()),
      mode: v.optional(ConsentModeEnumSchema),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedConsentStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesConsent = os
  .route({
    method: 'POST',
    path: '/stages/consent/',
    tags: ['stages'],
    description: 'ConsentStage Viewset',
    successStatus: 201,
  })
  .input(ConsentStageRequestSchema)
  .output(ConsentStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesConsentStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/consent/{stage_uuid}/',
    tags: ['stages'],
    description: 'ConsentStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ConsentStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesConsentStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/consent/{stage_uuid}/',
    tags: ['stages'],
    description: 'ConsentStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      mode: v.optional(ConsentModeEnumSchema),
      consent_expire_in: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
    }),
  )
  .output(ConsentStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesConsentStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/consent/{stage_uuid}/',
    tags: ['stages'],
    description: 'ConsentStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesConsentStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/consent/{stage_uuid}/',
    tags: ['stages'],
    description: 'ConsentStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      mode: v.optional(ConsentModeEnumSchema),
      consent_expire_in: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
    }),
  )
  .output(ConsentStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesConsentStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/consent/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesDeny = os
  .route({
    method: 'GET',
    path: '/stages/deny/',
    tags: ['stages'],
    description: 'DenyStage Viewset',
  })
  .input(
    v.object({
      deny_message: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedDenyStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesDeny = os
  .route({
    method: 'POST',
    path: '/stages/deny/',
    tags: ['stages'],
    description: 'DenyStage Viewset',
    successStatus: 201,
  })
  .input(DenyStageRequestSchema)
  .output(DenyStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesDenyStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/deny/{stage_uuid}/',
    tags: ['stages'],
    description: 'DenyStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DenyStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesDenyStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/deny/{stage_uuid}/',
    tags: ['stages'],
    description: 'DenyStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      deny_message: v.optional(v.string()),
    }),
  )
  .output(DenyStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesDenyStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/deny/{stage_uuid}/',
    tags: ['stages'],
    description: 'DenyStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesDenyStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/deny/{stage_uuid}/',
    tags: ['stages'],
    description: 'DenyStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      deny_message: v.optional(v.string()),
    }),
  )
  .output(DenyStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesDenyStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/deny/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesDummy = os
  .route({
    method: 'GET',
    path: '/stages/dummy/',
    tags: ['stages'],
    description: 'DummyStage Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      throw_error: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PaginatedDummyStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesDummy = os
  .route({
    method: 'POST',
    path: '/stages/dummy/',
    tags: ['stages'],
    description: 'DummyStage Viewset',
    successStatus: 201,
  })
  .input(DummyStageRequestSchema)
  .output(DummyStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesDummyStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/dummy/{stage_uuid}/',
    tags: ['stages'],
    description: 'DummyStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DummyStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesDummyStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/dummy/{stage_uuid}/',
    tags: ['stages'],
    description: 'DummyStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      throw_error: v.optional(v.boolean()),
    }),
  )
  .output(DummyStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesDummyStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/dummy/{stage_uuid}/',
    tags: ['stages'],
    description: 'DummyStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesDummyStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/dummy/{stage_uuid}/',
    tags: ['stages'],
    description: 'DummyStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      throw_error: v.optional(v.boolean()),
    }),
  )
  .output(DummyStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesDummyStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/dummy/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEmail = os
  .route({
    method: 'GET',
    path: '/stages/email/',
    tags: ['stages'],
    description: 'EmailStage Viewset',
  })
  .input(
    v.object({
      activate_user_on_success: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      from_address: v.optional(v.string()),
      host: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      port: v.optional(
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
      subject: v.optional(v.string()),
      template: v.optional(v.string()),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      token_expiry: v.optional(v.string()),
      use_global_settings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      use_ssl: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      use_tls: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      username: v.optional(v.string()),
    }),
  )
  .output(PaginatedEmailStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesEmail = os
  .route({
    method: 'POST',
    path: '/stages/email/',
    tags: ['stages'],
    description: 'EmailStage Viewset',
    successStatus: 201,
  })
  .input(EmailStageRequestSchema)
  .output(EmailStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEmailStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'EmailStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(EmailStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesEmailStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'EmailStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      use_global_settings: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
          ),
        ),
      ),
      host: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      port: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      username: v.optional(v.string()),
      password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      use_tls: v.optional(v.boolean()),
      use_ssl: v.optional(v.boolean()),
      timeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      from_address: v.optional(
        v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254)),
      ),
      token_expiry: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        ),
      ),
      subject: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      activate_user_on_success: v.optional(
        v.pipe(v.boolean(), v.description('Activate users upon completion of stage.')),
      ),
      recovery_max_attempts: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      recovery_cache_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
    }),
  )
  .output(EmailStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesEmailStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'EmailStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesEmailStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'EmailStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      use_global_settings: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
          ),
        ),
      ),
      host: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      port: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      username: v.optional(v.string()),
      password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      use_tls: v.optional(v.boolean()),
      use_ssl: v.optional(v.boolean()),
      timeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      from_address: v.optional(
        v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(254)),
      ),
      token_expiry: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        ),
      ),
      subject: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      activate_user_on_success: v.optional(
        v.pipe(v.boolean(), v.description('Activate users upon completion of stage.')),
      ),
      recovery_max_attempts: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      recovery_cache_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
          ),
        ),
      ),
    }),
  )
  .output(EmailStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEmailStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/email/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEmailTemplates = os
  .route({
    method: 'GET',
    path: '/stages/email/templates/',
    tags: ['stages'],
    description: 'Get all available templates, including custom templates',
  })
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEndpoints = os
  .route({
    method: 'GET',
    path: '/stages/endpoints/',
    tags: ['stages'],
    description: 'EndpointStage Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedEndpointStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesEndpoints = os
  .route({
    method: 'POST',
    path: '/stages/endpoints/',
    tags: ['stages'],
    description: 'EndpointStage Viewset',
    successStatus: 201,
  })
  .input(EndpointStageRequestSchema)
  .output(EndpointStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEndpointsStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/endpoints/{stage_uuid}/',
    tags: ['stages'],
    description: 'EndpointStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(EndpointStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesEndpointsStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/endpoints/{stage_uuid}/',
    tags: ['stages'],
    description: 'EndpointStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      connector: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      mode: v.optional(StageModeEnumSchema),
    }),
  )
  .output(EndpointStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesEndpointsStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/endpoints/{stage_uuid}/',
    tags: ['stages'],
    description: 'EndpointStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesEndpointsStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/endpoints/{stage_uuid}/',
    tags: ['stages'],
    description: 'EndpointStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      connector: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      mode: v.optional(StageModeEnumSchema),
    }),
  )
  .output(EndpointStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEndpointsStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/endpoints/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesIdentification = os
  .route({
    method: 'GET',
    path: '/stages/identification/',
    tags: ['stages'],
    description: 'IdentificationStage Viewset',
  })
  .input(
    v.object({
      captcha_stage: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      case_insensitive_matching: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      password_stage: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      passwordless_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      recovery_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
      show_matched_user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      show_source_labels: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      webauthn_stage: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedIdentificationStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesIdentification = os
  .route({
    method: 'POST',
    path: '/stages/identification/',
    tags: ['stages'],
    description: 'IdentificationStage Viewset',
    successStatus: 201,
  })
  .input(IdentificationStageRequestSchema)
  .output(IdentificationStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesIdentificationStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/identification/{stage_uuid}/',
    tags: ['stages'],
    description: 'IdentificationStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(IdentificationStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesIdentificationStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/identification/{stage_uuid}/',
    tags: ['stages'],
    description: 'IdentificationStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      user_fields: v.optional(
        v.pipe(
          v.array(UserFieldsEnumSchema),
          v.description(
            'Fields of the user object to match against. (Hold shift to select multiple options)',
          ),
        ),
      ),
      password_stage: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When set, shows a password field, instead of showing the password field as separate step.',
          ),
        ),
      ),
      captcha_stage: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
          ),
        ),
      ),
      case_insensitive_matching: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When enabled, user fields are matched regardless of their casing.'),
        ),
      ),
      show_matched_user: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
          ),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional enrollment flow, which is linked at the bottom of the page.'),
        ),
      ),
      recovery_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional recovery flow, which is linked at the bottom of the page.'),
        ),
      ),
      passwordless_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional passwordless flow, which is linked at the bottom of the page.'),
        ),
      ),
      sources: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Specify which sources should be shown.'),
        ),
      ),
      show_source_labels: v.optional(v.boolean()),
      pretend_user_exists: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
          ),
        ),
      ),
      enable_remember_me: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
          ),
        ),
      ),
      webauthn_stage: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
          ),
        ),
      ),
    }),
  )
  .output(IdentificationStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesIdentificationStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/identification/{stage_uuid}/',
    tags: ['stages'],
    description: 'IdentificationStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesIdentificationStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/identification/{stage_uuid}/',
    tags: ['stages'],
    description: 'IdentificationStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      user_fields: v.optional(
        v.pipe(
          v.array(UserFieldsEnumSchema),
          v.description(
            'Fields of the user object to match against. (Hold shift to select multiple options)',
          ),
        ),
      ),
      password_stage: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When set, shows a password field, instead of showing the password field as separate step.',
          ),
        ),
      ),
      captcha_stage: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
          ),
        ),
      ),
      case_insensitive_matching: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When enabled, user fields are matched regardless of their casing.'),
        ),
      ),
      show_matched_user: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
          ),
        ),
      ),
      enrollment_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional enrollment flow, which is linked at the bottom of the page.'),
        ),
      ),
      recovery_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional recovery flow, which is linked at the bottom of the page.'),
        ),
      ),
      passwordless_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optional passwordless flow, which is linked at the bottom of the page.'),
        ),
      ),
      sources: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Specify which sources should be shown.'),
        ),
      ),
      show_source_labels: v.optional(v.boolean()),
      pretend_user_exists: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
          ),
        ),
      ),
      enable_remember_me: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
          ),
        ),
      ),
      webauthn_stage: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
          ),
        ),
      ),
    }),
  )
  .output(IdentificationStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesIdentificationStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/identification/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesInvitationInvitations = os
  .route({
    method: 'GET',
    path: '/stages/invitation/invitations/',
    tags: ['stages'],
    description: 'Invitation Viewset',
  })
  .input(
    v.object({
      created_by__username: v.optional(v.string()),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      flow__slug: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedInvitationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesInvitationInvitations = os
  .route({
    method: 'POST',
    path: '/stages/invitation/invitations/',
    tags: ['stages'],
    description: 'Invitation Viewset',
    successStatus: 201,
  })
  .input(InvitationRequestSchema)
  .output(InvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesInvitationInvitationsInviteUuid = os
  .route({
    method: 'GET',
    path: '/stages/invitation/invitations/{invite_uuid}/',
    tags: ['stages'],
    description: 'Invitation Viewset',
  })
  .input(
    v.object({
      invite_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(InvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesInvitationInvitationsInviteUuid = os
  .route({
    method: 'PUT',
    path: '/stages/invitation/invitations/{invite_uuid}/',
    tags: ['stages'],
    description: 'Invitation Viewset',
  })
  .input(
    v.object({
      invite_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1)),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      fixed_data: v.optional(v.record(v.string(), v.any())),
      single_use: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When enabled, the invitation will be deleted after usage.'),
        ),
      ),
      flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('When set, only the configured flow can use this invitation.'),
        ),
      ),
    }),
  )
  .output(InvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesInvitationInvitationsInviteUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/invitation/invitations/{invite_uuid}/',
    tags: ['stages'],
    description: 'Invitation Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      invite_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesInvitationInvitationsInviteUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/invitation/invitations/{invite_uuid}/',
    tags: ['stages'],
    description: 'Invitation Viewset',
  })
  .input(
    v.object({
      invite_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1))),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      fixed_data: v.optional(v.record(v.string(), v.any())),
      single_use: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When enabled, the invitation will be deleted after usage.'),
        ),
      ),
      flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('When set, only the configured flow can use this invitation.'),
        ),
      ),
    }),
  )
  .output(InvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesInvitationInvitationsInviteUuidSendEmail = os
  .route({
    method: 'POST',
    path: '/stages/invitation/invitations/{invite_uuid}/send_email/',
    tags: ['stages'],
    description: 'Send invitation link via email to one or more addresses',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      invite_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      email_addresses: v.array(v.any()),
      cc_addresses: v.optional(v.array(v.any())),
      bcc_addresses: v.optional(v.array(v.any())),
      template: v.optional(v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'invitation')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesInvitationInvitationsInviteUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/invitation/invitations/{invite_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      invite_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesInvitationStages = os
  .route({
    method: 'GET',
    path: '/stages/invitation/stages/',
    tags: ['stages'],
    description: 'InvitationStage Viewset',
  })
  .input(
    v.object({
      continue_flow_without_invitation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      no_flows: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedInvitationStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesInvitationStages = os
  .route({
    method: 'POST',
    path: '/stages/invitation/stages/',
    tags: ['stages'],
    description: 'InvitationStage Viewset',
    successStatus: 201,
  })
  .input(InvitationStageRequestSchema)
  .output(InvitationStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesInvitationStagesStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/invitation/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'InvitationStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(InvitationStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesInvitationStagesStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/invitation/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'InvitationStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      continue_flow_without_invitation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
          ),
        ),
      ),
    }),
  )
  .output(InvitationStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesInvitationStagesStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/invitation/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'InvitationStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesInvitationStagesStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/invitation/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'InvitationStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      continue_flow_without_invitation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
          ),
        ),
      ),
    }),
  )
  .output(InvitationStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesInvitationStagesStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/invitation/stages/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesMtls = os
  .route({
    method: 'GET',
    path: '/stages/mtls/',
    tags: ['stages'],
    description: 'MutualTLSStage Viewset',
  })
  .input(
    v.object({
      cert_attribute: v.optional(CertAttributeEnumSchema),
      certificate_authorities: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      mode: v.optional(StageModeEnumSchema),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      user_attribute: v.optional(UserAttributeEnumSchema),
    }),
  )
  .output(PaginatedMutualTLSStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesMtls = os
  .route({
    method: 'POST',
    path: '/stages/mtls/',
    tags: ['stages'],
    description: 'MutualTLSStage Viewset',
    successStatus: 201,
  })
  .input(MutualTLSStageRequestSchema)
  .output(MutualTLSStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesMtlsStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/mtls/{stage_uuid}/',
    tags: ['stages'],
    description: 'MutualTLSStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(MutualTLSStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesMtlsStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/mtls/{stage_uuid}/',
    tags: ['stages'],
    description: 'MutualTLSStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      mode: StageModeEnumSchema,
      certificate_authorities: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
          ),
        ),
      ),
      cert_attribute: CertAttributeEnumSchema,
      user_attribute: UserAttributeEnumSchema,
    }),
  )
  .output(MutualTLSStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesMtlsStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/mtls/{stage_uuid}/',
    tags: ['stages'],
    description: 'MutualTLSStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesMtlsStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/mtls/{stage_uuid}/',
    tags: ['stages'],
    description: 'MutualTLSStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      mode: v.optional(StageModeEnumSchema),
      certificate_authorities: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
          ),
        ),
      ),
      cert_attribute: v.optional(CertAttributeEnumSchema),
      user_attribute: v.optional(UserAttributeEnumSchema),
    }),
  )
  .output(MutualTLSStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesMtlsStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/mtls/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPassword = os
  .route({
    method: 'GET',
    path: '/stages/password/',
    tags: ['stages'],
    description: 'PasswordStage Viewset',
  })
  .input(
    v.object({
      allow_show_password: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      configure_flow: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      failed_attempts_before_cancel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      failed_attempts_before_lockout: v.optional(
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
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedPasswordStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesPassword = os
  .route({
    method: 'POST',
    path: '/stages/password/',
    tags: ['stages'],
    description: 'PasswordStage Viewset',
    successStatus: 201,
  })
  .input(PasswordStageRequestSchema)
  .output(PasswordStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPasswordStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/password/{stage_uuid}/',
    tags: ['stages'],
    description: 'PasswordStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PasswordStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesPasswordStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/password/{stage_uuid}/',
    tags: ['stages'],
    description: 'PasswordStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      backends: v.pipe(
        v.array(BackendsEnumSchema),
        v.description('Selection of backends to test the password against.'),
      ),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      failed_attempts_before_cancel: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
          ),
        ),
      ),
      failed_attempts_before_lockout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
          ),
        ),
      ),
      last_attempt_warning_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
          ),
        ),
      ),
      lockout_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
          ),
        ),
      ),
      allow_show_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "When enabled, provides a 'show password' button with the password input field.",
          ),
        ),
      ),
    }),
  )
  .output(PasswordStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesPasswordStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/password/{stage_uuid}/',
    tags: ['stages'],
    description: 'PasswordStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesPasswordStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/password/{stage_uuid}/',
    tags: ['stages'],
    description: 'PasswordStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      backends: v.optional(
        v.pipe(
          v.array(BackendsEnumSchema),
          v.description('Selection of backends to test the password against.'),
        ),
      ),
      configure_flow: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          ),
        ),
      ),
      failed_attempts_before_cancel: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
          ),
        ),
      ),
      failed_attempts_before_lockout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
          ),
        ),
      ),
      last_attempt_warning_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
          ),
        ),
      ),
      lockout_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
          ),
        ),
      ),
      allow_show_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "When enabled, provides a 'show password' button with the password input field.",
          ),
        ),
      ),
    }),
  )
  .output(PasswordStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPasswordStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/password/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPromptPrompts = os
  .route({
    method: 'GET',
    path: '/stages/prompt/prompts/',
    tags: ['stages'],
    description: 'Prompt Viewset',
  })
  .input(
    v.object({
      field_key: v.optional(v.string()),
      label: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      placeholder: v.optional(v.string()),
      search: v.optional(v.string()),
      type: v.optional(PromptTypeEnumSchema),
    }),
  )
  .output(PaginatedPromptListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesPromptPrompts = os
  .route({
    method: 'POST',
    path: '/stages/prompt/prompts/',
    tags: ['stages'],
    description: 'Prompt Viewset',
    successStatus: 201,
  })
  .input(PromptRequestSchema)
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPromptPromptsPromptUuid = os
  .route({
    method: 'GET',
    path: '/stages/prompt/prompts/{prompt_uuid}/',
    tags: ['stages'],
    description: 'Prompt Viewset',
  })
  .input(
    v.object({
      prompt_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesPromptPromptsPromptUuid = os
  .route({
    method: 'PUT',
    path: '/stages/prompt/prompts/{prompt_uuid}/',
    tags: ['stages'],
    description: 'Prompt Viewset',
  })
  .input(
    v.object({
      prompt_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      field_key: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Name of the form field, also used to store the value'),
      ),
      label: v.pipe(v.string(), v.minCodePoints(1)),
      type: PromptTypeEnumSchema,
      required: v.optional(v.boolean()),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
          ),
        ),
      ),
      initial_value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
          ),
        ),
      ),
      order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sub_text: v.optional(v.string()),
      placeholder_expression: v.optional(v.boolean()),
      initial_value_expression: v.optional(v.boolean()),
    }),
  )
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesPromptPromptsPromptUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/prompt/prompts/{prompt_uuid}/',
    tags: ['stages'],
    description: 'Prompt Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      prompt_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesPromptPromptsPromptUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/prompt/prompts/{prompt_uuid}/',
    tags: ['stages'],
    description: 'Prompt Viewset',
  })
  .input(
    v.object({
      prompt_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      field_key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Name of the form field, also used to store the value'),
        ),
      ),
      label: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      type: v.optional(PromptTypeEnumSchema),
      required: v.optional(v.boolean()),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
          ),
        ),
      ),
      initial_value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
          ),
        ),
      ),
      order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      sub_text: v.optional(v.string()),
      placeholder_expression: v.optional(v.boolean()),
      initial_value_expression: v.optional(v.boolean()),
    }),
  )
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPromptPromptsPromptUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/prompt/prompts/{prompt_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      prompt_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesPromptPromptsPreview = os
  .route({
    method: 'POST',
    path: '/stages/prompt/prompts/preview/',
    tags: ['stages'],
    description: 'Preview a prompt as a challenge, just like a flow would receive',
  })
  .input(PromptRequestSchema)
  .output(PromptChallengeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPromptStages = os
  .route({
    method: 'GET',
    path: '/stages/prompt/stages/',
    tags: ['stages'],
    description: 'PromptStage Viewset',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      validation_policies: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
    }),
  )
  .output(PaginatedPromptStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesPromptStages = os
  .route({
    method: 'POST',
    path: '/stages/prompt/stages/',
    tags: ['stages'],
    description: 'PromptStage Viewset',
    successStatus: 201,
  })
  .input(PromptStageRequestSchema)
  .output(PromptStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPromptStagesStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/prompt/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'PromptStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PromptStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesPromptStagesStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/prompt/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'PromptStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      fields: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      validation_policies: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(PromptStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesPromptStagesStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/prompt/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'PromptStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesPromptStagesStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/prompt/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'PromptStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      fields: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      validation_policies: v.optional(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(PromptStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPromptStagesStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/prompt/stages/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesRedirect = os
  .route({
    method: 'GET',
    path: '/stages/redirect/',
    tags: ['stages'],
    description: 'RedirectStage Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(PaginatedRedirectStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesRedirect = os
  .route({
    method: 'POST',
    path: '/stages/redirect/',
    tags: ['stages'],
    description: 'RedirectStage Viewset',
    successStatus: 201,
  })
  .input(RedirectStageRequestSchema)
  .output(RedirectStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesRedirectStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/redirect/{stage_uuid}/',
    tags: ['stages'],
    description: 'RedirectStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(RedirectStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesRedirectStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/redirect/{stage_uuid}/',
    tags: ['stages'],
    description: 'RedirectStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      keep_context: v.optional(v.boolean()),
      mode: RedirectStageModeEnumSchema,
      target_static: v.optional(v.string()),
      target_flow: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(RedirectStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesRedirectStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/redirect/{stage_uuid}/',
    tags: ['stages'],
    description: 'RedirectStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesRedirectStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/redirect/{stage_uuid}/',
    tags: ['stages'],
    description: 'RedirectStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      keep_context: v.optional(v.boolean()),
      mode: v.optional(RedirectStageModeEnumSchema),
      target_static: v.optional(v.string()),
      target_flow: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(RedirectStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesRedirectStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/redirect/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesSource = os
  .route({
    method: 'GET',
    path: '/stages/source/',
    tags: ['stages'],
    description: 'SourceStage Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      resume_timeout: v.optional(v.string()),
      search: v.optional(v.string()),
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedSourceStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesSource = os
  .route({
    method: 'POST',
    path: '/stages/source/',
    tags: ['stages'],
    description: 'SourceStage Viewset',
    successStatus: 201,
  })
  .input(SourceStageRequestSchema)
  .output(SourceStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesSourceStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/source/{stage_uuid}/',
    tags: ['stages'],
    description: 'SourceStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SourceStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesSourceStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/source/{stage_uuid}/',
    tags: ['stages'],
    description: 'SourceStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      source: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      resume_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
      resume_on_match_failures: v.optional(
        v.pipe(
          v.array(ResumeOnMatchFailuresEnumSchema),
          v.description('Source matching failure reasons for which the flow should resume.'),
        ),
      ),
    }),
  )
  .output(SourceStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesSourceStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/source/{stage_uuid}/',
    tags: ['stages'],
    description: 'SourceStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesSourceStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/source/{stage_uuid}/',
    tags: ['stages'],
    description: 'SourceStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      source: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      resume_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
      resume_on_match_failures: v.optional(
        v.pipe(
          v.array(ResumeOnMatchFailuresEnumSchema),
          v.description('Source matching failure reasons for which the flow should resume.'),
        ),
      ),
    }),
  )
  .output(SourceStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesSourceStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/source/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserDelete = os
  .route({
    method: 'GET',
    path: '/stages/user_delete/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedUserDeleteStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesUserDelete = os
  .route({
    method: 'POST',
    path: '/stages/user_delete/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
    successStatus: 201,
  })
  .input(UserDeleteStageRequestSchema)
  .output(UserDeleteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserDeleteStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/user_delete/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(UserDeleteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesUserDeleteStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/user_delete/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(UserDeleteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesUserDeleteStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/user_delete/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesUserDeleteStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/user_delete/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(UserDeleteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserDeleteStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/user_delete/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLogin = os
  .route({
    method: 'GET',
    path: '/stages/user_login/',
    tags: ['stages'],
    description: 'UserLoginStage Viewset',
  })
  .input(
    v.object({
      geoip_binding: v.optional(
        v.pipe(
          GeoipBindingEnumSchema,
          v.description('Bind sessions created by this stage to the configured GeoIP location\n\n'),
        ),
      ),
      name: v.optional(v.string()),
      network_binding: v.optional(
        v.pipe(
          NetworkBindingEnumSchema,
          v.description('Bind sessions created by this stage to the configured network\n\n'),
        ),
      ),
      ordering: v.optional(v.string()),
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
      remember_device: v.optional(v.string()),
      remember_me_offset: v.optional(v.string()),
      search: v.optional(v.string()),
      session_duration: v.optional(v.string()),
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      terminate_other_sessions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PaginatedUserLoginStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesUserLogin = os
  .route({
    method: 'POST',
    path: '/stages/user_login/',
    tags: ['stages'],
    description: 'UserLoginStage Viewset',
    successStatus: 201,
  })
  .input(UserLoginStageRequestSchema)
  .output(UserLoginStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLoginStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/user_login/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLoginStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(UserLoginStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesUserLoginStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/user_login/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLoginStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      session_duration: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
      terminate_other_sessions: v.optional(
        v.pipe(v.boolean(), v.description('Terminate all other sessions of the user logging in.')),
      ),
      remember_me_offset: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
      network_binding: v.optional(
        v.pipe(
          NetworkBindingEnumSchema,
          v.description('Bind sessions created by this stage to the configured network'),
        ),
      ),
      geoip_binding: v.optional(
        v.pipe(
          GeoipBindingEnumSchema,
          v.description('Bind sessions created by this stage to the configured GeoIP location'),
        ),
      ),
      remember_device: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
    }),
  )
  .output(UserLoginStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesUserLoginStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/user_login/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLoginStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesUserLoginStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/user_login/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLoginStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      session_duration: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
      terminate_other_sessions: v.optional(
        v.pipe(v.boolean(), v.description('Terminate all other sessions of the user logging in.')),
      ),
      remember_me_offset: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
      network_binding: v.optional(
        v.pipe(
          NetworkBindingEnumSchema,
          v.description('Bind sessions created by this stage to the configured network'),
        ),
      ),
      geoip_binding: v.optional(
        v.pipe(
          GeoipBindingEnumSchema,
          v.description('Bind sessions created by this stage to the configured GeoIP location'),
        ),
      ),
      remember_device: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        ),
      ),
    }),
  )
  .output(UserLoginStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLoginStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/user_login/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLogout = os
  .route({
    method: 'GET',
    path: '/stages/user_logout/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedUserLogoutStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesUserLogout = os
  .route({
    method: 'POST',
    path: '/stages/user_logout/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
    successStatus: 201,
  })
  .input(UserLogoutStageRequestSchema)
  .output(UserLogoutStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLogoutStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/user_logout/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(UserLogoutStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesUserLogoutStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/user_logout/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(UserLogoutStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesUserLogoutStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/user_logout/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesUserLogoutStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/user_logout/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(UserLogoutStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLogoutStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/user_logout/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserWrite = os
  .route({
    method: 'GET',
    path: '/stages/user_write/',
    tags: ['stages'],
    description: 'UserWriteStage Viewset',
  })
  .input(
    v.object({
      create_users_as_inactive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      create_users_group: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
      stage_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      user_creation_mode: v.optional(UserCreationModeEnumSchema),
      user_path_template: v.optional(v.string()),
      user_type: v.optional(UserTypeEnumSchema),
    }),
  )
  .output(PaginatedUserWriteStageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesUserWrite = os
  .route({
    method: 'POST',
    path: '/stages/user_write/',
    tags: ['stages'],
    description: 'UserWriteStage Viewset',
    successStatus: 201,
  })
  .input(UserWriteStageRequestSchema)
  .output(UserWriteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserWriteStageUuid = os
  .route({
    method: 'GET',
    path: '/stages/user_write/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserWriteStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(UserWriteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesUserWriteStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/user_write/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserWriteStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      user_creation_mode: v.optional(UserCreationModeEnumSchema),
      create_users_as_inactive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When set, newly created users are inactive and cannot login.'),
        ),
      ),
      create_users_group: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optionally add newly created users to this group.'),
        ),
      ),
      user_type: v.optional(UserTypeEnumSchema),
      user_path_template: v.optional(v.string()),
    }),
  )
  .output(UserWriteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStagesUserWriteStageUuid = os
  .route({
    method: 'DELETE',
    path: '/stages/user_write/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserWriteStage Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesUserWriteStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/user_write/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserWriteStage Viewset',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      user_creation_mode: v.optional(UserCreationModeEnumSchema),
      create_users_as_inactive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('When set, newly created users are inactive and cannot login.'),
        ),
      ),
      create_users_group: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Optionally add newly created users to this group.'),
        ),
      ),
      user_type: v.optional(UserTypeEnumSchema),
      user_path_template: v.optional(v.string()),
    }),
  )
  .output(UserWriteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserWriteStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/user_write/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      stage_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
