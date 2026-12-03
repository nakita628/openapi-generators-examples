import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        maximumPageSize: v.optional(v.string()),
        nextPageToken: v.optional(v.string()),
        domain: v.intersect([
          DomainNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the domain containing the workflow execution.'),
          ),
        ]),
        execution: v.intersect([
          WorkflowExecutionSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the workflow execution for which to return the history.'),
          ),
        ]),
        reverseOrder: v.optional(
          v.intersect([
            ReverseOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimeStamp</code> of the events.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(HistorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
