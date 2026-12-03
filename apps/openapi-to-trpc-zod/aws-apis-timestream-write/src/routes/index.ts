import { initTRPC } from '@trpc/server'
import { XAmzTargetTimestream20181101CreateBatchLoadTaskRouter } from './x-amz-target-timestream20181101-create-batch-load-task'
import { XAmzTargetTimestream20181101CreateDatabaseRouter } from './x-amz-target-timestream20181101-create-database'
import { XAmzTargetTimestream20181101CreateTableRouter } from './x-amz-target-timestream20181101-create-table'
import { XAmzTargetTimestream20181101DeleteDatabaseRouter } from './x-amz-target-timestream20181101-delete-database'
import { XAmzTargetTimestream20181101DeleteTableRouter } from './x-amz-target-timestream20181101-delete-table'
import { XAmzTargetTimestream20181101DescribeBatchLoadTaskRouter } from './x-amz-target-timestream20181101-describe-batch-load-task'
import { XAmzTargetTimestream20181101DescribeDatabaseRouter } from './x-amz-target-timestream20181101-describe-database'
import { XAmzTargetTimestream20181101DescribeEndpointsRouter } from './x-amz-target-timestream20181101-describe-endpoints'
import { XAmzTargetTimestream20181101DescribeTableRouter } from './x-amz-target-timestream20181101-describe-table'
import { XAmzTargetTimestream20181101ListBatchLoadTasksRouter } from './x-amz-target-timestream20181101-list-batch-load-tasks'
import { XAmzTargetTimestream20181101ListDatabasesRouter } from './x-amz-target-timestream20181101-list-databases'
import { XAmzTargetTimestream20181101ListTablesRouter } from './x-amz-target-timestream20181101-list-tables'
import { XAmzTargetTimestream20181101ListTagsForResourceRouter } from './x-amz-target-timestream20181101-list-tags-for-resource'
import { XAmzTargetTimestream20181101ResumeBatchLoadTaskRouter } from './x-amz-target-timestream20181101-resume-batch-load-task'
import { XAmzTargetTimestream20181101TagResourceRouter } from './x-amz-target-timestream20181101-tag-resource'
import { XAmzTargetTimestream20181101UntagResourceRouter } from './x-amz-target-timestream20181101-untag-resource'
import { XAmzTargetTimestream20181101UpdateDatabaseRouter } from './x-amz-target-timestream20181101-update-database'
import { XAmzTargetTimestream20181101UpdateTableRouter } from './x-amz-target-timestream20181101-update-table'
import { XAmzTargetTimestream20181101WriteRecordsRouter } from './x-amz-target-timestream20181101-write-records'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetTimestream20181101CreateBatchLoadTask:
    XAmzTargetTimestream20181101CreateBatchLoadTaskRouter,
  XAmzTargetTimestream20181101CreateDatabase: XAmzTargetTimestream20181101CreateDatabaseRouter,
  XAmzTargetTimestream20181101CreateTable: XAmzTargetTimestream20181101CreateTableRouter,
  XAmzTargetTimestream20181101DeleteDatabase: XAmzTargetTimestream20181101DeleteDatabaseRouter,
  XAmzTargetTimestream20181101DeleteTable: XAmzTargetTimestream20181101DeleteTableRouter,
  XAmzTargetTimestream20181101DescribeBatchLoadTask:
    XAmzTargetTimestream20181101DescribeBatchLoadTaskRouter,
  XAmzTargetTimestream20181101DescribeDatabase: XAmzTargetTimestream20181101DescribeDatabaseRouter,
  XAmzTargetTimestream20181101DescribeEndpoints:
    XAmzTargetTimestream20181101DescribeEndpointsRouter,
  XAmzTargetTimestream20181101DescribeTable: XAmzTargetTimestream20181101DescribeTableRouter,
  XAmzTargetTimestream20181101ListBatchLoadTasks:
    XAmzTargetTimestream20181101ListBatchLoadTasksRouter,
  XAmzTargetTimestream20181101ListDatabases: XAmzTargetTimestream20181101ListDatabasesRouter,
  XAmzTargetTimestream20181101ListTables: XAmzTargetTimestream20181101ListTablesRouter,
  XAmzTargetTimestream20181101ListTagsForResource:
    XAmzTargetTimestream20181101ListTagsForResourceRouter,
  XAmzTargetTimestream20181101ResumeBatchLoadTask:
    XAmzTargetTimestream20181101ResumeBatchLoadTaskRouter,
  XAmzTargetTimestream20181101TagResource: XAmzTargetTimestream20181101TagResourceRouter,
  XAmzTargetTimestream20181101UntagResource: XAmzTargetTimestream20181101UntagResourceRouter,
  XAmzTargetTimestream20181101UpdateDatabase: XAmzTargetTimestream20181101UpdateDatabaseRouter,
  XAmzTargetTimestream20181101UpdateTable: XAmzTargetTimestream20181101UpdateTableRouter,
  XAmzTargetTimestream20181101WriteRecords: XAmzTargetTimestream20181101WriteRecordsRouter,
})
