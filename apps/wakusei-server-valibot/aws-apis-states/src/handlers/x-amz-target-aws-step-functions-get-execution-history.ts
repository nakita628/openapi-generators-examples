import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ArnSchema,
  GetExecutionHistoryOutputSchema,
  IncludeExecutionDataGetExecutionHistorySchema,
  ReverseOrderSchema,
} from '../components'

export const postXAmzTargetAWSStepFunctionsGetExecutionHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.GetExecutionHistory',
    description:
      '<p>Returns the history of the specified execution as a list of events. By default, the results are returned in ascending order of the <code>timeStamp</code> of the events. Use the <code>reverseOrder</code> parameter to get the latest events first.</p> <p>If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an <i>HTTP 400 InvalidToken</i> error.</p> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      executionArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the execution.')),
      ]),
      reverseOrder: v.optional(
        v.intersect([
          ReverseOrderSchema,
          v.pipe(
            v.any(),
            v.description('Lists events in descending order of their <code>timeStamp</code>.'),
          ),
        ]),
      ),
      includeExecutionData: v.optional(
        v.intersect([
          IncludeExecutionDataGetExecutionHistorySchema,
          v.pipe(
            v.any(),
            v.description(
              'You can select whether execution data (input or output of a history event) is returned. The default is <code>true</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetExecutionHistoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
