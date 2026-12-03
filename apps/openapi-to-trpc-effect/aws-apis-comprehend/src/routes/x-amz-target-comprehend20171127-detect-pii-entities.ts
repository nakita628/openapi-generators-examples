import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectPiiEntitiesRequestSchema, DetectPiiEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectPiiEntitiesRouter = t.router({
  postXAmzTargetComprehend20171127DetectPiiEntities: t.procedure
    .input(Schema.toStandardSchemaV1(DetectPiiEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectPiiEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
