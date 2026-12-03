import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeNotebookInstanceInputSchema,
  DescribeNotebookInstanceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeNotebookInstanceRouter = t.router({
  postXAmzTargetSageMakerDescribeNotebookInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeNotebookInstanceInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeNotebookInstanceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
