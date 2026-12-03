import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SsoConfigModelGetSchema, SsoConfigModelSchema, SsoModelSchema } from '../components'

const t = initTRPC.create()

export const ssoRouter = t.router({
  getSsoConfig: t.procedure.output(Schema.toStandardSchemaV1(SsoConfigModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSsoConfig: t.procedure.input(Schema.toStandardSchemaV1(SsoConfigModelSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSsoConfigSsoConfigId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sso_config_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoLogin: t.procedure.input(Schema.toStandardSchemaV1(SsoModelSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
