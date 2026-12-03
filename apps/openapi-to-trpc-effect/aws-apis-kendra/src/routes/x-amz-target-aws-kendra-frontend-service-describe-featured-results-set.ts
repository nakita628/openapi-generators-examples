import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFeaturedResultsSetRequestSchema,
  DescribeFeaturedResultsSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSet: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFeaturedResultsSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFeaturedResultsSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
