import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountIdsSchema,
  AssociateKmsKeyRequestSchema,
  CancelExportTaskRequestSchema,
  CreateExportTaskRequestSchema,
  CreateExportTaskResponseSchema,
  CreateLogGroupRequestSchema,
  CreateLogStreamRequestSchema,
  DeleteAccountPolicyRequestSchema,
  DeleteDataProtectionPolicyRequestSchema,
  DeleteDestinationRequestSchema,
  DeleteLogGroupRequestSchema,
  DeleteLogStreamRequestSchema,
  DeleteMetricFilterRequestSchema,
  DeleteQueryDefinitionRequestSchema,
  DeleteQueryDefinitionResponseSchema,
  DeleteResourcePolicyRequestSchema,
  DeleteRetentionPolicyRequestSchema,
  DeleteSubscriptionFilterRequestSchema,
  DescendingSchema,
  DescribeAccountPoliciesRequestSchema,
  DescribeAccountPoliciesResponseSchema,
  DescribeDestinationsResponseSchema,
  DescribeExportTasksRequestSchema,
  DescribeExportTasksResponseSchema,
  DescribeLogGroupsResponseSchema,
  DescribeLogStreamsResponseSchema,
  DescribeMetricFiltersResponseSchema,
  DescribeQueriesRequestSchema,
  DescribeQueriesResponseSchema,
  DescribeQueryDefinitionsRequestSchema,
  DescribeQueryDefinitionsResponseSchema,
  DescribeResourcePoliciesRequestSchema,
  DescribeResourcePoliciesResponseSchema,
  DescribeSubscriptionFiltersResponseSchema,
  DestinationNameSchema,
  DisassociateKmsKeyRequestSchema,
  FilterLogEventsResponseSchema,
  FilterNameSchema,
  FilterPatternSchema,
  GetDataProtectionPolicyRequestSchema,
  GetDataProtectionPolicyResponseSchema,
  GetLogEventsResponseSchema,
  GetLogGroupFieldsRequestSchema,
  GetLogGroupFieldsResponseSchema,
  GetLogRecordRequestSchema,
  GetLogRecordResponseSchema,
  GetQueryResultsRequestSchema,
  GetQueryResultsResponseSchema,
  IncludeLinkedAccountsSchema,
  InputLogStreamNamesSchema,
  InterleavedSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTagsLogGroupRequestSchema,
  ListTagsLogGroupResponseSchema,
  LogGroupIdentifierSchema,
  LogGroupNamePatternSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  MetricNameSchema,
  MetricNamespaceSchema,
  OrderBySchema,
  PutAccountPolicyRequestSchema,
  PutAccountPolicyResponseSchema,
  PutDataProtectionPolicyRequestSchema,
  PutDataProtectionPolicyResponseSchema,
  PutDestinationPolicyRequestSchema,
  PutDestinationRequestSchema,
  PutDestinationResponseSchema,
  PutLogEventsRequestSchema,
  PutLogEventsResponseSchema,
  PutMetricFilterRequestSchema,
  PutQueryDefinitionRequestSchema,
  PutQueryDefinitionResponseSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  PutRetentionPolicyRequestSchema,
  PutSubscriptionFilterRequestSchema,
  StartFromHeadSchema,
  StartQueryRequestSchema,
  StartQueryResponseSchema,
  StopQueryRequestSchema,
  StopQueryResponseSchema,
  TagLogGroupRequestSchema,
  TagResourceRequestSchema,
  TestMetricFilterRequestSchema,
  TestMetricFilterResponseSchema,
  TimestampSchema,
  UnmaskSchema,
  UntagLogGroupRequestSchema,
  UntagResourceRequestSchema,
} from './components'

