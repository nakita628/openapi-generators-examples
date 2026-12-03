import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountNameSchema, RoleTypeSchema } from '../components'

const t = initTRPC.create()

export const authnRouter = t.router({
  putAuthnAccountApiKey: t.procedure
    .input(v.object({ account: AccountNameSchema, role: v.optional(RoleTypeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthnAccountLogin: t.procedure.input(v.object({ account: AccountNameSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAuthnAccountPassword: t.procedure
    .input(v.object({ account: AccountNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnAccountLoginAuthenticate: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        login: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['admin'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
