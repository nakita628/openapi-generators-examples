import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductionCompanySchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetworkNetworkId: t.procedure
    .input(v.object({ networkId: v.pipe(v.number(), v.metadata({ examples: [1] })) }))
    .output(ProductionCompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
