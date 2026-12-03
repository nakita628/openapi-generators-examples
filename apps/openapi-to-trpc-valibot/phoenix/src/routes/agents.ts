import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LegacyChatRequestSchema } from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  postAgentsServerSessionsSessionIdChat: t.procedure
    .input(v.object({ session_id: v.string(), body: LegacyChatRequestSchema }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
