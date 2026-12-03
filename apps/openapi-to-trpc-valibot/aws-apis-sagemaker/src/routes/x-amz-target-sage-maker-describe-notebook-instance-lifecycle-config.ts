import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeNotebookInstanceLifecycleConfigInputSchema,
  DescribeNotebookInstanceLifecycleConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfig: t.procedure
    .input(DescribeNotebookInstanceLifecycleConfigInputSchema)
    .output(DescribeNotebookInstanceLifecycleConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
