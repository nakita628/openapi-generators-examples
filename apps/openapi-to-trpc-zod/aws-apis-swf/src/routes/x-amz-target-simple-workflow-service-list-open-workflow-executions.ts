import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maximumPageSize: z.string().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        domain: z.intersection(
          DomainNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the domain that contains the workflow executions to list.',
            }),
        ),
        startTimeFilter: z.intersection(
          ExecutionTimeFilterSchema,
          z
            .any()
            .meta({
              description:
                'Workflow executions are included in the returned results based on whether their start times are within the range specified by this filter.',
            }),
        ),
        typeFilter: z
          .intersection(
            WorkflowTypeFilterSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
              }),
          )
          .exactOptional(),
        tagFilter: z
          .intersection(
            TagFilterSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
              }),
          )
          .exactOptional(),
        reverseOrder: z
          .intersection(
            ReverseOrderSchema,
            z
              .any()
              .meta({
                description:
                  'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start time of the executions.',
              }),
          )
          .exactOptional(),
        executionFilter: z
          .intersection(
            WorkflowExecutionFilterSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(WorkflowExecutionInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
