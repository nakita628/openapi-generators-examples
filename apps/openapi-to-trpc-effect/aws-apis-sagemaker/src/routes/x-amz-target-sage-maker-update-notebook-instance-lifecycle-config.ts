import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateNotebookInstanceLifecycleConfigInputSchema,
  UpdateNotebookInstanceLifecycleConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotebookInstanceLifecycleConfigInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateNotebookInstanceLifecycleConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
