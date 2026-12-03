import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFedcmFlowResponseSchema,
  FlowErrorSchema,
  LoginFlowSchema,
  LogoutFlowSchema,
  PerformNativeLogoutBodySchema,
  RecoveryFlowSchema,
  RegistrationFlowSchema,
  SettingsFlowSchema,
  SuccessfulNativeLoginSchema,
  SuccessfulNativeRegistrationSchema,
  UpdateFedcmFlowBodySchema,
  UpdateLoginFlowBodySchema,
  UpdateRecoveryFlowBodySchema,
  UpdateRegistrationFlowBodySchema,
  UpdateSettingsFlowBodySchema,
  UpdateVerificationFlowBodySchema,
  VerificationFlowSchema,
} from '../components'

const t = initTRPC.create()

export const selfServiceRouter = t.router({
  getSelfServiceErrors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FlowErrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceFedCmParameters: t.procedure
    .output(Schema.toStandardSchemaV1(CreateFedcmFlowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceFedCmToken: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFedcmFlowBodySchema))
    .output(Schema.toStandardSchemaV1(SuccessfulNativeLoginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ flow: Schema.String, body: UpdateLoginFlowBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessfulNativeLoginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.optionalKey(Schema.Boolean),
          aal: Schema.optionalKey(Schema.String),
          return_session_token_exchange_code: Schema.optionalKey(Schema.Boolean),
          return_to: Schema.optionalKey(Schema.String),
          organization: Schema.optionalKey(Schema.String),
          via: Schema.optionalKey(Schema.String),
          identity_schema: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoginFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginBrowser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.optionalKey(Schema.Boolean),
          aal: Schema.optionalKey(Schema.String),
          return_to: Schema.optionalKey(Schema.String),
          login_challenge: Schema.optionalKey(Schema.String),
          organization: Schema.optionalKey(Schema.String),
          via: Schema.optionalKey(Schema.String),
          identity_schema: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoginFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginFlows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LoginFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfServiceLoginTest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          return_to: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfServiceLogoutApi: t.procedure
    .input(Schema.toStandardSchemaV1(PerformNativeLogoutBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLogoutBrowser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ return_to: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(LogoutFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow: Schema.String,
          token: Schema.optionalKey(Schema.String),
          body: UpdateRecoveryFlowBodySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecoveryFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRecoveryApi: t.procedure
    .output(Schema.toStandardSchemaV1(RecoveryFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRecoveryBrowser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          return_to: Schema.optionalKey(Schema.String),
          skip_settings: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecoveryFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRecoveryFlows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RecoveryFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceRegistration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ flow: Schema.String, body: UpdateRegistrationFlowBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessfulNativeRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          return_session_token_exchange_code: Schema.optionalKey(Schema.Boolean),
          return_to: Schema.optionalKey(Schema.String),
          organization: Schema.optionalKey(Schema.String),
          identity_schema: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationBrowser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          return_to: Schema.optionalKey(Schema.String),
          login_challenge: Schema.optionalKey(Schema.String),
          after_verification_return_to: Schema.optionalKey(Schema.String),
          organization: Schema.optionalKey(Schema.String),
          identity_schema: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationFlows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegistrationFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ flow: Schema.String, body: UpdateSettingsFlowBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ organization: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(SettingsFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsBrowser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          return_to: Schema.optionalKey(Schema.String),
          organization: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsFlows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SettingsFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow: Schema.String,
          token: Schema.optionalKey(Schema.String),
          body: UpdateVerificationFlowBodySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerificationFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ return_to: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(VerificationFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationBrowser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ return_to: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(VerificationFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationFlows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VerificationFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
