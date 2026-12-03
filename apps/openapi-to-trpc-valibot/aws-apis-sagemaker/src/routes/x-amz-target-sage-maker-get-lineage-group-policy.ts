import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLineageGroupPolicyRequestSchema,
  GetLineageGroupPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerGetLineageGroupPolicyRouter = t.router({
  postXAmzTargetSageMakerGetLineageGroupPolicy: t.procedure
    .input(GetLineageGroupPolicyRequestSchema)
    .output(GetLineageGroupPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
