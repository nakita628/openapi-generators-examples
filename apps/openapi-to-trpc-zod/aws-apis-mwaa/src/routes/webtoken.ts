import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateWebLoginTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const webtokenRouter = t.router({
  postWebtokenName: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
          .min(1)
          .max(80),
      }),
    )
    .output(CreateWebLoginTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
