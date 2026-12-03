import { initTRPC, TRPCError } from '@trpc/server'
import { RevokeGrantRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceRevokeGrantRouter = t.router({
  postXAmzTargetTrentServiceRevokeGrant: t.procedure
    .input(RevokeGrantRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
