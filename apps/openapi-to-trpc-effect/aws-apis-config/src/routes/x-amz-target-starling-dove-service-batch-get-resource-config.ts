import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetResourceConfigRequestSchema,
  BatchGetResourceConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceBatchGetResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceBatchGetResourceConfig: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetResourceConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetResourceConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
