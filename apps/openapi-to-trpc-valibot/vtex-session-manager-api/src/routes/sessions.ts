import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessions: t.procedure
    .input(
      v.object({
        items: v.pipe(v.string(), v.metadata({ examples: ['namespace1.key1,namespace2.key2'] })),
      }),
    )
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
