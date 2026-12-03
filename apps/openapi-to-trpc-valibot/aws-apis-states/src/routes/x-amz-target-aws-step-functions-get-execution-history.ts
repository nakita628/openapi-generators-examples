import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArnSchema,
  GetExecutionHistoryOutputSchema,
  IncludeExecutionDataGetExecutionHistorySchema,
  ReverseOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsGetExecutionHistoryRouter = t.router({
  postXAmzTargetAWSStepFunctionsGetExecutionHistory: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
