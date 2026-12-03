import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IntegrationsTokenSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrationsToken: t.procedure
    .output(Schema.toStandardSchemaV1(IntegrationsTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
