import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const checkCodeRouter = t.router({
  postCheckCode: t.procedure
    .input(
      v.object({
        code: v.optional(v.string(), '123456'),
        email: v.optional(v.string(), 'test@test.com'),
      }),
    )
    .output(v.partial(v.object({ message: v.string(), success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
