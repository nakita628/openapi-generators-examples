import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ProtectCashAdvanceDecisionCreateRequestSchema,
  ProtectCashAdvanceDecisionCreateResponseSchema,
  ProtectCashAdvanceFeedbackUploadRequestSchema,
  ProtectCashAdvanceFeedbackUploadResponseSchema,
  ProtectCashAdvanceRepaymentCreateRequestSchema,
  ProtectCashAdvanceRepaymentCreateResponseSchema,
  ProtectComputeRequestSchema,
  ProtectComputeResponseSchema,
  ProtectEventGetRequestSchema,
  ProtectEventGetResponseSchema,
  ProtectEventSendRequestSchema,
  ProtectEventSendResponseSchema,
  ProtectReportCreateRequestSchema,
  ProtectReportCreateResponseSchema,
  ProtectUserInsightsGetRequestSchema,
  ProtectUserInsightsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const protectRouter = t.router({
  postProtectUserInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProtectUserInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProtectUserInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectReportCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProtectReportCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProtectReportCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectCashAdvanceDecisionCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProtectCashAdvanceDecisionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProtectCashAdvanceDecisionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectCashAdvanceRepaymentCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ProtectCashAdvanceRepaymentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProtectCashAdvanceRepaymentCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectCashAdvanceFeedbackUpload: t.procedure
    .input(Schema.toStandardSchemaV1(ProtectCashAdvanceFeedbackUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(ProtectCashAdvanceFeedbackUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectCompute: t.procedure
    .input(Schema.toStandardSchemaV1(ProtectComputeRequestSchema))
    .output(Schema.toStandardSchemaV1(ProtectComputeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectEventSend: t.procedure
    .input(Schema.toStandardSchemaV1(ProtectEventSendRequestSchema))
    .output(Schema.toStandardSchemaV1(ProtectEventSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectEventGet: t.procedure
    .input(Schema.toStandardSchemaV1(ProtectEventGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ProtectEventGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
