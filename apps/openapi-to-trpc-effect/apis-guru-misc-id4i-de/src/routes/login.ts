import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountCredentialsSchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure.input(Schema.toStandardSchemaV1(AccountCredentialsSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
