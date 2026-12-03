import { initTRPC, TRPCError } from '@trpc/server'
import { CreateVolumeRequestSchema, CreateVolumeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolume: t.procedure
    .input(CreateVolumeRequestSchema)
    .output(CreateVolumeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
