import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductionCompanySchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetworkNetworkId: t.procedure
    .input(z.object({ networkId: z.number().meta({ examples: [1] }) }))
    .output(ProductionCompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
