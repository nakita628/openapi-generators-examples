import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JWKSResponseSchema, OpenIdConfigurationSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownJwksJson: t.procedure
    .output(Schema.toStandardSchemaV1(JWKSResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownOpenidConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(OpenIdConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
