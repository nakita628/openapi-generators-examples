import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteStudioSessionMappingInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDeleteStudioSessionMappingRouter = t.router({
  postXAmzTargetElasticMapReduceDeleteStudioSessionMapping: t.procedure
    .input(DeleteStudioSessionMappingInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
