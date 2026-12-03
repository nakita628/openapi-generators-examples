import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteStoredQueryRequestSchema, DeleteStoredQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteStoredQueryRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteStoredQuery: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStoredQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteStoredQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
