import { initTRPC, TRPCError } from '@trpc/server'
import { DetectEntitiesRequestSchema, DetectEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectEntitiesRouter = t.router({
  postXAmzTargetComprehend20171127DetectEntities: t.procedure
    .input(DetectEntitiesRequestSchema)
    .output(DetectEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
