import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListFeaturedResultsSetsRequestSchema,
  ListFeaturedResultsSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListFeaturedResultsSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListFeaturedResultsSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
