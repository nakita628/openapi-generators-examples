import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SuperFundProductsSchema } from '../components'

const t = initTRPC.create()

export const SuperfundProductsRouter = t.router({
  getSuperfundProducts: t.procedure
    .input(v.partial(v.object({ ABN: v.string(), USI: v.string() })))
    .output(SuperFundProductsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
