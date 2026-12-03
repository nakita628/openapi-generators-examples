import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateCliTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const clitokenRouter = t.router({
  postClitokenName: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
          .min(1)
          .max(80),
      }),
    )
    .output(CreateCliTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
