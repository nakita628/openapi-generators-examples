import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateUserRequestSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure.input(Schema.toStandardSchemaV1(UpdateUserRequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
