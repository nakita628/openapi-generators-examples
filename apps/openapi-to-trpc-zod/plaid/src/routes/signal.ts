import { initTRPC, TRPCError } from '@trpc/server'
import {
  SignalDecisionReportRequestSchema,
  SignalDecisionReportResponseSchema,
  SignalEvaluateRequestSchema,
  SignalEvaluateResponseSchema,
  SignalPrepareRequestSchema,
  SignalPrepareResponseSchema,
  SignalReturnReportRequestSchema,
  SignalReturnReportResponseSchema,
  SignalScheduleRequestSchema,
  SignalScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const signalRouter = t.router({
  postSignalEvaluate: t.procedure
    .input(SignalEvaluateRequestSchema)
    .output(SignalEvaluateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignalSchedule: t.procedure
    .input(SignalScheduleRequestSchema)
    .output(SignalScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignalDecisionReport: t.procedure
    .input(SignalDecisionReportRequestSchema)
    .output(SignalDecisionReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignalReturnReport: t.procedure
    .input(SignalReturnReportRequestSchema)
    .output(SignalReturnReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignalPrepare: t.procedure
    .input(SignalPrepareRequestSchema)
    .output(SignalPrepareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
