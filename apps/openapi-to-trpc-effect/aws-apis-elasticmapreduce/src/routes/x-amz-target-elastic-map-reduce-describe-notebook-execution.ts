import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeNotebookExecutionInputSchema,
  DescribeNotebookExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeNotebookExecutionRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeNotebookExecution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeNotebookExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeNotebookExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
