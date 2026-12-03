import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutEventSelectorsRequestSchema, PutEventSelectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectorsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectors: t.procedure
      .input(Schema.toStandardSchemaV1(PutEventSelectorsRequestSchema))
      .output(Schema.toStandardSchemaV1(PutEventSelectorsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
