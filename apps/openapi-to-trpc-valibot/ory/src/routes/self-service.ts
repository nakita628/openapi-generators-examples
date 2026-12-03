import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string() }))
    .output(FlowErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceFedCmParameters: t.procedure.output(CreateFedcmFlowResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSelfServiceFedCmToken: t.procedure
    .input(UpdateFedcmFlowBodySchema)
    .output(SuccessfulNativeLoginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceLogin: t.procedure
    .input(v.object({ flow: v.string(), body: UpdateLoginFlowBodySchema }))
    .output(SuccessfulNativeLoginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginApi: t.procedure
    .input(
      v.partial(
        v.object({
          refresh: v.boolean(),
          aal: v.string(),
          return_session_token_exchange_code: v.boolean(),
          return_to: v.string(),
          organization: v.string(),
          via: v.string(),
          identity_schema: v.string(),
        }),
      ),
    )
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginBrowser: t.procedure
    .input(
      v.partial(
        v.object({
          refresh: v.boolean(),
          aal: v.string(),
          return_to: v.string(),
          login_challenge: v.string(),
          organization: v.string(),
          via: v.string(),
          identity_schema: v.string(),
        }),
      ),
    )
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginFlows: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfServiceLoginTest: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfServiceLogout: t.procedure
    .input(v.partial(v.object({ token: v.string(), return_to: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfServiceLogoutApi: t.procedure.input(PerformNativeLogoutBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfServiceLogoutBrowser: t.procedure
    .input(v.partial(v.object({ return_to: v.string() })))
    .output(LogoutFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceRecovery: t.procedure
    .input(
      v.object({
        flow: v.string(),
        token: v.optional(v.string()),
        body: UpdateRecoveryFlowBodySchema,
      }),
    )
    .output(RecoveryFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRecoveryApi: t.procedure.output(RecoveryFlowSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfServiceRecoveryBrowser: t.procedure
    .input(v.partial(v.object({ return_to: v.string(), skip_settings: v.string() })))
    .output(RecoveryFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRecoveryFlows: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RecoveryFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceRegistration: t.procedure
    .input(v.object({ flow: v.string(), body: UpdateRegistrationFlowBodySchema }))
    .output(SuccessfulNativeRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationApi: t.procedure
    .input(
      v.partial(
        v.object({
          return_session_token_exchange_code: v.boolean(),
          return_to: v.string(),
          organization: v.string(),
          identity_schema: v.string(),
        }),
      ),
    )
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationBrowser: t.procedure
    .input(
      v.partial(
        v.object({
          return_to: v.string(),
          login_challenge: v.string(),
          after_verification_return_to: v.string(),
          organization: v.string(),
          identity_schema: v.string(),
        }),
      ),
    )
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationFlows: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceSettings: t.procedure
    .input(v.object({ flow: v.string(), body: UpdateSettingsFlowBodySchema }))
    .output(SettingsFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsApi: t.procedure
    .input(v.partial(v.object({ organization: v.string() })))
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsBrowser: t.procedure
    .input(v.partial(v.object({ return_to: v.string(), organization: v.string() })))
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsFlows: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceVerification: t.procedure
    .input(
      v.object({
        flow: v.string(),
        token: v.optional(v.string()),
        body: UpdateVerificationFlowBodySchema,
      }),
    )
    .output(VerificationFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationApi: t.procedure
    .input(v.partial(v.object({ return_to: v.string() })))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationBrowser: t.procedure
    .input(v.partial(v.object({ return_to: v.string() })))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationFlows: t.procedure
    .input(v.object({ id: v.string() }))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
