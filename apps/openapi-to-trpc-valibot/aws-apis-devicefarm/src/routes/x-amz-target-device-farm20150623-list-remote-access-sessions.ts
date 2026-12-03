import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListRemoteAccessSessionsRequestSchema,
  ListRemoteAccessSessionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListRemoteAccessSessionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListRemoteAccessSessions: t.procedure
    .input(ListRemoteAccessSessionsRequestSchema)
    .output(ListRemoteAccessSessionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
