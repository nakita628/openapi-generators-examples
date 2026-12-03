import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeNotebookInstanceInputSchema,
  DescribeNotebookInstanceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerDescribeNotebookInstance: t.procedure
    .input(DescribeNotebookInstanceInputSchema)
    .output(DescribeNotebookInstanceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
