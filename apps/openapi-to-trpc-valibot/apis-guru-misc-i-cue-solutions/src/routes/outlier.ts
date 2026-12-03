import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OutliersRequestSchema, TimeSeriesOutliersResponseSchema } from '../components'

const t = initTRPC.create()

export const outlierRouter = t.router({
  postOutlier: t.procedure
    .input(OutliersRequestSchema)
    .output(v.array(TimeSeriesOutliersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
