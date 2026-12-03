import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const requestPasswordResetRouter = t.router({
  postRequestPasswordReset: t.procedure
    .input(
      z.object({
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'The email address of the primary account profile to reset the password for.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
