import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopDataCollectionByAgentIdsRequestSchema,
  StopDataCollectionByAgentIdsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIdsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StopDataCollectionByAgentIds: t.procedure
    .input(Schema.toStandardSchemaV1(StopDataCollectionByAgentIdsRequestSchema))
    .output(Schema.toStandardSchemaV1(StopDataCollectionByAgentIdsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
