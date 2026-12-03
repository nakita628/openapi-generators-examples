import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutStoredQueryRequestSchema, PutStoredQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutStoredQueryRouter = t.router({
  postXAmzTargetStarlingDoveServicePutStoredQuery: t.procedure
    .input(Schema.toStandardSchemaV1(PutStoredQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(PutStoredQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
