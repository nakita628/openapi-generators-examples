import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      z.object({
        email: z.email(),
        password: z.string(),
        cgu: z.boolean(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        metadata: z.array(z.any()).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
