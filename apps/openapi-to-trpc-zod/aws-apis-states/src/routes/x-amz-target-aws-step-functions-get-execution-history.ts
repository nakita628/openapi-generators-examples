import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        executionArn: z.intersection(
          ArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the execution.' }),
        ),
        reverseOrder: z
          .intersection(
            ReverseOrderSchema,
            z
              .any()
              .meta({
                description: 'Lists events in descending order of their <code>timeStamp</code>.',
              }),
          )
          .exactOptional(),
        includeExecutionData: z
          .intersection(
            IncludeExecutionDataGetExecutionHistorySchema,
            z
              .any()
              .meta({
                description:
                  'You can select whether execution data (input or output of a history event) is returned. The default is <code>true</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetExecutionHistoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
