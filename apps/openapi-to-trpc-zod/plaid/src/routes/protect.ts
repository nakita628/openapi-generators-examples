import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(ProtectUserInsightsGetRequestSchema)
    .output(ProtectUserInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectReportCreate: t.procedure
    .input(ProtectReportCreateRequestSchema)
    .output(ProtectReportCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectCashAdvanceDecisionCreate: t.procedure
    .input(ProtectCashAdvanceDecisionCreateRequestSchema)
    .output(ProtectCashAdvanceDecisionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectCashAdvanceRepaymentCreate: t.procedure
    .input(ProtectCashAdvanceRepaymentCreateRequestSchema)
    .output(ProtectCashAdvanceRepaymentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectCashAdvanceFeedbackUpload: t.procedure
    .input(ProtectCashAdvanceFeedbackUploadRequestSchema)
    .output(ProtectCashAdvanceFeedbackUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectCompute: t.procedure
    .input(ProtectComputeRequestSchema)
    .output(ProtectComputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectEventSend: t.procedure
    .input(ProtectEventSendRequestSchema)
    .output(ProtectEventSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProtectEventGet: t.procedure
    .input(ProtectEventGetRequestSchema)
    .output(ProtectEventGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
