import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchema, UserUpdateContentSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMe: t.procedure
    .input(Schema.toStandardSchemaV1(UserUpdateContentSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
