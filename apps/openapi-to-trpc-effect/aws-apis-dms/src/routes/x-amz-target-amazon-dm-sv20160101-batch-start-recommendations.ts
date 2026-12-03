import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchStartRecommendationsRequestSchema,
  BatchStartRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101BatchStartRecommendationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101BatchStartRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(BatchStartRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchStartRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
