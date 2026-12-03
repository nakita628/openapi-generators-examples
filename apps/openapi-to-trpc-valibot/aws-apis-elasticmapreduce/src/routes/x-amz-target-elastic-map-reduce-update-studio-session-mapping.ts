import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateStudioSessionMappingInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceUpdateStudioSessionMappingRouter = t.router({
  postXAmzTargetElasticMapReduceUpdateStudioSessionMapping: t.procedure
    .input(UpdateStudioSessionMappingInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
