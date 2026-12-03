import { initTRPC, TRPCError } from '@trpc/server'
import {
  SandboxBankIncomeFireWebhookRequestSchema,
  SandboxBankIncomeFireWebhookResponseSchema,
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferFireWebhookResponseSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxBankTransferSimulateResponseSchema,
  SandboxCraCashflowUpdatesUpdateRequestSchema,
  SandboxCraCashflowUpdatesUpdateResponseSchema,
  SandboxCraServicingSimulateRequestSchema,
  SandboxCraServicingSimulateResponseSchema,
  SandboxFdxConsentSeedRequestSchema,
  SandboxFdxConsentSeedResponseSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxIncomeFireWebhookResponseSchema,
  SandboxItemApplicationSeedRequestSchema,
  SandboxItemApplicationSeedResponseSchema,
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
  SandboxPaymentSimulateRequestSchema,
  SandboxPaymentSimulateResponseSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxProcessorTokenCreateResponseSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxPublicTokenCreateResponseSchema,
  SandboxTransactionsCreateRequestSchema,
  SandboxTransactionsCreateResponseSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookResponseSchema,
  SandboxTransferLedgerDepositSimulateRequestSchema,
  SandboxTransferLedgerDepositSimulateResponseSchema,
  SandboxTransferLedgerSimulateAvailableRequestSchema,
  SandboxTransferLedgerSimulateAvailableResponseSchema,
  SandboxTransferLedgerWithdrawSimulateRequestSchema,
  SandboxTransferLedgerWithdrawSimulateResponseSchema,
  SandboxTransferRefundSimulateRequestSchema,
  SandboxTransferRefundSimulateResponseSchema,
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
  SandboxUserFireWebhookRequestSchema,
  SandboxUserFireWebhookResponseSchema,
  SandboxUserResetLoginRequestSchema,
  SandboxUserResetLoginResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxRouter = t.router({
  postSandboxTransactionsCreate: t.procedure
    .input(SandboxTransactionsCreateRequestSchema)
    .output(SandboxTransactionsCreateResponseSchema)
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
  postSandboxItemFireWebhook: t.procedure
    .input(SandboxItemFireWebhookRequestSchema)
    .output(SandboxItemFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxUserFireWebhook: t.procedure
    .input(SandboxUserFireWebhookRequestSchema)
    .output(SandboxUserFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemResetLogin: t.procedure
    .input(SandboxItemResetLoginRequestSchema)
    .output(SandboxItemResetLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemApplicationSeed: t.procedure
    .input(SandboxItemApplicationSeedRequestSchema)
    .output(SandboxItemApplicationSeedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxFdxConsentSeed: t.procedure
    .input(SandboxFdxConsentSeedRequestSchema)
    .output(SandboxFdxConsentSeedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemSetVerificationStatus: t.procedure
    .input(SandboxItemSetVerificationStatusRequestSchema)
    .output(SandboxItemSetVerificationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxUserResetLogin: t.procedure
    .input(SandboxUserResetLoginRequestSchema)
    .output(SandboxUserResetLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxBankTransferSimulate: t.procedure
    .input(SandboxBankTransferSimulateRequestSchema)
    .output(SandboxBankTransferSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferSweepSimulate: t.procedure
    .input(SandboxTransferSweepSimulateRequestSchema)
    .output(SandboxTransferSweepSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferSimulate: t.procedure
    .input(SandboxTransferSimulateRequestSchema)
    .output(SandboxTransferSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferRefundSimulate: t.procedure
    .input(SandboxTransferRefundSimulateRequestSchema)
    .output(SandboxTransferRefundSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferLedgerSimulateAvailable: t.procedure
    .input(SandboxTransferLedgerSimulateAvailableRequestSchema)
    .output(SandboxTransferLedgerSimulateAvailableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferLedgerDepositSimulate: t.procedure
    .input(SandboxTransferLedgerDepositSimulateRequestSchema)
    .output(SandboxTransferLedgerDepositSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferLedgerWithdrawSimulate: t.procedure
    .input(SandboxTransferLedgerWithdrawSimulateRequestSchema)
    .output(SandboxTransferLedgerWithdrawSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferFireWebhook: t.procedure
    .input(SandboxTransferFireWebhookRequestSchema)
    .output(SandboxTransferFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockCreate: t.procedure
    .input(SandboxTransferTestClockCreateRequestSchema)
    .output(SandboxTransferTestClockCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockAdvance: t.procedure
    .input(SandboxTransferTestClockAdvanceRequestSchema)
    .output(SandboxTransferTestClockAdvanceResponseSchema)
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
  postSandboxPaymentProfileResetLogin: t.procedure
    .input(SandboxPaymentProfileResetLoginRequestSchema)
    .output(SandboxPaymentProfileResetLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxPaymentSimulate: t.procedure
    .input(SandboxPaymentSimulateRequestSchema)
    .output(SandboxPaymentSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxBankTransferFireWebhook: t.procedure
    .input(SandboxBankTransferFireWebhookRequestSchema)
    .output(SandboxBankTransferFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxIncomeFireWebhook: t.procedure
    .input(SandboxIncomeFireWebhookRequestSchema)
    .output(SandboxIncomeFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxBankIncomeFireWebhook: t.procedure
    .input(SandboxBankIncomeFireWebhookRequestSchema)
    .output(SandboxBankIncomeFireWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxCraCashflowUpdatesUpdate: t.procedure
    .input(SandboxCraCashflowUpdatesUpdateRequestSchema)
    .output(SandboxCraCashflowUpdatesUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxCraServicingSimulate: t.procedure
    .input(SandboxCraServicingSimulateRequestSchema)
    .output(SandboxCraServicingSimulateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxOauthSelectAccounts: t.procedure
    .input(SandboxOauthSelectAccountsRequestSchema)
    .output(SandboxOauthSelectAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
