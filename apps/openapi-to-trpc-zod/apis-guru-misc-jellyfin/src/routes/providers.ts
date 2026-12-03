import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ProvidersRouter = t.router({
  getProvidersSubtitlesSubtitlesId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'The item id.' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
