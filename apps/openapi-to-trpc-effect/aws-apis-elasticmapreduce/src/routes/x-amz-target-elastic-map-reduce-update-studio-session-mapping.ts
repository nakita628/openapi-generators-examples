import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateStudioSessionMappingInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceUpdateStudioSessionMappingRouter = t.router({
  postXAmzTargetElasticMapReduceUpdateStudioSessionMapping: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStudioSessionMappingInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
