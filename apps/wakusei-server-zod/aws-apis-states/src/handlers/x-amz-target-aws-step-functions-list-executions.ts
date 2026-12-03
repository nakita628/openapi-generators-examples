import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ArnSchema,
  ExecutionStatusSchema,
  ListExecutionsOutputSchema,
  LongArnSchema,
} from '../components'

export const postXAmzTargetAWSStepFunctionsListExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.ListExecutions',
    description:
      '<p>Lists all executions of a state machine or a Map Run. You can list all executions related to a state machine by specifying a state machine Amazon Resource Name (ARN), or those related to a Map Run by specifying a Map Run ARN.</p> <p>You can also provide a state machine <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> ARN or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a> ARN to list the executions associated with a specific alias or version.</p> <p>Results are sorted by time, with the most recent execution first.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      stateMachineArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The Amazon Resource Name (ARN) of the state machine whose executions is listed.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p> <p>You can also return a list of executions associated with a specific <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, by specifying an alias ARN or a version ARN in the <code>stateMachineArn</code> parameter.</p>',
            }),
        )
        .exactOptional(),
      statusFilter: z
        .intersection(
          ExecutionStatusSchema,
          z
            .any()
            .meta({
              description:
                'If specified, only list the executions whose current execution status matches the given filter.',
            }),
        )
        .exactOptional(),
      mapRunArn: z
        .intersection(
          LongArnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The Amazon Resource Name (ARN) of the Map Run that started the child workflow executions. If the <code>mapRunArn</code> field is specified, a list of all of the child workflow executions started by a Map Run is returned. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListExecutionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
