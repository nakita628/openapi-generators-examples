import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDimensionKeyDetailsRequestSchema,
  GetDimensionKeyDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsRouter = t.router({
  postXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetails: t.procedure
    .input(Schema.toStandardSchemaV1(GetDimensionKeyDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDimensionKeyDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
