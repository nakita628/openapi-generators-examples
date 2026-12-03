import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(SandboxTransactionsCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransactionsCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxProcessorTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxProcessorTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxProcessorTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxPublicTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxPublicTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxPublicTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxItemFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxItemFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxUserFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxUserFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxUserFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemResetLogin: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxItemResetLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxItemResetLoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemApplicationSeed: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxItemApplicationSeedRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxItemApplicationSeedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxFdxConsentSeed: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxFdxConsentSeedRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxFdxConsentSeedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemSetVerificationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxItemSetVerificationStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxItemSetVerificationStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxUserResetLogin: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxUserResetLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxUserResetLoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxBankTransferSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxBankTransferSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxBankTransferSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferSweepSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferSweepSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferSweepSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferRefundSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferRefundSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferRefundSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferLedgerSimulateAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferLedgerSimulateAvailableRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferLedgerSimulateAvailableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferLedgerDepositSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferLedgerDepositSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferLedgerDepositSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferLedgerWithdrawSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferLedgerWithdrawSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferLedgerWithdrawSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferTestClockCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferTestClockCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockAdvance: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferTestClockAdvanceRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferTestClockAdvanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockGet: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferTestClockGetRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferTestClockGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockList: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferTestClockListRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferTestClockListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxPaymentProfileResetLogin: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxPaymentProfileResetLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxPaymentProfileResetLoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxPaymentSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxPaymentSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxPaymentSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxBankTransferFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxBankTransferFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxBankTransferFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxIncomeFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxIncomeFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxIncomeFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxBankIncomeFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxBankIncomeFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxBankIncomeFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxCraCashflowUpdatesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxCraCashflowUpdatesUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxCraCashflowUpdatesUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxCraServicingSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxCraServicingSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxCraServicingSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxOauthSelectAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxOauthSelectAccountsRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxOauthSelectAccountsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
