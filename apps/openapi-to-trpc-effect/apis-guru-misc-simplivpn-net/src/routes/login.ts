import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserLoginSchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure.input(Schema.toStandardSchemaV1(UserLoginSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
