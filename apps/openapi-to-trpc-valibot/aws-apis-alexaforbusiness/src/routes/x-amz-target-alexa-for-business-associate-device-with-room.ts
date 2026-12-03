import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateDeviceWithRoomRequestSchema,
  AssociateDeviceWithRoomResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateDeviceWithRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateDeviceWithRoom: t.procedure
    .input(AssociateDeviceWithRoomRequestSchema)
    .output(AssociateDeviceWithRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
