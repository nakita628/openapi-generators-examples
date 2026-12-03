import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeNotebookInstanceLifecycleConfigInputSchema,
  DescribeNotebookInstanceLifecycleConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeNotebookInstanceLifecycleConfigInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeNotebookInstanceLifecycleConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
