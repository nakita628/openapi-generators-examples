import { initTRPC, TRPCError } from '@trpc/server'
import { InputCalculateSeriesSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculateVarianceRouter = t.router({
  postCalculateVariance: t.procedure
    .input(InputCalculateSeriesSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
