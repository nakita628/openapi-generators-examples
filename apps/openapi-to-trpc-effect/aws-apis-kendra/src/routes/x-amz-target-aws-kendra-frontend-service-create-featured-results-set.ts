import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFeaturedResultsSetRequestSchema,
  CreateFeaturedResultsSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFeaturedResultsSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFeaturedResultsSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
