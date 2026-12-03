import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthorizationServerMetadataSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownOauthAuthorizationServer: t.procedure
    .output(Schema.toStandardSchemaV1(AuthorizationServerMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
