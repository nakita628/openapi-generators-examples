import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateStudioSessionMappingInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceCreateStudioSessionMappingRouter = t.router({
  postXAmzTargetElasticMapReduceCreateStudioSessionMapping: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStudioSessionMappingInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
