import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteResourcePolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteResourcePolicy: t.procedure
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
