import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptyResponseSchema } from '../components'

const t = initTRPC.create()

export const emailRouter = t.router({
  postEmailReferral: t.procedure
    .input(
      z.object({
        emails: z.array(z.email()),
        message: z
          .string()
          .meta({
            examples: [
              'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
            ],
          }),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailWelcomeUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
