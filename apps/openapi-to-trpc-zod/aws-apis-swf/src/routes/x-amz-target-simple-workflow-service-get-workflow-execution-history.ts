import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DomainNameSchema,
  HistorySchema,
  ReverseOrderSchema,
  WorkflowExecutionSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistory: t.procedure
    .input(
      z.object({
        maximumPageSize: z.string().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        domain: z.intersection(
          DomainNameSchema,
          z
            .any()
            .meta({ description: 'The name of the domain containing the workflow execution.' }),
        ),
        execution: z.intersection(
          WorkflowExecutionSchema,
          z
            .any()
            .meta({
              description: 'Specifies the workflow execution for which to return the history.',
            }),
        ),
        reverseOrder: z
          .intersection(
            ReverseOrderSchema,
            z
              .any()
              .meta({
                description:
                  'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimeStamp</code> of the events.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(HistorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
