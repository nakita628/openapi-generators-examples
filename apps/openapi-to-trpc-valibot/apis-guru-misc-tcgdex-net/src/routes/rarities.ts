import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const raritiesRouter = t.router({
  getRarities: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRaritiesRarity: t.procedure
    .input(v.object({ rarity: v.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
