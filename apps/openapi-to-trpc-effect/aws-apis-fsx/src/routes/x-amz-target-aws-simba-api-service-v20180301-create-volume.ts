import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateVolumeRequestSchema, CreateVolumeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolume: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVolumeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateVolumeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
