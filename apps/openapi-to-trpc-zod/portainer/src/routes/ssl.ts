import { initTRPC, TRPCError } from '@trpc/server'
import { PortainerSSLSettingsSchema, SslSslUpdatePayloadSchema } from '../components'

const t = initTRPC.create()

export const sslRouter = t.router({
  getSsl: t.procedure.output(PortainerSSLSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSsl: t.procedure.input(SslSslUpdatePayloadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
