import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDataCollectionByAgentIdsRequestSchema,
  StartDataCollectionByAgentIdsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIdsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101StartDataCollectionByAgentIds: t.procedure
    .input(Schema.toStandardSchemaV1(StartDataCollectionByAgentIdsRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDataCollectionByAgentIdsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
