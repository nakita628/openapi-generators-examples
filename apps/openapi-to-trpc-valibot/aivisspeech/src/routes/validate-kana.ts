import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const validateKanaRouter = t.router({
  postValidateKana: t.procedure
    .input(v.object({ text: v.pipe(v.string(), v.description('判定する対象の文字列')) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
