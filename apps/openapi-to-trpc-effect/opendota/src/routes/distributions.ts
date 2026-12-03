import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DistributionsResponseSchema } from '../components'

const t = initTRPC.create()

export const distributionsRouter = t.router({
  getDistributions: t.procedure
    .output(Schema.toStandardSchemaV1(DistributionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
