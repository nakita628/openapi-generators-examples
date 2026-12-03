import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const recoverRouter = t.router({
  postRecover: t.procedure
    .input(
      z.object({
        email: z.email(),
        code_challenge: z.string().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
