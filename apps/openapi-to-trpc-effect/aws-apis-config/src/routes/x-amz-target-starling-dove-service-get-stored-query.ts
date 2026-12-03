import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetStoredQueryRequestSchema, GetStoredQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetStoredQueryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetStoredQuery: t.procedure
    .input(Schema.toStandardSchemaV1(GetStoredQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(GetStoredQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
