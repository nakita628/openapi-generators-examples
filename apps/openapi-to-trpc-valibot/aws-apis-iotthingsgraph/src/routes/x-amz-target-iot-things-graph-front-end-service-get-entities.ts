import { initTRPC, TRPCError } from '@trpc/server'
import { GetEntitiesRequestSchema, GetEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetEntitiesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetEntities: t.procedure
    .input(GetEntitiesRequestSchema)
    .output(GetEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
