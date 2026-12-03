import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(ProcessorApexProcessorTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorAuthGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorAuthGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorAuthGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorBalanceGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorBalanceGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorBalanceGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorBankTransferCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorBankTransferCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorBankTransferCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorIdentityGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorIdentityGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorIdentityGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalDecisionReport: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorSignalDecisionReportRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorSignalDecisionReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalEvaluate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorSignalEvaluateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorSignalEvaluateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorSignalReturnReport: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorSignalReturnReportRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorSignalReturnReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorStripeBankAccountTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProcessorTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProcessorTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProcessorTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
