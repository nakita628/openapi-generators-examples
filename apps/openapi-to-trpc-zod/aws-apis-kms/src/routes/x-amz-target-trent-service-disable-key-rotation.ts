import { initTRPC, TRPCError } from '@trpc/server'
import { DisableKeyRotationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDisableKeyRotationRouter = t.router({
  postXAmzTargetTrentServiceDisableKeyRotation: t.procedure
    .input(DisableKeyRotationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
