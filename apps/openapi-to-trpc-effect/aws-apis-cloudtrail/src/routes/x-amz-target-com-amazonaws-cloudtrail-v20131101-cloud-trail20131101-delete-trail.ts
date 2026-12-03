import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTrailRequestSchema, DeleteTrailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrailRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrail: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteTrailRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteTrailResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
