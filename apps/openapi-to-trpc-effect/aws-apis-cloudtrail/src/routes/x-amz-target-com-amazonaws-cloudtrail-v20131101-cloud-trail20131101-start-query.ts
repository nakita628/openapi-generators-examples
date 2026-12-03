import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartQueryRequestSchema, StartQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQueryRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQuery: t.procedure
      .input(Schema.toStandardSchemaV1(StartQueryRequestSchema))
      .output(Schema.toStandardSchemaV1(StartQueryResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
