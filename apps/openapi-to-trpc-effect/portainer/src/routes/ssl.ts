import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PortainerSSLSettingsSchema, SslSslUpdatePayloadSchema } from '../components'

const t = initTRPC.create()

export const sslRouter = t.router({
  getSsl: t.procedure.output(Schema.toStandardSchemaV1(PortainerSSLSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSsl: t.procedure.input(Schema.toStandardSchemaV1(SslSslUpdatePayloadSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
