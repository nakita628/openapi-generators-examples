import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OkSchema } from '../components'

const t = initTRPC.create()

export const inboxRouter = t.router({
  postInboxUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['someplayer'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
