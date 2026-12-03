import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(MctemplatesInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(MctemplatesInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMctemplatesList: t.procedure
    .input(Schema.toStandardSchemaV1(MctemplatesListRequestSchema))
    .output(Schema.toStandardSchemaV1(MctemplatesListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMctemplatesRender: t.procedure
    .input(Schema.toStandardSchemaV1(MctemplatesRenderRequestSchema))
    .output(Schema.toStandardSchemaV1(MctemplatesRenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMctemplatesTimeSeries: t.procedure
    .input(Schema.toStandardSchemaV1(MctemplatesTimeSeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(MctemplatesTimeSeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
