import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OutliersRequestSchema, TimeSeriesOutliersResponseSchema } from '../components'

const t = initTRPC.create()

export const outlierRouter = t.router({
  postOutlier: t.procedure
    .input(OutliersRequestSchema)
    .output(z.array(TimeSeriesOutliersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
