import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PasswordResetBodySchema, UserResponseSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(UserResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMePassword: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordResetBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
