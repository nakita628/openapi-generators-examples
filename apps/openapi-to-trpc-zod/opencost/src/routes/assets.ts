import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssetsResponseSchema } from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(z.object({ window: z.string() }))
    .output(AssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
