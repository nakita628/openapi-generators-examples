import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const validateKanaRouter = t.router({
  postValidateKana: t.procedure
    .input(z.object({ text: z.string().meta({ description: '判定する対象の文字列' }) }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
