import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourceTreeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteResourceTreeRouter = t.router({
  postXAmzTargetAmazonForecastDeleteResourceTree: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourceTreeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
