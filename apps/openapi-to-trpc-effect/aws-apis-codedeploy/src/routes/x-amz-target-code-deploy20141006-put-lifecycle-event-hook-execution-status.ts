import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutLifecycleEventHookExecutionStatusInputSchema,
  PutLifecycleEventHookExecutionStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusRouter = t.router({
  postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(PutLifecycleEventHookExecutionStatusInputSchema))
    .output(Schema.toStandardSchemaV1(PutLifecycleEventHookExecutionStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
