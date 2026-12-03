import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSolutionRequestSchema, DescribeSolutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeSolutionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeSolution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSolutionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSolutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
