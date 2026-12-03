import { initTRPC, TRPCError } from '@trpc/server'
import { RetireGrantRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceRetireGrantRouter = t.router({
  postXAmzTargetTrentServiceRetireGrant: t.procedure
    .input(RetireGrantRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
