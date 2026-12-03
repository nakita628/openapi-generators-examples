import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateStudioInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceUpdateStudioRouter = t.router({
  postXAmzTargetElasticMapReduceUpdateStudio: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStudioInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
