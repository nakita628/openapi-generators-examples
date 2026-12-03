import { initTRPC, TRPCError } from '@trpc/server'
import {
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferFireWebhookResponseSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxBankTransferSimulateResponseSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxIncomeFireWebhookResponseSchema,
  SandboxItemFireWebhookRequestSchema,
  SandboxItemFireWebhookResponseSchema,
  SandboxItemResetLoginRequestSchema,
  SandboxItemResetLoginResponseSchema,
  SandboxItemSetVerificationStatusRequestSchema,
  SandboxItemSetVerificationStatusResponseSchema,
  SandboxOauthSelectAccountsRequestSchema,
  SandboxOauthSelectAccountsResponseSchema,
  SandboxPaymentProfileResetLoginRequestSchema,
  SandboxPaymentProfileResetLoginResponseSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxProcessorTokenCreateResponseSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxPublicTokenCreateResponseSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookResponseSchema,
  SandboxTransferRepaymentSimulateRequestSchema,
  SandboxTransferRepaymentSimulateResponseSchema,
  SandboxTransferSimulateRequestSchema,
  SandboxTransferSimulateResponseSchema,
  SandboxTransferSweepSimulateRequestSchema,
  SandboxTransferSweepSimulateResponseSchema,
  SandboxTransferTestClockAdvanceRequestSchema,
  SandboxTransferTestClockAdvanceResponseSchema,
  SandboxTransferTestClockCreateRequestSchema,
  SandboxTransferTestClockCreateResponseSchema,
  SandboxTransferTestClockGetRequestSchema,
  SandboxTransferTestClockGetResponseSchema,
  SandboxTransferTestClockListRequestSchema,
  SandboxTransferTestClockListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxRouter = t.router({
  postSandboxBankTransferFireWebhook: t.procedure
    .input(SandboxBankTransferFireWebhookRequestSchema)
    .output(SandboxBankTransferFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxBankTransferSimulate: t.procedure
    .input(SandboxBankTransferSimulateRequestSchema)
    .output(SandboxBankTransferSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxIncomeFireWebhook: t.procedure
    .input(SandboxIncomeFireWebhookRequestSchema)
    .output(SandboxIncomeFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemFireWebhook: t.procedure
    .input(SandboxItemFireWebhookRequestSchema)
    .output(SandboxItemFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemResetLogin: t.procedure
    .input(SandboxItemResetLoginRequestSchema)
    .output(SandboxItemResetLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemSetVerificationStatus: t.procedure
    .input(SandboxItemSetVerificationStatusRequestSchema)
    .output(SandboxItemSetVerificationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxOauthSelectAccounts: t.procedure
    .input(SandboxOauthSelectAccountsRequestSchema)
    .output(SandboxOauthSelectAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxPaymentProfileResetLogin: t.procedure
    .input(SandboxPaymentProfileResetLoginRequestSchema)
    .output(SandboxPaymentProfileResetLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxProcessorTokenCreate: t.procedure
    .input(SandboxProcessorTokenCreateRequestSchema)
    .output(SandboxProcessorTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxPublicTokenCreate: t.procedure
    .input(SandboxPublicTokenCreateRequestSchema)
    .output(SandboxPublicTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferFireWebhook: t.procedure
    .input(SandboxTransferFireWebhookRequestSchema)
    .output(SandboxTransferFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferRepaymentSimulate: t.procedure
    .input(SandboxTransferRepaymentSimulateRequestSchema)
    .output(SandboxTransferRepaymentSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferSimulate: t.procedure
    .input(SandboxTransferSimulateRequestSchema)
    .output(SandboxTransferSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferSweepSimulate: t.procedure
    .input(SandboxTransferSweepSimulateRequestSchema)
    .output(SandboxTransferSweepSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockAdvance: t.procedure
    .input(SandboxTransferTestClockAdvanceRequestSchema)
    .output(SandboxTransferTestClockAdvanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockCreate: t.procedure
    .input(SandboxTransferTestClockCreateRequestSchema)
    .output(SandboxTransferTestClockCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockGet: t.procedure
    .input(SandboxTransferTestClockGetRequestSchema)
    .output(SandboxTransferTestClockGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockList: t.procedure
    .input(SandboxTransferTestClockListRequestSchema)
    .output(SandboxTransferTestClockListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
