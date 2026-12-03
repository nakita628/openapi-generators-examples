import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ flow: z.string(), body: UpdateLoginFlowBodySchema }))
    .output(SuccessfulNativeLoginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginApi: t.procedure
    .input(
      z.object({
        refresh: z.boolean().exactOptional(),
        aal: z.string().exactOptional(),
        return_session_token_exchange_code: z.boolean().exactOptional(),
        return_to: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        via: z.string().exactOptional(),
        identity_schema: z.string().exactOptional(),
      }),
    )
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginBrowser: t.procedure
    .input(
      z.object({
        refresh: z.boolean().exactOptional(),
        aal: z.string().exactOptional(),
        return_to: z.string().exactOptional(),
        login_challenge: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        via: z.string().exactOptional(),
        identity_schema: z.string().exactOptional(),
      }),
    )
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceLoginFlows: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LoginFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfServiceLoginTest: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfServiceLogout: t.procedure
    .input(z.object({ token: z.string().exactOptional(), return_to: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfServiceLogoutApi: t.procedure.input(PerformNativeLogoutBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSelfServiceLogoutBrowser: t.procedure
    .input(z.object({ return_to: z.string().exactOptional() }))
    .output(LogoutFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceRecovery: t.procedure
    .input(
      z.object({
        flow: z.string(),
        token: z.string().exactOptional(),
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
    .input(
      z.object({
        return_to: z.string().exactOptional(),
        skip_settings: z.string().exactOptional(),
      }),
    )
    .output(RecoveryFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRecoveryFlows: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RecoveryFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceRegistration: t.procedure
    .input(z.object({ flow: z.string(), body: UpdateRegistrationFlowBodySchema }))
    .output(SuccessfulNativeRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationApi: t.procedure
    .input(
      z.object({
        return_session_token_exchange_code: z.boolean().exactOptional(),
        return_to: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        identity_schema: z.string().exactOptional(),
      }),
    )
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationBrowser: t.procedure
    .input(
      z.object({
        return_to: z.string().exactOptional(),
        login_challenge: z.string().exactOptional(),
        after_verification_return_to: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        identity_schema: z.string().exactOptional(),
      }),
    )
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceRegistrationFlows: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RegistrationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceSettings: t.procedure
    .input(z.object({ flow: z.string(), body: UpdateSettingsFlowBodySchema }))
    .output(SettingsFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsApi: t.procedure
    .input(z.object({ organization: z.string().exactOptional() }))
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsBrowser: t.procedure
    .input(
      z.object({ return_to: z.string().exactOptional(), organization: z.string().exactOptional() }),
    )
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceSettingsFlows: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SettingsFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelfServiceVerification: t.procedure
    .input(
      z.object({
        flow: z.string(),
        token: z.string().exactOptional(),
        body: UpdateVerificationFlowBodySchema,
      }),
    )
    .output(VerificationFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationApi: t.procedure
    .input(z.object({ return_to: z.string().exactOptional() }))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationBrowser: t.procedure
    .input(z.object({ return_to: z.string().exactOptional() }))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfServiceVerificationFlows: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VerificationFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
