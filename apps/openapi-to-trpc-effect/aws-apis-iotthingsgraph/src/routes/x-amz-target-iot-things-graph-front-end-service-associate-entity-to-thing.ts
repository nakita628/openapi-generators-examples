import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateEntityToThingRequestSchema,
  AssociateEntityToThingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThing: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateEntityToThingRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateEntityToThingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
