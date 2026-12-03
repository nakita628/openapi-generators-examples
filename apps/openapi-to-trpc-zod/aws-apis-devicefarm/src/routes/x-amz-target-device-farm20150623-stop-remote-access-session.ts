import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopRemoteAccessSessionRequestSchema,
  StopRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623StopRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623StopRemoteAccessSession: t.procedure
    .input(StopRemoteAccessSessionRequestSchema)
    .output(StopRemoteAccessSessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
