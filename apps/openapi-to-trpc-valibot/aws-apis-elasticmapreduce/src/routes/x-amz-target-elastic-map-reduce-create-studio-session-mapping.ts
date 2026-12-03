import { initTRPC, TRPCError } from '@trpc/server'
import { CreateStudioSessionMappingInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceCreateStudioSessionMappingRouter = t.router({
  postXAmzTargetElasticMapReduceCreateStudioSessionMapping: t.procedure
    .input(CreateStudioSessionMappingInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
