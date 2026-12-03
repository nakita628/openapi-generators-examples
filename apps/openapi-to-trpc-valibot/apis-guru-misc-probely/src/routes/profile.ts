import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PasswordSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const profileRouter = t.router({
  getProfile: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfileChangePassword: t.procedure
    .input(
      v.object({
        confpassword: v.intersect([
          v.pipe(v.any(), v.description('New user password (confirmation)')),
          PasswordSchema,
        ]),
        current_password: v.intersect([
          v.pipe(v.any(), v.description('Current user password')),
          PasswordSchema,
        ]),
        password: v.intersect([
          v.pipe(v.any(), v.description('New user password')),
          PasswordSchema,
        ]),
      }),
    )
    .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
