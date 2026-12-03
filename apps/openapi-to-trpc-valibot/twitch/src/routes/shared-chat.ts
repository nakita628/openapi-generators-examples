import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSharedChatSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const sharedChatRouter = t.router({
  getSharedChatSession: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetSharedChatSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
