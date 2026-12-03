import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deactivate_user: Schema.optionalKey(Schema.Boolean),
          delete_sessions: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          revoke_tokens: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          self_service_completion_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          set_unusable_password: Schema.optionalKey(Schema.Boolean),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAccountLockdownStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAccountLockdown: t.procedure
    .input(Schema.toStandardSchemaV1(AccountLockdownStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountLockdownStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAccountLockdownStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountLockdownStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAccountLockdownStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          deactivate_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deactivate the user account (set is_active to False)',
            }),
          ),
          set_unusable_password: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Set an unusable password for the user' }),
          ),
          delete_sessions: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Delete all active sessions for the user' }),
          ),
          revoke_tokens: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
            }),
          ),
          self_service_completion_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountLockdownStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAccountLockdownStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAccountLockdownStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          deactivate_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deactivate the user account (set is_active to False)',
            }),
          ),
          set_unusable_password: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Set an unusable password for the user' }),
          ),
          delete_sessions: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Delete all active sessions for the user' }),
          ),
          revoke_tokens: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
            }),
          ),
          self_service_completion_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountLockdownStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAccountLockdownStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAllStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAllStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAllStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAllTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAllUserSettings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSettingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorDuo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_hostname: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatorDuoStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuo: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatorDuoStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticatorDuoStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorDuoStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorDuoStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorDuoStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          client_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          client_secret: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
          api_hostname: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          admin_integration_key: Schema.optionalKey(Schema.String),
          admin_secret_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorDuoStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorDuoStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorDuoStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ writeOnly: true }),
          ),
          api_hostname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          admin_integration_key: Schema.optionalKey(Schema.String),
          admin_secret_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorDuoStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidEnrollmentStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DuoDeviceEnrollmentStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidImportDeviceManual: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          duo_user_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorDuoStageUuidImportDevicesAutomatic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorDuoStageDeviceImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorDuoStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          friendly_name: Schema.optionalKey(Schema.String),
          from_address: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          password: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          subject: Schema.optionalKey(Schema.String),
          template: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token_expiry: Schema.optionalKey(Schema.String),
          use_global_settings: Schema.optionalKey(Schema.Boolean),
          use_ssl: Schema.optionalKey(Schema.Boolean),
          use_tls: Schema.optionalKey(Schema.Boolean),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatorEmailStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorEmail: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatorEmailStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticatorEmailStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmailStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorEmailStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorEmailStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          use_global_settings: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
            }),
          ),
          host: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          port: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          use_tls: Schema.optionalKey(Schema.Boolean),
          use_ssl: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          from_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          token_expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
            }),
          ),
          template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorEmailStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorEmailStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorEmailStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          use_global_settings: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
            }),
          ),
          host: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          port: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          use_tls: Schema.optionalKey(Schema.Boolean),
          use_ssl: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          from_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          token_expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
            }),
          ),
          template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorEmailStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEmailStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatorEndpointGDTCStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorEndpointGdtc: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatorEndpointGDTCStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticatorEndpointGDTCStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorEndpointGDTCStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          credentials: Schema.Record(Schema.String, Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorEndpointGDTCStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorEndpointGdtcStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          credentials: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorEndpointGDTCStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorEndpointGdtcStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_sid: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(Schema.String),
          auth_password: Schema.optionalKey(Schema.String),
          auth_type: Schema.optionalKey(AuthTypeEnumSchema),
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          friendly_name: Schema.optionalKey(Schema.String),
          from_number: Schema.optionalKey(Schema.String),
          mapping: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.optionalKey(ProviderEnumSchema),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          verify_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatorSMSStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorSms: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatorSMSStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticatorSMSStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSmsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorSMSStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorSmsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          provider: ProviderEnumSchema,
          from_number: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          account_sid: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          auth: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
          auth_password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          auth_type: Schema.optionalKey(AuthTypeEnumSchema),
          verify_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
            }),
          ),
          mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optionally modify the payload being sent to custom providers.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorSMSStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorSmsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorSmsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          provider: Schema.optionalKey(ProviderEnumSchema),
          from_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          account_sid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          auth: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ writeOnly: true }),
          ),
          auth_password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          auth_type: Schema.optionalKey(AuthTypeEnumSchema),
          verify_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
            }),
          ),
          mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optionally modify the payload being sent to custom providers.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorSMSStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorSmsStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStatic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          friendly_name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          token_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token_length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatorStaticStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorStatic: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatorStaticStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticatorStaticStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStaticStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorStaticStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorStaticStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          token_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          token_length: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorStaticStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorStaticStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorStaticStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          token_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          token_length: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorStaticStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorStaticStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          digits: Schema.optionalKey(DigitsEnumSchema),
          friendly_name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatorTOTPStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorTotp: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatorTOTPStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticatorTOTPStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotpStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorTOTPStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorTotpStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          digits: DigitsEnumSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorTOTPStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorTotpStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorTotpStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          digits: Schema.optionalKey(DigitsEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorTOTPStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorTotpStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration_stages: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          name: Schema.optionalKey(Schema.String),
          not_configured_action: Schema.optionalKey(NotConfiguredActionEnumSchema),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatorValidateStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorValidate: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatorValidateStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticatorValidateStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidateStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorValidateStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorValidateStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          not_configured_action: Schema.optionalKey(NotConfiguredActionEnumSchema),
          device_classes: Schema.optionalKey(
            Schema.Array(DeviceClassesEnumSchema).annotate({
              description: 'Device classes which can be used to authenticate',
            }),
          ),
          configuration_stages: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
            }),
          ),
          last_auth_threshold: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "If any of the user's device has been used within this threshold, this stage will be skipped",
            }),
          ),
          webauthn_user_verification: Schema.optionalKey(
            UserVerificationEnumSchema.annotate({
              description: 'Enforce user verification for WebAuthn devices.',
            }),
          ),
          webauthn_hints: Schema.optionalKey(Schema.Array(WebAuthnHintEnumSchema)),
          webauthn_additional_accepted_origins: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Additional trusted origins for WebAuthn authentication. Matched exactly.',
            }),
          ),
          webauthn_allowed_device_types: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          email_otp_throttling_factor: Schema.optionalKey(Schema.Number),
          sms_otp_throttling_factor: Schema.optionalKey(Schema.Number),
          totp_otp_throttling_factor: Schema.optionalKey(Schema.Number),
          static_otp_throttling_factor: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorValidateStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorValidateStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorValidateStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          not_configured_action: Schema.optionalKey(NotConfiguredActionEnumSchema),
          device_classes: Schema.optionalKey(
            Schema.Array(DeviceClassesEnumSchema).annotate({
              description: 'Device classes which can be used to authenticate',
            }),
          ),
          configuration_stages: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
            }),
          ),
          last_auth_threshold: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "If any of the user's device has been used within this threshold, this stage will be skipped",
            }),
          ),
          webauthn_user_verification: Schema.optionalKey(
            UserVerificationEnumSchema.annotate({
              description: 'Enforce user verification for WebAuthn devices.',
            }),
          ),
          webauthn_hints: Schema.optionalKey(Schema.Array(WebAuthnHintEnumSchema)),
          webauthn_additional_accepted_origins: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Additional trusted origins for WebAuthn authentication. Matched exactly.',
            }),
          ),
          webauthn_allowed_device_types: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          email_otp_throttling_factor: Schema.optionalKey(Schema.Number),
          sms_otp_throttling_factor: Schema.optionalKey(Schema.Number),
          totp_otp_throttling_factor: Schema.optionalKey(Schema.Number),
          static_otp_throttling_factor: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorValidateStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorValidateStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator_attachment: Schema.optionalKey(
            Schema.NullOr(AuthenticatorAttachmentEnumSchema),
          ),
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          device_type_restrictions: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          max_attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resident_key_requirement: Schema.optionalKey(UserVerificationEnumSchema),
          search: Schema.optionalKey(Schema.String),
          user_verification: Schema.optionalKey(UserVerificationEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuthenticatorWebAuthnStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesAuthenticatorWebauthn: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticatorWebAuthnStageRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticatorWebAuthnStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorWebAuthnStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          user_verification: Schema.optionalKey(UserVerificationEnumSchema),
          authenticator_attachment: Schema.optionalKey(
            Schema.NullOr(AuthenticatorAttachmentEnumSchema),
          ),
          resident_key_requirement: Schema.optionalKey(UserVerificationEnumSchema),
          hints: Schema.optionalKey(Schema.Array(WebAuthnHintEnumSchema)),
          additional_accepted_origins: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
            }),
          ),
          device_type_restrictions: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          max_attempts: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorWebAuthnStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesAuthenticatorWebauthnStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          friendly_name: Schema.optionalKey(Schema.String),
          user_verification: Schema.optionalKey(UserVerificationEnumSchema),
          authenticator_attachment: Schema.optionalKey(
            Schema.NullOr(AuthenticatorAttachmentEnumSchema),
          ),
          resident_key_requirement: Schema.optionalKey(UserVerificationEnumSchema),
          hints: Schema.optionalKey(Schema.Array(WebAuthnHintEnumSchema)),
          additional_accepted_origins: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
            }),
          ),
          device_type_restrictions: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          max_attempts: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorWebAuthnStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnDeviceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aaguid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          description: Schema.optionalKey(Schema.String),
          icon: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedWebAuthnDeviceTypeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesAuthenticatorWebauthnDeviceTypesAaguid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ aaguid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(WebAuthnDeviceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptcha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          public_key: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCaptchaStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesCaptcha: t.procedure
    .input(Schema.toStandardSchemaV1(CaptchaStageRequestSchema))
    .output(Schema.toStandardSchemaV1(CaptchaStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptchaStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptchaStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesCaptchaStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          public_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Public key, acquired your captcha Provider.' }),
          private_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'Private key, acquired your captcha Provider.',
            writeOnly: true,
          }),
          js_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          api_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          request_content_type: Schema.optionalKey(RequestContentTypeEnumSchema),
          interactive: Schema.optionalKey(Schema.Boolean),
          score_min_threshold: Schema.optionalKey(Schema.Number),
          score_max_threshold: Schema.optionalKey(Schema.Number),
          error_on_invalid_score: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptchaStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesCaptchaStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesCaptchaStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          public_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Public key, acquired your captcha Provider.' }),
          ),
          private_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Private key, acquired your captcha Provider.',
              writeOnly: true,
            }),
          ),
          js_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          api_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          request_content_type: Schema.optionalKey(RequestContentTypeEnumSchema),
          interactive: Schema.optionalKey(Schema.Boolean),
          score_min_threshold: Schema.optionalKey(Schema.Number),
          score_max_threshold: Schema.optionalKey(Schema.Number),
          error_on_invalid_score: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptchaStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesCaptchaStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consent_expire_in: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(ConsentModeEnumSchema),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedConsentStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesConsent: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentStageRequestSchema))
    .output(Schema.toStandardSchemaV1(ConsentStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsentStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesConsentStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          mode: Schema.optionalKey(ConsentModeEnumSchema),
          consent_expire_in: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesConsentStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesConsentStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          mode: Schema.optionalKey(ConsentModeEnumSchema),
          consent_expire_in: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesConsentStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDeny: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deny_message: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDenyStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesDeny: t.procedure
    .input(Schema.toStandardSchemaV1(DenyStageRequestSchema))
    .output(Schema.toStandardSchemaV1(DenyStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDenyStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DenyStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesDenyStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          deny_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DenyStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesDenyStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesDenyStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          deny_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DenyStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDenyStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          throw_error: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDummyStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesDummy: t.procedure
    .input(Schema.toStandardSchemaV1(DummyStageRequestSchema))
    .output(Schema.toStandardSchemaV1(DummyStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummyStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DummyStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesDummyStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          throw_error: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DummyStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesDummyStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesDummyStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          throw_error: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DummyStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesDummyStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activate_user_on_success: Schema.optionalKey(Schema.Boolean),
          from_address: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          template: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token_expiry: Schema.optionalKey(Schema.String),
          use_global_settings: Schema.optionalKey(Schema.Boolean),
          use_ssl: Schema.optionalKey(Schema.Boolean),
          use_tls: Schema.optionalKey(Schema.Boolean),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEmailStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesEmail: t.procedure
    .input(Schema.toStandardSchemaV1(EmailStageRequestSchema))
    .output(Schema.toStandardSchemaV1(EmailStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesEmailStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          use_global_settings: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
            }),
          ),
          host: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          port: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          use_tls: Schema.optionalKey(Schema.Boolean),
          use_ssl: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          from_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          token_expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          activate_user_on_success: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Activate users upon completion of stage.' }),
          ),
          recovery_max_attempts: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          recovery_cache_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesEmailStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesEmailStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          use_global_settings: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
            }),
          ),
          host: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          port: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          use_tls: Schema.optionalKey(Schema.Boolean),
          use_ssl: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          from_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          token_expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          activate_user_on_success: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Activate users upon completion of stage.' }),
          ),
          recovery_max_attempts: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          recovery_cache_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEmailTemplates: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEndpointStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(EndpointStageRequestSchema))
    .output(Schema.toStandardSchemaV1(EndpointStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEndpointsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesEndpointsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          connector: Schema.String.check(Schema.isUUID()),
          mode: Schema.optionalKey(StageModeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesEndpointsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesEndpointsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          connector: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          mode: Schema.optionalKey(StageModeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesEndpointsStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          captcha_stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          case_insensitive_matching: Schema.optionalKey(Schema.Boolean),
          enrollment_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          password_stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          passwordless_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          recovery_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
          show_matched_user: Schema.optionalKey(Schema.Boolean),
          show_source_labels: Schema.optionalKey(Schema.Boolean),
          webauthn_stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedIdentificationStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesIdentification: t.procedure
    .input(Schema.toStandardSchemaV1(IdentificationStageRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentificationStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentificationStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentificationStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesIdentificationStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          user_fields: Schema.optionalKey(
            Schema.Array(UserFieldsEnumSchema).annotate({
              description:
                'Fields of the user object to match against. (Hold shift to select multiple options)',
            }),
          ),
          password_stage: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, shows a password field, instead of showing the password field as separate step.',
            }),
          ),
          captcha_stage: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
            }),
          ),
          case_insensitive_matching: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When enabled, user fields are matched regardless of their casing.',
            }),
          ),
          show_matched_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional enrollment flow, which is linked at the bottom of the page.',
            }),
          ),
          recovery_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional recovery flow, which is linked at the bottom of the page.',
            }),
          ),
          passwordless_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional passwordless flow, which is linked at the bottom of the page.',
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Specify which sources should be shown.',
            }),
          ),
          show_source_labels: Schema.optionalKey(Schema.Boolean),
          pretend_user_exists: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
            }),
          ),
          enable_remember_me: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
            }),
          ),
          webauthn_stage: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentificationStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesIdentificationStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesIdentificationStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          user_fields: Schema.optionalKey(
            Schema.Array(UserFieldsEnumSchema).annotate({
              description:
                'Fields of the user object to match against. (Hold shift to select multiple options)',
            }),
          ),
          password_stage: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, shows a password field, instead of showing the password field as separate step.',
            }),
          ),
          captcha_stage: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
            }),
          ),
          case_insensitive_matching: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When enabled, user fields are matched regardless of their casing.',
            }),
          ),
          show_matched_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
            }),
          ),
          enrollment_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional enrollment flow, which is linked at the bottom of the page.',
            }),
          ),
          recovery_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional recovery flow, which is linked at the bottom of the page.',
            }),
          ),
          passwordless_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional passwordless flow, which is linked at the bottom of the page.',
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Specify which sources should be shown.',
            }),
          ),
          show_source_labels: Schema.optionalKey(Schema.Boolean),
          pretend_user_exists: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
            }),
          ),
          enable_remember_me: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
            }),
          ),
          webauthn_stage: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentificationStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesIdentificationStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_by__username: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          flow__slug: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedInvitationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationInvitations: t.procedure
    .input(Schema.toStandardSchemaV1(InvitationRequestSchema))
    .output(Schema.toStandardSchemaV1(InvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitationsInviteUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesInvitationInvitationsInviteUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          expires: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          fixed_data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          single_use: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When enabled, the invitation will be deleted after usage.',
            }),
          ),
          flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'When set, only the configured flow can use this invitation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesInvitationInvitationsInviteUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesInvitationInvitationsInviteUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          expires: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          fixed_data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          single_use: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When enabled, the invitation will be deleted after usage.',
            }),
          ),
          flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'When set, only the configured flow can use this invitation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationInvitationsInviteUuidSendEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite_uuid: Schema.String.check(Schema.isUUID()),
          email_addresses: Schema.Array(Schema.Unknown),
          cc_addresses: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          bcc_addresses: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          template: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('invitation'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationInvitationsInviteUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continue_flow_without_invitation: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          no_flows: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedInvitationStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesInvitationStages: t.procedure
    .input(Schema.toStandardSchemaV1(InvitationStageRequestSchema))
    .output(Schema.toStandardSchemaV1(InvitationStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStagesStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesInvitationStagesStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          continue_flow_without_invitation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesInvitationStagesStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesInvitationStagesStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          continue_flow_without_invitation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesInvitationStagesStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cert_attribute: Schema.optionalKey(CertAttributeEnumSchema),
          certificate_authorities: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
          mode: Schema.optionalKey(StageModeEnumSchema),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          user_attribute: Schema.optionalKey(UserAttributeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMutualTLSStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesMtls: t.procedure
    .input(Schema.toStandardSchemaV1(MutualTLSStageRequestSchema))
    .output(Schema.toStandardSchemaV1(MutualTLSStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtlsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MutualTLSStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesMtlsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          mode: StageModeEnumSchema,
          certificate_authorities: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
            }),
          ),
          cert_attribute: CertAttributeEnumSchema,
          user_attribute: UserAttributeEnumSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MutualTLSStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesMtlsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesMtlsStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          mode: Schema.optionalKey(StageModeEnumSchema),
          certificate_authorities: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
            }),
          ),
          cert_attribute: Schema.optionalKey(CertAttributeEnumSchema),
          user_attribute: Schema.optionalKey(UserAttributeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MutualTLSStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesMtlsStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_show_password: Schema.optionalKey(Schema.Boolean),
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          failed_attempts_before_cancel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          failed_attempts_before_lockout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPasswordStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPassword: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordStageRequestSchema))
    .output(Schema.toStandardSchemaV1(PasswordStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPasswordStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPasswordStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          backends: Schema.Array(BackendsEnumSchema).annotate({
            description: 'Selection of backends to test the password against.',
          }),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          failed_attempts_before_cancel: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
            }),
          ),
          failed_attempts_before_lockout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
            }),
          ),
          last_attempt_warning_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
            }),
          ),
          lockout_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
            }),
          ),
          allow_show_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When enabled, provides a 'show password' button with the password input field.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPasswordStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPasswordStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          backends: Schema.optionalKey(
            Schema.Array(BackendsEnumSchema).annotate({
              description: 'Selection of backends to test the password against.',
            }),
          ),
          configure_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
            }),
          ),
          failed_attempts_before_cancel: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
            }),
          ),
          failed_attempts_before_lockout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
            }),
          ),
          last_attempt_warning_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
            }),
          ),
          lockout_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
            }),
          ),
          allow_show_password: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When enabled, provides a 'show password' button with the password input field.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPasswordStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPrompts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_key: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          placeholder: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(PromptTypeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPromptListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptPrompts: t.procedure
    .input(Schema.toStandardSchemaV1(PromptRequestSchema))
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPromptsPromptUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prompt_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPromptPromptsPromptUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          field_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Name of the form field, also used to store the value' }),
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          type: PromptTypeEnumSchema,
          required: Schema.optionalKey(Schema.Boolean),
          placeholder: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
            }),
          ),
          initial_value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          sub_text: Schema.optionalKey(Schema.String),
          placeholder_expression: Schema.optionalKey(Schema.Boolean),
          initial_value_expression: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPromptPromptsPromptUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prompt_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPromptPromptsPromptUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          field_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Name of the form field, also used to store the value' }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          type: Schema.optionalKey(PromptTypeEnumSchema),
          required: Schema.optionalKey(Schema.Boolean),
          placeholder: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
            }),
          ),
          initial_value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          sub_text: Schema.optionalKey(Schema.String),
          placeholder_expression: Schema.optionalKey(Schema.Boolean),
          initial_value_expression: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptPromptsPromptUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ prompt_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptPromptsPreview: t.procedure
    .input(Schema.toStandardSchemaV1(PromptRequestSchema))
    .output(Schema.toStandardSchemaV1(PromptChallengeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          validation_policies: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPromptStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesPromptStages: t.procedure
    .input(Schema.toStandardSchemaV1(PromptStageRequestSchema))
    .output(Schema.toStandardSchemaV1(PromptStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStagesStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesPromptStagesStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          fields: Schema.Array(Schema.String.check(Schema.isUUID())),
          validation_policies: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesPromptStagesStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesPromptStagesStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          validation_policies: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesPromptStagesStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRedirectStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesRedirect: t.procedure
    .input(Schema.toStandardSchemaV1(RedirectStageRequestSchema))
    .output(Schema.toStandardSchemaV1(RedirectStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirectStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RedirectStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesRedirectStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          keep_context: Schema.optionalKey(Schema.Boolean),
          mode: RedirectStageModeEnumSchema,
          target_static: Schema.optionalKey(Schema.String),
          target_flow: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RedirectStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesRedirectStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesRedirectStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          keep_context: Schema.optionalKey(Schema.Boolean),
          mode: Schema.optionalKey(RedirectStageModeEnumSchema),
          target_static: Schema.optionalKey(Schema.String),
          target_flow: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RedirectStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesRedirectStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resume_timeout: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSourceStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesSource: t.procedure
    .input(Schema.toStandardSchemaV1(SourceStageRequestSchema))
    .output(Schema.toStandardSchemaV1(SourceStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSourceStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesSourceStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          source: Schema.String.check(Schema.isUUID()),
          resume_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
          resume_on_match_failures: Schema.optionalKey(
            Schema.Array(ResumeOnMatchFailuresEnumSchema).annotate({
              description: 'Source matching failure reasons for which the flow should resume.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesSourceStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesSourceStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          resume_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
          resume_on_match_failures: Schema.optionalKey(
            Schema.Array(ResumeOnMatchFailuresEnumSchema).annotate({
              description: 'Source matching failure reasons for which the flow should resume.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesSourceStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserDeleteStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserDelete: t.procedure
    .input(Schema.toStandardSchemaV1(UserDeleteStageRequestSchema))
    .output(Schema.toStandardSchemaV1(UserDeleteStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDeleteStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDeleteStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserDeleteStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDeleteStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserDeleteStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserDeleteStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDeleteStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserDeleteStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geoip_binding: Schema.optionalKey(
            GeoipBindingEnumSchema.annotate({
              description:
                'Bind sessions created by this stage to the configured GeoIP location\n\n',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          network_binding: Schema.optionalKey(
            NetworkBindingEnumSchema.annotate({
              description: 'Bind sessions created by this stage to the configured network\n\n',
            }),
          ),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          remember_device: Schema.optionalKey(Schema.String),
          remember_me_offset: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          session_duration: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          terminate_other_sessions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserLoginStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserLogin: t.procedure
    .input(Schema.toStandardSchemaV1(UserLoginStageRequestSchema))
    .output(Schema.toStandardSchemaV1(UserLoginStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLoginStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserLoginStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserLoginStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          session_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
          terminate_other_sessions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Terminate all other sessions of the user logging in.',
            }),
          ),
          remember_me_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
          network_binding: Schema.optionalKey(
            NetworkBindingEnumSchema.annotate({
              description: 'Bind sessions created by this stage to the configured network',
            }),
          ),
          geoip_binding: Schema.optionalKey(
            GeoipBindingEnumSchema.annotate({
              description: 'Bind sessions created by this stage to the configured GeoIP location',
            }),
          ),
          remember_device: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserLoginStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserLoginStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserLoginStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          session_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
          terminate_other_sessions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Terminate all other sessions of the user logging in.',
            }),
          ),
          remember_me_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
          network_binding: Schema.optionalKey(
            NetworkBindingEnumSchema.annotate({
              description: 'Bind sessions created by this stage to the configured network',
            }),
          ),
          geoip_binding: Schema.optionalKey(
            GeoipBindingEnumSchema.annotate({
              description: 'Bind sessions created by this stage to the configured GeoIP location',
            }),
          ),
          remember_device: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserLoginStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLoginStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserLogoutStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserLogout: t.procedure
    .input(Schema.toStandardSchemaV1(UserLogoutStageRequestSchema))
    .output(Schema.toStandardSchemaV1(UserLogoutStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogoutStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserLogoutStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserLogoutStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserLogoutStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserLogoutStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserLogoutStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserLogoutStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserLogoutStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWrite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          create_users_as_inactive: Schema.optionalKey(Schema.Boolean),
          create_users_group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          user_creation_mode: Schema.optionalKey(UserCreationModeEnumSchema),
          user_path_template: Schema.optionalKey(Schema.String),
          user_type: Schema.optionalKey(UserTypeEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserWriteStageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStagesUserWrite: t.procedure
    .input(Schema.toStandardSchemaV1(UserWriteStageRequestSchema))
    .output(Schema.toStandardSchemaV1(UserWriteStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWriteStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWriteStageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStagesUserWriteStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          user_creation_mode: Schema.optionalKey(UserCreationModeEnumSchema),
          create_users_as_inactive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When set, newly created users are inactive and cannot login.',
            }),
          ),
          create_users_group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optionally add newly created users to this group.',
            }),
          ),
          user_type: Schema.optionalKey(UserTypeEnumSchema),
          user_path_template: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWriteStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStagesUserWriteStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStagesUserWriteStageUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stage_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          user_creation_mode: Schema.optionalKey(UserCreationModeEnumSchema),
          create_users_as_inactive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When set, newly created users are inactive and cannot login.',
            }),
          ),
          create_users_group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optionally add newly created users to this group.',
            }),
          ),
          user_type: Schema.optionalKey(UserTypeEnumSchema),
          user_path_template: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserWriteStageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStagesUserWriteStageUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
