import { initTRPC, TRPCError } from '@trpc/server'
import {
  DissociateEntityFromThingRequestSchema,
  DissociateEntityFromThingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThing: t.procedure
    .input(DissociateEntityFromThingRequestSchema)
    .output(DissociateEntityFromThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
