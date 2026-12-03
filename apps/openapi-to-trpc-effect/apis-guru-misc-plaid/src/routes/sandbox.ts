import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(SandboxBankTransferFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxBankTransferFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxBankTransferSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxBankTransferSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxBankTransferSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxIncomeFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxIncomeFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxIncomeFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxItemFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxItemFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemResetLogin: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxItemResetLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxItemResetLoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxItemSetVerificationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxItemSetVerificationStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxItemSetVerificationStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxOauthSelectAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxOauthSelectAccountsRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxOauthSelectAccountsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxPaymentProfileResetLogin: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxPaymentProfileResetLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxPaymentProfileResetLoginResponseSchema))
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
  postSandboxTransferFireWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferFireWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferFireWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferRepaymentSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferRepaymentSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferRepaymentSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferSweepSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferSweepSimulateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferSweepSimulateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockAdvance: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferTestClockAdvanceRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferTestClockAdvanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxTransferTestClockCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxTransferTestClockCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxTransferTestClockCreateResponseSchema))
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
})
