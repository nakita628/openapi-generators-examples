import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateNotebookInstanceLifecycleConfigInputSchema,
  CreateNotebookInstanceLifecycleConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateNotebookInstanceLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNotebookInstanceLifecycleConfigInputSchema))
    .output(Schema.toStandardSchemaV1(CreateNotebookInstanceLifecycleConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