export const contract = {
  postXAmzTargetLogs20140328AssociateKmsKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.AssociateKmsKey',
      description:
        '<p>Associates the specified KMS key with either one log group in the account, or with all stored CloudWatch Logs query insights results in the account.</p> <p>When you use <code>AssociateKmsKey</code>, you specify either the <code>logGroupName</code> parameter or the <code>resourceIdentifier</code> parameter. You can\'t specify both of those parameters in the same operation.</p> <ul> <li> <p>Specify the <code>logGroupName</code> parameter to cause all log events stored in the log group to be encrypted with that key. Only the log events ingested after the key is associated are encrypted with that key.</p> <p>Associating a KMS key with a log group overrides any existing associations between the log group and a KMS key. After a KMS key is associated with a log group, all newly ingested data for the log group is encrypted using the KMS key. This association is stored as long as the data encrypted with the KMS key is still within CloudWatch Logs. This enables CloudWatch Logs to decrypt this data whenever it is requested.</p> <p>Associating a key with a log group does not cause the results of queries of that log group to be encrypted with that key. To have query results encrypted with a KMS key, you must use an <code>AssociateKmsKey</code> operation with the <code>resourceIdentifier</code> parameter that specifies a <code>query-result</code> resource. </p> </li> <li> <p>Specify the <code>resourceIdentifier</code> parameter with a <code>query-result</code> resource, to use that key to encrypt the stored results of all future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> operations in the account. The response from a <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetQueryResults.html">GetQueryResults</a> operation will still return the query results in plain text.</p> <p>Even if you have not associated a key with your query results, the query results are encrypted when stored, using the default CloudWatch Logs method.</p> <p>If you run a query from a monitoring account that queries logs in a source account, the query results key from the monitoring account, if any, is used.</p> </li> </ul> <important> <p>If you delete the key that is used to encrypt log events or log group query results, then all the associated stored log events or query results that were encrypted with that key will be unencryptable and unusable.</p> </important> <note> <p>CloudWatch Logs supports only symmetric KMS keys. Do not use an associate an asymmetric KMS key with your log group or query results. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using Symmetric and Asymmetric Keys</a>.</p> </note> <p>It can take up to 5 minutes for this operation to take effect.</p> <p>If you attempt to associate a KMS key with a log group but the KMS key does not exist or the KMS key is disabled, you receive an <code>InvalidParameterException</code> error. </p>',
      successDescription: 'Success',
    })
    .input(AssociateKmsKeyRequestSchema),
  postXAmzTargetLogs20140328CancelExportTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.CancelExportTask',
      description:
        '<p>Cancels the specified export task.</p> <p>The task must be in the <code>PENDING</code> or <code>RUNNING</code> state.</p>',
      successDescription: 'Success',
    })
    .input(CancelExportTaskRequestSchema),
  postXAmzTargetLogs20140328CreateExportTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.CreateExportTask',
      description:
        '<p>Creates an export task so that you can efficiently export data from a log group to an Amazon S3 bucket. When you perform a <code>CreateExportTask</code> operation, you must use credentials that have permission to write to the S3 bucket that you specify as the destination.</p> <p>Exporting log data to S3 buckets that are encrypted by KMS is supported. Exporting log data to Amazon S3 buckets that have S3 Object Lock enabled with a retention period is also supported.</p> <p>Exporting to S3 buckets that are encrypted with AES-256 is supported. </p> <p>This is an asynchronous call. If all the required information is provided, this operation initiates an export task and responds with the ID of the task. After the task has started, you can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeExportTasks.html">DescribeExportTasks</a> to get the status of the export task. Each account can only have one active (<code>RUNNING</code> or <code>PENDING</code>) export task at a time. To cancel an export task, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_CancelExportTask.html">CancelExportTask</a>.</p> <p>You can export logs from multiple log groups or multiple time ranges to the same S3 bucket. To separate log data for each export task, specify a prefix to be used as the Amazon S3 key prefix for all exported objects.</p> <note> <p>Time-based sorting on chunks of log data inside an exported file is not guaranteed. You can sort the exported log field data by using Linux utilities.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateExportTaskRequestSchema)
    .output(CreateExportTaskResponseSchema),
  postXAmzTargetLogs20140328CreateLogGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.CreateLogGroup',
      description:
        "<p>Creates a log group with the specified name. You can create up to 20,000 log groups per account.</p> <p>You must use the following guidelines when naming a log group:</p> <ul> <li> <p>Log group names must be unique within a Region for an Amazon Web Services account.</p> </li> <li> <p>Log group names can be between 1 and 512 characters long.</p> </li> <li> <p>Log group names consist of the following characters: a-z, A-Z, 0-9, '_' (underscore), '-' (hyphen), '/' (forward slash), '.' (period), and '#' (number sign)</p> </li> </ul> <p>When you create a log group, by default the log events in the log group do not expire. To set a retention policy so that events expire and are deleted after a specified time, use <a href=\"https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutRetentionPolicy.html\">PutRetentionPolicy</a>.</p> <p>If you associate an KMS key with the log group, ingested data is encrypted using the KMS key. This association is stored as long as the data encrypted with the KMS key is still within CloudWatch Logs. This enables CloudWatch Logs to decrypt this data whenever it is requested.</p> <p>If you attempt to associate a KMS key with the log group but the KMS key does not exist or the KMS key is disabled, you receive an <code>InvalidParameterException</code> error. </p> <important> <p>CloudWatch Logs supports only symmetric KMS keys. Do not associate an asymmetric KMS key with your log group. For more information, see <a href=\"https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html\">Using Symmetric and Asymmetric Keys</a>.</p> </important>",
      successDescription: 'Success',
    })
    .input(CreateLogGroupRequestSchema),
  postXAmzTargetLogs20140328CreateLogStream: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.CreateLogStream',
      description:
        "<p>Creates a log stream for the specified log group. A log stream is a sequence of log events that originate from a single source, such as an application instance or a resource that is being monitored.</p> <p>There is no limit on the number of log streams that you can create for a log group. There is a limit of 50 TPS on <code>CreateLogStream</code> operations, after which transactions are throttled.</p> <p>You must use the following guidelines when naming a log stream:</p> <ul> <li> <p>Log stream names must be unique within the log group.</p> </li> <li> <p>Log stream names can be between 1 and 512 characters long.</p> </li> <li> <p>Don't use ':' (colon) or '*' (asterisk) characters.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(CreateLogStreamRequestSchema),
  postXAmzTargetLogs20140328DeleteAccountPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteAccountPolicy',
      description:
        '<p>Deletes a CloudWatch Logs account policy.</p> <p>To use this operation, you must be signed on with the <code>logs:DeleteDataProtectionPolicy</code> and <code>logs:DeleteAccountPolicy</code> permissions.</p>',
      successDescription: 'Success',
    })
    .input(DeleteAccountPolicyRequestSchema),
  postXAmzTargetLogs20140328DeleteDataProtectionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy',
      description:
        '<p>Deletes the data protection policy from the specified log group. </p> <p>For more information about data protection policies, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteDataProtectionPolicyRequestSchema),
  postXAmzTargetLogs20140328DeleteDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteDestination',
      description:
        'Deletes the specified destination, and eventually disables all the subscription filters that publish to it. This operation does not delete the physical resource encapsulated by the destination.',
      successDescription: 'Success',
    })
    .input(DeleteDestinationRequestSchema),
  postXAmzTargetLogs20140328DeleteLogGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteLogGroup',
      description:
        'Deletes the specified log group and permanently deletes all the archived log events associated with the log group.',
      successDescription: 'Success',
    })
    .input(DeleteLogGroupRequestSchema),
  postXAmzTargetLogs20140328DeleteLogStream: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteLogStream',
      description:
        'Deletes the specified log stream and permanently deletes all the archived log events associated with the log stream.',
      successDescription: 'Success',
    })
    .input(DeleteLogStreamRequestSchema),
  postXAmzTargetLogs20140328DeleteMetricFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteMetricFilter',
      description: 'Deletes the specified metric filter.',
      successDescription: 'Success',
    })
    .input(DeleteMetricFilterRequestSchema),
  postXAmzTargetLogs20140328DeleteQueryDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteQueryDefinition',
      description:
        '<p>Deletes a saved CloudWatch Logs Insights query definition. A query definition contains details about a saved CloudWatch Logs Insights query.</p> <p>Each <code>DeleteQueryDefinition</code> operation can delete one query definition.</p> <p>You must have the <code>logs:DeleteQueryDefinition</code> permission to be able to perform this operation.</p>',
      successDescription: 'Success',
    })
    .input(DeleteQueryDefinitionRequestSchema)
    .output(DeleteQueryDefinitionResponseSchema),
  postXAmzTargetLogs20140328DeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteResourcePolicy',
      description:
        'Deletes a resource policy from this account. This revokes the access of the identities in that policy to put log events to this account.',
      successDescription: 'Success',
    })
    .input(DeleteResourcePolicyRequestSchema),
  postXAmzTargetLogs20140328DeleteRetentionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy',
      description:
        '<p>Deletes the specified retention policy.</p> <p>Log events do not expire if they belong to log groups without a retention policy.</p>',
      successDescription: 'Success',
    })
    .input(DeleteRetentionPolicyRequestSchema),
  postXAmzTargetLogs20140328DeleteSubscriptionFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter',
      description: 'Deletes the specified subscription filter.',
      successDescription: 'Success',
    })
    .input(DeleteSubscriptionFilterRequestSchema),
  postXAmzTargetLogs20140328DescribeAccountPolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeAccountPolicies',
      description: 'Returns a list of all CloudWatch Logs account policies in the account.',
      successDescription: 'Success',
    })
    .input(DescribeAccountPoliciesRequestSchema)
    .output(DescribeAccountPoliciesResponseSchema),
  postXAmzTargetLogs20140328DescribeDestinations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeDestinations',
      description: 'Lists all your destinations. The results are ASCII-sorted by destination name.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        DestinationNamePrefix: z
          .intersection(
            DestinationNameSchema,
            z
              .any()
              .meta({
                description:
                  "The prefix to match. If you don't specify a value, no prefix filter is applied.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeDestinationsResponseSchema),
  postXAmzTargetLogs20140328DescribeExportTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeExportTasks',
      description:
        'Lists the specified export tasks. You can list all your export tasks or filter the results based on task ID or task status.',
      successDescription: 'Success',
    })
    .input(DescribeExportTasksRequestSchema)
    .output(DescribeExportTasksResponseSchema),
  postXAmzTargetLogs20140328DescribeLogGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeLogGroups',
      description:
        '<p>Lists the specified log groups. You can list all your log groups or filter the results by prefix. The results are ASCII-sorted by log group name.</p> <p>CloudWatch Logs doesn’t support IAM policies that control access to the <code>DescribeLogGroups</code> action by using the <code>aws:ResourceTag/<i>key-name</i> </code> condition key. Other CloudWatch Logs actions do support the use of the <code>aws:ResourceTag/<i>key-name</i> </code> condition key to control access. For more information about using tags to control access, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        accountIdentifiers: z
          .intersection(
            AccountIdsSchema,
            z
              .any()
              .meta({
                description:
                  'When <code>includeLinkedAccounts</code> is set to <code>True</code>, use this parameter to specify the list of accounts to search. You can specify as many as 20 account IDs in the array. ',
              }),
          )
          .exactOptional(),
        logGroupNamePrefix: z
          .intersection(
            LogGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The prefix to match.</p> <note> <p> <code>logGroupNamePrefix</code> and <code>logGroupNamePattern</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
              }),
          )
          .exactOptional(),
        logGroupNamePattern: z
          .intersection(
            LogGroupNamePatternSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If you specify a string for this parameter, the operation returns only log groups that have names that match the string based on a case-sensitive substring search. For example, if you specify <code>Foo</code>, log groups named <code>FooBar</code>, <code>aws/Foo</code>, and <code>GroupFoo</code> would match, but <code>foo</code>, <code>F/o/o</code> and <code>Froo</code> would not match.</p> <p>If you specify <code>logGroupNamePattern</code> in your request, then only <code>arn</code>, <code>creationTime</code>, and <code>logGroupName</code> are included in the response. </p> <note> <p> <code>logGroupNamePattern</code> and <code>logGroupNamePrefix</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
              }),
          )
          .exactOptional(),
        includeLinkedAccounts: z
          .intersection(
            IncludeLinkedAccountsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If you are using a monitoring account, set this to <code>True</code> to have the operation return log groups in the accounts listed in <code>accountIdentifiers</code>.</p> <p>If this parameter is set to <code>true</code> and <code>accountIdentifiers</code> contains a null value, the operation returns all log groups in the monitoring account and all log groups in all source accounts that are linked to the monitoring account. </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeLogGroupsResponseSchema),
  postXAmzTargetLogs20140328DescribeLogStreams: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeLogStreams',
      description:
        '<p>Lists the log streams for the specified log group. You can list all the log streams or filter the results by prefix. You can also control how the results are ordered.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must include one of these two parameters, but you can\'t include both. </p> <p>This operation has a limit of five transactions per second, after which transactions are throttled.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        logGroupName: z
          .intersection(
            LogGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              }),
          )
          .exactOptional(),
        logGroupIdentifier: z
          .intersection(
            LogGroupIdentifierSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              }),
          )
          .exactOptional(),
        logStreamNamePrefix: z
          .intersection(
            LogStreamNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The prefix to match.</p> <p>If <code>orderBy</code> is <code>LastEventTime</code>, you cannot specify this parameter.</p>',
              }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z
              .any()
              .meta({
                description:
                  '<p>If the value is <code>LogStreamName</code>, the results are ordered by log stream name. If the value is <code>LastEventTime</code>, the results are ordered by the event time. The default value is <code>LogStreamName</code>.</p> <p>If you order the results by event time, you cannot specify the <code>logStreamNamePrefix</code> parameter.</p> <p> <code>lastEventTimestamp</code> represents the time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. <code>lastEventTimestamp</code> updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.</p>',
              }),
          )
          .exactOptional(),
        descending: z
          .intersection(
            DescendingSchema,
            z
              .any()
              .meta({
                description:
                  'If the value is true, results are returned in descending order. If the value is to false, results are returned in ascending order. The default value is false.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeLogStreamsResponseSchema),
  postXAmzTargetLogs20140328DescribeMetricFilters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
      description:
        'Lists the specified metric filters. You can list all of the metric filters or filter the results by log name, prefix, metric name, or metric namespace. The results are ASCII-sorted by filter name.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        logGroupName: z
          .intersection(
            LogGroupNameSchema,
            z.any().meta({ description: 'The name of the log group.' }),
          )
          .exactOptional(),
        filterNamePrefix: z
          .intersection(
            FilterNameSchema,
            z
              .any()
              .meta({
                description:
                  'The prefix to match. CloudWatch Logs uses the value that you set here only if you also include the <code>logGroupName</code> parameter in your request.',
              }),
          )
          .exactOptional(),
        metricName: z
          .intersection(
            MetricNameSchema,
            z
              .any()
              .meta({
                description:
                  'Filters results to include only those with the specified metric name. If you include this parameter in your request, you must also include the <code>metricNamespace</code> parameter.',
              }),
          )
          .exactOptional(),
        metricNamespace: z
          .intersection(
            MetricNamespaceSchema,
            z
              .any()
              .meta({
                description:
                  'Filters results to include only those in the specified namespace. If you include this parameter in your request, you must also include the <code>metricName</code> parameter.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMetricFiltersResponseSchema),
  postXAmzTargetLogs20140328DescribeQueries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeQueries',
      description:
        'Returns a list of CloudWatch Logs Insights queries that are scheduled, running, or have been run recently in this account. You can request all queries or limit it to queries of a specific log group or queries with a certain status.',
      successDescription: 'Success',
    })
    .input(DescribeQueriesRequestSchema)
    .output(DescribeQueriesResponseSchema),
  postXAmzTargetLogs20140328DescribeQueryDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions',
      description:
        '<p>This operation returns a paginated list of your saved CloudWatch Logs Insights query definitions.</p> <p>You can use the <code>queryDefinitionNamePrefix</code> parameter to limit the results to only the query definitions that have names that start with a certain string.</p>',
      successDescription: 'Success',
    })
    .input(DescribeQueryDefinitionsRequestSchema)
    .output(DescribeQueryDefinitionsResponseSchema),
  postXAmzTargetLogs20140328DescribeResourcePolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeResourcePolicies',
      description: 'Lists the resource policies in this account.',
      successDescription: 'Success',
    })
    .input(DescribeResourcePoliciesRequestSchema)
    .output(DescribeResourcePoliciesResponseSchema),
  postXAmzTargetLogs20140328DescribeSubscriptionFilters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
      description:
        'Lists the subscription filters for the specified log group. You can list all the subscription filters or filter the results by prefix. The results are ASCII-sorted by filter name.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        logGroupName: z.intersection(
          LogGroupNameSchema,
          z.any().meta({ description: 'The name of the log group.' }),
        ),
        filterNamePrefix: z
          .intersection(
            FilterNameSchema,
            z
              .any()
              .meta({
                description:
                  "The prefix to match. If you don't specify a value, no prefix filter is applied.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSubscriptionFiltersResponseSchema),
  postXAmzTargetLogs20140328DisassociateKmsKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.DisassociateKmsKey',
      description:
        '<p>Disassociates the specified KMS key from the specified log group or from all CloudWatch Logs Insights query results in the account.</p> <p>When you use <code>DisassociateKmsKey</code>, you specify either the <code>logGroupName</code> parameter or the <code>resourceIdentifier</code> parameter. You can\'t specify both of those parameters in the same operation.</p> <ul> <li> <p>Specify the <code>logGroupName</code> parameter to stop using the KMS key to encrypt future log events ingested and stored in the log group. Instead, they will be encrypted with the default CloudWatch Logs method. The log events that were ingested while the key was associated with the log group are still encrypted with that key. Therefore, CloudWatch Logs will need permissions for the key whenever that data is accessed.</p> </li> <li> <p>Specify the <code>resourceIdentifier</code> parameter with the <code>query-result</code> resource to stop using the KMS key to encrypt the results of all future <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> operations in the account. They will instead be encrypted with the default CloudWatch Logs method. The results from queries that ran while the key was associated with the account are still encrypted with that key. Therefore, CloudWatch Logs will need permissions for the key whenever that data is accessed.</p> </li> </ul> <p>It can take up to 5 minutes for this operation to take effect.</p>',
      successDescription: 'Success',
    })
    .input(DisassociateKmsKeyRequestSchema),
  postXAmzTargetLogs20140328FilterLogEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.FilterLogEvents',
      description:
        '<p>Lists log events from the specified log group. You can list all the log events or filter the results using a filter pattern, a time range, and the name of the log stream.</p> <p>You must have the <code>logs:FilterLogEvents</code> permission to perform this operation.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must include one of these two parameters, but you can\'t include both. </p> <p>By default, this operation returns as many log events as can fit in 1 MB (up to 10,000 log events) or all the events found within the specified time range. If the results include a token, that means there are more log events available. You can get additional results by specifying the token in a subsequent call. This operation can return empty results while there are more log events available through the token.</p> <p>The returned log events are sorted by event timestamp, the timestamp when the event was ingested by CloudWatch Logs, and the ID of the <code>PutLogEvents</code> request.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        logGroupName: z
          .intersection(
            LogGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              }),
          )
          .exactOptional(),
        logGroupIdentifier: z
          .intersection(
            LogGroupIdentifierSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specify either the name or ARN of the log group to view log events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              }),
          )
          .exactOptional(),
        logStreamNames: z
          .intersection(
            InputLogStreamNamesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters the results to only logs from the log streams in this list.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
              }),
          )
          .exactOptional(),
        logStreamNamePrefix: z
          .intersection(
            LogStreamNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters the results to include only events from log streams that have names starting with this prefix.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, but the value for <code>logStreamNamePrefix</code> does not match any log stream names specified in <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
              }),
          )
          .exactOptional(),
        startTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not returned.',
              }),
          )
          .exactOptional(),
        endTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not returned.',
              }),
          )
          .exactOptional(),
        filterPattern: z
          .intersection(
            FilterPatternSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The filter pattern to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html">Filter and Pattern Syntax</a>.</p> <p>If not provided, all the events are matched.</p>',
              }),
          )
          .exactOptional(),
        interleaved: z
          .intersection(
            InterleavedSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If the value is true, the operation attempts to provide responses that contain events from multiple log streams within the log group, interleaved in a single response. If the value is false, all the matched log events in the first log stream are searched first, then those in the next log stream, and so on.</p> <p> <b>Important</b> As of June 17, 2019, this parameter is ignored and the value is assumed to be true. The response from this operation always interleaves events from multiple log streams within a log group.</p>Starting on June 17, 2019, this parameter will be ignored and the value will be assumed to be true. The response from this operation will always interleave events from multiple log streams within a log group.',
                deprecated: true,
              }),
          )
          .exactOptional(),
        unmask: z
          .intersection(
            UnmaskSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(FilterLogEventsResponseSchema),
  postXAmzTargetLogs20140328GetDataProtectionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy',
      description: 'Returns information about a log group data protection policy.',
      successDescription: 'Success',
    })
    .input(GetDataProtectionPolicyRequestSchema)
    .output(GetDataProtectionPolicyResponseSchema),
  postXAmzTargetLogs20140328GetLogEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.GetLogEvents',
      description:
        '<p>Lists log events from the specified log stream. You can list all of the log events or filter using a time range.</p> <p>By default, this operation returns as many log events as can fit in a response size of 1MB (up to 10,000 log events). You can get additional log events by specifying one of the tokens in a subsequent call. This operation can return empty results while there are more log events available through the token.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must include one of these two parameters, but you can\'t include both. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        logGroupName: z
          .intersection(
            LogGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              }),
          )
          .exactOptional(),
        logGroupIdentifier: z
          .intersection(
            LogGroupIdentifierSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specify either the name or ARN of the log group to view events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              }),
          )
          .exactOptional(),
        logStreamName: z.intersection(
          LogStreamNameSchema,
          z.any().meta({ description: 'The name of the log stream.' }),
        ),
        startTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to this time or later than this time are included. Events with a timestamp earlier than this time are not included.',
              }),
          )
          .exactOptional(),
        endTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to or later than this time are not included.',
              }),
          )
          .exactOptional(),
        startFromHead: z
          .intersection(
            StartFromHeadSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If the value is true, the earliest log events are returned first. If the value is false, the latest log events are returned first. The default value is false.</p> <p>If you are using a previous <code>nextForwardToken</code> value as the <code>nextToken</code> in this operation, you must specify <code>true</code> for <code>startFromHead</code>.</p>',
              }),
          )
          .exactOptional(),
        unmask: z
          .intersection(
            UnmaskSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetLogEventsResponseSchema),
  postXAmzTargetLogs20140328GetLogGroupFields: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.GetLogGroupFields',
      description:
        '<p>Returns a list of the fields that are included in log events in the specified log group. Includes the percentage of log events that contain each field. The search is limited to a time period that you specify.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must specify one of these parameters, but you can\'t specify both. </p> <p>In the results, fields that start with <code>@</code> are fields generated by CloudWatch Logs. For example, <code>@timestamp</code> is the timestamp of each log event. For more information about the fields that are generated by CloudWatch logs, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_AnalyzeLogData-discoverable-fields.html">Supported Logs and Discovered Fields</a>.</p> <p>The response results are sorted by the frequency percentage, starting with the highest percentage.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      successDescription: 'Success',
    })
    .input(GetLogGroupFieldsRequestSchema)
    .output(GetLogGroupFieldsResponseSchema),
  postXAmzTargetLogs20140328GetLogRecord: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.GetLogRecord',
      description:
        '<p>Retrieves all of the fields and values of a single log event. All fields are retrieved, even if the original query that produced the <code>logRecordPointer</code> retrieved only a subset of fields. Fields are returned as field name/field value pairs.</p> <p>The full unparsed log event is returned within <code>@message</code>.</p>',
      successDescription: 'Success',
    })
    .input(GetLogRecordRequestSchema)
    .output(GetLogRecordResponseSchema),
  postXAmzTargetLogs20140328GetQueryResults: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.GetQueryResults',
      description:
        '<p>Returns the results from the specified query.</p> <p>Only the fields requested in the query are returned, along with a <code>@ptr</code> field, which is the identifier for the log record. You can use the value of <code>@ptr</code> in a <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetLogRecord.html">GetLogRecord</a> operation to get the full log record.</p> <p> <code>GetQueryResults</code> does not start running a query. To run a query, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a>.</p> <p>If the value of the <code>Status</code> field in the output is <code>Running</code>, this operation returns only partial results. If you see a value of <code>Scheduled</code> or <code>Running</code> for the status, you can retry the operation later to see the final results. </p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account to start queries in linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      successDescription: 'Success',
    })
    .input(GetQueryResultsRequestSchema)
    .output(GetQueryResultsResponseSchema),
  postXAmzTargetLogs20140328ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.ListTagsForResource',
      description:
        'Displays the tags associated with a CloudWatch Logs resource. Currently, log groups and destinations support tagging.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetLogs20140328ListTagsLogGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.ListTagsLogGroup',
      description:
        '<important> <p>The ListTagsLogGroup operation is on the path to deprecation. We recommend that you use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_ListTagsForResource.html">ListTagsForResource</a> instead.</p> </important> <p>Lists the tags for the specified log group.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(ListTagsLogGroupRequestSchema)
    .output(ListTagsLogGroupResponseSchema),
  postXAmzTargetLogs20140328PutAccountPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutAccountPolicy',
      description:
        '<p>Creates an account-level data protection policy that applies to all log groups in the account. A data protection policy can help safeguard sensitive data that\'s ingested by your log groups by auditing and masking the sensitive log data. Each account can have only one account-level policy.</p> <important> <p>Sensitive data is detected and masked when it is ingested into a log group. When you set a data protection policy, log events ingested into the log groups before that time are not masked.</p> </important> <p>If you use <code>PutAccountPolicy</code> to create a data protection policy for your whole account, it applies to both existing log groups and all log groups that are created later in this account. The account policy is applied to existing log groups with eventual consistency. It might take up to 5 minutes before sensitive data in existing log groups begins to be masked.</p> <p>By default, when a user views a log event that includes masked data, the sensitive data is replaced by asterisks. A user who has the <code>logs:Unmask</code> permission can use a <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetLogEvents.html">GetLogEvents</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_FilterLogEvents.html">FilterLogEvents</a> operation with the <code>unmask</code> parameter set to <code>true</code> to view the unmasked log events. Users with the <code>logs:Unmask</code> can also view unmasked data in the CloudWatch Logs console by running a CloudWatch Logs Insights query with the <code>unmask</code> query command.</p> <p>For more information, including a list of types of data that can be audited and masked, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html">Protect sensitive log data with masking</a>.</p> <p>To use the <code>PutAccountPolicy</code> operation, you must be signed on with the <code>logs:PutDataProtectionPolicy</code> and <code>logs:PutAccountPolicy</code> permissions.</p> <p>The <code>PutAccountPolicy</code> operation applies to all log groups in the account. You can also use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a> to create a data protection policy that applies to just one log group. If a log group has its own data protection policy and the account also has an account-level data protection policy, then the two policies are cumulative. Any sensitive term specified in either policy is masked.</p>',
      successDescription: 'Success',
    })
    .input(PutAccountPolicyRequestSchema)
    .output(PutAccountPolicyResponseSchema),
  postXAmzTargetLogs20140328PutDataProtectionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy',
      description:
        '<p>Creates a data protection policy for the specified log group. A data protection policy can help safeguard sensitive data that\'s ingested by the log group by auditing and masking the sensitive log data.</p> <important> <p>Sensitive data is detected and masked when it is ingested into the log group. When you set a data protection policy, log events ingested into the log group before that time are not masked.</p> </important> <p>By default, when a user views a log event that includes masked data, the sensitive data is replaced by asterisks. A user who has the <code>logs:Unmask</code> permission can use a <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetLogEvents.html">GetLogEvents</a> or <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_FilterLogEvents.html">FilterLogEvents</a> operation with the <code>unmask</code> parameter set to <code>true</code> to view the unmasked log events. Users with the <code>logs:Unmask</code> can also view unmasked data in the CloudWatch Logs console by running a CloudWatch Logs Insights query with the <code>unmask</code> query command.</p> <p>For more information, including a list of types of data that can be audited and masked, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html">Protect sensitive log data with masking</a>.</p> <p>The <code>PutDataProtectionPolicy</code> operation applies to only the specified log group. You can also use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutAccountPolicy.html">PutAccountPolicy</a> to create an account-level data protection policy that applies to all log groups in the account, including both existing log groups and log groups that are created level. If a log group has its own data protection policy and the account also has an account-level data protection policy, then the two policies are cumulative. Any sensitive term specified in either policy is masked.</p>',
      successDescription: 'Success',
    })
    .input(PutDataProtectionPolicyRequestSchema)
    .output(PutDataProtectionPolicyResponseSchema),
  postXAmzTargetLogs20140328PutDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutDestination',
      description:
        '<p>Creates or updates a destination. This operation is used only to create destinations for cross-account subscriptions.</p> <p>A destination encapsulates a physical resource (such as an Amazon Kinesis stream). With a destination, you can subscribe to a real-time stream of log events for a different account, ingested using <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html">PutLogEvents</a>.</p> <p>Through an access policy, a destination controls what is written to it. By default, <code>PutDestination</code> does not set any access policy with the destination, which means a cross-account user cannot call <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutSubscriptionFilter.html">PutSubscriptionFilter</a> against this destination. To enable this, the destination owner must call <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestinationPolicy.html">PutDestinationPolicy</a> after <code>PutDestination</code>.</p> <p>To perform a <code>PutDestination</code> operation, you must also have the <code>iam:PassRole</code> permission.</p>',
      successDescription: 'Success',
    })
    .input(PutDestinationRequestSchema)
    .output(PutDestinationResponseSchema),
  postXAmzTargetLogs20140328PutDestinationPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutDestinationPolicy',
      description:
        'Creates or updates an access policy associated with an existing destination. An access policy is an <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies_overview.html">IAM policy document</a> that is used to authorize claims to register a subscription filter against a given destination.',
      successDescription: 'Success',
    })
    .input(PutDestinationPolicyRequestSchema),
  postXAmzTargetLogs20140328PutLogEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutLogEvents',
      description:
        '<p>Uploads a batch of log events to the specified log stream.</p> <important> <p>The sequence token is now ignored in <code>PutLogEvents</code> actions. <code>PutLogEvents</code> actions are always accepted and never return <code>InvalidSequenceTokenException</code> or <code>DataAlreadyAcceptedException</code> even if the sequence token is not valid. You can use parallel <code>PutLogEvents</code> actions on the same log stream. </p> </important> <p>The batch of events must satisfy the following constraints:</p> <ul> <li> <p>The maximum batch size is 1,048,576 bytes. This size is calculated as the sum of all event messages in UTF-8, plus 26 bytes for each log event.</p> </li> <li> <p>None of the log events in the batch can be more than 2 hours in the future.</p> </li> <li> <p>None of the log events in the batch can be more than 14 days in the past. Also, none of the log events can be from earlier than the retention period of the log group.</p> </li> <li> <p>The log events in the batch must be in chronological order by their timestamp. The timestamp is the time that the event occurred, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. (In Amazon Web Services Tools for PowerShell and the Amazon Web Services SDK for .NET, the timestamp is specified in .NET format: <code>yyyy-mm-ddThh:mm:ss</code>. For example, <code>2017-09-15T13:45:30</code>.) </p> </li> <li> <p>A batch of log events in a single request cannot span more than 24 hours. Otherwise, the operation fails.</p> </li> <li> <p>Each log event can be no larger than 256 KB.</p> </li> <li> <p>The maximum number of log events in a batch is 10,000.</p> </li> <li> <important> <p>The quota of five requests per second per log stream has been removed. Instead, <code>PutLogEvents</code> actions are throttled based on a per-second per-account quota. You can request an increase to the per-second throttling quota by using the Service Quotas service.</p> </important> </li> </ul> <p>If a call to <code>PutLogEvents</code> returns "UnrecognizedClientException" the most likely cause is a non-valid Amazon Web Services access key ID or secret key. </p>',
      successDescription: 'Success',
    })
    .input(PutLogEventsRequestSchema)
    .output(PutLogEventsResponseSchema),
  postXAmzTargetLogs20140328PutMetricFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutMetricFilter',
      description:
        '<p>Creates or updates a metric filter and associates it with the specified log group. With metric filters, you can configure rules to extract metric data from log events ingested through <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html">PutLogEvents</a>.</p> <p>The maximum number of metric filters that can be associated with a log group is 100.</p> <p>When you create a metric filter, you can also optionally assign a unit and dimensions to the metric that is created.</p> <important> <p>Metrics extracted from log events are charged as custom metrics. To prevent unexpected high charges, do not specify high-cardinality fields such as <code>IPAddress</code> or <code>requestID</code> as dimensions. Each different value found for a dimension is treated as a separate metric and accrues charges as a separate custom metric. </p> <p>CloudWatch Logs disables a metric filter if it generates 1,000 different name/value pairs for your specified dimensions within a certain amount of time. This helps to prevent accidental high charges.</p> <p>You can also set up a billing alarm to alert you if your charges are higher than expected. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/monitor_estimated_charges_with_cloudwatch.html"> Creating a Billing Alarm to Monitor Your Estimated Amazon Web Services Charges</a>. </p> </important>',
      successDescription: 'Success',
    })
    .input(PutMetricFilterRequestSchema),
  postXAmzTargetLogs20140328PutQueryDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutQueryDefinition',
      description:
        '<p>Creates or updates a query definition for CloudWatch Logs Insights. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html">Analyzing Log Data with CloudWatch Logs Insights</a>.</p> <p>To update a query definition, specify its <code>queryDefinitionId</code> in your request. The values of <code>name</code>, <code>queryString</code>, and <code>logGroupNames</code> are changed to the values that you specify in your update operation. No current values are retained from the current query definition. For example, imagine updating a current query definition that includes log groups. If you don\'t specify the <code>logGroupNames</code> parameter in your update operation, the query definition changes to contain no log groups.</p> <p>You must have the <code>logs:PutQueryDefinition</code> permission to be able to perform this operation.</p>',
      successDescription: 'Success',
    })
    .input(PutQueryDefinitionRequestSchema)
    .output(PutQueryDefinitionResponseSchema),
  postXAmzTargetLogs20140328PutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutResourcePolicy',
      description:
        'Creates or updates a resource policy allowing other Amazon Web Services services to put log events to this account, such as Amazon Route 53. An account can have up to 10 resource policies per Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema),
  postXAmzTargetLogs20140328PutRetentionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutRetentionPolicy',
      description:
        '<p>Sets the retention of the specified log group. With a retention policy, you can configure the number of days for which to retain log events in the specified log group.</p> <note> <p>CloudWatch Logs doesn’t immediately delete log events when they reach their retention setting. It typically takes up to 72 hours after that before log events are deleted, but in rare situations might take longer.</p> <p>To illustrate, imagine that you change a log group to have a longer retention setting when it contains log events that are past the expiration date, but haven’t been deleted. Those log events will take up to 72 hours to be deleted after the new retention date is reached. To make sure that log data is deleted permanently, keep a log group at its lower retention setting until 72 hours after the previous retention period ends. Alternatively, wait to change the retention setting until you confirm that the earlier log events are deleted. </p> </note>',
      successDescription: 'Success',
    })
    .input(PutRetentionPolicyRequestSchema),
  postXAmzTargetLogs20140328PutSubscriptionFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.PutSubscriptionFilter',
      description:
        '<p>Creates or updates a subscription filter and associates it with the specified log group. With subscription filters, you can subscribe to a real-time stream of log events ingested through <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html">PutLogEvents</a> and have them delivered to a specific destination. When log events are sent to the receiving service, they are Base64 encoded and compressed with the GZIP format.</p> <p>The following destinations are supported for subscription filters:</p> <ul> <li> <p>An Amazon Kinesis data stream belonging to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>A logical destination created with <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestination.html">PutDestination</a> that belongs to a different account, for cross-account delivery. We currently support Kinesis Data Streams and Kinesis Data Firehose as logical destinations.</p> </li> <li> <p>An Amazon Kinesis Data Firehose delivery stream that belongs to the same account as the subscription filter, for same-account delivery.</p> </li> <li> <p>An Lambda function that belongs to the same account as the subscription filter, for same-account delivery.</p> </li> </ul> <p>Each log group can have up to two subscription filters associated with it. If you are updating an existing filter, you must specify the correct name in <code>filterName</code>. </p> <p>To perform a <code>PutSubscriptionFilter</code> operation for any destination except a Lambda function, you must also have the <code>iam:PassRole</code> permission.</p>',
      successDescription: 'Success',
    })
    .input(PutSubscriptionFilterRequestSchema),
  postXAmzTargetLogs20140328StartQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.StartQuery',
      description:
        '<p>Schedules a query of a log group using CloudWatch Logs Insights. You specify the log group and time range to query and the query string to use.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html">CloudWatch Logs Insights Query Syntax</a>.</p> <p>After you run a query using <code>StartQuery</code>, the query results are stored by CloudWatch Logs. You can use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_GetQueryResults.html">GetQueryResults</a> to retrieve the results of a query, using the <code>queryId</code> that <code>StartQuery</code> returns. </p> <p>If you have associated a KMS key with the query results in this account, then <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_StartQuery.html">StartQuery</a> uses that key to encrypt the results when it stores them. If no key is associated with query results, the query results are encrypted with the default CloudWatch Logs encryption method.</p> <p>Queries time out after 60 minutes of runtime. If your queries are timing out, reduce the time range being searched or partition your query into a number of queries.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account to start a query in a linked source account. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>. For a cross-account <code>StartQuery</code> operation, the query definition must be defined in the monitoring account.</p> <p>You can have up to 30 concurrent CloudWatch Logs insights queries, including queries that have been added to dashboards. </p>',
      successDescription: 'Success',
    })
    .input(StartQueryRequestSchema)
    .output(StartQueryResponseSchema),
  postXAmzTargetLogs20140328StopQuery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.StopQuery',
      description:
        'Stops a CloudWatch Logs Insights query that is in progress. If the query has already ended, the operation returns an error indicating that the specified query is not running.',
      successDescription: 'Success',
    })
    .input(StopQueryRequestSchema)
    .output(StopQueryResponseSchema),
  postXAmzTargetLogs20140328TagLogGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.TagLogGroup',
      description:
        '<important> <p>The TagLogGroup operation is on the path to deprecation. We recommend that you use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_TagResource.html">TagResource</a> instead.</p> </important> <p>Adds or updates the specified tags for the specified log group.</p> <p>To list the tags for a log group, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_ListTagsForResource.html">ListTagsForResource</a>. To remove tags, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html#log-group-tagging">Tag Log Groups in Amazon CloudWatch Logs</a> in the <i>Amazon CloudWatch Logs User Guide</i>.</p> <p>CloudWatch Logs doesn’t support IAM policies that prevent users from assigning specified tags to log groups using the <code>aws:Resource/<i>key-name</i> </code> or <code>aws:TagKeys</code> condition keys. For more information about using tags to control access, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(TagLogGroupRequestSchema),
  postXAmzTargetLogs20140328TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.TagResource',
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified CloudWatch Logs resource. Currently, the only CloudWatch Logs resources that can be tagged are log groups and destinations. </p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.</p> <p>Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters.</p> <p>You can use the <code>TagResource</code> action with a resource that already has tags. If you specify a new tag key for the alarm, this tag is appended to the list of tags associated with the alarm. If you specify a tag key that is already associated with the alarm, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a CloudWatch Logs resource.</p>",
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema),
  postXAmzTargetLogs20140328TestMetricFilter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.TestMetricFilter',
      description:
        'Tests the filter pattern of a metric filter against a sample of log event messages. You can use this operation to validate the correctness of a metric filter pattern.',
      successDescription: 'Success',
    })
    .input(TestMetricFilterRequestSchema)
    .output(TestMetricFilterResponseSchema),
  postXAmzTargetLogs20140328UntagLogGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.UntagLogGroup',
      description:
        '<important> <p>The UntagLogGroup operation is on the path to deprecation. We recommend that you use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_UntagResource.html">UntagResource</a> instead.</p> </important> <p>Removes the specified tags from the specified log group.</p> <p>To list the tags for a log group, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_ListTagsForResource.html">ListTagsForResource</a>. To add tags, use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_TagResource.html">TagResource</a>.</p> <p>CloudWatch Logs doesn’t support IAM policies that prevent users from assigning specified tags to log groups using the <code>aws:Resource/<i>key-name</i> </code> or <code>aws:TagKeys</code> condition keys. </p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(UntagLogGroupRequestSchema),
  postXAmzTargetLogs20140328UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Logs_20140328.UntagResource',
      description: 'Removes one or more tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema),
}
