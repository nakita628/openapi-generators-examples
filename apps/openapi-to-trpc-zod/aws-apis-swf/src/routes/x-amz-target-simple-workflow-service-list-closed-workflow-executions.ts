import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CloseStatusFilterSchema,
  DomainNameSchema,
  ExecutionTimeFilterSchema,
  ReverseOrderSchema,
  TagFilterSchema,
  WorkflowExecutionFilterSchema,
  WorkflowExecutionInfosSchema,
  WorkflowTypeFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutions: t.procedure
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
        startTimeFilter: z
          .intersection(
            ExecutionTimeFilterSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If specified, the workflow executions are included in the returned results based on whether their start times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their start times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
              }),
          )
          .exactOptional(),
        closeTimeFilter: z
          .intersection(
            ExecutionTimeFilterSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If specified, the workflow executions are included in the returned results based on whether their close times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their close times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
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
                  '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
              }),
          )
          .exactOptional(),
        closeStatusFilter: z
          .intersection(
            CloseStatusFilterSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If specified, only workflow executions that match this <i>close status</i> are listed. For example, if TERMINATED is specified, then only TERMINATED workflow executions are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
              }),
          )
          .exactOptional(),
        typeFilter: z
          .intersection(
            WorkflowTypeFilterSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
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
                  '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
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
                  'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start or the close time of the executions.',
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
