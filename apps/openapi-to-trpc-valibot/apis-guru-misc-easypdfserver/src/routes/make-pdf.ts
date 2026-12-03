import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const makePdfRouter = t.router({
  postMakePdf: t.procedure
    .input(v.object({ html: v.optional(v.string()), key: v.string(), url: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
