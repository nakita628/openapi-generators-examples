import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectEntitiesRequestSchema, DetectEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectEntitiesRouter = t.router({
  postXAmzTargetComprehend20171127DetectEntities: t.procedure
    .input(Schema.toStandardSchemaV1(DetectEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
