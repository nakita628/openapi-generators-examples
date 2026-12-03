import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AttributeNameListSchema,
  BatchExecuteStatementInputSchema,
  BatchExecuteStatementOutputSchema,
  BatchGetItemOutputSchema,
  BatchWriteItemInputSchema,
  BatchWriteItemOutputSchema,
  BooleanObjectSchema,
  ConditionExpressionSchema,
  ConditionalOperatorSchema,
  ConsistentReadSchema,
  CreateBackupInputSchema,
  CreateBackupOutputSchema,
  CreateGlobalTableInputSchema,
  CreateGlobalTableOutputSchema,
  CreateTableInputSchema,
  CreateTableOutputSchema,
  DeleteBackupInputSchema,
  DeleteBackupOutputSchema,
  DeleteItemInputSchema,
  DeleteItemOutputSchema,
  DeleteTableInputSchema,
  DeleteTableOutputSchema,
  DescribeBackupInputSchema,
  DescribeBackupOutputSchema,
  DescribeContinuousBackupsInputSchema,
  DescribeContinuousBackupsOutputSchema,
  DescribeContributorInsightsInputSchema,
  DescribeContributorInsightsOutputSchema,
  DescribeEndpointsRequestSchema,
  DescribeEndpointsResponseSchema,
  DescribeExportInputSchema,
  DescribeExportOutputSchema,
  DescribeGlobalTableInputSchema,
  DescribeGlobalTableOutputSchema,
  DescribeGlobalTableSettingsInputSchema,
  DescribeGlobalTableSettingsOutputSchema,
  DescribeImportInputSchema,
  DescribeImportOutputSchema,
  DescribeKinesisStreamingDestinationInputSchema,
  DescribeKinesisStreamingDestinationOutputSchema,
  DescribeLimitsInputSchema,
  DescribeLimitsOutputSchema,
  DescribeTableInputSchema,
  DescribeTableOutputSchema,
  DescribeTableReplicaAutoScalingInputSchema,
  DescribeTableReplicaAutoScalingOutputSchema,
  DescribeTimeToLiveInputSchema,
  DescribeTimeToLiveOutputSchema,
  ExecuteStatementInputSchema,
  ExecuteStatementOutputSchema,
  ExecuteTransactionInputSchema,
  ExecuteTransactionOutputSchema,
  ExportTableToPointInTimeInputSchema,
  ExportTableToPointInTimeOutputSchema,
  ExpressionAttributeNameMapSchema,
  ExpressionAttributeValueMapSchema,
  FilterConditionMapSchema,
  GetItemInputSchema,
  GetItemOutputSchema,
  ImportTableInputSchema,
  ImportTableOutputSchema,
  IndexNameSchema,
  KeyConditionsSchema,
  KeyExpressionSchema,
  KinesisStreamingDestinationInputSchema,
  KinesisStreamingDestinationOutputSchema,
  ListBackupsInputSchema,
  ListBackupsOutputSchema,
  ListContributorInsightsOutputSchema,
  ListExportsOutputSchema,
  ListGlobalTablesInputSchema,
  ListGlobalTablesOutputSchema,
  ListImportsOutputSchema,
  ListTablesOutputSchema,
  ListTagsOfResourceInputSchema,
  ListTagsOfResourceOutputSchema,
  ProjectionExpressionSchema,
  PutItemInputSchema,
  PutItemOutputSchema,
  QueryOutputSchema,
  RestoreTableFromBackupInputSchema,
  RestoreTableFromBackupOutputSchema,
  RestoreTableToPointInTimeInputSchema,
  RestoreTableToPointInTimeOutputSchema,
  ReturnConsumedCapacitySchema,
  ScanOutputSchema,
  ScanSegmentSchema,
  ScanTotalSegmentsSchema,
  SelectSchema,
  TableArnSchema,
  TableNameSchema,
  TagResourceInputSchema,
  TransactGetItemsInputSchema,
  TransactGetItemsOutputSchema,
  TransactWriteItemsInputSchema,
  TransactWriteItemsOutputSchema,
  UntagResourceInputSchema,
  UpdateContinuousBackupsInputSchema,
  UpdateContinuousBackupsOutputSchema,
  UpdateContributorInsightsInputSchema,
  UpdateContributorInsightsOutputSchema,
  UpdateGlobalTableInputSchema,
  UpdateGlobalTableOutputSchema,
  UpdateGlobalTableSettingsInputSchema,
  UpdateGlobalTableSettingsOutputSchema,
  UpdateItemInputSchema,
  UpdateItemOutputSchema,
  UpdateTableInputSchema,
  UpdateTableOutputSchema,
  UpdateTableReplicaAutoScalingInputSchema,
  UpdateTableReplicaAutoScalingOutputSchema,
  UpdateTimeToLiveInputSchema,
  UpdateTimeToLiveOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetDynamoDB20120810BatchExecuteStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement',
      description:
        '<p>This operation allows you to perform batch reads or writes on data stored in DynamoDB, using PartiQL. Each read statement in a <code>BatchExecuteStatement</code> must specify an equality condition on all key attributes. This enforces that each <code>SELECT</code> statement in a batch returns at most a single item.</p> <note> <p>The entire batch must consist of either read statements or write statements, you cannot mix both in one batch.</p> </note> <important> <p>A HTTP 200 response does not mean that all statements in the BatchExecuteStatement succeeded. Error details for individual statements can be found under the <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchStatementResponse.html#DDB-Type-BatchStatementResponse-Error">Error</a> field of the <code>BatchStatementResponse</code> for each statement.</p> </important>',
      successDescription: 'Success',
    })
    .input(BatchExecuteStatementInputSchema)
    .output(BatchExecuteStatementOutputSchema),
  postXAmzTargetDynamoDB20120810BatchGetItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.BatchGetItem',
      description:
        '<p>The <code>BatchGetItem</code> operation returns the attributes of one or more items from one or more tables. You identify requested items by primary key.</p> <p>A single operation can retrieve up to 16 MB of data, which can contain as many as 100 items. <code>BatchGetItem</code> returns a partial result if the response size limit is exceeded, the table\'s provisioned throughput is exceeded, more than 1MB per partition is requested, or an internal processing failure occurs. If a partial result is returned, the operation returns a value for <code>UnprocessedKeys</code>. You can use this value to retry the operation starting with the next item to get.</p> <important> <p>If you request more than 100 items, <code>BatchGetItem</code> returns a <code>ValidationException</code> with the message "Too many items requested for the BatchGetItem call."</p> </important> <p>For example, if you ask to retrieve 100 items, but each individual item is 300 KB in size, the system returns 52 items (so as not to exceed the 16 MB limit). It also returns an appropriate <code>UnprocessedKeys</code> value so you can get the next page of results. If desired, your application can include its own logic to assemble the pages of results into one dataset.</p> <p>If <i>none</i> of the items can be processed due to insufficient provisioned throughput on all of the tables in the request, then <code>BatchGetItem</code> returns a <code>ProvisionedThroughputExceededException</code>. If <i>at least one</i> of the items is successfully processed, then <code>BatchGetItem</code> completes successfully, while returning the keys of the unread items in <code>UnprocessedKeys</code>.</p> <important> <p>If DynamoDB returns any unprocessed items, you should retry the batch operation on those items. However, <i>we strongly recommend that you use an exponential backoff algorithm</i>. If you retry the batch operation immediately, the underlying read or write requests can still fail due to throttling on the individual tables. If you delay the batch operation using exponential backoff, the individual requests in the batch are much more likely to succeed.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ErrorHandling.html#BatchOperations">Batch Operations and Error Handling</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </important> <p>By default, <code>BatchGetItem</code> performs eventually consistent reads on every table in the request. If you want strongly consistent reads instead, you can set <code>ConsistentRead</code> to <code>true</code> for any or all tables.</p> <p>In order to minimize response latency, <code>BatchGetItem</code> may retrieve items in parallel.</p> <p>When designing your application, keep in mind that DynamoDB does not return items in any particular order. To help parse the response by item, include the primary key values for the items in your request in the <code>ProjectionExpression</code> parameter.</p> <p>If a requested item does not exist, it is not returned in the result. Requests for nonexistent items consume the minimum read capacity units according to the type of read. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html#CapacityUnitCalculations">Working with Tables</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        RequestItems: z.string().exactOptional(),
        ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
      }),
    )
    .output(BatchGetItemOutputSchema),
  postXAmzTargetDynamoDB20120810BatchWriteItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.BatchWriteItem',
      description:
        "<p>The <code>BatchWriteItem</code> operation puts or deletes multiple items in one or more tables. A single call to <code>BatchWriteItem</code> can transmit up to 16MB of data over the network, consisting of up to 25 item put or delete operations. While individual items can be up to 400 KB once stored, it's important to note that an item's representation might be greater than 400KB while being sent in DynamoDB's JSON format for the API call. For more details on this distinction, see <a href=\"https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html\">Naming Rules and Data Types</a>.</p> <note> <p> <code>BatchWriteItem</code> cannot update items. If you perform a <code>BatchWriteItem</code> operation on an existing item, that item's values will be overwritten by the operation and it will appear like it was updated. To update items, we recommend you use the <code>UpdateItem</code> action.</p> </note> <p>The individual <code>PutItem</code> and <code>DeleteItem</code> operations specified in <code>BatchWriteItem</code> are atomic; however <code>BatchWriteItem</code> as a whole is not. If any requested operations fail because the table's provisioned throughput is exceeded or an internal processing failure occurs, the failed operations are returned in the <code>UnprocessedItems</code> response parameter. You can investigate and optionally resend the requests. Typically, you would call <code>BatchWriteItem</code> in a loop. Each iteration would check for unprocessed items and submit a new <code>BatchWriteItem</code> request with those unprocessed items until all items have been processed.</p> <p>If <i>none</i> of the items can be processed due to insufficient provisioned throughput on all of the tables in the request, then <code>BatchWriteItem</code> returns a <code>ProvisionedThroughputExceededException</code>.</p> <important> <p>If DynamoDB returns any unprocessed items, you should retry the batch operation on those items. However, <i>we strongly recommend that you use an exponential backoff algorithm</i>. If you retry the batch operation immediately, the underlying read or write requests can still fail due to throttling on the individual tables. If you delay the batch operation using exponential backoff, the individual requests in the batch are much more likely to succeed.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ErrorHandling.html#Programming.Errors.BatchOperations\">Batch Operations and Error Handling</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> </important> <p>With <code>BatchWriteItem</code>, you can efficiently write or delete large amounts of data, such as from Amazon EMR, or copy data from another database into DynamoDB. In order to improve performance with these large-scale operations, <code>BatchWriteItem</code> does not behave in the same way as individual <code>PutItem</code> and <code>DeleteItem</code> calls would. For example, you cannot specify conditions on individual put and delete requests, and <code>BatchWriteItem</code> does not return deleted items in the response.</p> <p>If you use a programming language that supports concurrency, you can use threads to write items in parallel. Your application must include the necessary logic to manage the threads. With languages that don't support threading, you must update or delete the specified items one at a time. In both situations, <code>BatchWriteItem</code> performs the specified put and delete operations in parallel, giving you the power of the thread pool approach without having to introduce complexity into your application.</p> <p>Parallel processing reduces latency, but each specified put and delete request consumes the same number of write capacity units whether it is processed in parallel or not. Delete operations on nonexistent items consume one write capacity unit.</p> <p>If one or more of the following is true, DynamoDB rejects the entire batch write operation:</p> <ul> <li> <p>One or more tables specified in the <code>BatchWriteItem</code> request does not exist.</p> </li> <li> <p>Primary key attributes specified on an item in the request do not match those in the corresponding table's primary key schema.</p> </li> <li> <p>You try to perform multiple operations on the same item in the same <code>BatchWriteItem</code> request. For example, you cannot put and delete the same item in the same <code>BatchWriteItem</code> request. </p> </li> <li> <p> Your request contains at least two items with identical hash and range keys (which essentially is two put operations). </p> </li> <li> <p>There are more than 25 requests in the batch.</p> </li> <li> <p>Any individual item in a batch exceeds 400 KB.</p> </li> <li> <p>The total request size exceeds 16 MB.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(BatchWriteItemInputSchema)
    .output(BatchWriteItemOutputSchema),
  postXAmzTargetDynamoDB20120810CreateBackup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.CreateBackup',
      description:
        '<p>Creates a backup for an existing table.</p> <p> Each time you create an on-demand backup, the entire table data is backed up. There is no limit to the number of on-demand backups that can be taken. </p> <p> When you create an on-demand backup, a time marker of the request is cataloged, and the backup is created asynchronously, by applying all changes until the time of the request to the last full table snapshot. Backup requests are processed instantaneously and become available for restore within minutes. </p> <p>You can call <code>CreateBackup</code> at a maximum rate of 50 times per second.</p> <p>All backups in DynamoDB work without consuming any provisioned throughput on the table.</p> <p> If you submit a backup request on 2018-12-14 at 14:25:00, the backup is guaranteed to contain all data committed to the table up to 14:24:00, and data committed after 14:26:00 will not be. The backup might contain data modifications made between 14:24:00 and 14:26:00. On-demand backup does not support causal consistency. </p> <p> Along with data, the following are also included on the backups: </p> <ul> <li> <p>Global secondary indexes (GSIs)</p> </li> <li> <p>Local secondary indexes (LSIs)</p> </li> <li> <p>Streams</p> </li> <li> <p>Provisioned read and write capacity</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CreateBackupInputSchema)
    .output(CreateBackupOutputSchema),
  postXAmzTargetDynamoDB20120810CreateGlobalTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.CreateGlobalTable',
      description:
        '<p>Creates a global table from an existing table. A global table creates a replication relationship between two or more DynamoDB tables with the same table name in the provided Regions. </p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important> <p>If you want to add a new replica table to a global table, each of the following conditions must be true:</p> <ul> <li> <p>The table must have the same primary key as all of the other replicas.</p> </li> <li> <p>The table must have the same name as all of the other replicas.</p> </li> <li> <p>The table must have DynamoDB Streams enabled, with the stream containing both the new and the old images of the item.</p> </li> <li> <p>None of the replica tables in the global table can contain any data.</p> </li> </ul> <p> If global secondary indexes are specified, then the following conditions must also be met: </p> <ul> <li> <p> The global secondary indexes must have the same name. </p> </li> <li> <p> The global secondary indexes must have the same hash key and sort key (if present). </p> </li> </ul> <p> If local secondary indexes are specified, then the following conditions must also be met: </p> <ul> <li> <p> The local secondary indexes must have the same name. </p> </li> <li> <p> The local secondary indexes must have the same hash key and sort key (if present). </p> </li> </ul> <important> <p> Write capacity settings should be set consistently across your replica tables and secondary indexes. DynamoDB strongly recommends enabling auto scaling to manage the write capacity settings for all of your global tables replicas and indexes. </p> <p> If you prefer to manage write capacity settings manually, you should provision equal replicated write capacity units to your replica tables. You should also provision equal replicated write capacity units to matching secondary indexes across your global table. </p> </important>',
      successDescription: 'Success',
    })
    .input(CreateGlobalTableInputSchema)
    .output(CreateGlobalTableOutputSchema),
  postXAmzTargetDynamoDB20120810CreateTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.CreateTable',
      description:
        '<p>The <code>CreateTable</code> operation adds a new table to your account. In an Amazon Web Services account, table names must be unique within each Region. That is, you can have two tables with same name if you create the tables in different Regions.</p> <p> <code>CreateTable</code> is an asynchronous operation. Upon receiving a <code>CreateTable</code> request, DynamoDB immediately returns a response with a <code>TableStatus</code> of <code>CREATING</code>. After the table is created, DynamoDB sets the <code>TableStatus</code> to <code>ACTIVE</code>. You can perform read and write operations only on an <code>ACTIVE</code> table. </p> <p>You can optionally define secondary indexes on the new table, as part of the <code>CreateTable</code> operation. If you want to create multiple tables with secondary indexes on them, you must create the tables sequentially. Only one table with secondary indexes can be in the <code>CREATING</code> state at any given time.</p> <p>You can use the <code>DescribeTable</code> action to check the table status.</p>',
      successDescription: 'Success',
    })
    .input(CreateTableInputSchema)
    .output(CreateTableOutputSchema),
  postXAmzTargetDynamoDB20120810DeleteBackup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
      description:
        '<p>Deletes an existing backup of a table.</p> <p>You can call <code>DeleteBackup</code> at a maximum rate of 10 times per second.</p>',
      successDescription: 'Success',
    })
    .input(DeleteBackupInputSchema)
    .output(DeleteBackupOutputSchema),
  postXAmzTargetDynamoDB20120810DeleteItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DeleteItem',
      description:
        "<p>Deletes a single item in a table by primary key. You can perform a conditional delete operation that deletes the item if it exists, or if it has an expected attribute value.</p> <p>In addition to deleting an item, you can also return the item's attribute values in the same operation, using the <code>ReturnValues</code> parameter.</p> <p>Unless you specify conditions, the <code>DeleteItem</code> is an idempotent operation; running it multiple times on the same item or attribute does <i>not</i> result in an error response.</p> <p>Conditional deletes are useful for deleting items only if specific conditions are met. If those conditions are met, DynamoDB performs the delete. Otherwise, the item is not deleted.</p>",
      successDescription: 'Success',
    })
    .input(DeleteItemInputSchema)
    .output(DeleteItemOutputSchema),
  postXAmzTargetDynamoDB20120810DeleteTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DeleteTable',
      description:
        '<p>The <code>DeleteTable</code> operation deletes a table and all of its items. After a <code>DeleteTable</code> request, the specified table is in the <code>DELETING</code> state until DynamoDB completes the deletion. If the table is in the <code>ACTIVE</code> state, you can delete it. If a table is in <code>CREATING</code> or <code>UPDATING</code> states, then DynamoDB returns a <code>ResourceInUseException</code>. If the specified table does not exist, DynamoDB returns a <code>ResourceNotFoundException</code>. If table is already in the <code>DELETING</code> state, no error is returned. </p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </important> <note> <p>DynamoDB might continue to accept data read and write operations, such as <code>GetItem</code> and <code>PutItem</code>, on a table in the <code>DELETING</code> state until the table deletion is complete.</p> </note> <p>When you delete a table, any indexes on that table are also deleted.</p> <p>If you have DynamoDB Streams enabled on the table, then the corresponding stream on that table goes into the <code>DISABLED</code> state, and the stream is automatically deleted after 24 hours.</p> <p>Use the <code>DescribeTable</code> action to check the status of the table. </p>',
      successDescription: 'Success',
    })
    .input(DeleteTableInputSchema)
    .output(DeleteTableOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeBackup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
      description:
        '<p>Describes an existing backup of a table.</p> <p>You can call <code>DescribeBackup</code> at a maximum rate of 10 times per second.</p>',
      successDescription: 'Success',
    })
    .input(DescribeBackupInputSchema)
    .output(DescribeBackupOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeContinuousBackups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
      description:
        '<p>Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> After continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p> <p>You can call <code>DescribeContinuousBackups</code> at a maximum rate of 10 times per second.</p>',
      successDescription: 'Success',
    })
    .input(DescribeContinuousBackupsInputSchema)
    .output(DescribeContinuousBackupsOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeContributorInsights: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights',
      description:
        'Returns information about contributor insights for a given table or global secondary index.',
      successDescription: 'Success',
    })
    .input(DescribeContributorInsightsInputSchema)
    .output(DescribeContributorInsightsOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeEndpoints',
      description:
        'Returns the regional endpoint information. For more information on policy permissions, please see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/inter-network-traffic-privacy.html#inter-network-traffic-DescribeEndpoints">Internetwork traffic privacy</a>.',
      successDescription: 'Success',
    })
    .input(DescribeEndpointsRequestSchema)
    .output(DescribeEndpointsResponseSchema),
  postXAmzTargetDynamoDB20120810DescribeExport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeExport',
      description: 'Describes an existing table export.',
      successDescription: 'Success',
    })
    .input(DescribeExportInputSchema)
    .output(DescribeExportOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeGlobalTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable',
      description:
        '<p>Returns information about the specified global table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
      successDescription: 'Success',
    })
    .input(DescribeGlobalTableInputSchema)
    .output(DescribeGlobalTableOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeGlobalTableSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings',
      description:
        '<p>Describes Region-specific settings for a global table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
      successDescription: 'Success',
    })
    .input(DescribeGlobalTableSettingsInputSchema)
    .output(DescribeGlobalTableSettingsOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeImport: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeImport',
      description: ' Represents the properties of the import. ',
      successDescription: 'Success',
    })
    .input(DescribeImportInputSchema)
    .output(DescribeImportOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
      description: 'Returns information about the status of Kinesis streaming.',
      successDescription: 'Success',
    })
    .input(DescribeKinesisStreamingDestinationInputSchema)
    .output(DescribeKinesisStreamingDestinationOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeLimits: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeLimits',
      description:
        '<p>Returns the current provisioned-capacity quotas for your Amazon Web Services account in a Region, both for the Region as a whole and for any one DynamoDB table that you create there.</p> <p>When you establish an Amazon Web Services account, the account has initial quotas on the maximum read capacity units and write capacity units that you can provision across all of your DynamoDB tables in a given Region. Also, there are per-table quotas that apply when you create a table there. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html">Service, Account, and Table Quotas</a> page in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>Although you can increase these quotas by filing a case at <a href="https://console.aws.amazon.com/support/home#/">Amazon Web Services Support Center</a>, obtaining the increase is not instantaneous. The <code>DescribeLimits</code> action lets you write code to compare the capacity you are currently using to those quotas imposed by your account so that you have enough time to apply for an increase before you hit a quota.</p> <p>For example, you could use one of the Amazon Web Services SDKs to do the following:</p> <ol> <li> <p>Call <code>DescribeLimits</code> for a particular Region to obtain your current account quotas on provisioned capacity there.</p> </li> <li> <p>Create a variable to hold the aggregate read capacity units provisioned for all your tables in that Region, and one to hold the aggregate write capacity units. Zero them both.</p> </li> <li> <p>Call <code>ListTables</code> to obtain a list of all your DynamoDB tables.</p> </li> <li> <p>For each table name listed by <code>ListTables</code>, do the following:</p> <ul> <li> <p>Call <code>DescribeTable</code> with the table name.</p> </li> <li> <p>Use the data returned by <code>DescribeTable</code> to add the read capacity units and write capacity units provisioned for the table itself to your variables.</p> </li> <li> <p>If the table has one or more global secondary indexes (GSIs), loop over these GSIs and add their provisioned capacity values to your variables as well.</p> </li> </ul> </li> <li> <p>Report the account quotas for that Region returned by <code>DescribeLimits</code>, along with the total current provisioned capacity levels you have calculated.</p> </li> </ol> <p>This will let you see whether you are getting close to your account-level quotas.</p> <p>The per-table quotas apply only when you are creating a new table. They restrict the sum of the provisioned capacity of the new table itself and all its global secondary indexes.</p> <p>For existing tables and their GSIs, DynamoDB doesn\'t let you increase provisioned capacity extremely rapidly, but the only quota that applies is that the aggregate provisioned capacity over all your tables and GSIs cannot exceed either of the per-account quotas.</p> <note> <p> <code>DescribeLimits</code> should only be called periodically. You can expect throttling errors if you call it more than once in a minute.</p> </note> <p>The <code>DescribeLimits</code> Request element has no content.</p>',
      successDescription: 'Success',
    })
    .input(DescribeLimitsInputSchema)
    .output(DescribeLimitsOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeTable',
      description:
        '<p>Returns information about the table, including the current status of the table, when it was created, the primary key schema, and any indexes on the table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </important> <note> <p>If you issue a <code>DescribeTable</code> request immediately after a <code>CreateTable</code> request, DynamoDB might return a <code>ResourceNotFoundException</code>. This is because <code>DescribeTable</code> uses an eventually consistent query, and the metadata for your table might not be available at that moment. Wait for a few seconds, and then try the <code>DescribeTable</code> request again.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeTableInputSchema)
    .output(DescribeTableOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScaling: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
      description:
        '<p>Describes auto scaling settings across replicas of the global table at once.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables.</p> </important>',
      successDescription: 'Success',
    })
    .input(DescribeTableReplicaAutoScalingInputSchema)
    .output(DescribeTableReplicaAutoScalingOutputSchema),
  postXAmzTargetDynamoDB20120810DescribeTimeToLive: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
      description: 'Gives a description of the Time to Live (TTL) status on the specified table. ',
      successDescription: 'Success',
    })
    .input(DescribeTimeToLiveInputSchema)
    .output(DescribeTimeToLiveOutputSchema),
  postXAmzTargetDynamoDB20120810DisableKinesisStreamingDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
      description:
        'Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources.',
      successDescription: 'Success',
    })
    .input(KinesisStreamingDestinationInputSchema)
    .output(KinesisStreamingDestinationOutputSchema),
  postXAmzTargetDynamoDB20120810EnableKinesisStreamingDestination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination',
      description:
        "Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE.",
      successDescription: 'Success',
    })
    .input(KinesisStreamingDestinationInputSchema)
    .output(KinesisStreamingDestinationOutputSchema),
  postXAmzTargetDynamoDB20120810ExecuteStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ExecuteStatement',
      description:
        '<p>This operation allows you to perform reads and singleton writes on data stored in DynamoDB, using PartiQL.</p> <p>For PartiQL reads (<code>SELECT</code> statement), if the total number of processed items exceeds the maximum dataset size limit of 1 MB, the read stops and results are returned to the user as a <code>LastEvaluatedKey</code> value to continue the read in a subsequent operation. If the filter criteria in <code>WHERE</code> clause does not match any data, the read will return an empty result set.</p> <p>A single <code>SELECT</code> statement response can return up to the maximum number of items (if using the Limit parameter) or a maximum of 1 MB of data (and then apply any filtering to the results using <code>WHERE</code> clause). If <code>LastEvaluatedKey</code> is present in the response, you need to paginate the result set. If <code>NextToken</code> is present, you need to paginate the result set and include <code>NextToken</code>.</p>',
      successDescription: 'Success',
    })
    .input(ExecuteStatementInputSchema)
    .output(ExecuteStatementOutputSchema),
  postXAmzTargetDynamoDB20120810ExecuteTransaction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction',
      description:
        '<p>This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL.</p> <note> <p>The entire transaction must consist of either read statements or write statements, you cannot mix both in one transaction. The EXISTS function is an exception and can be used to check the condition of specific attributes of the item in a similar manner to <code>ConditionCheck</code> in the <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html#transaction-apis-txwriteitems">TransactWriteItems</a> API.</p> </note>',
      successDescription: 'Success',
    })
    .input(ExecuteTransactionInputSchema)
    .output(ExecuteTransactionOutputSchema),
  postXAmzTargetDynamoDB20120810ExportTableToPointInTime: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
      description:
        'Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window.',
      successDescription: 'Success',
    })
    .input(ExportTableToPointInTimeInputSchema)
    .output(ExportTableToPointInTimeOutputSchema),
  postXAmzTargetDynamoDB20120810GetItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.GetItem',
      description:
        '<p>The <code>GetItem</code> operation returns a set of attributes for the item with the given primary key. If there is no matching item, <code>GetItem</code> does not return any data and there will be no <code>Item</code> element in the response.</p> <p> <code>GetItem</code> provides an eventually consistent read by default. If your application requires a strongly consistent read, set <code>ConsistentRead</code> to <code>true</code>. Although a strongly consistent read might take more time than an eventually consistent read, it always returns the last updated value.</p>',
      successDescription: 'Success',
    })
    .input(GetItemInputSchema)
    .output(GetItemOutputSchema),
  postXAmzTargetDynamoDB20120810ImportTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ImportTable',
      description: ' Imports table data from an S3 bucket. ',
      successDescription: 'Success',
    })
    .input(ImportTableInputSchema)
    .output(ImportTableOutputSchema),
  postXAmzTargetDynamoDB20120810ListBackups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ListBackups',
      description:
        '<p>List backups associated with an Amazon Web Services account. To list backups for a given table, specify <code>TableName</code>. <code>ListBackups</code> returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page.</p> <p>In the request, start time is inclusive, but end time is exclusive. Note that these boundaries are for the time at which the original backup was requested.</p> <p>You can call <code>ListBackups</code> a maximum of five times per second.</p>',
      successDescription: 'Success',
    })
    .input(ListBackupsInputSchema)
    .output(ListBackupsOutputSchema),
  postXAmzTargetDynamoDB20120810ListContributorInsights: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ListContributorInsights',
      description:
        'Returns a list of ContributorInsightsSummary for a table and all its global secondary indexes.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TableName: z
          .intersection(TableNameSchema, z.any().meta({ description: 'The name of the table.' }))
          .exactOptional(),
      }),
    )
    .output(ListContributorInsightsOutputSchema),
  postXAmzTargetDynamoDB20120810ListExports: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ListExports',
      description: 'Lists completed exports within the past 90 days.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TableArn: z
          .intersection(
            TableArnSchema,
            z
              .any()
              .meta({
                description: 'The Amazon Resource Name (ARN) associated with the exported table.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListExportsOutputSchema),
  postXAmzTargetDynamoDB20120810ListGlobalTables: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ListGlobalTables',
      description:
        '<p>Lists all global tables that have a replica in the specified Region.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
      successDescription: 'Success',
    })
    .input(ListGlobalTablesInputSchema)
    .output(ListGlobalTablesOutputSchema),
  postXAmzTargetDynamoDB20120810ListImports: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ListImports',
      description: ' Lists completed imports within the past 90 days. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TableArn: z
          .intersection(
            TableArnSchema,
            z
              .any()
              .meta({
                description:
                  ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImportsOutputSchema),
  postXAmzTargetDynamoDB20120810ListTables: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ListTables',
      description:
        'Returns an array of table names associated with the current account and endpoint. The output from <code>ListTables</code> is paginated, with each page returning a maximum of 100 table names.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        ExclusiveStartTableName: z.string().exactOptional(),
      }),
    )
    .output(ListTablesOutputSchema),
  postXAmzTargetDynamoDB20120810ListTagsOfResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.ListTagsOfResource',
      description:
        '<p>List all tags on an Amazon DynamoDB resource. You can call ListTagsOfResource up to 10 times per second, per account.</p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(ListTagsOfResourceInputSchema)
    .output(ListTagsOfResourceOutputSchema),
  postXAmzTargetDynamoDB20120810PutItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.PutItem',
      description:
        '<p>Creates a new item, or replaces an old item with a new item. If an item that has the same primary key as the new item already exists in the specified table, the new item completely replaces the existing item. You can perform a conditional put operation (add a new item if one with the specified primary key doesn\'t exist), or replace an existing item if it has certain attribute values. You can return the item\'s attribute values in the same operation, using the <code>ReturnValues</code> parameter.</p> <p>When you add an item, the primary key attributes are the only required attributes. </p> <p>Empty String and Binary attribute values are allowed. Attribute values of type String and Binary must have a length greater than zero if the attribute is used as a key attribute for a table or index. Set type attributes cannot be empty. </p> <p>Invalid Requests with empty values will be rejected with a <code>ValidationException</code> exception.</p> <note> <p>To prevent a new item from replacing an existing item, use a conditional expression that contains the <code>attribute_not_exists</code> function with the name of the attribute being used as the partition key for the table. Since every record must contain that attribute, the <code>attribute_not_exists</code> function will only succeed if no matching item exists.</p> </note> <p>For more information about <code>PutItem</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html">Working with Items</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(PutItemInputSchema)
    .output(PutItemOutputSchema),
  postXAmzTargetDynamoDB20120810Query: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.Query',
      description:
        '<p>You must provide the name of the partition key attribute and a single value for that attribute. <code>Query</code> returns all items with that partition key value. Optionally, you can provide a sort key attribute and use a comparison operator to refine the search results.</p> <p>Use the <code>KeyConditionExpression</code> parameter to provide a specific value for the partition key. The <code>Query</code> operation will return all of the items from the table or index with that partition key value. You can optionally narrow the scope of the <code>Query</code> operation by specifying a sort key value and a comparison operator in <code>KeyConditionExpression</code>. To further refine the <code>Query</code> results, you can optionally provide a <code>FilterExpression</code>. A <code>FilterExpression</code> determines which items within the results should be returned to you. All of the other results are discarded. </p> <p> A <code>Query</code> operation always returns a result set. If no matching items are found, the result set will be empty. Queries that do not return results consume the minimum number of read capacity units for that type of read operation. </p> <note> <p> DynamoDB calculates the number of read capacity units consumed based on item size, not on the amount of data that is returned to an application. The number of capacity units consumed will be the same whether you request all of the attributes (the default behavior) or just some of them (using a projection expression). The number will also be the same whether or not you use a <code>FilterExpression</code>. </p> </note> <p> <code>Query</code> results are always sorted by the sort key value. If the data type of the sort key is Number, the results are returned in numeric order; otherwise, the results are returned in order of UTF-8 bytes. By default, the sort order is ascending. To reverse the order, set the <code>ScanIndexForward</code> parameter to false. </p> <p> A single <code>Query</code> operation will read up to the maximum number of items set (if using the <code>Limit</code> parameter) or a maximum of 1 MB of data and then apply any filtering to the results using <code>FilterExpression</code>. If <code>LastEvaluatedKey</code> is present in the response, you will need to paginate the result set. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html#Query.Pagination">Paginating the Results</a> in the <i>Amazon DynamoDB Developer Guide</i>. </p> <p> <code>FilterExpression</code> is applied after a <code>Query</code> finishes, but before the results are returned. A <code>FilterExpression</code> cannot contain partition key or sort key attributes. You need to specify those attributes in the <code>KeyConditionExpression</code>. </p> <note> <p> A <code>Query</code> operation can return an empty result set and a <code>LastEvaluatedKey</code> if all the items read for the page of results are filtered out. </p> </note> <p>You can query a table, a local secondary index, or a global secondary index. For a query on a table or on a local secondary index, you can set the <code>ConsistentRead</code> parameter to <code>true</code> and obtain a strongly consistent result. Global secondary indexes support eventually consistent reads only, so do not specify <code>ConsistentRead</code> when querying a global secondary index.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        ExclusiveStartKey: z.string().exactOptional(),
        TableName: z.intersection(
          TableNameSchema,
          z.any().meta({ description: 'The name of the table containing the requested items.' }),
        ),
        IndexName: z
          .intersection(
            IndexNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of an index to query. This index can be any local secondary index or global secondary index on the table. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName.</code> ',
              }),
          )
          .exactOptional(),
        Select: z
          .intersection(
            SelectSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation will read only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
              }),
          )
          .exactOptional(),
        AttributesToGet: z
          .intersection(
            AttributeNameListSchema,
            z
              .any()
              .meta({
                description:
                  'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        ConsistentRead: z
          .intersection(
            ConsistentReadSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Determines the read consistency model: If set to <code>true</code>, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p> <p>Strongly consistent reads are not supported on global secondary indexes. If you query a global secondary index with <code>ConsistentRead</code> set to <code>true</code>, you will receive a <code>ValidationException</code>.</p>',
              }),
          )
          .exactOptional(),
        KeyConditions: z
          .intersection(
            KeyConditionsSchema,
            z
              .any()
              .meta({
                description:
                  'This is a legacy parameter. Use <code>KeyConditionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.KeyConditions.html">KeyConditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        QueryFilter: z
          .intersection(
            FilterConditionMapSchema,
            z
              .any()
              .meta({
                description:
                  'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.QueryFilter.html">QueryFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        ConditionalOperator: z
          .intersection(
            ConditionalOperatorSchema,
            z
              .any()
              .meta({
                description:
                  'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        ScanIndexForward: z
          .intersection(
            BooleanObjectSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies the order for index traversal: If <code>true</code> (default), the traversal is performed in ascending order; if <code>false</code>, the traversal is performed in descending order. </p> <p>Items with the same partition key value are stored in sorted order by sort key. If the sort key data type is Number, the results are stored in numeric order. For type String, the results are stored in order of UTF-8 bytes. For type Binary, DynamoDB treats each byte of the binary data as unsigned.</p> <p>If <code>ScanIndexForward</code> is <code>true</code>, DynamoDB returns the results in the order in which they are stored (by sort key value). This is the default behavior. If <code>ScanIndexForward</code> is <code>false</code>, DynamoDB reads the results in reverse order by sort key value, and then returns the results to the client.</p>',
              }),
          )
          .exactOptional(),
        ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
        ProjectionExpression: z
          .intersection(
            ProjectionExpressionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that identifies one or more attributes to retrieve from the table. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Accessing Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        FilterExpression: z
          .intersection(
            ConditionExpressionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that contains conditions that DynamoDB applies after the <code>Query</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <p>A <code>FilterExpression</code> does not allow key attributes. You cannot define a filter expression based on a partition key or a sort key.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        KeyConditionExpression: z
          .intersection(
            KeyExpressionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The condition that specifies the key values for items to be retrieved by the <code>Query</code> action.</p> <p>The condition must perform an equality test on a single partition key value.</p> <p>The condition can optionally perform one of several comparison tests on a single sort key value. This allows <code>Query</code> to retrieve one item with a given partition key value and sort key value, or several items that have the same partition key value but different sort key values.</p> <p>The partition key equality test is required, and must be specified in the following format:</p> <p> <code>partitionKeyName</code> <i>=</i> <code>:partitionkeyval</code> </p> <p>If you also want to provide a condition for the sort key, it must be combined using <code>AND</code> with the condition for the sort key. Following is an example, using the <b>=</b> comparison operator for the sort key:</p> <p> <code>partitionKeyName</code> <code>=</code> <code>:partitionkeyval</code> <code>AND</code> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> </p> <p>Valid comparisons for the sort key condition are as follows:</p> <ul> <li> <p> <code>sortKeyName</code> <code>=</code> <code>:sortkeyval</code> - true if the sort key value is equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;</code> <code>:sortkeyval</code> - true if the sort key value is less than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&lt;=</code> <code>:sortkeyval</code> - true if the sort key value is less than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;</code> <code>:sortkeyval</code> - true if the sort key value is greater than <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>&gt;= </code> <code>:sortkeyval</code> - true if the sort key value is greater than or equal to <code>:sortkeyval</code>.</p> </li> <li> <p> <code>sortKeyName</code> <code>BETWEEN</code> <code>:sortkeyval1</code> <code>AND</code> <code>:sortkeyval2</code> - true if the sort key value is greater than or equal to <code>:sortkeyval1</code>, and less than or equal to <code>:sortkeyval2</code>.</p> </li> <li> <p> <code>begins_with (</code> <code>sortKeyName</code>, <code>:sortkeyval</code> <code>)</code> - true if the sort key value begins with a particular operand. (You cannot use this function with a sort key that is of type Number.) Note that the function name <code>begins_with</code> is case-sensitive.</p> </li> </ul> <p>Use the <code>ExpressionAttributeValues</code> parameter to replace tokens such as <code>:partitionval</code> and <code>:sortval</code> with actual values at runtime.</p> <p>You can optionally use the <code>ExpressionAttributeNames</code> parameter to replace the names of the partition key and sort key with placeholder tokens. This option might be necessary if an attribute name conflicts with a DynamoDB reserved word. For example, the following <code>KeyConditionExpression</code> parameter causes an error because <i>Size</i> is a reserved word:</p> <ul> <li> <p> <code>Size = :myval</code> </p> </li> </ul> <p>To work around this, define a placeholder (such a <code>#S</code>) to represent the attribute name <i>Size</i>. <code>KeyConditionExpression</code> then is as follows:</p> <ul> <li> <p> <code>#S = :myval</code> </p> </li> </ul> <p>For a list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>For more information on <code>ExpressionAttributeNames</code> and <code>ExpressionAttributeValues</code>, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ExpressionPlaceholders.html">Using Placeholders for Attribute Names and Values</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        ExpressionAttributeNames: z
          .intersection(
            ExpressionAttributeNameMapSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        ExpressionAttributeValues: z
          .intersection(
            ExpressionAttributeValueMapSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <i>ProductStatus</i> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Specifying Conditions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(QueryOutputSchema),
  postXAmzTargetDynamoDB20120810RestoreTableFromBackup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
      description:
        '<p>Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. </p> <p>You can call <code>RestoreTableFromBackup</code> at a maximum rate of 10 times per second.</p> <p>You must manually set up the following on the restored table:</p> <ul> <li> <p>Auto scaling policies</p> </li> <li> <p>IAM policies</p> </li> <li> <p>Amazon CloudWatch metrics and alarms</p> </li> <li> <p>Tags</p> </li> <li> <p>Stream settings</p> </li> <li> <p>Time to Live (TTL) settings</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(RestoreTableFromBackupInputSchema)
    .output(RestoreTableFromBackupOutputSchema),
  postXAmzTargetDynamoDB20120810RestoreTableToPointInTime: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.RestoreTableToPointInTime',
      description:
        '<p>Restores the specified table to the specified point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. You can restore your table to any point in time during the last 35 days. Any number of users can execute up to 4 concurrent restores (any type of restore) in a given account. </p> <p> When you restore using point in time recovery, DynamoDB restores your table data to the state based on the selected date and time (day:hour:minute:second) to a new table. </p> <p> Along with data, the following are also included on the new restored table using point in time recovery: </p> <ul> <li> <p>Global secondary indexes (GSIs)</p> </li> <li> <p>Local secondary indexes (LSIs)</p> </li> <li> <p>Provisioned read and write capacity</p> </li> <li> <p>Encryption settings</p> <important> <p> All these settings come from the current settings of the source table at the time of restore. </p> </important> </li> </ul> <p>You must manually set up the following on the restored table:</p> <ul> <li> <p>Auto scaling policies</p> </li> <li> <p>IAM policies</p> </li> <li> <p>Amazon CloudWatch metrics and alarms</p> </li> <li> <p>Tags</p> </li> <li> <p>Stream settings</p> </li> <li> <p>Time to Live (TTL) settings</p> </li> <li> <p>Point in time recovery settings</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(RestoreTableToPointInTimeInputSchema)
    .output(RestoreTableToPointInTimeOutputSchema),
  postXAmzTargetDynamoDB20120810Scan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.Scan',
      description:
        '<p>The <code>Scan</code> operation returns one or more items and item attributes by accessing every item in a table or a secondary index. To have DynamoDB return fewer items, you can provide a <code>FilterExpression</code> operation.</p> <p>If the total size of scanned items exceeds the maximum dataset size limit of 1 MB, the scan completes and results are returned to the user. The <code>LastEvaluatedKey</code> value is also returned and the requestor can use the <code>LastEvaluatedKey</code> to continue the scan in a subsequent operation. Each scan response also includes number of items that were scanned (ScannedCount) as part of the request. If using a <code>FilterExpression</code>, a scan result can result in no items meeting the criteria and the <code>Count</code> will result in zero. If you did not use a <code>FilterExpression</code> in the scan request, then <code>Count</code> is the same as <code>ScannedCount</code>.</p> <note> <p> <code>Count</code> and <code>ScannedCount</code> only return the count of items specific to a single scan request and, unless the table is less than 1MB, do not represent the total number of items in the table. </p> </note> <p>A single <code>Scan</code> operation first reads up to the maximum number of items set (if using the <code>Limit</code> parameter) or a maximum of 1 MB of data and then applies any filtering to the results if a <code>FilterExpression</code> is provided. If <code>LastEvaluatedKey</code> is present in the response, pagination is required to complete the full table scan. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html#Scan.Pagination">Paginating the Results</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p> <code>Scan</code> operations proceed sequentially; however, for faster performance on a large table or secondary index, applications can request a parallel <code>Scan</code> operation by providing the <code>Segment</code> and <code>TotalSegments</code> parameters. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html#Scan.ParallelScan">Parallel Scan</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p> <p>By default, a <code>Scan</code> uses eventually consistent reads when accessing the items in a table. Therefore, the results from an eventually consistent <code>Scan</code> may not include the latest item changes at the time the scan iterates through each item in the table. If you require a strongly consistent read of each item as the scan iterates through the items in the table, you can set the <code>ConsistentRead</code> parameter to true. Strong consistency only relates to the consistency of the read at the item level.</p> <note> <p> DynamoDB does not provide snapshot isolation for a scan operation when the <code>ConsistentRead</code> parameter is set to true. Thus, a DynamoDB scan operation does not guarantee that all reads in a scan see a consistent snapshot of the table when the scan operation was requested. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        ExclusiveStartKey: z.string().exactOptional(),
        TableName: z.intersection(
          TableNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the table containing the requested items; or, if you provide <code>IndexName</code>, the name of the table to which that index belongs.',
            }),
        ),
        IndexName: z
          .intersection(
            IndexNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of a secondary index to scan. This index can be any local secondary index or global secondary index. Note that if you use the <code>IndexName</code> parameter, you must also provide <code>TableName</code>.',
              }),
          )
          .exactOptional(),
        AttributesToGet: z
          .intersection(
            AttributeNameListSchema,
            z
              .any()
              .meta({
                description:
                  'This is a legacy parameter. Use <code>ProjectionExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.AttributesToGet.html">AttributesToGet</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        Select: z
          .intersection(
            SelectSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The attributes to be returned in the result. You can retrieve all item attributes, specific item attributes, the count of matching items, or in the case of an index, some or all of the attributes projected into the index.</p> <ul> <li> <p> <code>ALL_ATTRIBUTES</code> - Returns all of the item attributes from the specified table or index. If you query a local secondary index, then for each matching item in the index, DynamoDB fetches the entire item from the parent table. If the index is configured to project all item attributes, then all of the data can be obtained from the local secondary index, and no fetching is required.</p> </li> <li> <p> <code>ALL_PROJECTED_ATTRIBUTES</code> - Allowed only when querying an index. Retrieves all attributes that have been projected into the index. If the index is configured to project all attributes, this return value is equivalent to specifying <code>ALL_ATTRIBUTES</code>.</p> </li> <li> <p> <code>COUNT</code> - Returns the number of matching items, rather than the matching items themselves. Note that this uses the same quantity of read capacity units as getting the items, and is subject to the same item size calculations.</p> </li> <li> <p> <code>SPECIFIC_ATTRIBUTES</code> - Returns only the attributes listed in <code>ProjectionExpression</code>. This return value is equivalent to specifying <code>ProjectionExpression</code> without specifying any value for <code>Select</code>.</p> <p>If you query or scan a local secondary index and request only attributes that are projected into that index, the operation reads only the index and not the table. If any of the requested attributes are not projected into the local secondary index, DynamoDB fetches each of these attributes from the parent table. This extra fetching incurs additional throughput cost and latency.</p> <p>If you query or scan a global secondary index, you can only request attributes that are projected into the index. Global secondary index queries cannot fetch attributes from the parent table.</p> </li> </ul> <p>If neither <code>Select</code> nor <code>ProjectionExpression</code> are specified, DynamoDB defaults to <code>ALL_ATTRIBUTES</code> when accessing a table, and <code>ALL_PROJECTED_ATTRIBUTES</code> when accessing an index. You cannot use both <code>Select</code> and <code>ProjectionExpression</code> together in a single request, unless the value for <code>Select</code> is <code>SPECIFIC_ATTRIBUTES</code>. (This usage is equivalent to specifying <code>ProjectionExpression</code> without any value for <code>Select</code>.)</p> <note> <p>If you use the <code>ProjectionExpression</code> parameter, then the value for <code>Select</code> can only be <code>SPECIFIC_ATTRIBUTES</code>. Any other value for <code>Select</code> will return an error.</p> </note>',
              }),
          )
          .exactOptional(),
        ScanFilter: z
          .intersection(
            FilterConditionMapSchema,
            z
              .any()
              .meta({
                description:
                  'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ScanFilter.html">ScanFilter</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        ConditionalOperator: z
          .intersection(
            ConditionalOperatorSchema,
            z
              .any()
              .meta({
                description:
                  'This is a legacy parameter. Use <code>FilterExpression</code> instead. For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LegacyConditionalParameters.ConditionalOperator.html">ConditionalOperator</a> in the <i>Amazon DynamoDB Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        ReturnConsumedCapacity: ReturnConsumedCapacitySchema.exactOptional(),
        TotalSegments: z
          .intersection(
            ScanTotalSegmentsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>For a parallel <code>Scan</code> request, <code>TotalSegments</code> represents the total number of segments into which the <code>Scan</code> operation will be divided. The value of <code>TotalSegments</code> corresponds to the number of application workers that will perform the parallel scan. For example, if you want to use four application threads to scan a table or an index, specify a <code>TotalSegments</code> value of 4.</p> <p>The value for <code>TotalSegments</code> must be greater than or equal to 1, and less than or equal to 1000000. If you specify a <code>TotalSegments</code> value of 1, the <code>Scan</code> operation will be sequential rather than parallel.</p> <p>If you specify <code>TotalSegments</code>, you must also specify <code>Segment</code>.</p>',
              }),
          )
          .exactOptional(),
        Segment: z
          .intersection(
            ScanSegmentSchema,
            z
              .any()
              .meta({
                description:
                  '<p>For a parallel <code>Scan</code> request, <code>Segment</code> identifies an individual segment to be scanned by an application worker.</p> <p>Segment IDs are zero-based, so the first segment is always 0. For example, if you want to use four application threads to scan a table or an index, then the first thread specifies a <code>Segment</code> value of 0, the second thread specifies 1, and so on.</p> <p>The value of <code>LastEvaluatedKey</code> returned from a parallel <code>Scan</code> request must be used as <code>ExclusiveStartKey</code> with the same segment ID in a subsequent <code>Scan</code> operation.</p> <p>The value for <code>Segment</code> must be greater than or equal to 0, and less than the value provided for <code>TotalSegments</code>.</p> <p>If you provide <code>Segment</code>, you must also provide <code>TotalSegments</code>.</p>',
              }),
          )
          .exactOptional(),
        ProjectionExpression: z
          .intersection(
            ProjectionExpressionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that identifies one or more attributes to retrieve from the specified table or index. These attributes can include scalars, sets, or elements of a JSON document. The attributes in the expression must be separated by commas.</p> <p>If no attribute names are specified, then all attributes will be returned. If any of the requested attributes are not found, they will not appear in the result.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        FilterExpression: z
          .intersection(
            ConditionExpressionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A string that contains conditions that DynamoDB applies after the <code>Scan</code> operation, but before the data is returned to you. Items that do not satisfy the <code>FilterExpression</code> criteria are not returned.</p> <note> <p>A <code>FilterExpression</code> is applied after the items have already been read; the process of filtering does not consume any additional read capacity units.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/QueryAndScan.html#Query.FilterExpression">Filter Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        ExpressionAttributeNames: z
          .intersection(
            ExpressionAttributeNameMapSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p>To access an attribute whose name conflicts with a DynamoDB reserved word.</p> </li> <li> <p>To create a placeholder for repeating occurrences of an attribute name in an expression.</p> </li> <li> <p>To prevent special characters in an attribute name from being misinterpreted in an expression.</p> </li> </ul> <p>Use the <b>#</b> character in an expression to dereference an attribute name. For example, consider the following attribute name:</p> <ul> <li> <p> <code>Percentile</code> </p> </li> </ul> <p>The name of this attribute conflicts with a reserved word, so it cannot be used directly in an expression. (For the complete list of reserved words, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ReservedWords.html">Reserved Words</a> in the <i>Amazon DynamoDB Developer Guide</i>). To work around this, you could specify the following for <code>ExpressionAttributeNames</code>:</p> <ul> <li> <p> <code>{"#P":"Percentile"}</code> </p> </li> </ul> <p>You could then use this substitution in an expression, as in this example:</p> <ul> <li> <p> <code>#P = :val</code> </p> </li> </ul> <note> <p>Tokens that begin with the <b>:</b> character are <i>expression attribute values</i>, which are placeholders for the actual value at runtime.</p> </note> <p>For more information on expression attribute names, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.AccessingItemAttributes.html">Specifying Item Attributes</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        ExpressionAttributeValues: z
          .intersection(
            ExpressionAttributeValueMapSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more values that can be substituted in an expression.</p> <p>Use the <b>:</b> (colon) character in an expression to dereference an attribute value. For example, suppose that you wanted to check whether the value of the <code>ProductStatus</code> attribute was one of the following: </p> <p> <code>Available | Backordered | Discontinued</code> </p> <p>You would first need to specify <code>ExpressionAttributeValues</code> as follows:</p> <p> <code>{ ":avail":{"S":"Available"}, ":back":{"S":"Backordered"}, ":disc":{"S":"Discontinued"} }</code> </p> <p>You could then use these values in an expression, such as this:</p> <p> <code>ProductStatus IN (:avail, :back, :disc)</code> </p> <p>For more information on expression attribute values, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.SpecifyingConditions.html">Condition Expressions</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        ConsistentRead: z
          .intersection(
            ConsistentReadSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A Boolean value that determines the read consistency model during the scan:</p> <ul> <li> <p>If <code>ConsistentRead</code> is <code>false</code>, then the data returned from <code>Scan</code> might not contain the results from other recently completed write operations (<code>PutItem</code>, <code>UpdateItem</code>, or <code>DeleteItem</code>).</p> </li> <li> <p>If <code>ConsistentRead</code> is <code>true</code>, then all of the write operations that completed before the <code>Scan</code> began are guaranteed to be contained in the <code>Scan</code> response.</p> </li> </ul> <p>The default setting for <code>ConsistentRead</code> is <code>false</code>.</p> <p>The <code>ConsistentRead</code> parameter is not supported on global secondary indexes. If you scan a global secondary index with <code>ConsistentRead</code> set to true, you will receive a <code>ValidationException</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ScanOutputSchema),
  postXAmzTargetDynamoDB20120810TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.TagResource',
      description:
        '<p>Associate a set of tags with an Amazon DynamoDB resource. You can then activate these user-defined tags so that they appear on the Billing and Cost Management console for cost allocation tracking. You can call TagResource up to five times per second, per account. </p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema),
  postXAmzTargetDynamoDB20120810TransactGetItems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.TransactGetItems',
      description:
        '<p> <code>TransactGetItems</code> is a synchronous operation that atomically retrieves multiple items from one or more tables (but not from indexes) in a single account and Region. A <code>TransactGetItems</code> call can contain up to 100 <code>TransactGetItem</code> objects, each of which contains a <code>Get</code> structure that specifies an item to retrieve from a table in the account and Region. A call to <code>TransactGetItems</code> cannot retrieve items from tables in more than one Amazon Web Services account or Region. The aggregate size of the items in the transaction cannot exceed 4 MB.</p> <p>DynamoDB rejects the entire <code>TransactGetItems</code> request if any of the following is true:</p> <ul> <li> <p>A conflicting operation is in the process of updating an item to be read.</p> </li> <li> <p>There is insufficient provisioned capacity for the transaction to be completed.</p> </li> <li> <p>There is a user error, such as an invalid data format.</p> </li> <li> <p>The aggregate size of the items in the transaction exceeded 4 MB.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(TransactGetItemsInputSchema)
    .output(TransactGetItemsOutputSchema),
  postXAmzTargetDynamoDB20120810TransactWriteItems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.TransactWriteItems',
      description:
        "<p> <code>TransactWriteItems</code> is a synchronous write operation that groups up to 100 action requests. These actions can target items in different tables, but not in different Amazon Web Services accounts or Regions, and no two actions can target the same item. For example, you cannot both <code>ConditionCheck</code> and <code>Update</code> the same item. The aggregate size of the items in the transaction cannot exceed 4 MB.</p> <p>The actions are completed atomically so that either all of them succeed, or all of them fail. They are defined by the following objects:</p> <ul> <li> <p> <code>Put</code>  —   Initiates a <code>PutItem</code> operation to write a new item. This structure specifies the primary key of the item to be written, the name of the table to write it in, an optional condition expression that must be satisfied for the write to succeed, a list of the item's attributes, and a field indicating whether to retrieve the item's attributes if the condition is not met.</p> </li> <li> <p> <code>Update</code>  —   Initiates an <code>UpdateItem</code> operation to update an existing item. This structure specifies the primary key of the item to be updated, the name of the table where it resides, an optional condition expression that must be satisfied for the update to succeed, an expression that defines one or more attributes to be updated, and a field indicating whether to retrieve the item's attributes if the condition is not met.</p> </li> <li> <p> <code>Delete</code>  —   Initiates a <code>DeleteItem</code> operation to delete an existing item. This structure specifies the primary key of the item to be deleted, the name of the table where it resides, an optional condition expression that must be satisfied for the deletion to succeed, and a field indicating whether to retrieve the item's attributes if the condition is not met.</p> </li> <li> <p> <code>ConditionCheck</code>  —   Applies a condition to an item that is not being modified by the transaction. This structure specifies the primary key of the item to be checked, the name of the table where it resides, a condition expression that must be satisfied for the transaction to succeed, and a field indicating whether to retrieve the item's attributes if the condition is not met.</p> </li> </ul> <p>DynamoDB rejects the entire <code>TransactWriteItems</code> request if any of the following is true:</p> <ul> <li> <p>A condition in one of the condition expressions is not met.</p> </li> <li> <p>An ongoing operation is in the process of updating the same item.</p> </li> <li> <p>There is insufficient provisioned capacity for the transaction to be completed.</p> </li> <li> <p>An item size becomes too large (bigger than 400 KB), a local secondary index (LSI) becomes too large, or a similar validation error occurs because of changes made by the transaction.</p> </li> <li> <p>The aggregate size of the items in the transaction exceeds 4 MB.</p> </li> <li> <p>There is a user error, such as an invalid data format.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(TransactWriteItemsInputSchema)
    .output(TransactWriteItemsOutputSchema),
  postXAmzTargetDynamoDB20120810UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UntagResource',
      description:
        '<p>Removes the association of tags from an Amazon DynamoDB resource. You can call <code>UntagResource</code> up to five times per second, per account. </p> <p>For an overview on tagging DynamoDB resources, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html">Tagging for DynamoDB</a> in the <i>Amazon DynamoDB Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema),
  postXAmzTargetDynamoDB20120810UpdateContinuousBackups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
      description:
        '<p> <code>UpdateContinuousBackups</code> enables or disables point in time recovery for the specified table. A successful <code>UpdateContinuousBackups</code> call returns the current <code>ContinuousBackupsDescription</code>. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> Once continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p>',
      successDescription: 'Success',
    })
    .input(UpdateContinuousBackupsInputSchema)
    .output(UpdateContinuousBackupsOutputSchema),
  postXAmzTargetDynamoDB20120810UpdateContributorInsights: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights',
      description:
        'Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table.',
      successDescription: 'Success',
    })
    .input(UpdateContributorInsightsInputSchema)
    .output(UpdateContributorInsightsOutputSchema),
  postXAmzTargetDynamoDB20120810UpdateGlobalTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTable',
      description:
        '<p>Adds or removes replicas in the specified global table. The global table must already exist to be able to use this operation. Any replica to be added must be empty, have the same name as the global table, have the same key schema, have DynamoDB Streams enabled, and have the same provisioned and maximum write capacity units.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important> <note> <p> This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29</a> of global tables. If you are using global tables <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21</a> you can use <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_DescribeTable.html">DescribeTable</a> instead. </p> <p> Although you can use <code>UpdateGlobalTable</code> to add replicas and remove replicas in a single request, for simplicity we recommend that you issue separate requests for adding or removing replicas. </p> </note> <p> If global secondary indexes are specified, then the following conditions must also be met: </p> <ul> <li> <p> The global secondary indexes must have the same name. </p> </li> <li> <p> The global secondary indexes must have the same hash key and sort key (if present). </p> </li> <li> <p> The global secondary indexes must have the same provisioned and maximum write capacity units. </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(UpdateGlobalTableInputSchema)
    .output(UpdateGlobalTableOutputSchema),
  postXAmzTargetDynamoDB20120810UpdateGlobalTableSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings',
      description:
        '<p>Updates settings for a global table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateGlobalTableSettingsInputSchema)
    .output(UpdateGlobalTableSettingsOutputSchema),
  postXAmzTargetDynamoDB20120810UpdateItem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UpdateItem',
      description:
        "<p>Edits an existing item's attributes, or adds a new item to the table if it does not already exist. You can put, delete, or add attribute values. You can also perform a conditional update on an existing item (insert a new attribute name-value pair if it doesn't exist, or replace an existing name-value pair if it has certain expected attribute values).</p> <p>You can also return the item's attribute values in the same <code>UpdateItem</code> operation using the <code>ReturnValues</code> parameter.</p>",
      successDescription: 'Success',
    })
    .input(UpdateItemInputSchema)
    .output(UpdateItemOutputSchema),
  postXAmzTargetDynamoDB20120810UpdateTable: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UpdateTable',
      description:
        '<p>Modifies the provisioned throughput settings, global secondary indexes, or DynamoDB Streams settings for a given table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </important> <p>You can only perform one of the following operations at once:</p> <ul> <li> <p>Modify the provisioned throughput settings of the table.</p> </li> <li> <p>Remove a global secondary index from the table.</p> </li> <li> <p>Create a new global secondary index on the table. After the index begins backfilling, you can use <code>UpdateTable</code> to perform other operations.</p> </li> </ul> <p> <code>UpdateTable</code> is an asynchronous operation; while it is executing, the table status changes from <code>ACTIVE</code> to <code>UPDATING</code>. While it is <code>UPDATING</code>, you cannot issue another <code>UpdateTable</code> request. When the table returns to the <code>ACTIVE</code> state, the <code>UpdateTable</code> operation is complete.</p>',
      successDescription: 'Success',
    })
    .input(UpdateTableInputSchema)
    .output(UpdateTableOutputSchema),
  postXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScaling: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling',
      description:
        '<p>Updates auto scaling settings on your global tables at once.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables. </p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateTableReplicaAutoScalingInputSchema)
    .output(UpdateTableReplicaAutoScalingOutputSchema),
  postXAmzTargetDynamoDB20120810UpdateTimeToLive: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=DynamoDB_20120810.UpdateTimeToLive',
      description:
        '<p>The <code>UpdateTimeToLive</code> method enables or disables Time to Live (TTL) for the specified table. A successful <code>UpdateTimeToLive</code> call returns the current <code>TimeToLiveSpecification</code>. It can take up to one hour for the change to fully process. Any additional <code>UpdateTimeToLive</code> calls for the same table during this one hour duration result in a <code>ValidationException</code>. </p> <p>TTL compares the current time in epoch time format to the time stored in the TTL attribute of an item. If the epoch time value stored in the attribute is less than the current time, the item is marked as expired and subsequently deleted.</p> <note> <p> The epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC. </p> </note> <p>DynamoDB deletes expired items on a best-effort basis to ensure availability of throughput for other data operations. </p> <important> <p>DynamoDB typically deletes expired items within two days of expiration. The exact duration within which an item gets deleted after expiration is specific to the nature of the workload. Items that have expired and not been deleted will still show up in reads, queries, and scans.</p> </important> <p>As items are deleted, they are removed from any local secondary index and global secondary index immediately in the same eventually consistent way as a standard delete operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html">Time To Live</a> in the Amazon DynamoDB Developer Guide. </p>',
      successDescription: 'Success',
    })
    .input(UpdateTimeToLiveInputSchema)
    .output(UpdateTimeToLiveOutputSchema),
}
