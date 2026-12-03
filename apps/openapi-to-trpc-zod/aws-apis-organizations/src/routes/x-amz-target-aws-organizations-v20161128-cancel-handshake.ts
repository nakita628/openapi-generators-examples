import { initTRPC, TRPCError } from '@trpc/server'
import { CancelHandshakeRequestSchema, CancelHandshakeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CancelHandshakeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CancelHandshake: t.procedure
    .input(CancelHandshakeRequestSchema)
    .output(CancelHandshakeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
