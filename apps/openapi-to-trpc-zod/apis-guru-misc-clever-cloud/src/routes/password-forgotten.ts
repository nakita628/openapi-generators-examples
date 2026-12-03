import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const passwordForgottenRouter = t.router({
  getPasswordForgotten: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPasswordForgotten: t.procedure
    .input(z.object({ login: z.string().exactOptional(), drop_tokens: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPasswordForgottenKey: t.procedure.input(z.object({ key: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPasswordForgottenKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        pass: z.string().exactOptional(),
        pass2: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
