import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CloudCostResponseSchema } from '../components'

const t = initTRPC.create()

export const cloudCostRouter = t.router({
  getCloudCost: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ window: Schema.String })))
    .output(Schema.toStandardSchemaV1(CloudCostResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
