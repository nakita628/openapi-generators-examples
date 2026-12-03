import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JsonWebKeySetSchema, OidcConfigurationSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownJwksJson: t.procedure
    .output(Schema.toStandardSchemaV1(JsonWebKeySetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownOpenidConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(OidcConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
