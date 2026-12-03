import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateVolumeRequestSchema, UpdateVolumeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateVolumeRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateVolume: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVolumeRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateVolumeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
