import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountNameSchema, RoleTypeSchema } from '../components'

const t = initTRPC.create()

export const authnRouter = t.router({
  putAuthnAccountApiKey: t.procedure
    .input(z.object({ account: AccountNameSchema, role: RoleTypeSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthnAccountLogin: t.procedure.input(z.object({ account: AccountNameSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAuthnAccountPassword: t.procedure
    .input(z.object({ account: AccountNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnAccountLoginAuthenticate: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        login: z
          .string()
          .min(1)
          .meta({ examples: ['admin'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
