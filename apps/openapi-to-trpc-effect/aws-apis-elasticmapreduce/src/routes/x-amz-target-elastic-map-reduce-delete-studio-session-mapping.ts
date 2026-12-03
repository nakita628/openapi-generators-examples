import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteStudioSessionMappingInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDeleteStudioSessionMappingRouter = t.router({
  postXAmzTargetElasticMapReduceDeleteStudioSessionMapping: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStudioSessionMappingInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
