import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEventSelectorsRequestSchema, GetEventSelectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventSelectorsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventSelectors: t.procedure
      .input(Schema.toStandardSchemaV1(GetEventSelectorsRequestSchema))
      .output(Schema.toStandardSchemaV1(GetEventSelectorsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
