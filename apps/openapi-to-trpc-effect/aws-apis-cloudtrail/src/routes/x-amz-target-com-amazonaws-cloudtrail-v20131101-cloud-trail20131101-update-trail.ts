import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTrailRequestSchema, UpdateTrailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateTrailRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateTrail: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateTrailRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateTrailResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
