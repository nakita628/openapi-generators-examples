import { initTRPC, TRPCError } from '@trpc/server'
import { EnableKeyRotationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceEnableKeyRotationRouter = t.router({
  postXAmzTargetTrentServiceEnableKeyRotation: t.procedure
    .input(EnableKeyRotationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
