import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateDeviceWithRoomRequestSchema,
  AssociateDeviceWithRoomResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateDeviceWithRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateDeviceWithRoom: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateDeviceWithRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateDeviceWithRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
