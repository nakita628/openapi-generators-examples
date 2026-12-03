import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { KeycloakConfigSchema } from '../components'

const t = initTRPC.create()

export const keycloakRouter = t.router({
  getKeycloakConfig: t.procedure
    .output(Schema.toStandardSchemaV1(KeycloakConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
