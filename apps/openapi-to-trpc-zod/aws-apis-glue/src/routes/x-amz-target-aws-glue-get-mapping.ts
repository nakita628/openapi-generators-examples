import { initTRPC, TRPCError } from '@trpc/server'
import { GetMappingRequestSchema, GetMappingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMappingRouter = t.router({
  postXAmzTargetAWSGlueGetMapping: t.procedure
    .input(GetMappingRequestSchema)
    .output(GetMappingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
