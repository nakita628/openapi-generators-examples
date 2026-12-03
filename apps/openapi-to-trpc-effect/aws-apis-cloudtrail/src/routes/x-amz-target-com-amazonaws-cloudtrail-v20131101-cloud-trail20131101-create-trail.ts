import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTrailRequestSchema, CreateTrailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrailRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrail: t.procedure
      .input(Schema.toStandardSchemaV1(CreateTrailRequestSchema))
      .output(Schema.toStandardSchemaV1(CreateTrailResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
