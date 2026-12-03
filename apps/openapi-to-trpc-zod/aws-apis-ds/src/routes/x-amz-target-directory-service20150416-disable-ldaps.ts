import { initTRPC, TRPCError } from '@trpc/server'
import { DisableLDAPSRequestSchema, DisableLDAPSResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DisableLDAPSRouter = t.router({
  postXAmzTargetDirectoryService20150416DisableLDAPS: t.procedure
    .input(DisableLDAPSRequestSchema)
    .output(DisableLDAPSResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
