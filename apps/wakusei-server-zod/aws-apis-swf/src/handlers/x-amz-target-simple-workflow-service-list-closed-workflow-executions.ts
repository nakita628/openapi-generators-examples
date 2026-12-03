import { os } from '@orpc/server'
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

export const postXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SimpleWorkflowService.ListClosedWorkflowExecutions',
    description:
      "<p>Returns a list of closed workflow executions in the specified domain that meet the filtering criteria. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not exactly reflect recent updates and changes.</p> </note> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tagFilter.tag</code>: String constraint. The key is <code>swf:tagFilter.tag</code>.</p> </li> <li> <p> <code>typeFilter.name</code>: String constraint. The key is <code>swf:typeFilter.name</code>.</p> </li> <li> <p> <code>typeFilter.version</code>: String constraint. The key is <code>swf:typeFilter.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
