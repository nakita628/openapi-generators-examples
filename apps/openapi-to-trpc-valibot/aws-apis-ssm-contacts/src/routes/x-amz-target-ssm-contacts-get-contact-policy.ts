import { initTRPC, TRPCError } from '@trpc/server'
import { GetContactPolicyRequestSchema, GetContactPolicyResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetContactPolicyRouter = t.router({
  postXAmzTargetSSMContactsGetContactPolicy: t.procedure
    .input(GetContactPolicyRequestSchema)
    .output(GetContactPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
