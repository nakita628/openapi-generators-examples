import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const CommunityContentRouter = t.router({
  getCommunityContentGetSortMediaFilterPage: t.procedure
    .input(z.object({ mediaFilter: z.int32(), page: z.int32(), sort: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
