import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DomainNameSchema,
  ExecutionTimeFilterSchema,
  ReverseOrderSchema,
  TagFilterSchema,
  WorkflowExecutionFilterSchema,
  WorkflowExecutionInfosSchema,
  WorkflowTypeFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutions: t.procedure
    .input(
      v.object({
        maximumPageSize: v.optional(v.string()),
        nextPageToken: v.optional(v.string()),
        domain: v.intersect([
          DomainNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the domain that contains the workflow executions to list.'),
          ),
        ]),
        startTimeFilter: v.intersect([
          ExecutionTimeFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Workflow executions are included in the returned results based on whether their start times are within the range specified by this filter.',
            ),
          ),
        ]),
        typeFilter: v.optional(
          v.intersect([
            WorkflowTypeFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
              ),
            ),
          ]),
        ),
        tagFilter: v.optional(
          v.intersect([
            TagFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
              ),
            ),
          ]),
        ),
        reverseOrder: v.optional(
          v.intersect([
            ReverseOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start time of the executions.',
              ),
            ),
          ]),
        ),
        executionFilter: v.optional(
          v.intersect([
            WorkflowExecutionFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(WorkflowExecutionInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
