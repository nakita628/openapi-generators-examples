import { initTRPC, TRPCError } from '@trpc/server'
import {
  MctemplatesInfoRequestSchema,
  MctemplatesInfoResponseSchema,
  MctemplatesListRequestSchema,
  MctemplatesListResponseSchema,
  MctemplatesRenderRequestSchema,
  MctemplatesRenderResponseSchema,
  MctemplatesTimeSeriesRequestSchema,
  MctemplatesTimeSeriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mctemplatesRouter = t.router({
  postMctemplatesInfo: t.procedure
    .input(MctemplatesInfoRequestSchema)
    .output(MctemplatesInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMctemplatesList: t.procedure
    .input(MctemplatesListRequestSchema)
    .output(MctemplatesListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMctemplatesRender: t.procedure
    .input(MctemplatesRenderRequestSchema)
    .output(MctemplatesRenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMctemplatesTimeSeries: t.procedure
    .input(MctemplatesTimeSeriesRequestSchema)
    .output(MctemplatesTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
