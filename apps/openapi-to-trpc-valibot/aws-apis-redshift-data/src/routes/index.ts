import { initTRPC } from '@trpc/server'
import { XAmzTargetRedshiftDataBatchExecuteStatementRouter } from './x-amz-target-redshift-data-batch-execute-statement'
import { XAmzTargetRedshiftDataCancelStatementRouter } from './x-amz-target-redshift-data-cancel-statement'
import { XAmzTargetRedshiftDataDescribeStatementRouter } from './x-amz-target-redshift-data-describe-statement'
import { XAmzTargetRedshiftDataDescribeTableRouter } from './x-amz-target-redshift-data-describe-table'
import { XAmzTargetRedshiftDataExecuteStatementRouter } from './x-amz-target-redshift-data-execute-statement'
import { XAmzTargetRedshiftDataGetStatementResultRouter } from './x-amz-target-redshift-data-get-statement-result'
import { XAmzTargetRedshiftDataListDatabasesRouter } from './x-amz-target-redshift-data-list-databases'
import { XAmzTargetRedshiftDataListSchemasRouter } from './x-amz-target-redshift-data-list-schemas'
import { XAmzTargetRedshiftDataListStatementsRouter } from './x-amz-target-redshift-data-list-statements'
import { XAmzTargetRedshiftDataListTablesRouter } from './x-amz-target-redshift-data-list-tables'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetRedshiftDataBatchExecuteStatement: XAmzTargetRedshiftDataBatchExecuteStatementRouter,
  XAmzTargetRedshiftDataCancelStatement: XAmzTargetRedshiftDataCancelStatementRouter,
  XAmzTargetRedshiftDataDescribeStatement: XAmzTargetRedshiftDataDescribeStatementRouter,
  XAmzTargetRedshiftDataDescribeTable: XAmzTargetRedshiftDataDescribeTableRouter,
  XAmzTargetRedshiftDataExecuteStatement: XAmzTargetRedshiftDataExecuteStatementRouter,
  XAmzTargetRedshiftDataGetStatementResult: XAmzTargetRedshiftDataGetStatementResultRouter,
  XAmzTargetRedshiftDataListDatabases: XAmzTargetRedshiftDataListDatabasesRouter,
  XAmzTargetRedshiftDataListSchemas: XAmzTargetRedshiftDataListSchemasRouter,
  XAmzTargetRedshiftDataListStatements: XAmzTargetRedshiftDataListStatementsRouter,
  XAmzTargetRedshiftDataListTables: XAmzTargetRedshiftDataListTablesRouter,
})
