import { initTRPC, TRPCError } from '@trpc/server'
import {
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorAuthGetRequestSchema,
  ProcessorAuthGetResponseSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBalanceGetResponseSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorBankTransferCreateResponseSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityGetResponseSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalDecisionReportResponseSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalEvaluateResponseSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalReturnReportResponseSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorStripeBankAccountTokenCreateResponseSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenCreateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const processorRouter = t.router({
  postProcessorApexProcessorTokenCreate: t.procedure
    .input(ProcessorApexProcessorTokenCreateRequestSchema)
    .output(ProcessorTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorAuthGet: t.procedure
    .input(ProcessorAuthGetRequestSchema)
    .output(ProcessorAuthGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorBalanceGet: t.procedure
    .input(ProcessorBalanceGetRequestSchema)
    .output(ProcessorBalanceGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorBankTransferCreate: t.procedure
    .input(ProcessorBankTransferCreateRequestSchema)
    .output(ProcessorBankTransferCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorIdentityGet: t.procedure
    .input(ProcessorIdentityGetRequestSchema)
    .output(ProcessorIdentityGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalDecisionReport: t.procedure
    .input(ProcessorSignalDecisionReportRequestSchema)
    .output(ProcessorSignalDecisionReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalEvaluate: t.procedure
    .input(ProcessorSignalEvaluateRequestSchema)
    .output(ProcessorSignalEvaluateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalReturnReport: t.procedure
    .input(ProcessorSignalReturnReportRequestSchema)
    .output(ProcessorSignalReturnReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorStripeBankAccountTokenCreate: t.procedure
    .input(ProcessorStripeBankAccountTokenCreateRequestSchema)
    .output(ProcessorStripeBankAccountTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenCreate: t.procedure
    .input(ProcessorTokenCreateRequestSchema)
    .output(ProcessorTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
