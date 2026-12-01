import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CallbackRequestSchema } from '../components'

const t = initTRPC.create()

export const callbackRouter = t.router({
  postCallback: t.procedure
    .input(CallbackRequestSchema)
    .output(v.pipe(v.string(), v.description('dummy response'), v.metadata({ examples: ['OK'] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
