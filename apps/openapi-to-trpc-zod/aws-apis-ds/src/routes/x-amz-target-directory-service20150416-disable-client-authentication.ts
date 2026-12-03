import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisableClientAuthenticationRequestSchema,
  DisableClientAuthenticationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DisableClientAuthenticationRouter = t.router({
  postXAmzTargetDirectoryService20150416DisableClientAuthentication: t.procedure
    .input(DisableClientAuthenticationRequestSchema)
    .output(DisableClientAuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
