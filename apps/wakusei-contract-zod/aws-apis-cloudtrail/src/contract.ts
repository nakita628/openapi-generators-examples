import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddTagsRequestSchema,
  AddTagsResponseSchema,
  CancelQueryRequestSchema,
  CancelQueryResponseSchema,
  CreateChannelRequestSchema,
  CreateChannelResponseSchema,
  CreateEventDataStoreRequestSchema,
  CreateEventDataStoreResponseSchema,
  CreateTrailRequestSchema,
  CreateTrailResponseSchema,
  DateSchema,
  DeleteChannelRequestSchema,
  DeleteChannelResponseSchema,
  DeleteEventDataStoreRequestSchema,
  DeleteEventDataStoreResponseSchema,
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteTrailRequestSchema,
  DeleteTrailResponseSchema,
  DeregisterOrganizationDelegatedAdminRequestSchema,
  DeregisterOrganizationDelegatedAdminResponseSchema,
  DescribeQueryRequestSchema,
  DescribeQueryResponseSchema,
  DescribeTrailsRequestSchema,
  DescribeTrailsResponseSchema,
  EventCategorySchema,
  EventDataStoreArnSchema,
  GetChannelRequestSchema,
  GetChannelResponseSchema,
  GetEventDataStoreRequestSchema,
  GetEventDataStoreResponseSchema,
  GetEventSelectorsRequestSchema,
  GetEventSelectorsResponseSchema,
  GetImportRequestSchema,
  GetImportResponseSchema,
  GetInsightSelectorsRequestSchema,
  GetInsightSelectorsResponseSchema,
  GetQueryResultsResponseSchema,
  GetResourcePolicyRequestSchema,
  GetResourcePolicyResponseSchema,
  GetTrailRequestSchema,
  GetTrailResponseSchema,
  GetTrailStatusRequestSchema,
  GetTrailStatusResponseSchema,
  ImportStatusSchema,
  ListChannelsResponseSchema,
  ListEventDataStoresResponseSchema,
  ListImportFailuresResponseSchema,
  ListImportsResponseSchema,
  ListPublicKeysResponseSchema,
  ListQueriesResponseSchema,
  ListTagsResponseSchema,
  ListTrailsResponseSchema,
  LookupAttributesListSchema,
  LookupEventsResponseSchema,
  MaxQueryResultsSchema,
  PutEventSelectorsRequestSchema,
  PutEventSelectorsResponseSchema,
  PutInsightSelectorsRequestSchema,
  PutInsightSelectorsResponseSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  QueryStatusSchema,
  RegisterOrganizationDelegatedAdminRequestSchema,
  RegisterOrganizationDelegatedAdminResponseSchema,
  RemoveTagsRequestSchema,
  RemoveTagsResponseSchema,
  ResourceIdListSchema,
  RestoreEventDataStoreRequestSchema,
  RestoreEventDataStoreResponseSchema,
  StartImportRequestSchema,
  StartImportResponseSchema,
  StartLoggingRequestSchema,
  StartLoggingResponseSchema,
  StartQueryRequestSchema,
  StartQueryResponseSchema,
  StopImportRequestSchema,
  StopImportResponseSchema,
  StopLoggingRequestSchema,
  StopLoggingResponseSchema,
  UUIDSchema,
  UpdateChannelRequestSchema,
  UpdateChannelResponseSchema,
  UpdateEventDataStoreRequestSchema,
  UpdateEventDataStoreResponseSchema,
  UpdateTrailRequestSchema,
  UpdateTrailResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101AddTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.AddTags',
      description:
        "Adds one or more tags to a trail, event data store, or channel, up to a limit of 50. Overwrites an existing tag's value when a new value is specified for an existing tag key. Tag key names must be unique; you cannot have two keys with the same name but different values. If you specify a key without a value, the tag will be created with the specified key and a value of null. You can tag a trail or event data store that applies to all Amazon Web Services Regions only from the Region in which the trail or event data store was created (also known as its home region).",
      successDescription: 'Success',
    })
    .input(AddTagsRequestSchema)
    .output(AddTagsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CancelQuery',
      description:
        'Cancels a query if the query is not in a terminated state, such as <code>CANCELLED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>FINISHED</code>. You must specify an ARN value for <code>EventDataStore</code>. The ID of the query that you want to cancel is also required. When you run <code>CancelQuery</code>, the query status might show as <code>CANCELLED</code> even if the operation is not yet finished.',
      successDescription: 'Success',
    })
    .input(CancelQueryRequestSchema)
    .output(CancelQueryResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateChannel',
      description:
        'Creates a channel for CloudTrail to ingest events from a partner or external source. After you create a channel, a CloudTrail Lake event data store can log events from the partner or source that you specify.',
      successDescription: 'Success',
    })
    .input(CreateChannelRequestSchema)
    .output(CreateChannelResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
      description: 'Creates a new event data store.',
      successDescription: 'Success',
    })
    .input(CreateEventDataStoreRequestSchema)
    .output(CreateEventDataStoreResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateTrail',
      description:
        'Creates a trail that specifies the settings for delivery of log data to an Amazon S3 bucket. ',
      successDescription: 'Success',
    })
    .input(CreateTrailRequestSchema)
    .output(CreateTrailResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteChannel',
      description: 'Deletes a channel.',
      successDescription: 'Success',
    })
    .input(DeleteChannelRequestSchema)
    .output(DeleteChannelResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteEventDataStore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteEventDataStore',
      description:
        '<p>Disables the event data store specified by <code>EventDataStore</code>, which accepts an event data store ARN. After you run <code>DeleteEventDataStore</code>, the event data store enters a <code>PENDING_DELETION</code> state, and is automatically deleted after a wait period of seven days. <code>TerminationProtectionEnabled</code> must be set to <code>False</code> on the event data store; this operation cannot work if <code>TerminationProtectionEnabled</code> is <code>True</code>.</p> <p>After you run <code>DeleteEventDataStore</code> on an event data store, you cannot run <code>ListQueries</code>, <code>DescribeQuery</code>, or <code>GetQueryResults</code> on queries that are using an event data store in a <code>PENDING_DELETION</code> state. An event data store in the <code>PENDING_DELETION</code> state does not incur costs.</p>',
      successDescription: 'Success',
    })
    .input(DeleteEventDataStoreRequestSchema)
    .output(DeleteEventDataStoreResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteResourcePolicy',
      description: ' Deletes the resource-based policy attached to the CloudTrail channel. ',
      successDescription: 'Success',
    })
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteTrail',
      description:
        'Deletes a trail. This operation must be called from the region in which the trail was created. <code>DeleteTrail</code> cannot be called on the shadow trails (replicated trails in other regions) of a trail that is enabled in all regions.',
      successDescription: 'Success',
    })
    .input(DeleteTrailRequestSchema)
    .output(DeleteTrailResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeregisterOrganizationDelegatedAdmin:
    oc
      .route({
        method: 'POST',
        path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin',
        description:
          'Removes CloudTrail delegated administrator permissions from a member account in an organization.',
        successDescription: 'Success',
      })
      .input(DeregisterOrganizationDelegatedAdminRequestSchema)
      .output(DeregisterOrganizationDelegatedAdminResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeQuery',
      description:
        'Returns metadata about a query, including query run time in milliseconds, number of events scanned and matched, and query status. You must specify an ARN for <code>EventDataStore</code>, and a value for <code>QueryID</code>.',
      successDescription: 'Success',
    })
    .input(DescribeQueryRequestSchema)
    .output(DescribeQueryResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeTrails',
      description:
        'Retrieves settings for one or more trails associated with the current region for your account.',
      successDescription: 'Success',
    })
    .input(DescribeTrailsRequestSchema)
    .output(DescribeTrailsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetChannel',
      description: ' Returns information about a specific channel. ',
      successDescription: 'Success',
    })
    .input(GetChannelRequestSchema)
    .output(GetChannelResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventDataStore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventDataStore',
      description:
        'Returns information about an event data store specified as either an ARN or the ID portion of the ARN.',
      successDescription: 'Success',
    })
    .input(GetEventDataStoreRequestSchema)
    .output(GetEventDataStoreResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetEventSelectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetEventSelectors',
      description:
        '<p>Describes the settings for the event selectors that you configured for your trail. The information returned for your event selectors includes the following:</p> <ul> <li> <p>If your event selector includes read-only events, write-only events, or all events. This applies to both management events and data events.</p> </li> <li> <p>If your event selector includes management events.</p> </li> <li> <p>If your event selector includes data events, the resources on which you are logging data events.</p> </li> </ul> <p>For more information about logging management and data events, see the following topics in the <i>CloudTrail User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html">Logging management events for trails </a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails </a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(GetEventSelectorsRequestSchema)
    .output(GetEventSelectorsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetImport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetImport',
      description: ' Returns information about a specific import. ',
      successDescription: 'Success',
    })
    .input(GetImportRequestSchema)
    .output(GetImportResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetInsightSelectors',
      description:
        '<p>Describes the settings for the Insights event selectors that you configured for your trail. <code>GetInsightSelectors</code> shows if CloudTrail Insights event logging is enabled on the trail, and if it is, which insight types are enabled. If you run <code>GetInsightSelectors</code> on a trail that does not have Insights events enabled, the operation throws the exception <code>InsightNotEnabledException</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-insights-events-with-cloudtrail.html">Logging CloudTrail Insights Events for Trails </a> in the <i>CloudTrail User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetInsightSelectorsRequestSchema)
    .output(GetInsightSelectorsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResults: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetQueryResults',
      description:
        'Gets event data results of a query. You must specify the <code>QueryID</code> value returned by the <code>StartQuery</code> operation, and an ARN for <code>EventDataStore</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        EventDataStore: z
          .intersection(
            EventDataStoreArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN (or ID suffix of the ARN) of the event data store against which the query was run.EventDataStore is no longer required by GetQueryResultsRequest',
                deprecated: true,
              }),
          )
          .exactOptional(),
        QueryId: z.intersection(
          UUIDSchema,
          z.any().meta({ description: 'The ID of the query for which you want to get results.' }),
        ),
        MaxQueryResults: z
          .intersection(
            MaxQueryResultsSchema,
            z
              .any()
              .meta({
                description: 'The maximum number of query results to display on a single page.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetQueryResultsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetResourcePolicy',
      description:
        ' Retrieves the JSON text of the resource-based policy document attached to the CloudTrail channel. ',
      successDescription: 'Success',
    })
    .input(GetResourcePolicyRequestSchema)
    .output(GetResourcePolicyResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrail',
      description: 'Returns settings information for a specified trail.',
      successDescription: 'Success',
    })
    .input(GetTrailRequestSchema)
    .output(GetTrailResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrailStatus',
      description:
        'Returns a JSON-formatted list of information about the specified trail. Fields include information on delivery errors, Amazon SNS and Amazon S3 errors, and start and stop logging times for each trail. This operation returns trail status from a single region. To return trail status from all regions, you must call the operation on each region.',
      successDescription: 'Success',
    })
    .input(GetTrailStatusRequestSchema)
    .output(GetTrailStatusResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListChannels',
      description: ' Lists the channels in the current account, and their source names. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListChannelsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStores: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListEventDataStores',
      description:
        'Returns information about all event data stores in the account, in the current region.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListEventDataStoresResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailures: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
      description: ' Returns a list of failures for the specified import. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ImportId: z.intersection(
          UUIDSchema,
          z.any().meta({ description: ' The ID of the import. ' }),
        ),
      }),
    )
    .output(ListImportFailuresResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImports: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImports',
      description:
        ' Returns information on all imports, or a select set of imports by <code>ImportStatus</code> or <code>Destination</code>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Destination: z
          .intersection(
            EventDataStoreArnSchema,
            z.any().meta({ description: ' The ARN of the destination event data store. ' }),
          )
          .exactOptional(),
        ImportStatus: z
          .intersection(
            ImportStatusSchema,
            z.any().meta({ description: ' The status of the import. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImportsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeys: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListPublicKeys',
      description:
        '<p>Returns all public keys whose private keys were used to sign the digest files within the specified time range. The public key is needed to validate digest files that were signed with its corresponding private key.</p> <note> <p>CloudTrail uses different private and public key pairs per region. Each digest file is signed with a private key unique to its region. When you validate a digest file from a specific region, you must look in the same region for its corresponding public key.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        StartTime: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'Optionally specifies, in UTC, the start of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used, and the current public key is returned.',
              }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'Optionally specifies, in UTC, the end of the time range to look up public keys for CloudTrail digest files. If not specified, the current time is used.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPublicKeysResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListQueries',
      description:
        'Returns a list of queries and query statuses for the past seven days. You must specify an ARN value for <code>EventDataStore</code>. Optionally, to shorten the list of results, you can specify a time range, formatted as timestamps, by adding <code>StartTime</code> and <code>EndTime</code> parameters, and a <code>QueryStatus</code> value. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EventDataStore: z.intersection(
          EventDataStoreArnSchema,
          z
            .any()
            .meta({
              description:
                'The ARN (or the ID suffix of the ARN) of an event data store on which queries were run.',
            }),
        ),
        StartTime: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'Use with <code>EndTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
              }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'Use with <code>StartTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
              }),
          )
          .exactOptional(),
        QueryStatus: z
          .intersection(
            QueryStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The status of queries that you want to return in results. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListQueriesResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTags',
      description:
        'Lists the tags for the trail, event data store, or channel in the current region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        ResourceIdList: z.intersection(
          ResourceIdListSchema,
          z
            .any()
            .meta({
              description:
                'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
            }),
        ),
      }),
    )
    .output(ListTagsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTrails',
      description: 'Lists trails that are in the current account.',
      successDescription: 'Success',
    })
    .input(z.object({ NextToken: z.string().exactOptional() }))
    .output(ListTrailsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.LookupEvents',
      description:
        '<p>Looks up <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-management-events">management events</a> or <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-insights-events">CloudTrail Insights events</a> that are captured by CloudTrail. You can look up events that occurred in a region within the last 90 days. Lookup supports the following attributes for management events:</p> <ul> <li> <p>Amazon Web Services access key</p> </li> <li> <p>Event ID</p> </li> <li> <p>Event name</p> </li> <li> <p>Event source</p> </li> <li> <p>Read only</p> </li> <li> <p>Resource name</p> </li> <li> <p>Resource type</p> </li> <li> <p>User name</p> </li> </ul> <p>Lookup supports the following attributes for Insights events:</p> <ul> <li> <p>Event ID</p> </li> <li> <p>Event name</p> </li> <li> <p>Event source</p> </li> </ul> <p>All attributes are optional. The default number of results returned is 50, with a maximum of 50 possible. The response includes a token that you can use to get the next page of results.</p> <important> <p>The rate of lookup requests is limited to two per second, per account, per region. If this limit is exceeded, a throttling error occurs.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        LookupAttributes: z
          .intersection(
            LookupAttributesListSchema,
            z
              .any()
              .meta({
                description:
                  'Contains a list of lookup attributes. Currently the list can contain only one item.',
              }),
          )
          .exactOptional(),
        StartTime: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies that only events that occur after or at the specified time are returned. If the specified start time is after the specified end time, an error is returned.',
              }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies that only events that occur before or at the specified time are returned. If the specified end time is before the specified start time, an error is returned.',
              }),
          )
          .exactOptional(),
        EventCategory: z
          .intersection(
            EventCategorySchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the event category. If you do not specify an event category, events of the category are not returned in the response. For example, if you do not specify <code>insight</code> as the value of <code>EventCategory</code>, no Insights events are returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(LookupEventsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutEventSelectors',
      description:
        '<p>Configures an event selector or advanced event selectors for your trail. Use event selectors or advanced event selectors to specify management and data event settings for your trail. By default, trails created without specific event selectors are configured to log all read and write management events, and no data events.</p> <p>When an event occurs in your account, CloudTrail evaluates the event selectors or advanced event selectors in all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn\'t match any event selector, the trail doesn\'t log the event.</p> <p>Example</p> <ol> <li> <p>You create an event selector for a trail and specify that you want write-only events.</p> </li> <li> <p>The EC2 <code>GetConsoleOutput</code> and <code>RunInstances</code> API operations occur in your account.</p> </li> <li> <p>CloudTrail evaluates whether the events match your event selectors.</p> </li> <li> <p>The <code>RunInstances</code> is a write-only event and it matches your event selector. The trail logs the event.</p> </li> <li> <p>The <code>GetConsoleOutput</code> is a read-only event that doesn\'t match your event selector. The trail doesn\'t log the event. </p> </li> </ol> <p>The <code>PutEventSelectors</code> operation must be called from the region in which the trail was created; otherwise, an <code>InvalidHomeRegionException</code> exception is thrown.</p> <p>You can configure up to five event selectors for each trail. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html">Logging management events for trails </a>, <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails </a>, and <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/WhatIsCloudTrail-Limits.html">Quotas in CloudTrail</a> in the <i>CloudTrail User Guide</i>.</p> <p>You can add advanced event selectors, and conditions for your advanced event selectors, up to a maximum of 500 values for all conditions and selectors on a trail. You can use either <code>AdvancedEventSelectors</code> or <code>EventSelectors</code>, but not both. If you apply <code>AdvancedEventSelectors</code> to a trail, any existing <code>EventSelectors</code> are overwritten. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(PutEventSelectorsRequestSchema)
    .output(PutEventSelectorsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutInsightSelectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutInsightSelectors',
      description:
        'Lets you enable Insights event logging by specifying the Insights selectors that you want to enable on an existing trail. You also use <code>PutInsightSelectors</code> to turn off Insights event logging, by passing an empty list of insight types. The valid Insights event types in this release are <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code>.',
      successDescription: 'Success',
    })
    .input(PutInsightSelectorsRequestSchema)
    .output(PutInsightSelectorsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutResourcePolicy',
      description:
        ' Attaches a resource-based permission policy to a CloudTrail channel that is used for an integration with an event source outside of Amazon Web Services. For more information about resource-based policies, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/security_iam_resource-based-policy-examples.html">CloudTrail resource-based policy examples</a> in the <i>CloudTrail User Guide</i>. ',
      successDescription: 'Success',
    })
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RegisterOrganizationDelegatedAdmin:
    oc
      .route({
        method: 'POST',
        path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
        description:
          'Registers an organization’s member account as the CloudTrail delegated administrator.',
        successDescription: 'Success',
      })
      .input(RegisterOrganizationDelegatedAdminRequestSchema)
      .output(RegisterOrganizationDelegatedAdminResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RemoveTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RemoveTags',
      description: 'Removes the specified tags from a trail, event data store, or channel.',
      successDescription: 'Success',
    })
    .input(RemoveTagsRequestSchema)
    .output(RemoveTagsResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RestoreEventDataStore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RestoreEventDataStore',
      description:
        'Restores a deleted event data store specified by <code>EventDataStore</code>, which accepts an event data store ARN. You can only restore a deleted event data store within the seven-day wait period after deletion. Restoring an event data store can take several minutes, depending on the size of the event data store.',
      successDescription: 'Success',
    })
    .input(RestoreEventDataStoreRequestSchema)
    .output(RestoreEventDataStoreResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartImport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartImport',
      description:
        '<p> Starts an import of logged trail events from a source S3 bucket to a destination event data store. By default, CloudTrail only imports events contained in the S3 bucket\'s <code>CloudTrail</code> prefix and the prefixes inside the <code>CloudTrail</code> prefix, and does not check prefixes for other Amazon Web Services services. If you want to import CloudTrail events contained in another prefix, you must include the prefix in the <code>S3LocationUri</code>. For more considerations about importing trail events, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-copy-trail-to-lake.html#cloudtrail-trail-copy-considerations">Considerations</a>. </p> <p> When you start a new import, the <code>Destinations</code> and <code>ImportSource</code> parameters are required. Before starting a new import, disable any access control lists (ACLs) attached to the source S3 bucket. For more information about disabling ACLs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html">Controlling ownership of objects and disabling ACLs for your bucket</a>. </p> <p> When you retry an import, the <code>ImportID</code> parameter is required. </p> <note> <p> If the destination event data store is for an organization, you must use the management account to import trail events. You cannot use the delegated administrator account for the organization. </p> </note>',
      successDescription: 'Success',
    })
    .input(StartImportRequestSchema)
    .output(StartImportResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartLogging: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartLogging',
      description:
        'Starts the recording of Amazon Web Services API calls and log file delivery for a trail. For a trail that is enabled in all regions, this operation must be called from the region in which the trail was created. This operation cannot be called on the shadow trails (replicated trails in other regions) of a trail that is enabled in all regions.',
      successDescription: 'Success',
    })
    .input(StartLoggingRequestSchema)
    .output(StartLoggingResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartQuery',
      description:
        'Starts a CloudTrail Lake query. The required <code>QueryStatement</code> parameter provides your SQL query, enclosed in single quotation marks. Use the optional <code>DeliveryS3Uri</code> parameter to deliver the query results to an S3 bucket.',
      successDescription: 'Success',
    })
    .input(StartQueryRequestSchema)
    .output(StartQueryResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopImport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopImport',
      description: ' Stops a specified import. ',
      successDescription: 'Success',
    })
    .input(StopImportRequestSchema)
    .output(StopImportResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLogging: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopLogging',
      description:
        'Suspends the recording of Amazon Web Services API calls and log file delivery for the specified trail. Under most circumstances, there is no need to use this action. You can update a trail without stopping it first. This action is the only way to stop recording. For a trail enabled in all regions, this operation must be called from the region in which the trail was created, or an <code>InvalidHomeRegionException</code> will occur. This operation cannot be called on the shadow trails (replicated trails in other regions) of a trail enabled in all regions.',
      successDescription: 'Success',
    })
    .input(StopLoggingRequestSchema)
    .output(StopLoggingResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
      description: 'Updates a channel specified by a required channel ARN or UUID.',
      successDescription: 'Success',
    })
    .input(UpdateChannelRequestSchema)
    .output(UpdateChannelResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateEventDataStore: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateEventDataStore',
      description:
        '<p>Updates an event data store. The required <code>EventDataStore</code> value is an ARN or the ID portion of the ARN. Other parameters are optional, but at least one optional parameter must be specified, or CloudTrail throws an error. <code>RetentionPeriod</code> is in days, and valid values are integers between 90 and 2557. By default, <code>TerminationProtection</code> is enabled.</p> <p>For event data stores for CloudTrail events, <code>AdvancedEventSelectors</code> includes or excludes management and data events in your event data store. For more information about <code>AdvancedEventSelectors</code>, see <a>PutEventSelectorsRequest$AdvancedEventSelectors</a>. </p> <p> For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, <code>AdvancedEventSelectors</code> includes events of that type in your event data store.</p>',
      successDescription: 'Success',
    })
    .input(UpdateEventDataStoreRequestSchema)
    .output(UpdateEventDataStoreResponseSchema),
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateTrail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateTrail',
      description:
        'Updates trail settings that control what events you are logging, and how to handle log files. Changes to a trail do not require stopping the CloudTrail service. Use this action to designate an existing bucket for log delivery. If the existing bucket has previously been a target for CloudTrail log files, an IAM policy exists for the bucket. <code>UpdateTrail</code> must be called from the region in which the trail was created; otherwise, an <code>InvalidHomeRegionException</code> is thrown.',
      successDescription: 'Success',
    })
    .input(UpdateTrailRequestSchema)
    .output(UpdateTrailResponseSchema),
}
