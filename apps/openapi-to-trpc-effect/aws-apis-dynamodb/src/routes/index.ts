import { initTRPC } from '@trpc/server'
import { XAmzTargetDynamoDB20120810BatchExecuteStatementRouter } from './x-amz-target-dynamo-db20120810-batch-execute-statement'
import { XAmzTargetDynamoDB20120810BatchGetItemRouter } from './x-amz-target-dynamo-db20120810-batch-get-item'
import { XAmzTargetDynamoDB20120810BatchWriteItemRouter } from './x-amz-target-dynamo-db20120810-batch-write-item'
import { XAmzTargetDynamoDB20120810CreateBackupRouter } from './x-amz-target-dynamo-db20120810-create-backup'
import { XAmzTargetDynamoDB20120810CreateGlobalTableRouter } from './x-amz-target-dynamo-db20120810-create-global-table'
import { XAmzTargetDynamoDB20120810CreateTableRouter } from './x-amz-target-dynamo-db20120810-create-table'
import { XAmzTargetDynamoDB20120810DeleteBackupRouter } from './x-amz-target-dynamo-db20120810-delete-backup'
import { XAmzTargetDynamoDB20120810DeleteItemRouter } from './x-amz-target-dynamo-db20120810-delete-item'
import { XAmzTargetDynamoDB20120810DeleteTableRouter } from './x-amz-target-dynamo-db20120810-delete-table'
import { XAmzTargetDynamoDB20120810DescribeBackupRouter } from './x-amz-target-dynamo-db20120810-describe-backup'
import { XAmzTargetDynamoDB20120810DescribeContinuousBackupsRouter } from './x-amz-target-dynamo-db20120810-describe-continuous-backups'
import { XAmzTargetDynamoDB20120810DescribeContributorInsightsRouter } from './x-amz-target-dynamo-db20120810-describe-contributor-insights'
import { XAmzTargetDynamoDB20120810DescribeEndpointsRouter } from './x-amz-target-dynamo-db20120810-describe-endpoints'
import { XAmzTargetDynamoDB20120810DescribeExportRouter } from './x-amz-target-dynamo-db20120810-describe-export'
import { XAmzTargetDynamoDB20120810DescribeGlobalTableRouter } from './x-amz-target-dynamo-db20120810-describe-global-table'
import { XAmzTargetDynamoDB20120810DescribeGlobalTableSettingsRouter } from './x-amz-target-dynamo-db20120810-describe-global-table-settings'
import { XAmzTargetDynamoDB20120810DescribeImportRouter } from './x-amz-target-dynamo-db20120810-describe-import'
import { XAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationRouter } from './x-amz-target-dynamo-db20120810-describe-kinesis-streaming-destination'
import { XAmzTargetDynamoDB20120810DescribeLimitsRouter } from './x-amz-target-dynamo-db20120810-describe-limits'
import { XAmzTargetDynamoDB20120810DescribeTableRouter } from './x-amz-target-dynamo-db20120810-describe-table'
import { XAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingRouter } from './x-amz-target-dynamo-db20120810-describe-table-replica-auto-scaling'
import { XAmzTargetDynamoDB20120810DescribeTimeToLiveRouter } from './x-amz-target-dynamo-db20120810-describe-time-to-live'
import { XAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationRouter } from './x-amz-target-dynamo-db20120810-disable-kinesis-streaming-destination'
import { XAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationRouter } from './x-amz-target-dynamo-db20120810-enable-kinesis-streaming-destination'
import { XAmzTargetDynamoDB20120810ExecuteStatementRouter } from './x-amz-target-dynamo-db20120810-execute-statement'
import { XAmzTargetDynamoDB20120810ExecuteTransactionRouter } from './x-amz-target-dynamo-db20120810-execute-transaction'
import { XAmzTargetDynamoDB20120810ExportTableToPointInTimeRouter } from './x-amz-target-dynamo-db20120810-export-table-to-point-in-time'
import { XAmzTargetDynamoDB20120810GetItemRouter } from './x-amz-target-dynamo-db20120810-get-item'
import { XAmzTargetDynamoDB20120810ImportTableRouter } from './x-amz-target-dynamo-db20120810-import-table'
import { XAmzTargetDynamoDB20120810ListBackupsRouter } from './x-amz-target-dynamo-db20120810-list-backups'
import { XAmzTargetDynamoDB20120810ListContributorInsightsRouter } from './x-amz-target-dynamo-db20120810-list-contributor-insights'
import { XAmzTargetDynamoDB20120810ListExportsRouter } from './x-amz-target-dynamo-db20120810-list-exports'
import { XAmzTargetDynamoDB20120810ListGlobalTablesRouter } from './x-amz-target-dynamo-db20120810-list-global-tables'
import { XAmzTargetDynamoDB20120810ListImportsRouter } from './x-amz-target-dynamo-db20120810-list-imports'
import { XAmzTargetDynamoDB20120810ListTablesRouter } from './x-amz-target-dynamo-db20120810-list-tables'
import { XAmzTargetDynamoDB20120810ListTagsOfResourceRouter } from './x-amz-target-dynamo-db20120810-list-tags-of-resource'
import { XAmzTargetDynamoDB20120810PutItemRouter } from './x-amz-target-dynamo-db20120810-put-item'
import { XAmzTargetDynamoDB20120810QueryRouter } from './x-amz-target-dynamo-db20120810-query'
import { XAmzTargetDynamoDB20120810RestoreTableFromBackupRouter } from './x-amz-target-dynamo-db20120810-restore-table-from-backup'
import { XAmzTargetDynamoDB20120810RestoreTableToPointInTimeRouter } from './x-amz-target-dynamo-db20120810-restore-table-to-point-in-time'
import { XAmzTargetDynamoDB20120810ScanRouter } from './x-amz-target-dynamo-db20120810-scan'
import { XAmzTargetDynamoDB20120810TagResourceRouter } from './x-amz-target-dynamo-db20120810-tag-resource'
import { XAmzTargetDynamoDB20120810TransactGetItemsRouter } from './x-amz-target-dynamo-db20120810-transact-get-items'
import { XAmzTargetDynamoDB20120810TransactWriteItemsRouter } from './x-amz-target-dynamo-db20120810-transact-write-items'
import { XAmzTargetDynamoDB20120810UntagResourceRouter } from './x-amz-target-dynamo-db20120810-untag-resource'
import { XAmzTargetDynamoDB20120810UpdateContinuousBackupsRouter } from './x-amz-target-dynamo-db20120810-update-continuous-backups'
import { XAmzTargetDynamoDB20120810UpdateContributorInsightsRouter } from './x-amz-target-dynamo-db20120810-update-contributor-insights'
import { XAmzTargetDynamoDB20120810UpdateGlobalTableRouter } from './x-amz-target-dynamo-db20120810-update-global-table'
import { XAmzTargetDynamoDB20120810UpdateGlobalTableSettingsRouter } from './x-amz-target-dynamo-db20120810-update-global-table-settings'
import { XAmzTargetDynamoDB20120810UpdateItemRouter } from './x-amz-target-dynamo-db20120810-update-item'
import { XAmzTargetDynamoDB20120810UpdateTableRouter } from './x-amz-target-dynamo-db20120810-update-table'
import { XAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingRouter } from './x-amz-target-dynamo-db20120810-update-table-replica-auto-scaling'
import { XAmzTargetDynamoDB20120810UpdateTimeToLiveRouter } from './x-amz-target-dynamo-db20120810-update-time-to-live'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetDynamoDB20120810BatchExecuteStatement:
    XAmzTargetDynamoDB20120810BatchExecuteStatementRouter,
  XAmzTargetDynamoDB20120810BatchGetItem: XAmzTargetDynamoDB20120810BatchGetItemRouter,
  XAmzTargetDynamoDB20120810BatchWriteItem: XAmzTargetDynamoDB20120810BatchWriteItemRouter,
  XAmzTargetDynamoDB20120810CreateBackup: XAmzTargetDynamoDB20120810CreateBackupRouter,
  XAmzTargetDynamoDB20120810CreateGlobalTable: XAmzTargetDynamoDB20120810CreateGlobalTableRouter,
  XAmzTargetDynamoDB20120810CreateTable: XAmzTargetDynamoDB20120810CreateTableRouter,
  XAmzTargetDynamoDB20120810DeleteBackup: XAmzTargetDynamoDB20120810DeleteBackupRouter,
  XAmzTargetDynamoDB20120810DeleteItem: XAmzTargetDynamoDB20120810DeleteItemRouter,
  XAmzTargetDynamoDB20120810DeleteTable: XAmzTargetDynamoDB20120810DeleteTableRouter,
  XAmzTargetDynamoDB20120810DescribeBackup: XAmzTargetDynamoDB20120810DescribeBackupRouter,
  XAmzTargetDynamoDB20120810DescribeContinuousBackups:
    XAmzTargetDynamoDB20120810DescribeContinuousBackupsRouter,
  XAmzTargetDynamoDB20120810DescribeContributorInsights:
    XAmzTargetDynamoDB20120810DescribeContributorInsightsRouter,
  XAmzTargetDynamoDB20120810DescribeEndpoints: XAmzTargetDynamoDB20120810DescribeEndpointsRouter,
  XAmzTargetDynamoDB20120810DescribeExport: XAmzTargetDynamoDB20120810DescribeExportRouter,
  XAmzTargetDynamoDB20120810DescribeGlobalTable:
    XAmzTargetDynamoDB20120810DescribeGlobalTableRouter,
  XAmzTargetDynamoDB20120810DescribeGlobalTableSettings:
    XAmzTargetDynamoDB20120810DescribeGlobalTableSettingsRouter,
  XAmzTargetDynamoDB20120810DescribeImport: XAmzTargetDynamoDB20120810DescribeImportRouter,
  XAmzTargetDynamoDB20120810DescribeKinesisStreamingDestination:
    XAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationRouter,
  XAmzTargetDynamoDB20120810DescribeLimits: XAmzTargetDynamoDB20120810DescribeLimitsRouter,
  XAmzTargetDynamoDB20120810DescribeTable: XAmzTargetDynamoDB20120810DescribeTableRouter,
  XAmzTargetDynamoDB20120810DescribeTableReplicaAutoScaling:
    XAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingRouter,
  XAmzTargetDynamoDB20120810DescribeTimeToLive: XAmzTargetDynamoDB20120810DescribeTimeToLiveRouter,
  XAmzTargetDynamoDB20120810DisableKinesisStreamingDestination:
    XAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationRouter,
  XAmzTargetDynamoDB20120810EnableKinesisStreamingDestination:
    XAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationRouter,
  XAmzTargetDynamoDB20120810ExecuteStatement: XAmzTargetDynamoDB20120810ExecuteStatementRouter,
  XAmzTargetDynamoDB20120810ExecuteTransaction: XAmzTargetDynamoDB20120810ExecuteTransactionRouter,
  XAmzTargetDynamoDB20120810ExportTableToPointInTime:
    XAmzTargetDynamoDB20120810ExportTableToPointInTimeRouter,
  XAmzTargetDynamoDB20120810GetItem: XAmzTargetDynamoDB20120810GetItemRouter,
  XAmzTargetDynamoDB20120810ImportTable: XAmzTargetDynamoDB20120810ImportTableRouter,
  XAmzTargetDynamoDB20120810ListBackups: XAmzTargetDynamoDB20120810ListBackupsRouter,
  XAmzTargetDynamoDB20120810ListContributorInsights:
    XAmzTargetDynamoDB20120810ListContributorInsightsRouter,
  XAmzTargetDynamoDB20120810ListExports: XAmzTargetDynamoDB20120810ListExportsRouter,
  XAmzTargetDynamoDB20120810ListGlobalTables: XAmzTargetDynamoDB20120810ListGlobalTablesRouter,
  XAmzTargetDynamoDB20120810ListImports: XAmzTargetDynamoDB20120810ListImportsRouter,
  XAmzTargetDynamoDB20120810ListTables: XAmzTargetDynamoDB20120810ListTablesRouter,
  XAmzTargetDynamoDB20120810ListTagsOfResource: XAmzTargetDynamoDB20120810ListTagsOfResourceRouter,
  XAmzTargetDynamoDB20120810PutItem: XAmzTargetDynamoDB20120810PutItemRouter,
  XAmzTargetDynamoDB20120810Query: XAmzTargetDynamoDB20120810QueryRouter,
  XAmzTargetDynamoDB20120810RestoreTableFromBackup:
    XAmzTargetDynamoDB20120810RestoreTableFromBackupRouter,
  XAmzTargetDynamoDB20120810RestoreTableToPointInTime:
    XAmzTargetDynamoDB20120810RestoreTableToPointInTimeRouter,
  XAmzTargetDynamoDB20120810Scan: XAmzTargetDynamoDB20120810ScanRouter,
  XAmzTargetDynamoDB20120810TagResource: XAmzTargetDynamoDB20120810TagResourceRouter,
  XAmzTargetDynamoDB20120810TransactGetItems: XAmzTargetDynamoDB20120810TransactGetItemsRouter,
  XAmzTargetDynamoDB20120810TransactWriteItems: XAmzTargetDynamoDB20120810TransactWriteItemsRouter,
  XAmzTargetDynamoDB20120810UntagResource: XAmzTargetDynamoDB20120810UntagResourceRouter,
  XAmzTargetDynamoDB20120810UpdateContinuousBackups:
    XAmzTargetDynamoDB20120810UpdateContinuousBackupsRouter,
  XAmzTargetDynamoDB20120810UpdateContributorInsights:
    XAmzTargetDynamoDB20120810UpdateContributorInsightsRouter,
  XAmzTargetDynamoDB20120810UpdateGlobalTable: XAmzTargetDynamoDB20120810UpdateGlobalTableRouter,
  XAmzTargetDynamoDB20120810UpdateGlobalTableSettings:
    XAmzTargetDynamoDB20120810UpdateGlobalTableSettingsRouter,
  XAmzTargetDynamoDB20120810UpdateItem: XAmzTargetDynamoDB20120810UpdateItemRouter,
  XAmzTargetDynamoDB20120810UpdateTable: XAmzTargetDynamoDB20120810UpdateTableRouter,
  XAmzTargetDynamoDB20120810UpdateTableReplicaAutoScaling:
    XAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingRouter,
  XAmzTargetDynamoDB20120810UpdateTimeToLive: XAmzTargetDynamoDB20120810UpdateTimeToLiveRouter,
})
