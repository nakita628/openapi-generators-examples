import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      v.object({
        email: v.pipe(v.string(), v.email()),
        password: v.string(),
        cgu: v.boolean(),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        metadata: v.optional(v.nullable(v.array(v.any()))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
