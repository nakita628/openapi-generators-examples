import { initTRPC, TRPCError } from '@trpc/server'
import { JsonWebKeySetSchema, OidcConfigurationSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownJwksJson: t.procedure.output(JsonWebKeySetSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownOpenidConfiguration: t.procedure.output(OidcConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
