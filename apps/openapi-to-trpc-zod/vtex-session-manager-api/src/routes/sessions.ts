import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessions: t.procedure
    .input(z.object({ items: z.string().meta({ examples: ['namespace1.key1,namespace2.key2'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessions: t.procedure.input(CreatenewsessionRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSessions: t.procedure.input(EditsessionRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
