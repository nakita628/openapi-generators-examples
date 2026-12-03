import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const magiclinkRouter = t.router({
  postMagiclink: t.procedure
    .input(
      z.object({
        email: z.email(),
        data: z.object({}).exactOptional(),
        gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
