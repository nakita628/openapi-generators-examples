import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSolutionVersionRequestSchema,
  DescribeSolutionVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeSolutionVersionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeSolutionVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSolutionVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSolutionVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
