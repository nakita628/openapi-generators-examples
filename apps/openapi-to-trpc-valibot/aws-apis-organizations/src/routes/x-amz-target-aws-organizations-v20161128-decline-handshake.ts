import { initTRPC, TRPCError } from '@trpc/server'
import { DeclineHandshakeRequestSchema, DeclineHandshakeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeclineHandshakeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeclineHandshake: t.procedure
    .input(DeclineHandshakeRequestSchema)
    .output(DeclineHandshakeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
