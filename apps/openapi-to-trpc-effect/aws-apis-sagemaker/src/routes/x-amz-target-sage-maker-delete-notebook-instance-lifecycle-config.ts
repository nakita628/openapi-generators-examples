import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNotebookInstanceLifecycleConfigInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNotebookInstanceLifecycleConfigInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
