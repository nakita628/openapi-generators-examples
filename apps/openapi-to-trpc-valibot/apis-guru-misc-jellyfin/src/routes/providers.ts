import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ProvidersRouter = t.router({
  getProvidersSubtitlesSubtitlesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The item id.')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
