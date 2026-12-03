import { os } from '@orpc/server'
import {
  DescribeStateMachineForExecutionInputSchema,
  DescribeStateMachineForExecutionOutputSchema,
} from '../components'

export const postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.DescribeStateMachineForExecution',
    description:
      "<p>Provides information about a state machine's definition, its execution role ARN, and configuration. If a Map Run dispatched the execution, this action returns the Map Run Amazon Resource Name (ARN) in the response. The state machine returned is the state machine associated with the Map Run.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>",
    successDescription: 'Success',
  })
  .input(DescribeStateMachineForExecutionInputSchema)
  .output(DescribeStateMachineForExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
