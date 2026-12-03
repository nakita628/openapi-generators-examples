import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  CancelQueryRequestSchema,
  CancelQueryResponseSchema,
  ClientRequestTokenSchema,
  CreateScheduledQueryRequestSchema,
  CreateScheduledQueryResponseSchema,
  DeleteScheduledQueryRequestSchema,
  DescribeEndpointsRequestSchema,
  DescribeEndpointsResponseSchema,
  DescribeScheduledQueryRequestSchema,
  DescribeScheduledQueryResponseSchema,
  ExecuteScheduledQueryRequestSchema,
  ListScheduledQueriesResponseSchema,
  ListTagsForResourceResponseSchema,
  PrepareQueryRequestSchema,
  PrepareQueryResponseSchema,
  QueryResponseSchema,
  QueryStringSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateScheduledQueryRequestSchema,
} from './components'

export const contract = {
  postXAmzTargetTimestream20181101CancelQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.CancelQuery',
      description:
        ' Cancels a query that has been issued. Cancellation is provided only if the query has not completed running before the cancellation request was issued. Because cancellation is an idempotent operation, subsequent cancellation requests will return a <code>CancellationMessage</code>, indicating that the query has already been canceled. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.cancel-query.html">code sample</a> for details. ',
      successDescription: 'Success',
    })
    .input(CancelQueryRequestSchema)
    .output(CancelQueryResponseSchema),
  postXAmzTargetTimestream20181101CreateScheduledQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.CreateScheduledQuery',
      description:
        ' Create a scheduled query that will be run on your behalf at the configured schedule. Timestream assumes the execution role provided as part of the <code>ScheduledQueryExecutionRoleArn</code> parameter to run the query. You can use the <code>NotificationConfiguration</code> parameter to configure notification for your scheduled query operations.',
      successDescription: 'Success',
    })
    .input(CreateScheduledQueryRequestSchema)
    .output(CreateScheduledQueryResponseSchema),
  postXAmzTargetTimestream20181101DeleteScheduledQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery',
      description: 'Deletes a given scheduled query. This is an irreversible operation. ',
      successDescription: 'Success',
    })
    .input(DeleteScheduledQueryRequestSchema),
  postXAmzTargetTimestream20181101DescribeEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
      description:
        '<p>DescribeEndpoints returns a list of available endpoints to make Timestream API calls against. This API is available through both Write and Query.</p> <p>Because the Timestream SDKs are designed to transparently work with the service’s architecture, including the management and mapping of the service endpoints, <i>it is not recommended that you use this API unless</i>:</p> <ul> <li> <p>You are using <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/VPCEndpoints">VPC endpoints (Amazon Web Services PrivateLink) with Timestream </a> </p> </li> <li> <p>Your application uses a programming language that does not yet have SDK support</p> </li> <li> <p>You require better control over the client-side implementation</p> </li> </ul> <p>For detailed information on how and when to use and implement DescribeEndpoints, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/Using.API.html#Using-API.endpoint-discovery">The Endpoint Discovery Pattern</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeEndpointsRequestSchema)
    .output(DescribeEndpointsResponseSchema),
  postXAmzTargetTimestream20181101DescribeScheduledQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
      description: 'Provides detailed information about a scheduled query.',
      successDescription: 'Success',
    })
    .input(DescribeScheduledQueryRequestSchema)
    .output(DescribeScheduledQueryResponseSchema),
  postXAmzTargetTimestream20181101ExecuteScheduledQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery',
      description: ' You can use this API to run a scheduled query manually. ',
      successDescription: 'Success',
    })
    .input(ExecuteScheduledQueryRequestSchema),
  postXAmzTargetTimestream20181101ListScheduledQueries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
      description:
        "Gets a list of all scheduled queries in the caller's Amazon account and Region. <code>ListScheduledQueries</code> is eventually consistent. ",
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListScheduledQueriesResponseSchema),
  postXAmzTargetTimestream20181101ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
      description: 'List all tags on a Timestream query resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceARN: z.intersection(
          AmazonResourceNameSchema,
          z
            .any()
            .meta({
              description:
                'The Timestream resource with tags to be listed. This value is an Amazon Resource Name (ARN).',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetTimestream20181101PrepareQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.PrepareQuery',
      description:
        'A synchronous operation that allows you to submit a query with parameters to be stored by Timestream for later running. Timestream only supports using this operation with the <code>PrepareQueryRequest$ValidateOnly</code> set to <code>true</code>. ',
      successDescription: 'Success',
    })
    .input(PrepareQueryRequestSchema)
    .output(PrepareQueryResponseSchema),
  postXAmzTargetTimestream20181101Query: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.Query',
      description:
        '<p> <code>Query</code> is a synchronous operation that enables you to run a query against your Amazon Timestream data. <code>Query</code> will time out after 60 seconds. You must update the default timeout in the SDK to support a timeout of 60 seconds. See the <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.run-query.html">code sample</a> for details. </p> <p>Your query request will fail in the following cases:</p> <ul> <li> <p> If you submit a <code>Query</code> request with the same client token outside of the 5-minute idempotency window. </p> </li> <li> <p> If you submit a <code>Query</code> request with the same client token, but change other parameters, within the 5-minute idempotency window. </p> </li> <li> <p> If the size of the row (including the query metadata) exceeds 1 MB, then the query will fail with the following error message: </p> <p> <code>Query aborted as max page response size has been exceeded by the output result row</code> </p> </li> <li> <p> If the IAM principal of the query initiator and the result reader are not the same and/or the query initiator and the result reader do not have the same query string in the query requests, the query will fail with an <code>Invalid pagination token</code> error. </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRows: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QueryString: z.intersection(
          QueryStringSchema,
          z.any().meta({ description: ' The query to be run by Timestream. ' }),
        ),
        ClientToken: z
          .intersection(
            ClientRequestTokenSchema,
            z
              .any()
              .meta({
                description:
                  '<p> Unique, case-sensitive string of up to 64 ASCII characters specified when a <code>Query</code> request is made. Providing a <code>ClientToken</code> makes the call to <code>Query</code> <i>idempotent</i>. This means that running the same query repeatedly will produce the same result. In other words, making multiple identical <code>Query</code> requests has the same effect as making a single request. When using <code>ClientToken</code> in a query, note the following: </p> <ul> <li> <p> If the Query API is instantiated without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p>If the <code>Query</code> invocation only contains the <code>ClientToken</code> but does not include a <code>NextToken</code>, that invocation of <code>Query</code> is assumed to be a new query run.</p> </li> <li> <p>If the invocation contains <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to the Query API, and a result set is returned.</p> </li> <li> <p> After 4 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(QueryResponseSchema),
  postXAmzTargetTimestream20181101TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.TagResource',
      description:
        'Associate a set of tags with a Timestream resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. ',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetTimestream20181101UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.UntagResource',
      description: 'Removes the association of tags from a Timestream query resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetTimestream20181101UpdateScheduledQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery',
      description: 'Update a scheduled query.',
      successDescription: 'Success',
    })
    .input(UpdateScheduledQueryRequestSchema),
}
