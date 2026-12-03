import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getSuggestedFollowsAllRouter = t.router({
  getGetSuggestedFollowsAll: t.procedure
    .input(
      z.object({
        in_onboarding: z.boolean().exactOptional(),
        page_size: z.int().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
