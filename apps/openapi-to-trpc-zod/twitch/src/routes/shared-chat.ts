import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSharedChatSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const sharedChatRouter = t.router({
  getSharedChatSession: t.procedure
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetSharedChatSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
