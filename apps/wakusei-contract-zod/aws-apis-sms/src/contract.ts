import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateAppRequestSchema,
  CreateAppResponseSchema,
  CreateReplicationJobRequestSchema,
  CreateReplicationJobResponseSchema,
  DeleteAppLaunchConfigurationRequestSchema,
  DeleteAppLaunchConfigurationResponseSchema,
  DeleteAppReplicationConfigurationRequestSchema,
  DeleteAppReplicationConfigurationResponseSchema,
  DeleteAppRequestSchema,
  DeleteAppResponseSchema,
  DeleteAppValidationConfigurationRequestSchema,
  DeleteAppValidationConfigurationResponseSchema,
  DeleteReplicationJobRequestSchema,
  DeleteReplicationJobResponseSchema,
  DeleteServerCatalogRequestSchema,
  DeleteServerCatalogResponseSchema,
  DisassociateConnectorRequestSchema,
  DisassociateConnectorResponseSchema,
  GenerateChangeSetRequestSchema,
  GenerateChangeSetResponseSchema,
  GenerateTemplateRequestSchema,
  GenerateTemplateResponseSchema,
  GetAppLaunchConfigurationRequestSchema,
  GetAppLaunchConfigurationResponseSchema,
  GetAppReplicationConfigurationRequestSchema,
  GetAppReplicationConfigurationResponseSchema,
  GetAppRequestSchema,
  GetAppResponseSchema,
  GetAppValidationConfigurationRequestSchema,
  GetAppValidationConfigurationResponseSchema,
  GetAppValidationOutputRequestSchema,
  GetAppValidationOutputResponseSchema,
  GetConnectorsResponseSchema,
  GetReplicationJobsResponseSchema,
  GetReplicationRunsResponseSchema,
  GetServersResponseSchema,
  ImportAppCatalogRequestSchema,
  ImportAppCatalogResponseSchema,
  ImportServerCatalogRequestSchema,
  ImportServerCatalogResponseSchema,
  LaunchAppRequestSchema,
  LaunchAppResponseSchema,
  ListAppsRequestSchema,
  ListAppsResponseSchema,
  NotifyAppValidationOutputRequestSchema,
  NotifyAppValidationOutputResponseSchema,
  PutAppLaunchConfigurationRequestSchema,
  PutAppLaunchConfigurationResponseSchema,
  PutAppReplicationConfigurationRequestSchema,
  PutAppReplicationConfigurationResponseSchema,
  PutAppValidationConfigurationRequestSchema,
  PutAppValidationConfigurationResponseSchema,
  ReplicationJobIdSchema,
  StartAppReplicationRequestSchema,
  StartAppReplicationResponseSchema,
  StartOnDemandAppReplicationRequestSchema,
  StartOnDemandAppReplicationResponseSchema,
  StartOnDemandReplicationRunRequestSchema,
  StartOnDemandReplicationRunResponseSchema,
  StopAppReplicationRequestSchema,
  StopAppReplicationResponseSchema,
  TerminateAppRequestSchema,
  TerminateAppResponseSchema,
  UpdateAppRequestSchema,
  UpdateAppResponseSchema,
  UpdateReplicationJobRequestSchema,
  UpdateReplicationJobResponseSchema,
  VmServerAddressListSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSServerMigrationServiceV20161024CreateApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp',
      description:
        'Creates an application. An application consists of one or more server groups. Each server group contain one or more servers.',
      successDescription: 'Success',
    })
    .input(CreateAppRequestSchema)
    .output(CreateAppResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateReplicationJob',
      description:
        'Creates a replication job. The replication job schedules periodic replication runs to replicate your server to Amazon Web Services. Each replication run creates an Amazon Machine Image (AMI).',
      successDescription: 'Success',
    })
    .input(CreateReplicationJobRequestSchema)
    .output(CreateReplicationJobResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteApp',
      description:
        'Deletes the specified application. Optionally deletes the launched stack associated with the application and all Server Migration Service replication jobs for servers in the application.',
      successDescription: 'Success',
    })
    .input(DeleteAppRequestSchema)
    .output(DeleteAppResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppLaunchConfiguration',
      description: 'Deletes the launch configuration for the specified application.',
      successDescription: 'Success',
    })
    .input(DeleteAppLaunchConfigurationRequestSchema)
    .output(DeleteAppLaunchConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppReplicationConfiguration',
      description: 'Deletes the replication configuration for the specified application.',
      successDescription: 'Success',
    })
    .input(DeleteAppReplicationConfigurationRequestSchema)
    .output(DeleteAppReplicationConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteAppValidationConfiguration',
      description: 'Deletes the validation configuration for the specified application.',
      successDescription: 'Success',
    })
    .input(DeleteAppValidationConfigurationRequestSchema)
    .output(DeleteAppValidationConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
      description:
        '<p>Deletes the specified replication job.</p> <p>After you delete a replication job, there are no further replication runs. Amazon Web Services deletes the contents of the Amazon S3 bucket used to store Server Migration Service artifacts. The AMIs created by the replication runs are not deleted.</p>',
      successDescription: 'Success',
    })
    .input(DeleteReplicationJobRequestSchema)
    .output(DeleteReplicationJobResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalog: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteServerCatalog',
      description: 'Deletes all servers from your server catalog.',
      successDescription: 'Success',
    })
    .input(DeleteServerCatalogRequestSchema)
    .output(DeleteServerCatalogResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DisassociateConnector',
      description:
        '<p>Disassociates the specified connector from Server Migration Service.</p> <p>After you disassociate a connector, it is no longer available to support replication jobs.</p>',
      successDescription: 'Success',
    })
    .input(DisassociateConnectorRequestSchema)
    .output(DisassociateConnectorResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
      description:
        'Generates a target change set for a currently launched stack and writes it to an Amazon S3 object in the customer’s Amazon S3 bucket.',
      successDescription: 'Success',
    })
    .input(GenerateChangeSetRequestSchema)
    .output(GenerateChangeSetResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate',
      description:
        'Generates an CloudFormation template based on the current launch configuration and writes it to an Amazon S3 object in the customer’s Amazon S3 bucket.',
      successDescription: 'Success',
    })
    .input(GenerateTemplateRequestSchema)
    .output(GenerateTemplateResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetApp',
      description: 'Retrieve information about the specified application.',
      successDescription: 'Success',
    })
    .input(GetAppRequestSchema)
    .output(GetAppResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppLaunchConfiguration',
      description:
        'Retrieves the application launch configuration associated with the specified application.',
      successDescription: 'Success',
    })
    .input(GetAppLaunchConfigurationRequestSchema)
    .output(GetAppLaunchConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppReplicationConfiguration',
      description:
        'Retrieves the application replication configuration associated with the specified application.',
      successDescription: 'Success',
    })
    .input(GetAppReplicationConfigurationRequestSchema)
    .output(GetAppReplicationConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationConfiguration',
      description: 'Retrieves information about a configuration for validating an application.',
      successDescription: 'Success',
    })
    .input(GetAppValidationConfigurationRequestSchema)
    .output(GetAppValidationConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutput: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetAppValidationOutput',
      description: 'Retrieves output from validating an application.',
      successDescription: 'Success',
    })
    .input(GetAppValidationOutputRequestSchema)
    .output(GetAppValidationOutputResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetConnectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
      description: 'Describes the connectors registered with the Server Migration Service.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(GetConnectorsResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationJobs',
      description: 'Describes the specified replication job or all of your replication jobs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        replicationJobId: z
          .intersection(
            ReplicationJobIdSchema,
            z.any().meta({ description: 'The ID of the replication job.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetReplicationJobsResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetReplicationRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetReplicationRuns',
      description: 'Describes the replication runs for the specified replication job.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        replicationJobId: z.intersection(
          ReplicationJobIdSchema,
          z.any().meta({ description: 'The ID of the replication job.' }),
        ),
      }),
    )
    .output(GetReplicationRunsResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024GetServers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers',
      description:
        '<p>Describes the servers in your server catalog.</p> <p>Before you can describe your servers, you must import them using <a>ImportServerCatalog</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        vmServerAddressList: z
          .intersection(
            VmServerAddressListSchema,
            z.any().meta({ description: 'The server addresses.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetServersResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalog: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportAppCatalog',
      description: 'Allows application import from Migration Hub.',
      successDescription: 'Success',
    })
    .input(ImportAppCatalogRequestSchema)
    .output(ImportAppCatalogResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalog: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ImportServerCatalog',
      description:
        '<p>Gathers a complete list of on-premises servers. Connectors must be installed and monitoring all servers to import.</p> <p>This call returns immediately, but might take additional time to retrieve all the servers.</p>',
      successDescription: 'Success',
    })
    .input(ImportServerCatalogRequestSchema)
    .output(ImportServerCatalogResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024LaunchApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.LaunchApp',
      description: 'Launches the specified application as a stack in CloudFormation.',
      successDescription: 'Success',
    })
    .input(LaunchAppRequestSchema)
    .output(LaunchAppResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024ListApps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps',
      description: 'Retrieves summaries for all applications.',
      successDescription: 'Success',
    })
    .input(ListAppsRequestSchema)
    .output(ListAppsResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutput: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.NotifyAppValidationOutput',
      description:
        'Provides information to Server Migration Service about whether application validation is successful.',
      successDescription: 'Success',
    })
    .input(NotifyAppValidationOutputRequestSchema)
    .output(NotifyAppValidationOutputResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppLaunchConfiguration',
      description: 'Creates or updates the launch configuration for the specified application.',
      successDescription: 'Success',
    })
    .input(PutAppLaunchConfigurationRequestSchema)
    .output(PutAppLaunchConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppReplicationConfiguration',
      description:
        'Creates or updates the replication configuration for the specified application.',
      successDescription: 'Success',
    })
    .input(PutAppReplicationConfigurationRequestSchema)
    .output(PutAppReplicationConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.PutAppValidationConfiguration',
      description: 'Creates or updates a validation configuration for the specified application.',
      successDescription: 'Success',
    })
    .input(PutAppValidationConfigurationRequestSchema)
    .output(PutAppValidationConfigurationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024StartAppReplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartAppReplication',
      description:
        'Starts replicating the specified application by creating replication jobs for each server in the application.',
      successDescription: 'Success',
    })
    .input(StartAppReplicationRequestSchema)
    .output(StartAppReplicationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandAppReplication',
      description: 'Starts an on-demand replication run for the specified application.',
      successDescription: 'Success',
    })
    .input(StartOnDemandAppReplicationRequestSchema)
    .output(StartOnDemandAppReplicationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
      description:
        '<p>Starts an on-demand replication run for the specified replication job. This replication run starts immediately. This replication run is in addition to the ones already scheduled.</p> <p>There is a limit on the number of on-demand replications runs that you can request in a 24-hour period.</p>',
      successDescription: 'Success',
    })
    .input(StartOnDemandReplicationRunRequestSchema)
    .output(StartOnDemandReplicationRunResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024StopAppReplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StopAppReplication',
      description:
        'Stops replicating the specified application by deleting the replication job for each server in the application.',
      successDescription: 'Success',
    })
    .input(StopAppReplicationRequestSchema)
    .output(StopAppReplicationResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024TerminateApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.TerminateApp',
      description: 'Terminates the stack for the specified application.',
      successDescription: 'Success',
    })
    .input(TerminateAppRequestSchema)
    .output(TerminateAppResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024UpdateApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateApp',
      description: 'Updates the specified application.',
      successDescription: 'Success',
    })
    .input(UpdateAppRequestSchema)
    .output(UpdateAppResponseSchema),
  postXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
      description: 'Updates the specified settings for the specified replication job.',
      successDescription: 'Success',
    })
    .input(UpdateReplicationJobRequestSchema)
    .output(UpdateReplicationJobResponseSchema),
}
