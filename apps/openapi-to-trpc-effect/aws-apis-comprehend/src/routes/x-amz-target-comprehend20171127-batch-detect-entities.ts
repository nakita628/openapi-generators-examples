import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchDetectEntitiesRequestSchema, BatchDetectEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectEntitiesRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectEntities: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDetectEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDetectEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
