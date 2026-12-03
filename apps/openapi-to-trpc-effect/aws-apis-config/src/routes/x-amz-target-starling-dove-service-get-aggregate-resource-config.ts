import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAggregateResourceConfigRequestSchema,
  GetAggregateResourceConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetAggregateResourceConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetAggregateResourceConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAggregateResourceConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
