import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getSuggestedFollowsFriendsOnlyRouter = t.router({
  postGetSuggestedFollowsFriendsOnly: t.procedure.input(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
