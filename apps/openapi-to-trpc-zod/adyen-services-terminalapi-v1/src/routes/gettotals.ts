import { initTRPC, TRPCError } from '@trpc/server'
import { GetTotalsRequestSchema, GetTotalsResponseSchema } from '../components'

const t = initTRPC.create()

export const gettotalsRouter = t.router({
  postGettotals: t.procedure
    .input(GetTotalsRequestSchema)
    .output(GetTotalsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
