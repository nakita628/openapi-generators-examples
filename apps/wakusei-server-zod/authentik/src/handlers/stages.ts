import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      deactivate_user: z.stringbool().exactOptional(),
      delete_sessions: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      revoke_tokens: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      self_service_completion_flow: z.uuid().exactOptional(),
      set_unusable_password: z.stringbool().exactOptional(),
      stage_uuid: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      deactivate_user: z
        .boolean()
        .meta({ description: 'Deactivate the user account (set is_active to False)' })
        .exactOptional(),
      set_unusable_password: z
        .boolean()
        .meta({ description: 'Set an unusable password for the user' })
        .exactOptional(),
      delete_sessions: z
        .boolean()
        .meta({ description: 'Delete all active sessions for the user' })
        .exactOptional(),
      revoke_tokens: z
        .boolean()
        .meta({
          description:
            'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
        })
        .exactOptional(),
      self_service_completion_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAccountLockdownStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/account_lockdown/{stage_uuid}/',
    tags: ['stages'],
    description: 'AccountLockdownStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      deactivate_user: z
        .boolean()
        .meta({ description: 'Deactivate the user account (set is_active to False)' })
        .exactOptional(),
      set_unusable_password: z
        .boolean()
        .meta({ description: 'Set an unusable password for the user' })
        .exactOptional(),
      delete_sessions: z
        .boolean()
        .meta({ description: 'Delete all active sessions for the user' })
        .exactOptional(),
      revoke_tokens: z
        .boolean()
        .meta({
          description:
            'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
        })
        .exactOptional(),
      self_service_completion_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAll = os
  .route({ method: 'GET', path: '/stages/all/', tags: ['stages'], description: 'Stage Viewset' })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAllStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/all/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAllTypes = os
  .route({
    method: 'GET',
    path: '/stages/all/types/',
    tags: ['stages'],
    description: 'Get all creatable types',
  })
  .output(z.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAllUserSettings = os
  .route({
    method: 'GET',
    path: '/stages/all/user_settings/',
    tags: ['stages'],
    description: 'Get all stages the user can configure',
  })
  .output(z.array(UserSettingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorDuo = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/duo/',
    tags: ['stages'],
    description: 'AuthenticatorDuoStage Viewset',
  })
  .input(
    z.object({
      api_hostname: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      configure_flow: z.uuid().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      client_id: z.string().min(1),
      client_secret: z.string().min(1).meta({ writeOnly: true }),
      api_hostname: z.string().min(1),
      admin_integration_key: z.string().exactOptional(),
      admin_secret_key: z.string().meta({ writeOnly: true }).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorDuoStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/duo/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorDuoStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      client_id: z.string().min(1).exactOptional(),
      client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
      api_hostname: z.string().min(1).exactOptional(),
      admin_integration_key: z.string().exactOptional(),
      admin_secret_key: z.string().meta({ writeOnly: true }).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({ stage_uuid: z.uuid(), duo_user_id: z.string().min(1), username: z.string().min(1) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStagesAuthenticatorDuoStageUuidImportDevicesAutomatic = os
  .route({
    method: 'POST',
    path: '/stages/authenticator/duo/{stage_uuid}/import_devices_automatic/',
    tags: ['stages'],
    description: 'Import duo devices into authentik',
  })
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(AuthenticatorDuoStageDeviceImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorDuoStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/duo/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorEmail = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/email/',
    tags: ['stages'],
    description: 'AuthenticatorEmailStage Viewset',
  })
  .input(
    z.object({
      configure_flow: z.uuid().exactOptional(),
      friendly_name: z.string().exactOptional(),
      from_address: z.string().exactOptional(),
      host: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      password: z.string().exactOptional(),
      port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      stage_uuid: z.uuid().exactOptional(),
      subject: z.string().exactOptional(),
      template: z.string().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      token_expiry: z.string().exactOptional(),
      use_global_settings: z.stringbool().exactOptional(),
      use_ssl: z.stringbool().exactOptional(),
      use_tls: z.stringbool().exactOptional(),
      username: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      use_global_settings: z
        .boolean()
        .meta({
          description:
            'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        })
        .exactOptional(),
      host: z.string().min(1).exactOptional(),
      port: z.int().min(-2147483648).max(2147483647).exactOptional(),
      username: z.string().exactOptional(),
      password: z.string().meta({ writeOnly: true }).exactOptional(),
      use_tls: z.boolean().exactOptional(),
      use_ssl: z.boolean().exactOptional(),
      timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
      from_address: z.email().min(1).max(254).exactOptional(),
      subject: z.string().min(1).exactOptional(),
      token_expiry: z
        .string()
        .min(1)
        .meta({
          description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
        })
        .exactOptional(),
      template: z.string().min(1).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorEmailStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEmailStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      use_global_settings: z
        .boolean()
        .meta({
          description:
            'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        })
        .exactOptional(),
      host: z.string().min(1).exactOptional(),
      port: z.int().min(-2147483648).max(2147483647).exactOptional(),
      username: z.string().exactOptional(),
      password: z.string().meta({ writeOnly: true }).exactOptional(),
      use_tls: z.boolean().exactOptional(),
      use_ssl: z.boolean().exactOptional(),
      timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
      from_address: z.email().min(1).max(254).exactOptional(),
      subject: z.string().min(1).exactOptional(),
      token_expiry: z
        .string()
        .min(1)
        .meta({
          description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
        })
        .exactOptional(),
      template: z.string().min(1).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorEndpointGdtc = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/endpoint_gdtc/',
    tags: ['stages'],
    description: 'AuthenticatorEndpointGDTCStage Viewset',
  })
  .input(
    z.object({
      configure_flow: z.uuid().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      credentials: z.record(z.string(), z.any()),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorEndpointGdtcStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorEndpointGDTCStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      credentials: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorSms = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/sms/',
    tags: ['stages'],
    description: 'AuthenticatorSMSStage Viewset',
  })
  .input(
    z.object({
      account_sid: z.string().exactOptional(),
      auth: z.string().exactOptional(),
      auth_password: z.string().exactOptional(),
      auth_type: AuthTypeEnumSchema.exactOptional(),
      configure_flow: z.uuid().exactOptional(),
      friendly_name: z.string().exactOptional(),
      from_number: z.string().exactOptional(),
      mapping: z.uuid().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      provider: ProviderEnumSchema.exactOptional(),
      search: z.string().exactOptional(),
      stage_uuid: z.uuid().exactOptional(),
      verify_only: z.stringbool().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      provider: ProviderEnumSchema,
      from_number: z.string().min(1),
      account_sid: z.string().min(1),
      auth: z.string().min(1).meta({ writeOnly: true }),
      auth_password: z.string().meta({ writeOnly: true }).exactOptional(),
      auth_type: AuthTypeEnumSchema.exactOptional(),
      verify_only: z
        .boolean()
        .meta({
          description:
            'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
        })
        .exactOptional(),
      mapping: z
        .uuid()
        .nullable()
        .meta({ description: 'Optionally modify the payload being sent to custom providers.' })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorSmsStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/sms/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorSMSStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      provider: ProviderEnumSchema.exactOptional(),
      from_number: z.string().min(1).exactOptional(),
      account_sid: z.string().min(1).exactOptional(),
      auth: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
      auth_password: z.string().meta({ writeOnly: true }).exactOptional(),
      auth_type: AuthTypeEnumSchema.exactOptional(),
      verify_only: z
        .boolean()
        .meta({
          description:
            'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
        })
        .exactOptional(),
      mapping: z
        .uuid()
        .nullable()
        .meta({ description: 'Optionally modify the payload being sent to custom providers.' })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorStatic = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/static/',
    tags: ['stages'],
    description: 'AuthenticatorStaticStage Viewset',
  })
  .input(
    z.object({
      configure_flow: z.uuid().exactOptional(),
      friendly_name: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
      token_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      token_length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      token_count: z.int().min(0).max(2147483647).exactOptional(),
      token_length: z.int().min(0).max(100).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorStaticStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/static/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorStaticStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      token_count: z.int().min(0).max(2147483647).exactOptional(),
      token_length: z.int().min(0).max(100).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorTotp = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/totp/',
    tags: ['stages'],
    description: 'AuthenticatorTOTPStage Viewset',
  })
  .input(
    z.object({
      configure_flow: z.uuid().exactOptional(),
      digits: DigitsEnumSchema.exactOptional(),
      friendly_name: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorTotpStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/totp/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorTOTPStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      digits: DigitsEnumSchema.exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorValidate = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/validate/',
    tags: ['stages'],
    description: 'AuthenticatorValidateStage Viewset',
  })
  .input(
    z.object({
      configuration_stages: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
      device_classes: z
        .array(DeviceClassesEnumSchema)
        .meta({ description: 'Device classes which can be used to authenticate' })
        .exactOptional(),
      configuration_stages: z
        .array(z.uuid())
        .meta({
          description:
            "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
        })
        .exactOptional(),
      last_auth_threshold: z
        .string()
        .min(1)
        .meta({
          description:
            "If any of the user's device has been used within this threshold, this stage will be skipped",
        })
        .exactOptional(),
      webauthn_user_verification: UserVerificationEnumSchema.meta({
        description: 'Enforce user verification for WebAuthn devices.',
      }).exactOptional(),
      webauthn_hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
      webauthn_additional_accepted_origins: z
        .array(z.string().min(1))
        .meta({
          description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
        })
        .exactOptional(),
      webauthn_allowed_device_types: z.array(z.uuid()).exactOptional(),
      email_otp_throttling_factor: z.number().exactOptional(),
      sms_otp_throttling_factor: z.number().exactOptional(),
      totp_otp_throttling_factor: z.number().exactOptional(),
      static_otp_throttling_factor: z.number().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorValidateStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/validate/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorValidateStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
      device_classes: z
        .array(DeviceClassesEnumSchema)
        .meta({ description: 'Device classes which can be used to authenticate' })
        .exactOptional(),
      configuration_stages: z
        .array(z.uuid())
        .meta({
          description:
            "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
        })
        .exactOptional(),
      last_auth_threshold: z
        .string()
        .min(1)
        .meta({
          description:
            "If any of the user's device has been used within this threshold, this stage will be skipped",
        })
        .exactOptional(),
      webauthn_user_verification: UserVerificationEnumSchema.meta({
        description: 'Enforce user verification for WebAuthn devices.',
      }).exactOptional(),
      webauthn_hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
      webauthn_additional_accepted_origins: z
        .array(z.string().min(1))
        .meta({
          description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
        })
        .exactOptional(),
      webauthn_allowed_device_types: z.array(z.uuid()).exactOptional(),
      email_otp_throttling_factor: z.number().exactOptional(),
      sms_otp_throttling_factor: z.number().exactOptional(),
      totp_otp_throttling_factor: z.number().exactOptional(),
      static_otp_throttling_factor: z.number().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorWebauthn = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/webauthn/',
    tags: ['stages'],
    description: 'AuthenticatorWebAuthnStage Viewset',
  })
  .input(
    z.object({
      authenticator_attachment: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          AuthenticatorAttachmentEnumSchema.nullable(),
        )
        .exactOptional(),
      configure_flow: z.uuid().exactOptional(),
      device_type_restrictions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      max_attempts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
      search: z.string().exactOptional(),
      user_verification: UserVerificationEnumSchema.exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      user_verification: UserVerificationEnumSchema.exactOptional(),
      authenticator_attachment: AuthenticatorAttachmentEnumSchema.nullable().exactOptional(),
      resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
      hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
      additional_accepted_origins: z
        .array(z.string().min(1))
        .meta({
          description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
        })
        .exactOptional(),
      device_type_restrictions: z.array(z.uuid()).exactOptional(),
      max_attempts: z.int().min(0).max(2147483647).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesAuthenticatorWebauthnStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/authenticator/webauthn/{stage_uuid}/',
    tags: ['stages'],
    description: 'AuthenticatorWebAuthnStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      friendly_name: z.string().exactOptional(),
      user_verification: UserVerificationEnumSchema.exactOptional(),
      authenticator_attachment: AuthenticatorAttachmentEnumSchema.nullable().exactOptional(),
      resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
      hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
      additional_accepted_origins: z
        .array(z.string().min(1))
        .meta({
          description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
        })
        .exactOptional(),
      device_type_restrictions: z.array(z.uuid()).exactOptional(),
      max_attempts: z.int().min(0).max(2147483647).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesAuthenticatorWebauthnDeviceTypes = os
  .route({
    method: 'GET',
    path: '/stages/authenticator/webauthn_device_types/',
    tags: ['stages'],
    description: 'WebAuthnDeviceType Viewset',
  })
  .input(
    z.object({
      aaguid: z.uuid().exactOptional(),
      description: z.string().exactOptional(),
      icon: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ aaguid: z.uuid() }))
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
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      public_key: z.string().exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      public_key: z
        .string()
        .min(1)
        .meta({ description: 'Public key, acquired your captcha Provider.' }),
      private_key: z
        .string()
        .min(1)
        .meta({ description: 'Private key, acquired your captcha Provider.', writeOnly: true }),
      js_url: z.string().min(1).exactOptional(),
      api_url: z.string().min(1).exactOptional(),
      request_content_type: RequestContentTypeEnumSchema.exactOptional(),
      interactive: z.boolean().exactOptional(),
      score_min_threshold: z.number().exactOptional(),
      score_max_threshold: z.number().exactOptional(),
      error_on_invalid_score: z
        .boolean()
        .meta({
          description:
            'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesCaptchaStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/captcha/{stage_uuid}/',
    tags: ['stages'],
    description: 'CaptchaStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      public_key: z
        .string()
        .min(1)
        .meta({ description: 'Public key, acquired your captcha Provider.' })
        .exactOptional(),
      private_key: z
        .string()
        .min(1)
        .meta({ description: 'Private key, acquired your captcha Provider.', writeOnly: true })
        .exactOptional(),
      js_url: z.string().min(1).exactOptional(),
      api_url: z.string().min(1).exactOptional(),
      request_content_type: RequestContentTypeEnumSchema.exactOptional(),
      interactive: z.boolean().exactOptional(),
      score_min_threshold: z.number().exactOptional(),
      score_max_threshold: z.number().exactOptional(),
      error_on_invalid_score: z
        .boolean()
        .meta({
          description:
            'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesConsent = os
  .route({
    method: 'GET',
    path: '/stages/consent/',
    tags: ['stages'],
    description: 'ConsentStage Viewset',
  })
  .input(
    z.object({
      consent_expire_in: z.string().exactOptional(),
      mode: ConsentModeEnumSchema.exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      mode: ConsentModeEnumSchema.exactOptional(),
      consent_expire_in: z
        .string()
        .min(1)
        .meta({
          description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesConsentStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/consent/{stage_uuid}/',
    tags: ['stages'],
    description: 'ConsentStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      mode: ConsentModeEnumSchema.exactOptional(),
      consent_expire_in: z
        .string()
        .min(1)
        .meta({
          description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesDeny = os
  .route({
    method: 'GET',
    path: '/stages/deny/',
    tags: ['stages'],
    description: 'DenyStage Viewset',
  })
  .input(
    z.object({
      deny_message: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      deny_message: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesDenyStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/deny/{stage_uuid}/',
    tags: ['stages'],
    description: 'DenyStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      deny_message: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesDummy = os
  .route({
    method: 'GET',
    path: '/stages/dummy/',
    tags: ['stages'],
    description: 'DummyStage Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
      throw_error: z.stringbool().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      throw_error: z.boolean().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesDummyStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/dummy/{stage_uuid}/',
    tags: ['stages'],
    description: 'DummyStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      throw_error: z.boolean().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEmail = os
  .route({
    method: 'GET',
    path: '/stages/email/',
    tags: ['stages'],
    description: 'EmailStage Viewset',
  })
  .input(
    z.object({
      activate_user_on_success: z.stringbool().exactOptional(),
      from_address: z.string().exactOptional(),
      host: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      subject: z.string().exactOptional(),
      template: z.string().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      token_expiry: z.string().exactOptional(),
      use_global_settings: z.stringbool().exactOptional(),
      use_ssl: z.stringbool().exactOptional(),
      use_tls: z.stringbool().exactOptional(),
      username: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      use_global_settings: z
        .boolean()
        .meta({
          description:
            'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        })
        .exactOptional(),
      host: z.string().min(1).exactOptional(),
      port: z.int().min(-2147483648).max(2147483647).exactOptional(),
      username: z.string().exactOptional(),
      password: z.string().meta({ writeOnly: true }).exactOptional(),
      use_tls: z.boolean().exactOptional(),
      use_ssl: z.boolean().exactOptional(),
      timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
      from_address: z.email().min(1).max(254).exactOptional(),
      token_expiry: z
        .string()
        .min(1)
        .meta({
          description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
        })
        .exactOptional(),
      subject: z.string().min(1).exactOptional(),
      template: z.string().min(1).exactOptional(),
      activate_user_on_success: z
        .boolean()
        .meta({ description: 'Activate users upon completion of stage.' })
        .exactOptional(),
      recovery_max_attempts: z.int().min(0).max(2147483647).exactOptional(),
      recovery_cache_timeout: z
        .string()
        .min(1)
        .meta({
          description:
            'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesEmailStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/email/{stage_uuid}/',
    tags: ['stages'],
    description: 'EmailStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      use_global_settings: z
        .boolean()
        .meta({
          description:
            'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        })
        .exactOptional(),
      host: z.string().min(1).exactOptional(),
      port: z.int().min(-2147483648).max(2147483647).exactOptional(),
      username: z.string().exactOptional(),
      password: z.string().meta({ writeOnly: true }).exactOptional(),
      use_tls: z.boolean().exactOptional(),
      use_ssl: z.boolean().exactOptional(),
      timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
      from_address: z.email().min(1).max(254).exactOptional(),
      token_expiry: z
        .string()
        .min(1)
        .meta({
          description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
        })
        .exactOptional(),
      subject: z.string().min(1).exactOptional(),
      template: z.string().min(1).exactOptional(),
      activate_user_on_success: z
        .boolean()
        .meta({ description: 'Activate users upon completion of stage.' })
        .exactOptional(),
      recovery_max_attempts: z.int().min(0).max(2147483647).exactOptional(),
      recovery_cache_timeout: z
        .string()
        .min(1)
        .meta({
          description:
            'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEmailTemplates = os
  .route({
    method: 'GET',
    path: '/stages/email/templates/',
    tags: ['stages'],
    description: 'Get all available templates, including custom templates',
  })
  .output(z.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesEndpoints = os
  .route({
    method: 'GET',
    path: '/stages/endpoints/',
    tags: ['stages'],
    description: 'EndpointStage Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      connector: z.uuid(),
      mode: StageModeEnumSchema.exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesEndpointsStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/endpoints/{stage_uuid}/',
    tags: ['stages'],
    description: 'EndpointStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      connector: z.uuid().exactOptional(),
      mode: StageModeEnumSchema.exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesIdentification = os
  .route({
    method: 'GET',
    path: '/stages/identification/',
    tags: ['stages'],
    description: 'IdentificationStage Viewset',
  })
  .input(
    z.object({
      captcha_stage: z.uuid().exactOptional(),
      case_insensitive_matching: z.stringbool().exactOptional(),
      enrollment_flow: z.uuid().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      password_stage: z.uuid().exactOptional(),
      passwordless_flow: z.uuid().exactOptional(),
      recovery_flow: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
      show_matched_user: z.stringbool().exactOptional(),
      show_source_labels: z.stringbool().exactOptional(),
      webauthn_stage: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      user_fields: z
        .array(UserFieldsEnumSchema)
        .meta({
          description:
            'Fields of the user object to match against. (Hold shift to select multiple options)',
        })
        .exactOptional(),
      password_stage: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, shows a password field, instead of showing the password field as separate step.',
        })
        .exactOptional(),
      captcha_stage: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        })
        .exactOptional(),
      case_insensitive_matching: z
        .boolean()
        .meta({ description: 'When enabled, user fields are matched regardless of their casing.' })
        .exactOptional(),
      show_matched_user: z
        .boolean()
        .meta({
          description:
            "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
        })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({
          description: 'Optional enrollment flow, which is linked at the bottom of the page.',
        })
        .exactOptional(),
      recovery_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional recovery flow, which is linked at the bottom of the page.' })
        .exactOptional(),
      passwordless_flow: z
        .uuid()
        .nullable()
        .meta({
          description: 'Optional passwordless flow, which is linked at the bottom of the page.',
        })
        .exactOptional(),
      sources: z
        .array(z.uuid())
        .meta({ description: 'Specify which sources should be shown.' })
        .exactOptional(),
      show_source_labels: z.boolean().exactOptional(),
      pretend_user_exists: z
        .boolean()
        .meta({
          description:
            'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
        })
        .exactOptional(),
      enable_remember_me: z
        .boolean()
        .meta({
          description:
            "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
        })
        .exactOptional(),
      webauthn_stage: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesIdentificationStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/identification/{stage_uuid}/',
    tags: ['stages'],
    description: 'IdentificationStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      user_fields: z
        .array(UserFieldsEnumSchema)
        .meta({
          description:
            'Fields of the user object to match against. (Hold shift to select multiple options)',
        })
        .exactOptional(),
      password_stage: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, shows a password field, instead of showing the password field as separate step.',
        })
        .exactOptional(),
      captcha_stage: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        })
        .exactOptional(),
      case_insensitive_matching: z
        .boolean()
        .meta({ description: 'When enabled, user fields are matched regardless of their casing.' })
        .exactOptional(),
      show_matched_user: z
        .boolean()
        .meta({
          description:
            "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
        })
        .exactOptional(),
      enrollment_flow: z
        .uuid()
        .nullable()
        .meta({
          description: 'Optional enrollment flow, which is linked at the bottom of the page.',
        })
        .exactOptional(),
      recovery_flow: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional recovery flow, which is linked at the bottom of the page.' })
        .exactOptional(),
      passwordless_flow: z
        .uuid()
        .nullable()
        .meta({
          description: 'Optional passwordless flow, which is linked at the bottom of the page.',
        })
        .exactOptional(),
      sources: z
        .array(z.uuid())
        .meta({ description: 'Specify which sources should be shown.' })
        .exactOptional(),
      show_source_labels: z.boolean().exactOptional(),
      pretend_user_exists: z
        .boolean()
        .meta({
          description:
            'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
        })
        .exactOptional(),
      enable_remember_me: z
        .boolean()
        .meta({
          description:
            "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
        })
        .exactOptional(),
      webauthn_stage: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesInvitationInvitations = os
  .route({
    method: 'GET',
    path: '/stages/invitation/invitations/',
    tags: ['stages'],
    description: 'Invitation Viewset',
  })
  .input(
    z.object({
      created_by__username: z.string().exactOptional(),
      expires: z.iso.datetime({ offset: true }).exactOptional(),
      flow__slug: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ invite_uuid: z.uuid() }))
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
    z.object({
      invite_uuid: z.uuid(),
      name: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1),
      expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      fixed_data: z.record(z.string(), z.any()).exactOptional(),
      single_use: z
        .boolean()
        .meta({ description: 'When enabled, the invitation will be deleted after usage.' })
        .exactOptional(),
      flow: z
        .uuid()
        .nullable()
        .meta({ description: 'When set, only the configured flow can use this invitation.' })
        .exactOptional(),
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
  .input(z.object({ invite_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesInvitationInvitationsInviteUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/invitation/invitations/{invite_uuid}/',
    tags: ['stages'],
    description: 'Invitation Viewset',
  })
  .input(
    z.object({
      invite_uuid: z.uuid(),
      name: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .exactOptional(),
      expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      fixed_data: z.record(z.string(), z.any()).exactOptional(),
      single_use: z
        .boolean()
        .meta({ description: 'When enabled, the invitation will be deleted after usage.' })
        .exactOptional(),
      flow: z
        .uuid()
        .nullable()
        .meta({ description: 'When set, only the configured flow can use this invitation.' })
        .exactOptional(),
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
    z.object({
      invite_uuid: z.uuid(),
      email_addresses: z.array(z.any()),
      cc_addresses: z.array(z.any()).exactOptional(),
      bcc_addresses: z.array(z.any()).exactOptional(),
      template: z.string().min(1).default('invitation').exactOptional(),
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
  .input(z.object({ invite_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesInvitationStages = os
  .route({
    method: 'GET',
    path: '/stages/invitation/stages/',
    tags: ['stages'],
    description: 'InvitationStage Viewset',
  })
  .input(
    z.object({
      continue_flow_without_invitation: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      no_flows: z.stringbool().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      continue_flow_without_invitation: z
        .boolean()
        .meta({
          description:
            'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesInvitationStagesStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/invitation/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'InvitationStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      continue_flow_without_invitation: z
        .boolean()
        .meta({
          description:
            'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesMtls = os
  .route({
    method: 'GET',
    path: '/stages/mtls/',
    tags: ['stages'],
    description: 'MutualTLSStage Viewset',
  })
  .input(
    z.object({
      cert_attribute: CertAttributeEnumSchema.exactOptional(),
      certificate_authorities: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      mode: StageModeEnumSchema.exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
      user_attribute: UserAttributeEnumSchema.exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      mode: StageModeEnumSchema,
      certificate_authorities: z
        .array(z.uuid())
        .meta({
          description:
            'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesMtlsStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/mtls/{stage_uuid}/',
    tags: ['stages'],
    description: 'MutualTLSStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      mode: StageModeEnumSchema.exactOptional(),
      certificate_authorities: z
        .array(z.uuid())
        .meta({
          description:
            'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
        })
        .exactOptional(),
      cert_attribute: CertAttributeEnumSchema.exactOptional(),
      user_attribute: UserAttributeEnumSchema.exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPassword = os
  .route({
    method: 'GET',
    path: '/stages/password/',
    tags: ['stages'],
    description: 'PasswordStage Viewset',
  })
  .input(
    z.object({
      allow_show_password: z.stringbool().exactOptional(),
      configure_flow: z.uuid().exactOptional(),
      failed_attempts_before_cancel: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      failed_attempts_before_lockout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      backends: z
        .array(BackendsEnumSchema)
        .meta({ description: 'Selection of backends to test the password against.' }),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      failed_attempts_before_cancel: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .meta({
          description:
            "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
        })
        .exactOptional(),
      failed_attempts_before_lockout: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
        })
        .exactOptional(),
      last_attempt_warning_message: z
        .string()
        .meta({
          description:
            'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
        })
        .exactOptional(),
      lockout_message: z
        .string()
        .meta({
          description:
            "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
        })
        .exactOptional(),
      allow_show_password: z
        .boolean()
        .meta({
          description:
            "When enabled, provides a 'show password' button with the password input field.",
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesPasswordStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/password/{stage_uuid}/',
    tags: ['stages'],
    description: 'PasswordStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      backends: z
        .array(BackendsEnumSchema)
        .meta({ description: 'Selection of backends to test the password against.' })
        .exactOptional(),
      configure_flow: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        })
        .exactOptional(),
      failed_attempts_before_cancel: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .meta({
          description:
            "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
        })
        .exactOptional(),
      failed_attempts_before_lockout: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
        })
        .exactOptional(),
      last_attempt_warning_message: z
        .string()
        .meta({
          description:
            'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
        })
        .exactOptional(),
      lockout_message: z
        .string()
        .meta({
          description:
            "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
        })
        .exactOptional(),
      allow_show_password: z
        .boolean()
        .meta({
          description:
            "When enabled, provides a 'show password' button with the password input field.",
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesPromptPrompts = os
  .route({
    method: 'GET',
    path: '/stages/prompt/prompts/',
    tags: ['stages'],
    description: 'Prompt Viewset',
  })
  .input(
    z.object({
      field_key: z.string().exactOptional(),
      label: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      placeholder: z.string().exactOptional(),
      search: z.string().exactOptional(),
      type: PromptTypeEnumSchema.exactOptional(),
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
  .input(z.object({ prompt_uuid: z.uuid() }))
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
    z.object({
      prompt_uuid: z.uuid(),
      name: z.string().min(1),
      field_key: z
        .string()
        .min(1)
        .meta({ description: 'Name of the form field, also used to store the value' }),
      label: z.string().min(1),
      type: PromptTypeEnumSchema,
      required: z.boolean().exactOptional(),
      placeholder: z
        .string()
        .meta({
          description:
            'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
        })
        .exactOptional(),
      initial_value: z
        .string()
        .meta({
          description:
            'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
        })
        .exactOptional(),
      order: z.int().min(-2147483648).max(2147483647).exactOptional(),
      sub_text: z.string().exactOptional(),
      placeholder_expression: z.boolean().exactOptional(),
      initial_value_expression: z.boolean().exactOptional(),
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
  .input(z.object({ prompt_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesPromptPromptsPromptUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/prompt/prompts/{prompt_uuid}/',
    tags: ['stages'],
    description: 'Prompt Viewset',
  })
  .input(
    z.object({
      prompt_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      field_key: z
        .string()
        .min(1)
        .meta({ description: 'Name of the form field, also used to store the value' })
        .exactOptional(),
      label: z.string().min(1).exactOptional(),
      type: PromptTypeEnumSchema.exactOptional(),
      required: z.boolean().exactOptional(),
      placeholder: z
        .string()
        .meta({
          description:
            'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
        })
        .exactOptional(),
      initial_value: z
        .string()
        .meta({
          description:
            'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
        })
        .exactOptional(),
      order: z.int().min(-2147483648).max(2147483647).exactOptional(),
      sub_text: z.string().exactOptional(),
      placeholder_expression: z.boolean().exactOptional(),
      initial_value_expression: z.boolean().exactOptional(),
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
  .input(z.object({ prompt_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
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
    z.object({
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
      validation_policies: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      fields: z.array(z.uuid()),
      validation_policies: z.array(z.uuid()).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesPromptStagesStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/prompt/stages/{stage_uuid}/',
    tags: ['stages'],
    description: 'PromptStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      fields: z.array(z.uuid()).exactOptional(),
      validation_policies: z.array(z.uuid()).exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesRedirect = os
  .route({
    method: 'GET',
    path: '/stages/redirect/',
    tags: ['stages'],
    description: 'RedirectStage Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      keep_context: z.boolean().exactOptional(),
      mode: RedirectStageModeEnumSchema,
      target_static: z.string().exactOptional(),
      target_flow: z.uuid().nullable().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesRedirectStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/redirect/{stage_uuid}/',
    tags: ['stages'],
    description: 'RedirectStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      keep_context: z.boolean().exactOptional(),
      mode: RedirectStageModeEnumSchema.exactOptional(),
      target_static: z.string().exactOptional(),
      target_flow: z.uuid().nullable().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesSource = os
  .route({
    method: 'GET',
    path: '/stages/source/',
    tags: ['stages'],
    description: 'SourceStage Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      resume_timeout: z.string().exactOptional(),
      search: z.string().exactOptional(),
      source: z.uuid().exactOptional(),
      stage_uuid: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      source: z.uuid(),
      resume_timeout: z
        .string()
        .min(1)
        .meta({
          description:
            'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
      resume_on_match_failures: z
        .array(ResumeOnMatchFailuresEnumSchema)
        .meta({ description: 'Source matching failure reasons for which the flow should resume.' })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesSourceStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/source/{stage_uuid}/',
    tags: ['stages'],
    description: 'SourceStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      source: z.uuid().exactOptional(),
      resume_timeout: z
        .string()
        .min(1)
        .meta({
          description:
            'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
      resume_on_match_failures: z
        .array(ResumeOnMatchFailuresEnumSchema)
        .meta({ description: 'Source matching failure reasons for which the flow should resume.' })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserDelete = os
  .route({
    method: 'GET',
    path: '/stages/user_delete/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(UserDeleteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesUserDeleteStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/user_delete/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
  })
  .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1) }))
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesUserDeleteStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/user_delete/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserDeleteStage Viewset',
  })
  .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
  .output(UserDeleteStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserDeleteStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/user_delete/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLogin = os
  .route({
    method: 'GET',
    path: '/stages/user_login/',
    tags: ['stages'],
    description: 'UserLoginStage Viewset',
  })
  .input(
    z.object({
      geoip_binding: GeoipBindingEnumSchema.meta({
        description: 'Bind sessions created by this stage to the configured GeoIP location\n\n',
      }).exactOptional(),
      name: z.string().exactOptional(),
      network_binding: NetworkBindingEnumSchema.meta({
        description: 'Bind sessions created by this stage to the configured network\n\n',
      }).exactOptional(),
      ordering: z.string().exactOptional(),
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
      remember_device: z.string().exactOptional(),
      remember_me_offset: z.string().exactOptional(),
      search: z.string().exactOptional(),
      session_duration: z.string().exactOptional(),
      stage_uuid: z.uuid().exactOptional(),
      terminate_other_sessions: z.stringbool().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      session_duration: z
        .string()
        .min(1)
        .meta({
          description:
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
      terminate_other_sessions: z
        .boolean()
        .meta({ description: 'Terminate all other sessions of the user logging in.' })
        .exactOptional(),
      remember_me_offset: z
        .string()
        .min(1)
        .meta({
          description:
            'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
      network_binding: NetworkBindingEnumSchema.meta({
        description: 'Bind sessions created by this stage to the configured network',
      }).exactOptional(),
      geoip_binding: GeoipBindingEnumSchema.meta({
        description: 'Bind sessions created by this stage to the configured GeoIP location',
      }).exactOptional(),
      remember_device: z
        .string()
        .min(1)
        .meta({
          description:
            'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesUserLoginStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/user_login/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLoginStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      session_duration: z
        .string()
        .min(1)
        .meta({
          description:
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
      terminate_other_sessions: z
        .boolean()
        .meta({ description: 'Terminate all other sessions of the user logging in.' })
        .exactOptional(),
      remember_me_offset: z
        .string()
        .min(1)
        .meta({
          description:
            'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
      network_binding: NetworkBindingEnumSchema.meta({
        description: 'Bind sessions created by this stage to the configured network',
      }).exactOptional(),
      geoip_binding: GeoipBindingEnumSchema.meta({
        description: 'Bind sessions created by this stage to the configured GeoIP location',
      }).exactOptional(),
      remember_device: z
        .string()
        .min(1)
        .meta({
          description:
            'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
        })
        .exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLogout = os
  .route({
    method: 'GET',
    path: '/stages/user_logout/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(UserLogoutStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStagesUserLogoutStageUuid = os
  .route({
    method: 'PUT',
    path: '/stages/user_logout/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
  })
  .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1) }))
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesUserLogoutStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/user_logout/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserLogoutStage Viewset',
  })
  .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
  .output(UserLogoutStageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserLogoutStageUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/stages/user_logout/{stage_uuid}/used_by/',
    tags: ['stages'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStagesUserWrite = os
  .route({
    method: 'GET',
    path: '/stages/user_write/',
    tags: ['stages'],
    description: 'UserWriteStage Viewset',
  })
  .input(
    z.object({
      create_users_as_inactive: z.stringbool().exactOptional(),
      create_users_group: z.uuid().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
      stage_uuid: z.uuid().exactOptional(),
      user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
      user_path_template: z.string().exactOptional(),
      user_type: UserTypeEnumSchema.exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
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
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1),
      user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
      create_users_as_inactive: z
        .boolean()
        .meta({ description: 'When set, newly created users are inactive and cannot login.' })
        .exactOptional(),
      create_users_group: z
        .uuid()
        .nullable()
        .meta({ description: 'Optionally add newly created users to this group.' })
        .exactOptional(),
      user_type: UserTypeEnumSchema.exactOptional(),
      user_path_template: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStagesUserWriteStageUuid = os
  .route({
    method: 'PATCH',
    path: '/stages/user_write/{stage_uuid}/',
    tags: ['stages'],
    description: 'UserWriteStage Viewset',
  })
  .input(
    z.object({
      stage_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
      create_users_as_inactive: z
        .boolean()
        .meta({ description: 'When set, newly created users are inactive and cannot login.' })
        .exactOptional(),
      create_users_group: z
        .uuid()
        .nullable()
        .meta({ description: 'Optionally add newly created users to this group.' })
        .exactOptional(),
      user_type: UserTypeEnumSchema.exactOptional(),
      user_path_template: z.string().exactOptional(),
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
  .input(z.object({ stage_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
