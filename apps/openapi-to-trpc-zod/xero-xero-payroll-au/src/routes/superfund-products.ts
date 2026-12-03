import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SuperFundProductsSchema } from '../components'

const t = initTRPC.create()

export const SuperfundProductsRouter = t.router({
  getSuperfundProducts: t.procedure
    .input(z.object({ ABN: z.string().exactOptional(), USI: z.string().exactOptional() }))
    .output(SuperFundProductsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
