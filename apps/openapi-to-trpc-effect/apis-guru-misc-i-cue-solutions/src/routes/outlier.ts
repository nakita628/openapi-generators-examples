import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OutliersRequestSchema, TimeSeriesOutliersResponseSchema } from '../components'

const t = initTRPC.create()

export const outlierRouter = t.router({
  postOutlier: t.procedure
    .input(Schema.toStandardSchemaV1(OutliersRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(TimeSeriesOutliersResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
