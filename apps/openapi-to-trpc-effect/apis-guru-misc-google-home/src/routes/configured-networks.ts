import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Example113Schema } from '../components'

const t = initTRPC.create()

export const configuredNetworksRouter = t.router({
  getConfiguredNetworks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Example113Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
