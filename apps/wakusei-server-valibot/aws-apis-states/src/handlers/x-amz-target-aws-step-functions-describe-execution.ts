import { os } from '@orpc/server'
import { DescribeExecutionInputSchema, DescribeExecutionOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsDescribeExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.DescribeExecution',
    description:
      "<p>Provides information about a state machine execution, such as the state machine associated with the execution, the execution input and output, and relevant execution metadata. Use this API action to return the Map Run Amazon Resource Name (ARN) if the execution was dispatched by a Map Run.</p> <p>If you specify a version or alias ARN when you call the <a>StartExecution</a> API action, <code>DescribeExecution</code> returns that ARN.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>Executions of an <code>EXPRESS</code> state machinearen't supported by <code>DescribeExecution</code> unless a Map Run dispatched them.</p>",
    successDescription: 'Success',
  })
  .input(DescribeExecutionInputSchema)
  .output(DescribeExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
