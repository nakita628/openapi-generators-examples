import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getSuggestedFollowsSimilarRouter = t.router({
  postGetSuggestedFollowsSimilar: t.procedure.input(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
