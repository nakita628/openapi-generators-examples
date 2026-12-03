import { initTRPC, TRPCError } from '@trpc/server'
import { PutContactPolicyRequestSchema, PutContactPolicyResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsPutContactPolicyRouter = t.router({
  postXAmzTargetSSMContactsPutContactPolicy: t.procedure
    .input(PutContactPolicyRequestSchema)
    .output(PutContactPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
