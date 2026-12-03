import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const raritiesRouter = t.router({
  getRarities: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRaritiesRarity: t.procedure
    .input(z.object({ rarity: z.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
