import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFeaturedResultsSetRequestSchema,
  UpdateFeaturedResultsSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFeaturedResultsSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFeaturedResultsSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
