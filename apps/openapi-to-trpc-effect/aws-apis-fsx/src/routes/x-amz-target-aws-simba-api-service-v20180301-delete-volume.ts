import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteVolumeRequestSchema, DeleteVolumeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteVolumeRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteVolume: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVolumeRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteVolumeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
