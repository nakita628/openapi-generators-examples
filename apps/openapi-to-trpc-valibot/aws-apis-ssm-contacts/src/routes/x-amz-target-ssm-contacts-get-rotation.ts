import { initTRPC, TRPCError } from '@trpc/server'
import { GetRotationRequestSchema, GetRotationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetRotationRouter = t.router({
  postXAmzTargetSSMContactsGetRotation: t.procedure
    .input(GetRotationRequestSchema)
    .output(GetRotationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
