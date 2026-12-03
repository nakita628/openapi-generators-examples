import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const stagesRouter = t.router({
  getStagesAccountLockdown: t.procedure
    .input(
      z.object({
        deactivate_user: z.boolean().exactOptional(),
        delete_sessions: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        revoke_tokens: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        self_service_completion_flow: z.uuid().exactOptional(),
        set_unusable_password: z.boolean().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedAccountLockdownStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAccountLockdown: t.procedure
    .input(AccountLockdownStageRequestSchema)
    .output(AccountLockdownStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAccountLockdownStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AccountLockdownStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAccountLockdownStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAccountLockdownStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAccountLockdownStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAccountLockdownStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAll: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAllStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(StageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAllStageUuid: t.procedure.input(z.object({ stage_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesAllStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAllTypes: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesAllUserSettings: t.procedure.output(z.array(UserSettingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesAuthenticatorDuo: t.procedure
    .input(
      z.object({
        api_hostname: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatorDuoStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuo: t.procedure
    .input(AuthenticatorDuoStageRequestSchema)
    .output(AuthenticatorDuoStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorDuoStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorDuoStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorDuoStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorDuoStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorDuoStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidEnrollmentStatus: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(DuoDeviceEnrollmentStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidImportDeviceManual: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        duo_user_id: z.string().min(1),
        username: z.string().min(1),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidImportDevicesAutomatic: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorDuoStageDeviceImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorDuoStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmail: t.procedure
    .input(
      z.object({
        configure_flow: z.uuid().exactOptional(),
        friendly_name: z.string().exactOptional(),
        from_address: z.string().exactOptional(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        password: z.string().exactOptional(),
        port: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        subject: z.string().exactOptional(),
        template: z.string().exactOptional(),
        timeout: z.int().exactOptional(),
        token_expiry: z.string().exactOptional(),
        use_global_settings: z.boolean().exactOptional(),
        use_ssl: z.boolean().exactOptional(),
        use_tls: z.boolean().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatorEmailStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorEmail: t.procedure
    .input(AuthenticatorEmailStageRequestSchema)
    .output(AuthenticatorEmailStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmailStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorEmailStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorEmailStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorEmailStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorEmailStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmailStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtc: t.procedure
    .input(
      z.object({
        configure_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatorEndpointGDTCStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorEndpointGdtc: t.procedure
    .input(AuthenticatorEndpointGDTCStageRequestSchema)
    .output(AuthenticatorEndpointGDTCStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorEndpointGDTCStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtcStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSms: t.procedure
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
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider: ProviderEnumSchema.exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        verify_only: z.boolean().exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatorSMSStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorSms: t.procedure
    .input(AuthenticatorSMSStageRequestSchema)
    .output(AuthenticatorSMSStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSmsStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorSMSStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorSmsStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorSmsStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorSmsStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSmsStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStatic: t.procedure
    .input(
      z.object({
        configure_flow: z.uuid().exactOptional(),
        friendly_name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        token_count: z.int().exactOptional(),
        token_length: z.int().exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatorStaticStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorStatic: t.procedure
    .input(AuthenticatorStaticStageRequestSchema)
    .output(AuthenticatorStaticStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStaticStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorStaticStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorStaticStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorStaticStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorStaticStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStaticStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotp: t.procedure
    .input(
      z.object({
        configure_flow: z.uuid().exactOptional(),
        digits: DigitsEnumSchema.exactOptional(),
        friendly_name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatorTOTPStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorTotp: t.procedure
    .input(AuthenticatorTOTPStageRequestSchema)
    .output(AuthenticatorTOTPStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotpStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorTOTPStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorTotpStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorTotpStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorTotpStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotpStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidate: t.procedure
    .input(
      z.object({
        configuration_stages: z.array(z.uuid()).exactOptional(),
        name: z.string().exactOptional(),
        not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatorValidateStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorValidate: t.procedure
    .input(AuthenticatorValidateStageRequestSchema)
    .output(AuthenticatorValidateStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidateStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorValidateStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorValidateStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorValidateStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorValidateStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidateStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthn: t.procedure
    .input(
      z.object({
        authenticator_attachment: AuthenticatorAttachmentEnumSchema.nullable().exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        device_type_restrictions: z.array(z.uuid()).exactOptional(),
        max_attempts: z.int().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
        search: z.string().exactOptional(),
        user_verification: UserVerificationEnumSchema.exactOptional(),
      }),
    )
    .output(PaginatedAuthenticatorWebAuthnStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorWebauthn: t.procedure
    .input(AuthenticatorWebAuthnStageRequestSchema)
    .output(AuthenticatorWebAuthnStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorWebAuthnStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorWebauthnStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorWebauthnStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnDeviceTypes: t.procedure
    .input(
      z.object({
        aaguid: z.uuid().exactOptional(),
        description: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedWebAuthnDeviceTypeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnDeviceTypesAaguid: t.procedure
    .input(z.object({ aaguid: z.uuid() }))
    .output(WebAuthnDeviceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptcha: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        public_key: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCaptchaStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesCaptcha: t.procedure
    .input(CaptchaStageRequestSchema)
    .output(CaptchaStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptchaStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(CaptchaStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesCaptchaStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesCaptchaStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesCaptchaStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptchaStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsent: t.procedure
    .input(
      z.object({
        consent_expire_in: z.string().exactOptional(),
        mode: ConsentModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedConsentStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesConsent: t.procedure
    .input(ConsentStageRequestSchema)
    .output(ConsentStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsentStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(ConsentStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesConsentStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        mode: ConsentModeEnumSchema.exactOptional(),
        consent_expire_in: z
          .string()
          .min(1)
          .meta({
            description:
              'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
      }),
    )
    .output(ConsentStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesConsentStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesConsentStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        mode: ConsentModeEnumSchema.exactOptional(),
        consent_expire_in: z
          .string()
          .min(1)
          .meta({
            description:
              'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
      }),
    )
    .output(ConsentStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsentStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDeny: t.procedure
    .input(
      z.object({
        deny_message: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedDenyStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesDeny: t.procedure
    .input(DenyStageRequestSchema)
    .output(DenyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDenyStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(DenyStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesDenyStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        deny_message: z.string().exactOptional(),
      }),
    )
    .output(DenyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesDenyStageUuid: t.procedure.input(z.object({ stage_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStagesDenyStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        deny_message: z.string().exactOptional(),
      }),
    )
    .output(DenyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDenyStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummy: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        throw_error: z.boolean().exactOptional(),
      }),
    )
    .output(PaginatedDummyStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesDummy: t.procedure
    .input(DummyStageRequestSchema)
    .output(DummyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummyStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(DummyStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesDummyStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        throw_error: z.boolean().exactOptional(),
      }),
    )
    .output(DummyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesDummyStageUuid: t.procedure.input(z.object({ stage_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStagesDummyStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        throw_error: z.boolean().exactOptional(),
      }),
    )
    .output(DummyStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummyStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmail: t.procedure
    .input(
      z.object({
        activate_user_on_success: z.boolean().exactOptional(),
        from_address: z.string().exactOptional(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        port: z.int().exactOptional(),
        search: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        template: z.string().exactOptional(),
        timeout: z.int().exactOptional(),
        token_expiry: z.string().exactOptional(),
        use_global_settings: z.boolean().exactOptional(),
        use_ssl: z.boolean().exactOptional(),
        use_tls: z.boolean().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEmailStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesEmail: t.procedure
    .input(EmailStageRequestSchema)
    .output(EmailStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(EmailStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesEmailStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesEmailStageUuid: t.procedure.input(z.object({ stage_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStagesEmailStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailTemplates: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStagesEndpoints: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEndpointStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesEndpoints: t.procedure
    .input(EndpointStageRequestSchema)
    .output(EndpointStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEndpointsStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(EndpointStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesEndpointsStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        connector: z.uuid(),
        mode: StageModeEnumSchema.exactOptional(),
      }),
    )
    .output(EndpointStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesEndpointsStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesEndpointsStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        connector: z.uuid().exactOptional(),
        mode: StageModeEnumSchema.exactOptional(),
      }),
    )
    .output(EndpointStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEndpointsStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentification: t.procedure
    .input(
      z.object({
        captcha_stage: z.uuid().exactOptional(),
        case_insensitive_matching: z.boolean().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        password_stage: z.uuid().exactOptional(),
        passwordless_flow: z.uuid().exactOptional(),
        recovery_flow: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        show_matched_user: z.boolean().exactOptional(),
        show_source_labels: z.boolean().exactOptional(),
        webauthn_stage: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedIdentificationStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesIdentification: t.procedure
    .input(IdentificationStageRequestSchema)
    .output(IdentificationStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentificationStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(IdentificationStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesIdentificationStageUuid: t.procedure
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
          .meta({
            description: 'When enabled, user fields are matched regardless of their casing.',
          })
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
          .meta({
            description: 'Optional recovery flow, which is linked at the bottom of the page.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesIdentificationStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesIdentificationStageUuid: t.procedure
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
          .meta({
            description: 'When enabled, user fields are matched regardless of their casing.',
          })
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
          .meta({
            description: 'Optional recovery flow, which is linked at the bottom of the page.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentificationStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitations: t.procedure
    .input(
      z.object({
        created_by__username: z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        flow__slug: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedInvitationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationInvitations: t.procedure
    .input(InvitationRequestSchema)
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitationsInviteUuid: t.procedure
    .input(z.object({ invite_uuid: z.uuid() }))
    .output(InvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesInvitationInvitationsInviteUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesInvitationInvitationsInviteUuid: t.procedure
    .input(z.object({ invite_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesInvitationInvitationsInviteUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationInvitationsInviteUuidSendEmail: t.procedure
    .input(
      z.object({
        invite_uuid: z.uuid(),
        email_addresses: z.array(z.any()),
        cc_addresses: z.array(z.any()).exactOptional(),
        bcc_addresses: z.array(z.any()).exactOptional(),
        template: z.string().min(1).default('invitation').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitationsInviteUuidUsedBy: t.procedure
    .input(z.object({ invite_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStages: t.procedure
    .input(
      z.object({
        continue_flow_without_invitation: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        no_flows: z.boolean().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedInvitationStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationStages: t.procedure
    .input(InvitationStageRequestSchema)
    .output(InvitationStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStagesStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(InvitationStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesInvitationStagesStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesInvitationStagesStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesInvitationStagesStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStagesStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtls: t.procedure
    .input(
      z.object({
        cert_attribute: CertAttributeEnumSchema.exactOptional(),
        certificate_authorities: z.array(z.uuid()).exactOptional(),
        mode: StageModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        user_attribute: UserAttributeEnumSchema.exactOptional(),
      }),
    )
    .output(PaginatedMutualTLSStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesMtls: t.procedure
    .input(MutualTLSStageRequestSchema)
    .output(MutualTLSStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtlsStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(MutualTLSStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesMtlsStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesMtlsStageUuid: t.procedure.input(z.object({ stage_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStagesMtlsStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtlsStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPassword: t.procedure
    .input(
      z.object({
        allow_show_password: z.boolean().exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        failed_attempts_before_cancel: z.int().exactOptional(),
        failed_attempts_before_lockout: z.int().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedPasswordStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPassword: t.procedure
    .input(PasswordStageRequestSchema)
    .output(PasswordStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPasswordStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(PasswordStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPasswordStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPasswordStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPasswordStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPasswordStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPrompts: t.procedure
    .input(
      z.object({
        field_key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        placeholder: z.string().exactOptional(),
        search: z.string().exactOptional(),
        type: PromptTypeEnumSchema.exactOptional(),
      }),
    )
    .output(PaginatedPromptListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptPrompts: t.procedure
    .input(PromptRequestSchema)
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPromptsPromptUuid: t.procedure
    .input(z.object({ prompt_uuid: z.uuid() }))
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPromptPromptsPromptUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPromptPromptsPromptUuid: t.procedure
    .input(z.object({ prompt_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPromptPromptsPromptUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPromptsPromptUuidUsedBy: t.procedure
    .input(z.object({ prompt_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptPromptsPreview: t.procedure
    .input(PromptRequestSchema)
    .output(PromptChallengeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStages: t.procedure
    .input(
      z.object({
        fields: z.array(z.uuid()).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        validation_policies: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(PaginatedPromptStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptStages: t.procedure
    .input(PromptStageRequestSchema)
    .output(PromptStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStagesStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(PromptStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPromptStagesStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        fields: z.array(z.uuid()),
        validation_policies: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(PromptStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPromptStagesStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPromptStagesStageUuid: t.procedure
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        fields: z.array(z.uuid()).exactOptional(),
        validation_policies: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(PromptStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStagesStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirect: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRedirectStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesRedirect: t.procedure
    .input(RedirectStageRequestSchema)
    .output(RedirectStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirectStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(RedirectStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesRedirectStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesRedirectStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesRedirectStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirectStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSource: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        resume_timeout: z.string().exactOptional(),
        search: z.string().exactOptional(),
        source: z.uuid().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedSourceStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesSource: t.procedure
    .input(SourceStageRequestSchema)
    .output(SourceStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSourceStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(SourceStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesSourceStageUuid: t.procedure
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
          .meta({
            description: 'Source matching failure reasons for which the flow should resume.',
          })
          .exactOptional(),
      }),
    )
    .output(SourceStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesSourceStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesSourceStageUuid: t.procedure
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
          .meta({
            description: 'Source matching failure reasons for which the flow should resume.',
          })
          .exactOptional(),
      }),
    )
    .output(SourceStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSourceStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDelete: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedUserDeleteStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserDelete: t.procedure
    .input(UserDeleteStageRequestSchema)
    .output(UserDeleteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDeleteStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(UserDeleteStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserDeleteStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1) }))
    .output(UserDeleteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserDeleteStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserDeleteStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
    .output(UserDeleteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDeleteStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogin: t.procedure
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
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        remember_device: z.string().exactOptional(),
        remember_me_offset: z.string().exactOptional(),
        search: z.string().exactOptional(),
        session_duration: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        terminate_other_sessions: z.boolean().exactOptional(),
      }),
    )
    .output(PaginatedUserLoginStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserLogin: t.procedure
    .input(UserLoginStageRequestSchema)
    .output(UserLoginStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLoginStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(UserLoginStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserLoginStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserLoginStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserLoginStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLoginStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogout: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedUserLogoutStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserLogout: t.procedure
    .input(UserLogoutStageRequestSchema)
    .output(UserLogoutStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogoutStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(UserLogoutStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserLogoutStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1) }))
    .output(UserLogoutStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserLogoutStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserLogoutStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
    .output(UserLogoutStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogoutStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWrite: t.procedure
    .input(
      z.object({
        create_users_as_inactive: z.boolean().exactOptional(),
        create_users_group: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
        user_path_template: z.string().exactOptional(),
        user_type: UserTypeEnumSchema.exactOptional(),
      }),
    )
    .output(PaginatedUserWriteStageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserWrite: t.procedure
    .input(UserWriteStageRequestSchema)
    .output(UserWriteStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWriteStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(UserWriteStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserWriteStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserWriteStageUuid: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserWriteStageUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWriteStageUuidUsedBy: t.procedure
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
