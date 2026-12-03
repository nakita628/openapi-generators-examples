import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(z.object({ test: z.string().exactOptional() }))
    .output(z.array(BigOvenModelAPI2CollectionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
