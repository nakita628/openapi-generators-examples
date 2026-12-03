import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RequestPasswordResetResponseSchema } from '../components'

const t = initTRPC.create()

export const requestPasswordResetRouter = t.router({
  postRequestPasswordReset: t.procedure
    .input(
      z.object({
        email: z
          .string()
          .meta({
            description: 'The user whose password you want to reset',
            examples: ['user@example.com'],
          })
          .exactOptional(),
      }),
    )
    .output(RequestPasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
