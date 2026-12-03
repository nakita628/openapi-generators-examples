import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPageNameMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStateNameMediaTypeExtension: t.procedure
    .input(v.object({ mediaTypeExtension: v.literal('.json'), stateName: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
