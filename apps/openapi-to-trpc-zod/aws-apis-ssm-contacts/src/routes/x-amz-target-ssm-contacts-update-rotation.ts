import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRotationRequestSchema, UpdateRotationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsUpdateRotationRouter = t.router({
  postXAmzTargetSSMContactsUpdateRotation: t.procedure
    .input(UpdateRotationRequestSchema)
    .output(UpdateRotationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
