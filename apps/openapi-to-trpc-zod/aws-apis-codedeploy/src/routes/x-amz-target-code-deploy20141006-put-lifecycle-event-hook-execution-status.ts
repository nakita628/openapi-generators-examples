import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutLifecycleEventHookExecutionStatusInputSchema,
  PutLifecycleEventHookExecutionStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusRouter = t.router({
  postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatus: t.procedure
    .input(PutLifecycleEventHookExecutionStatusInputSchema)
    .output(PutLifecycleEventHookExecutionStatusOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
