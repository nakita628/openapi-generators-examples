import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssetsResponseSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(v.object({ window: v.string() }))
    .output(AssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
