import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectEntitiesRequestSchema, DetectEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DetectEntitiesRouter = t.router({
  postXAmzTargetComprehendMedical20181030DetectEntities: t.procedure
    .input(Schema.toStandardSchemaV1(DetectEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
