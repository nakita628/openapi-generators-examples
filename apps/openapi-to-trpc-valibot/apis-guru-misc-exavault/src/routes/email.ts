import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptyResponseSchema } from '../components'

const t = initTRPC.create()

export const emailRouter = t.router({
  postEmailReferral: t.procedure
    .input(
      v.object({
        emails: v.array(v.pipe(v.string(), v.email())),
        message: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
            ],
          }),
        ),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailWelcomeUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
