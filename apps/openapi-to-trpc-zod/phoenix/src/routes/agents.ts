import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LegacyChatRequestSchema } from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  postAgentsServerSessionsSessionIdChat: t.procedure
    .input(z.object({ session_id: z.string(), body: LegacyChatRequestSchema }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
