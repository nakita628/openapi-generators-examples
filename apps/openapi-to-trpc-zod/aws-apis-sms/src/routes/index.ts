import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSServerMigrationServiceV20161024CreateAppRouter } from './x-amz-target-aws-server-migration-service-v20161024-create-app'
import { XAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobRouter } from './x-amz-target-aws-server-migration-service-v20161024-create-replication-job'
import { XAmzTargetAWSServerMigrationServiceV20161024DeleteAppRouter } from './x-amz-target-aws-server-migration-service-v20161024-delete-app'
import { XAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-delete-app-launch-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-delete-app-replication-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-delete-app-validation-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobRouter } from './x-amz-target-aws-server-migration-service-v20161024-delete-replication-job'
import { XAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogRouter } from './x-amz-target-aws-server-migration-service-v20161024-delete-server-catalog'
import { XAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorRouter } from './x-amz-target-aws-server-migration-service-v20161024-disassociate-connector'
import { XAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetRouter } from './x-amz-target-aws-server-migration-service-v20161024-generate-change-set'
import { XAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateRouter } from './x-amz-target-aws-server-migration-service-v20161024-generate-template'
import { XAmzTargetAWSServerMigrationServiceV20161024GetAppRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-app'
import { XAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-app-launch-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-app-replication-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-app-validation-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-app-validation-output'
import { XAmzTargetAWSServerMigrationServiceV20161024GetConnectorsRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-connectors'
import { XAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-replication-jobs'
import { XAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-replication-runs'
import { XAmzTargetAWSServerMigrationServiceV20161024GetServersRouter } from './x-amz-target-aws-server-migration-service-v20161024-get-servers'
import { XAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogRouter } from './x-amz-target-aws-server-migration-service-v20161024-import-app-catalog'
import { XAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogRouter } from './x-amz-target-aws-server-migration-service-v20161024-import-server-catalog'
import { XAmzTargetAWSServerMigrationServiceV20161024LaunchAppRouter } from './x-amz-target-aws-server-migration-service-v20161024-launch-app'
import { XAmzTargetAWSServerMigrationServiceV20161024ListAppsRouter } from './x-amz-target-aws-server-migration-service-v20161024-list-apps'
import { XAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputRouter } from './x-amz-target-aws-server-migration-service-v20161024-notify-app-validation-output'
import { XAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-put-app-launch-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-put-app-replication-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationRouter } from './x-amz-target-aws-server-migration-service-v20161024-put-app-validation-configuration'
import { XAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationRouter } from './x-amz-target-aws-server-migration-service-v20161024-start-app-replication'
import { XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationRouter } from './x-amz-target-aws-server-migration-service-v20161024-start-on-demand-app-replication'
import { XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunRouter } from './x-amz-target-aws-server-migration-service-v20161024-start-on-demand-replication-run'
import { XAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationRouter } from './x-amz-target-aws-server-migration-service-v20161024-stop-app-replication'
import { XAmzTargetAWSServerMigrationServiceV20161024TerminateAppRouter } from './x-amz-target-aws-server-migration-service-v20161024-terminate-app'
import { XAmzTargetAWSServerMigrationServiceV20161024UpdateAppRouter } from './x-amz-target-aws-server-migration-service-v20161024-update-app'
import { XAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobRouter } from './x-amz-target-aws-server-migration-service-v20161024-update-replication-job'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSServerMigrationServiceV20161024CreateApp:
    XAmzTargetAWSServerMigrationServiceV20161024CreateAppRouter,
  XAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJob:
    XAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobRouter,
  XAmzTargetAWSServerMigrationServiceV20161024DeleteApp:
    XAmzTargetAWSServerMigrationServiceV20161024DeleteAppRouter,
  XAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJob:
    XAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobRouter,
  XAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalog:
    XAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogRouter,
  XAmzTargetAWSServerMigrationServiceV20161024DisassociateConnector:
    XAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSet:
    XAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GenerateTemplate:
    XAmzTargetAWSServerMigrationServiceV20161024GenerateTemplateRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetApp:
    XAmzTargetAWSServerMigrationServiceV20161024GetAppRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutput:
    XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetConnectors:
    XAmzTargetAWSServerMigrationServiceV20161024GetConnectorsRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs:
    XAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobsRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns:
    XAmzTargetAWSServerMigrationServiceV20161024GetReplicationRunsRouter,
  XAmzTargetAWSServerMigrationServiceV20161024GetServers:
    XAmzTargetAWSServerMigrationServiceV20161024GetServersRouter,
  XAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalog:
    XAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogRouter,
  XAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalog:
    XAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogRouter,
  XAmzTargetAWSServerMigrationServiceV20161024LaunchApp:
    XAmzTargetAWSServerMigrationServiceV20161024LaunchAppRouter,
  XAmzTargetAWSServerMigrationServiceV20161024ListApps:
    XAmzTargetAWSServerMigrationServiceV20161024ListAppsRouter,
  XAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutput:
    XAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputRouter,
  XAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfiguration:
    XAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024StartAppReplication:
    XAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplication:
    XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRun:
    XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunRouter,
  XAmzTargetAWSServerMigrationServiceV20161024StopAppReplication:
    XAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationRouter,
  XAmzTargetAWSServerMigrationServiceV20161024TerminateApp:
    XAmzTargetAWSServerMigrationServiceV20161024TerminateAppRouter,
  XAmzTargetAWSServerMigrationServiceV20161024UpdateApp:
    XAmzTargetAWSServerMigrationServiceV20161024UpdateAppRouter,
  XAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJob:
    XAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobRouter,
})
