import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DissociateEntityFromThingRequestSchema,
  DissociateEntityFromThingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThing: t.procedure
    .input(Schema.toStandardSchemaV1(DissociateEntityFromThingRequestSchema))
    .output(Schema.toStandardSchemaV1(DissociateEntityFromThingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
