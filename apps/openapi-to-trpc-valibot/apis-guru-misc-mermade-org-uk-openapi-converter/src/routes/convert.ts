import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const convertRouter = t.router({
  getConvert: t.procedure
    .input(v.object({ url: v.pipe(v.string(), v.url()) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConvert: t.procedure.output(v.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
