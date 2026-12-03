import { initTRPC } from '@trpc/server'
import { AddLFTagsToResourceRouter } from './add-lf-tags-to-resource'
import { AssumeDecoratedRoleWithSAMLRouter } from './assume-decorated-role-with-saml'
import { BatchGrantPermissionsRouter } from './batch-grant-permissions'
import { BatchRevokePermissionsRouter } from './batch-revoke-permissions'
import { CancelTransactionRouter } from './cancel-transaction'
import { CommitTransactionRouter } from './commit-transaction'
import { CreateDataCellsFilterRouter } from './create-data-cells-filter'
import { CreateLFTagRouter } from './create-lf-tag'
import { DeleteDataCellsFilterRouter } from './delete-data-cells-filter'
import { DeleteLFTagRouter } from './delete-lf-tag'
import { DeleteObjectsOnCancelRouter } from './delete-objects-on-cancel'
import { DeregisterResourceRouter } from './deregister-resource'
import { DescribeResourceRouter } from './describe-resource'
import { DescribeTransactionRouter } from './describe-transaction'
import { ExtendTransactionRouter } from './extend-transaction'
import { GetDataCellsFilterRouter } from './get-data-cells-filter'
import { GetDataLakeSettingsRouter } from './get-data-lake-settings'
import { GetEffectivePermissionsForPathRouter } from './get-effective-permissions-for-path'
import { GetLFTagRouter } from './get-lf-tag'
import { GetQueryStateRouter } from './get-query-state'
import { GetQueryStatisticsRouter } from './get-query-statistics'
import { GetResourceLFTagsRouter } from './get-resource-lf-tags'
import { GetTableObjectsRouter } from './get-table-objects'
import { GetTemporaryGluePartitionCredentialsRouter } from './get-temporary-glue-partition-credentials'
import { GetTemporaryGlueTableCredentialsRouter } from './get-temporary-glue-table-credentials'
import { GetWorkUnitResultsRouter } from './get-work-unit-results'
import { GetWorkUnitsRouter } from './get-work-units'
import { GrantPermissionsRouter } from './grant-permissions'
import { ListDataCellsFilterRouter } from './list-data-cells-filter'
import { ListLFTagsRouter } from './list-lf-tags'
import { ListPermissionsRouter } from './list-permissions'
import { ListResourcesRouter } from './list-resources'
import { ListTableStorageOptimizersRouter } from './list-table-storage-optimizers'
import { ListTransactionsRouter } from './list-transactions'
import { PutDataLakeSettingsRouter } from './put-data-lake-settings'
import { RegisterResourceRouter } from './register-resource'
import { RemoveLFTagsFromResourceRouter } from './remove-lf-tags-from-resource'
import { RevokePermissionsRouter } from './revoke-permissions'
import { SearchDatabasesByLFTagsRouter } from './search-databases-by-lf-tags'
import { SearchTablesByLFTagsRouter } from './search-tables-by-lf-tags'
import { StartQueryPlanningRouter } from './start-query-planning'
import { StartTransactionRouter } from './start-transaction'
import { UpdateDataCellsFilterRouter } from './update-data-cells-filter'
import { UpdateLFTagRouter } from './update-lf-tag'
import { UpdateResourceRouter } from './update-resource'
import { UpdateTableObjectsRouter } from './update-table-objects'
import { UpdateTableStorageOptimizerRouter } from './update-table-storage-optimizer'

const t = initTRPC.create()

export const appRouter = t.router({
  AddLFTagsToResource: AddLFTagsToResourceRouter,
  AssumeDecoratedRoleWithSAML: AssumeDecoratedRoleWithSAMLRouter,
  BatchGrantPermissions: BatchGrantPermissionsRouter,
  BatchRevokePermissions: BatchRevokePermissionsRouter,
  CancelTransaction: CancelTransactionRouter,
  CommitTransaction: CommitTransactionRouter,
  CreateDataCellsFilter: CreateDataCellsFilterRouter,
  CreateLFTag: CreateLFTagRouter,
  DeleteDataCellsFilter: DeleteDataCellsFilterRouter,
  DeleteLFTag: DeleteLFTagRouter,
  DeleteObjectsOnCancel: DeleteObjectsOnCancelRouter,
  DeregisterResource: DeregisterResourceRouter,
  DescribeResource: DescribeResourceRouter,
  DescribeTransaction: DescribeTransactionRouter,
  ExtendTransaction: ExtendTransactionRouter,
  GetDataCellsFilter: GetDataCellsFilterRouter,
  GetDataLakeSettings: GetDataLakeSettingsRouter,
  GetEffectivePermissionsForPath: GetEffectivePermissionsForPathRouter,
  GetLFTag: GetLFTagRouter,
  GetQueryState: GetQueryStateRouter,
  GetQueryStatistics: GetQueryStatisticsRouter,
  GetResourceLFTags: GetResourceLFTagsRouter,
  GetTableObjects: GetTableObjectsRouter,
  GetTemporaryGluePartitionCredentials: GetTemporaryGluePartitionCredentialsRouter,
  GetTemporaryGlueTableCredentials: GetTemporaryGlueTableCredentialsRouter,
  GetWorkUnitResults: GetWorkUnitResultsRouter,
  GetWorkUnits: GetWorkUnitsRouter,
  GrantPermissions: GrantPermissionsRouter,
  ListDataCellsFilter: ListDataCellsFilterRouter,
  ListLFTags: ListLFTagsRouter,
  ListPermissions: ListPermissionsRouter,
  ListResources: ListResourcesRouter,
  ListTableStorageOptimizers: ListTableStorageOptimizersRouter,
  ListTransactions: ListTransactionsRouter,
  PutDataLakeSettings: PutDataLakeSettingsRouter,
  RegisterResource: RegisterResourceRouter,
  RemoveLFTagsFromResource: RemoveLFTagsFromResourceRouter,
  RevokePermissions: RevokePermissionsRouter,
  SearchDatabasesByLFTags: SearchDatabasesByLFTagsRouter,
  SearchTablesByLFTags: SearchTablesByLFTagsRouter,
  StartQueryPlanning: StartQueryPlanningRouter,
  StartTransaction: StartTransactionRouter,
  UpdateDataCellsFilter: UpdateDataCellsFilterRouter,
  UpdateLFTag: UpdateLFTagRouter,
  UpdateResource: UpdateResourceRouter,
  UpdateTableObjects: UpdateTableObjectsRouter,
  UpdateTableStorageOptimizer: UpdateTableStorageOptimizerRouter,
})
