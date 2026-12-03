import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CredentialsSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.input(Schema.toStandardSchemaV1(CredentialsSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAuthLogoutToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthTokenBasicuserinformation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
