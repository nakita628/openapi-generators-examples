import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteStudioLifecycleConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteStudioLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerDeleteStudioLifecycleConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStudioLifecycleConfigRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
