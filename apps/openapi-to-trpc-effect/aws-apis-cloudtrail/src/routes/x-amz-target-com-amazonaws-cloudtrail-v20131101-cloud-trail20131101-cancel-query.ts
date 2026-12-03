import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelQueryRequestSchema, CancelQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQueryRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQuery: t.procedure
      .input(Schema.toStandardSchemaV1(CancelQueryRequestSchema))
      .output(Schema.toStandardSchemaV1(CancelQueryResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
