import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const validateForVoiceRouter = t.router({
  postValidateForVoice: t.procedure
    .input(v.object({ number: v.string(), callback: v.optional(v.pipe(v.string(), v.url())) }))
    .output(v.partial(v.object({ code: v.string(), error: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
