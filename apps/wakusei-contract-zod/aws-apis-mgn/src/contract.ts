import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountIDSchema,
  ActionIDsSchema,
  ApplicationIDSchema,
  ApplicationIDsFilterSchema,
  ApplicationSchema,
  AssociateApplicationsResponseSchema,
  AssociateSourceServersResponseSchema,
  BooleanSchema,
  BoundedStringSchema,
  ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
  CloudWatchLogGroupNameSchema,
  DeleteApplicationResponseSchema,
  DeleteJobResponseSchema,
  DeleteLaunchConfigurationTemplateResponseSchema,
  DeleteReplicationConfigurationTemplateResponseSchema,
  DeleteSourceServerResponseSchema,
  DeleteWaveResponseSchema,
  DescribeJobLogItemsResponseSchema,
  DescribeJobsRequestFiltersJobIDsSchema,
  DescribeJobsResponseSchema,
  DescribeLaunchConfigurationTemplatesResponseSchema,
  DescribeReplicationConfigurationTemplatesResponseSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
  DescribeSourceServersResponseSchema,
  DescribeVcenterClientsResponseSchema,
  DisassociateApplicationsResponseSchema,
  DisassociateSourceServersResponseSchema,
  ISO8601DatetimeStringSchema,
  ImportIDsFilterSchema,
  InitializeServiceResponseSchema,
  LaunchConfigurationSchema,
  LaunchConfigurationTemplateIDSchema,
  LaunchConfigurationTemplateSchema,
  LifeCycleStatesSchema,
  ListApplicationsResponseSchema,
  ListExportErrorsResponseSchema,
  ListExportsRequestFiltersExportIDsSchema,
  ListExportsResponseSchema,
  ListImportErrorsResponseSchema,
  ListImportsResponseSchema,
  ListSourceServerActionsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTemplateActionsResponseSchema,
  ListWavesResponseSchema,
  PositiveIntegerSchema,
  PostLaunchActionsDeploymentTypeSchema,
  RemoveSourceServerActionResponseSchema,
  RemoveTemplateActionResponseSchema,
  ReplicationConfigurationReplicatedDiskSchema,
  ReplicationConfigurationSchema,
  ReplicationConfigurationTemplateIDSchema,
  ReplicationConfigurationTemplateSchema,
  ReplicationTypesSchema,
  S3BucketNameSchema,
  S3KeySchema,
  S3LogBucketNameSchema,
  SecurityGroupIDSchema,
  SourceServerActionDocumentSchema,
  SourceServerIDSchema,
  SourceServerSchema,
  SsmDocumentsSchema,
  SsmExternalParameterSchema,
  SsmParameterStoreParametersSchema,
  StartCutoverResponseSchema,
  StartExportResponseSchema,
  StartImportResponseSchema,
  StartTestResponseSchema,
  TagKeySchema,
  TagValueSchema,
  TemplateActionDocumentSchema,
  TerminateTargetInstancesResponseSchema,
  VolumeTypeSchema,
  WaveIDsFilterSchema,
  WaveSchema,
} from './components'

export const contract = {
  postArchiveApplication: oc
    .route({
      method: 'POST',
      path: '/ArchiveApplication',
      description: 'Archive application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
      }),
    )
    .output(ApplicationSchema),
  postArchiveWave: oc
    .route({
      method: 'POST',
      path: '/ArchiveWave',
      description: 'Archive wave.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        waveID: z
          .string()
          .regex(/^wave-[0-9a-zA-Z]{17}$/)
          .length(22)
          .meta({ description: 'Wave ID.' }),
      }),
    )
    .output(WaveSchema),
  postAssociateApplications: oc
    .route({
      method: 'POST',
      path: '/AssociateApplications',
      description: 'Associate applications to wave.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationIDs: z
          .array(ApplicationIDSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Application IDs list.' }),
        waveID: z
          .string()
          .regex(/^wave-[0-9a-zA-Z]{17}$/)
          .length(22)
          .meta({ description: 'Wave ID.' }),
      }),
    )
    .output(AssociateApplicationsResponseSchema),
  postAssociateSourceServers: oc
    .route({
      method: 'POST',
      path: '/AssociateSourceServers',
      description: 'Associate source servers to application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Source server IDs list.' }),
      }),
    )
    .output(AssociateSourceServersResponseSchema),
  postChangeServerLifeCycleState: oc
    .route({
      method: 'POST',
      path: '/ChangeServerLifeCycleState',
      description:
        'Allows the user to set the SourceServer.LifeCycle.state property for specific Source Server IDs to one of the following: READY_FOR_TEST or READY_FOR_CUTOVER. This command only works if the Source Server is already launchable (dataReplicationInfo.lagDuration is not null.)',
      successDescription: 'Success',
    })
    .input(
      z.object({
        lifeCycle: z
          .object({
            state: z
              .intersection(
                ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The request to change the source server migration lifecycle state.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The request to change the source server migration lifecycle state.',
          }),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({
            description:
              'The request to change the source server migration lifecycle state by source server ID.',
          }),
      }),
    )
    .output(SourceServerSchema),
  postCreateApplication: oc
    .route({
      method: 'POST',
      path: '/CreateApplication',
      description: 'Create application.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        description: z
          .string()
          .regex(/^[^\x00]*$/)
          .min(0)
          .max(600)
          .meta({ description: 'Application description.' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[^\s\x00]( *[^\s\x00])*$/)
          .min(1)
          .max(256)
          .meta({ description: 'Application name.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Application tags.' })
          .exactOptional(),
      }),
    )
    .output(ApplicationSchema),
  postCreateLaunchConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/CreateLaunchConfigurationTemplate',
      description: 'Creates a new Launch Configuration Template.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        associatePublicIpAddress: z
          .boolean()
          .meta({ description: 'Associate public Ip address.' })
          .exactOptional(),
        bootMode: z
          .enum(['LEGACY_BIOS', 'UEFI'])
          .meta({ description: 'Launch configuration template boot mode.' })
          .exactOptional(),
        copyPrivateIp: z.boolean().meta({ description: 'Copy private Ip.' }).exactOptional(),
        copyTags: z.boolean().meta({ description: 'Copy tags.' }).exactOptional(),
        enableMapAutoTagging: z
          .boolean()
          .meta({ description: 'Enable map auto tagging.' })
          .exactOptional(),
        largeVolumeConf: z
          .object({
            iops: z
              .intersection(
                PositiveIntegerSchema,
                z.any().meta({ description: 'Launch template disk iops configuration.' }),
              )
              .exactOptional(),
            throughput: z
              .intersection(
                PositiveIntegerSchema,
                z.any().meta({ description: 'Launch template disk throughput configuration.' }),
              )
              .exactOptional(),
            volumeType: z
              .intersection(
                VolumeTypeSchema,
                z.any().meta({ description: 'Launch template disk volume type configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Launch template disk configuration.' })
          .exactOptional(),
        launchDisposition: z
          .enum(['STOPPED', 'STARTED'])
          .meta({ description: 'Launch disposition.' })
          .exactOptional(),
        licensing: z
          .object({
            osByol: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Configure BYOL OS licensing.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configure Licensing.' })
          .exactOptional(),
        mapAutoTaggingMpeID: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Launch configuration template map auto tagging MPE ID.' })
          .exactOptional(),
        postLaunchActions: z
          .object({
            cloudWatchLogGroupName: z
              .intersection(
                CloudWatchLogGroupNameSchema,
                z
                  .any()
                  .meta({
                    description: "AWS Systems Manager Command's CloudWatch log group name.",
                  }),
              )
              .exactOptional(),
            deployment: z
              .intersection(
                PostLaunchActionsDeploymentTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                  }),
              )
              .exactOptional(),
            s3LogBucket: z
              .intersection(
                S3LogBucketNameSchema,
                z.any().meta({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
              )
              .exactOptional(),
            s3OutputKeyPrefix: z
              .intersection(
                BoundedStringSchema,
                z
                  .any()
                  .meta({
                    description: "AWS Systems Manager Command's logs S3 output key prefix.",
                  }),
              )
              .exactOptional(),
            ssmDocuments: z
              .intersection(
                SsmDocumentsSchema,
                z.any().meta({ description: 'AWS Systems Manager Documents.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Post Launch Actions to executed on the Test or Cutover instance.' })
          .exactOptional(),
        smallVolumeConf: z
          .object({
            iops: z
              .intersection(
                PositiveIntegerSchema,
                z.any().meta({ description: 'Launch template disk iops configuration.' }),
              )
              .exactOptional(),
            throughput: z
              .intersection(
                PositiveIntegerSchema,
                z.any().meta({ description: 'Launch template disk throughput configuration.' }),
              )
              .exactOptional(),
            volumeType: z
              .intersection(
                VolumeTypeSchema,
                z.any().meta({ description: 'Launch template disk volume type configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Launch template disk configuration.' })
          .exactOptional(),
        smallVolumeMaxSize: z
          .int()
          .min(0)
          .meta({ description: 'Small volume maximum size.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Request to associate tags during creation of a Launch Configuration Template.',
          })
          .exactOptional(),
        targetInstanceTypeRightSizingMethod: z
          .enum(['NONE', 'BASIC'])
          .meta({ description: 'Target instance type right-sizing method.' })
          .exactOptional(),
      }),
    )
    .output(LaunchConfigurationTemplateSchema),
  postCreateReplicationConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/CreateReplicationConfigurationTemplate',
      description: 'Creates a new ReplicationConfigurationTemplate.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        associateDefaultSecurityGroup: z
          .boolean()
          .meta({
            description:
              'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
          }),
        bandwidthThrottling: z
          .int()
          .min(0)
          .meta({
            description:
              'Request to configure bandwidth throttling during Replication Settings template creation.',
          }),
        createPublicIP: z
          .boolean()
          .meta({
            description:
              'Request to create Public IP during Replication Settings template creation.',
          }),
        dataPlaneRouting: z
          .enum(['PRIVATE_IP', 'PUBLIC_IP'])
          .meta({
            description:
              'Request to configure data plane routing during Replication Settings template creation.',
          }),
        defaultLargeStagingDiskType: z
          .enum(['GP2', 'ST1', 'GP3'])
          .meta({
            description:
              'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
          }),
        ebsEncryption: z
          .enum(['DEFAULT', 'CUSTOM'])
          .meta({
            description:
              'Request to configure EBS encryption during Replication Settings template creation.',
          }),
        ebsEncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'Request to configure an EBS encryption key during Replication Settings template creation.',
          })
          .exactOptional(),
        replicationServerInstanceType: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              'Request to configure the Replication Server instance type during Replication Settings template creation.',
          }),
        replicationServersSecurityGroupsIDs: z
          .array(SecurityGroupIDSchema)
          .min(0)
          .max(32)
          .meta({
            description:
              'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
          }),
        stagingAreaSubnetId: z
          .string()
          .regex(/^subnet-[0-9a-fA-F]{8,}$/)
          .min(0)
          .max(255)
          .meta({
            description:
              'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
          }),
        stagingAreaTags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Request to configure Staging Area tags during Replication Settings template creation.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'Request to configure tags during Replication Settings template creation.',
          })
          .exactOptional(),
        useDedicatedReplicationServer: z
          .boolean()
          .meta({
            description:
              'Request to use Dedicated Replication Servers during Replication Settings template creation.',
          }),
      }),
    )
    .output(ReplicationConfigurationTemplateSchema),
  postCreateWave: oc
    .route({
      method: 'POST',
      path: '/CreateWave',
      description: 'Create wave.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      z.object({
        description: z
          .string()
          .regex(/^[^\x00]*$/)
          .min(0)
          .max(600)
          .meta({ description: 'Wave description.' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[^\s\x00]( *[^\s\x00])*$/)
          .min(1)
          .max(256)
          .meta({ description: 'Wave name.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Wave tags.' })
          .exactOptional(),
      }),
    )
    .output(WaveSchema),
  postDeleteApplication: oc
    .route({
      method: 'POST',
      path: '/DeleteApplication',
      description: 'Delete application.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
      }),
    )
    .output(DeleteApplicationResponseSchema),
  postDeleteJob: oc
    .route({
      method: 'POST',
      path: '/DeleteJob',
      description: 'Deletes a single Job by ID.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        jobID: z
          .string()
          .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
          .length(24)
          .meta({ description: 'Request to delete Job from service by Job ID.' }),
      }),
    )
    .output(DeleteJobResponseSchema),
  postDeleteLaunchConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/DeleteLaunchConfigurationTemplate',
      description: 'Deletes a single Launch Configuration Template by ID.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        launchConfigurationTemplateID: z
          .string()
          .regex(/^lct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'ID of resource to be deleted.' }),
      }),
    )
    .output(DeleteLaunchConfigurationTemplateResponseSchema),
  postDeleteReplicationConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/DeleteReplicationConfigurationTemplate',
      description: 'Deletes a single Replication Configuration Template by ID',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        replicationConfigurationTemplateID: z
          .string()
          .regex(/^rct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({
            description:
              'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
          }),
      }),
    )
    .output(DeleteReplicationConfigurationTemplateResponseSchema),
  postDeleteSourceServer: oc
    .route({
      method: 'POST',
      path: '/DeleteSourceServer',
      description: 'Deletes a single source server by ID.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Request to delete Source Server from service by Server ID.' }),
      }),
    )
    .output(DeleteSourceServerResponseSchema),
  postDeleteVcenterClient: oc
    .route({
      method: 'POST',
      path: '/DeleteVcenterClient',
      description: 'Deletes a given vCenter client by ID.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        vcenterClientID: z
          .string()
          .regex(/^vcc-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'ID of resource to be deleted.' }),
      }),
    ),
  postDeleteWave: oc
    .route({
      method: 'POST',
      path: '/DeleteWave',
      description: 'Delete wave.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        waveID: z
          .string()
          .regex(/^wave-[0-9a-zA-Z]{17}$/)
          .length(22)
          .meta({ description: 'Wave ID.' }),
      }),
    )
    .output(DeleteWaveResponseSchema),
  postDescribeJobLogItems: oc
    .route({
      method: 'POST',
      path: '/DescribeJobLogItems',
      description: 'Retrieves detailed job log items with paging.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        jobID: z
          .string()
          .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
          .length(24)
          .meta({ description: 'Request to describe Job log job ID.' }),
      }),
    )
    .output(DescribeJobLogItemsResponseSchema),
  postDescribeJobs: oc
    .route({
      method: 'POST',
      path: '/DescribeJobs',
      description:
        'Returns a list of Jobs. Use the JobsID and fromDate and toData filters to limit which jobs are returned. The response is sorted by creationDataTime - latest date first. Jobs are normally created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            fromDate: z
              .intersection(
                ISO8601DatetimeStringSchema,
                z.any().meta({ description: 'Request to describe Job log filters by date.' }),
              )
              .exactOptional(),
            jobIDs: z
              .intersection(
                DescribeJobsRequestFiltersJobIDsSchema,
                z.any().meta({ description: 'Request to describe Job log filters by job ID.' }),
              )
              .exactOptional(),
            toDate: z
              .intersection(
                ISO8601DatetimeStringSchema,
                z.any().meta({ description: 'Request to describe job log items by last date.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Request to describe Job log filters.' })
          .exactOptional(),
      }),
    )
    .output(DescribeJobsResponseSchema),
  postDescribeLaunchConfigurationTemplates: oc
    .route({
      method: 'POST',
      path: '/DescribeLaunchConfigurationTemplates',
      description:
        'Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        launchConfigurationTemplateIDs: z
          .array(LaunchConfigurationTemplateIDSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeLaunchConfigurationTemplatesResponseSchema),
  postDescribeReplicationConfigurationTemplates: oc
    .route({
      method: 'POST',
      path: '/DescribeReplicationConfigurationTemplates',
      description: 'Lists all ReplicationConfigurationTemplates, filtered by Source Server IDs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        replicationConfigurationTemplateIDs: z
          .array(ReplicationConfigurationTemplateIDSchema)
          .min(0)
          .max(200)
          .meta({
            description: 'Request to describe Replication Configuration template by template IDs.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationConfigurationTemplatesResponseSchema),
  postDescribeSourceServers: oc
    .route({
      method: 'POST',
      path: '/DescribeSourceServers',
      description: 'Retrieves all SourceServers or multiple SourceServers by ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            applicationIDs: z
              .intersection(
                DescribeSourceServersRequestApplicationIDsSchema,
                z
                  .any()
                  .meta({
                    description: 'Request to filter Source Servers list by application IDs.',
                  }),
              )
              .exactOptional(),
            isArchived: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Request to filter Source Servers list by archived.' }),
              )
              .exactOptional(),
            lifeCycleStates: z
              .intersection(
                LifeCycleStatesSchema,
                z
                  .any()
                  .meta({
                    description: 'Request to filter Source Servers list by life cycle states.',
                  }),
              )
              .exactOptional(),
            replicationTypes: z
              .intersection(
                ReplicationTypesSchema,
                z
                  .any()
                  .meta({
                    description: 'Request to filter Source Servers list by replication type.',
                  }),
              )
              .exactOptional(),
            sourceServerIDs: z
              .intersection(
                DescribeSourceServersRequestFiltersIDsSchema,
                z
                  .any()
                  .meta({
                    description: 'Request to filter Source Servers list by Source Server ID.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Request to filter Source Servers list.' })
          .exactOptional(),
      }),
    )
    .output(DescribeSourceServersResponseSchema),
  getDescribeVcenterClients: oc
    .route({
      method: 'GET',
      path: '/DescribeVcenterClients',
      description: 'Returns a list of the installed vCenter clients.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().min(0).max(2048).exactOptional(),
      }),
    )
    .output(DescribeVcenterClientsResponseSchema),
  postDisassociateApplications: oc
    .route({
      method: 'POST',
      path: '/DisassociateApplications',
      description: 'Disassociate applications from wave.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationIDs: z
          .array(ApplicationIDSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Application IDs list.' }),
        waveID: z
          .string()
          .regex(/^wave-[0-9a-zA-Z]{17}$/)
          .length(22)
          .meta({ description: 'Wave ID.' }),
      }),
    )
    .output(DisassociateApplicationsResponseSchema),
  postDisassociateSourceServers: oc
    .route({
      method: 'POST',
      path: '/DisassociateSourceServers',
      description: 'Disassociate source servers from application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(50)
          .meta({ description: 'Source server IDs list.' }),
      }),
    )
    .output(DisassociateSourceServersResponseSchema),
  postDisconnectFromService: oc
    .route({
      method: 'POST',
      path: '/DisconnectFromService',
      description:
        'Disconnects specific Source Servers from Application Migration Service. Data replication is stopped immediately. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. If the agent on the source server has not been prevented from communicating with the Application Migration Service service, then it will receive a command to uninstall itself (within approximately 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be set to DISCONNECTED; The totalStorageBytes property for each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Request to disconnect Source Server from service by Server ID.' }),
      }),
    )
    .output(SourceServerSchema),
  postFinalizeCutover: oc
    .route({
      method: 'POST',
      path: '/FinalizeCutover',
      description:
        'Finalizes the cutover immediately for specific Source Servers. All AWS resources created by Application Migration Service for enabling the replication of these source servers will be terminated / deleted within 90 minutes. Launched Test or Cutover instances will NOT be terminated. The AWS Replication Agent will receive a command to uninstall itself (within 10 minutes). The following properties of the SourceServer will be changed immediately: dataReplicationInfo.dataReplicationState will be changed to DISCONNECTED; The SourceServer.lifeCycle.state will be changed to CUTOVER; The totalStorageBytes property fo each of dataReplicationInfo.replicatedDisks will be set to zero; dataReplicationInfo.lagDuration and dataReplicationInfo.lagDuration will be nullified.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Request to finalize Cutover by Source Server ID.' }),
      }),
    )
    .output(SourceServerSchema),
  postGetLaunchConfiguration: oc
    .route({
      method: 'POST',
      path: '/GetLaunchConfiguration',
      description: 'Lists all LaunchConfigurations available, filtered by Source Server IDs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({
            description: 'Request to get Launch Configuration information by Source Server ID.',
          }),
      }),
    )
    .output(LaunchConfigurationSchema),
  postGetReplicationConfiguration: oc
    .route({
      method: 'POST',
      path: '/GetReplicationConfiguration',
      description: 'Lists all ReplicationConfigurations, filtered by Source Server ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Request to get Replication Configuration by Source Server ID.' }),
      }),
    )
    .output(ReplicationConfigurationSchema),
  postInitializeService: oc
    .route({
      method: 'POST',
      path: '/InitializeService',
      description: 'Initialize Application Migration Service.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .output(InitializeServiceResponseSchema),
  postListApplications: oc
    .route({
      method: 'POST',
      path: '/ListApplications',
      description: 'Retrieves all applications or multiple applications by ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            applicationIDs: z
              .intersection(
                ApplicationIDsFilterSchema,
                z.any().meta({ description: 'Filter applications list by application ID.' }),
              )
              .exactOptional(),
            isArchived: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Filter applications list by archival status.' }),
              )
              .exactOptional(),
            waveIDs: z
              .intersection(
                WaveIDsFilterSchema,
                z.any().meta({ description: 'Filter applications list by wave ID.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Applications list filters.' })
          .exactOptional(),
      }),
    )
    .output(ListApplicationsResponseSchema),
  postListExportErrors: oc
    .route({
      method: 'POST',
      path: '/ListExportErrors',
      description: 'List export errors.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        exportID: z
          .string()
          .regex(/^export-[0-9a-zA-Z]{17}$/)
          .length(24)
          .meta({ description: 'List export errors request export id.' }),
      }),
    )
    .output(ListExportErrorsResponseSchema),
  postListExports: oc
    .route({
      method: 'POST',
      path: '/ListExports',
      description: 'List exports.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            exportIDs: z
              .intersection(
                ListExportsRequestFiltersExportIDsSchema,
                z.any().meta({ description: 'List exports request filters export ids.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'List exports request filters.' })
          .exactOptional(),
      }),
    )
    .output(ListExportsResponseSchema),
  postListImportErrors: oc
    .route({
      method: 'POST',
      path: '/ListImportErrors',
      description: 'List import errors.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        importID: z
          .string()
          .regex(/^import-[0-9a-zA-Z]{17}$/)
          .length(24)
          .meta({ description: 'List import errors request import id.' }),
      }),
    )
    .output(ListImportErrorsResponseSchema),
  postListImports: oc
    .route({
      method: 'POST',
      path: '/ListImports',
      description: 'List imports.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            importIDs: z
              .intersection(
                ImportIDsFilterSchema,
                z.any().meta({ description: 'List imports request filters import IDs.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'List imports request filters.' })
          .exactOptional(),
      }),
    )
    .output(ListImportsResponseSchema),
  postListSourceServerActions: oc
    .route({
      method: 'POST',
      path: '/ListSourceServerActions',
      description: 'List source server post migration custom actions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            actionIDs: z
              .intersection(
                ActionIDsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Action IDs to filter source server post migration custom actions by.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Source server post migration custom action filters.' })
          .exactOptional(),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Source server ID.' }),
      }),
    )
    .output(ListSourceServerActionsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'List all tags for your Application Migration Service resources.',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string().min(20).max(2048) }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        'Adds or overwrites only the specified tags for the specified Application Migration Service resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(20).max(2048),
        tags: z.record(z.string(), TagValueSchema).meta({ description: 'Tag resource by Tags.' }),
      }),
    ),
  postListTemplateActions: oc
    .route({
      method: 'POST',
      path: '/ListTemplateActions',
      description: 'List template post migration custom actions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            actionIDs: z
              .intersection(
                ActionIDsSchema,
                z
                  .any()
                  .meta({
                    description: 'Action IDs to filter template post migration custom actions by.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Template post migration custom action filters.' })
          .exactOptional(),
        launchConfigurationTemplateID: z
          .string()
          .regex(/^lct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Launch configuration template ID.' }),
      }),
    )
    .output(ListTemplateActionsResponseSchema),
  postListWaves: oc
    .route({
      method: 'POST',
      path: '/ListWaves',
      description: 'Retrieves all waves or multiple waves by ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            isArchived: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Filter waves list by archival status.' }),
              )
              .exactOptional(),
            waveIDs: z
              .intersection(
                WaveIDsFilterSchema,
                z.any().meta({ description: 'Filter waves list by wave ID.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Waves list filters.' })
          .exactOptional(),
      }),
    )
    .output(ListWavesResponseSchema),
  postMarkAsArchived: oc
    .route({
      method: 'POST',
      path: '/MarkAsArchived',
      description:
        'Archives specific Source Servers by setting the SourceServer.isArchived property to true for specified SourceServers by ID. This command only works for SourceServers with a lifecycle. state which equals DISCONNECTED or CUTOVER.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Mark as archived by Source Server ID.' }),
      }),
    )
    .output(SourceServerSchema),
  postPutSourceServerAction: oc
    .route({
      method: 'POST',
      path: '/PutSourceServerAction',
      description: 'Put source server post migration custom action.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        actionID: z
          .string()
          .regex(/[0-9a-zA-Z]$/)
          .min(1)
          .max(64)
          .meta({ description: 'Source server post migration custom action ID.' }),
        actionName: z
          .string()
          .regex(/^[^\s\x00]( *[^\s\x00])*$/)
          .min(1)
          .max(256)
          .meta({ description: 'Source server post migration custom action name.' }),
        active: z
          .boolean()
          .meta({ description: 'Source server post migration custom action active status.' })
          .exactOptional(),
        category: z
          .enum([
            'DISASTER_RECOVERY',
            'OPERATING_SYSTEM',
            'LICENSE_AND_SUBSCRIPTION',
            'VALIDATION',
            'OBSERVABILITY',
            'SECURITY',
            'NETWORKING',
            'CONFIGURATION',
            'BACKUP',
            'OTHER',
          ])
          .meta({ description: 'Source server post migration custom action category.' })
          .exactOptional(),
        description: z
          .string()
          .regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
          .min(0)
          .max(256)
          .meta({ description: 'Source server post migration custom action description.' })
          .exactOptional(),
        documentIdentifier: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Source server post migration custom action document identifier.' }),
        documentVersion: z
          .string()
          .regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
          .meta({ description: 'Source server post migration custom action document version.' })
          .exactOptional(),
        externalParameters: z
          .record(z.string(), SsmExternalParameterSchema)
          .meta({ description: 'Source server post migration custom action external parameters.' })
          .exactOptional(),
        mustSucceedForCutover: z
          .boolean()
          .meta({
            description: 'Source server post migration custom action must succeed for cutover.',
          })
          .exactOptional(),
        order: z
          .int()
          .min(1001)
          .max(10000)
          .meta({ description: 'Source server post migration custom action order.' }),
        parameters: z
          .record(z.string(), SsmParameterStoreParametersSchema)
          .meta({ description: 'Source server post migration custom action parameters.' })
          .exactOptional(),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Source server ID.' }),
        timeoutSeconds: z
          .int()
          .min(1)
          .meta({ description: 'Source server post migration custom action timeout in seconds.' })
          .exactOptional(),
      }),
    )
    .output(SourceServerActionDocumentSchema),
  postPutTemplateAction: oc
    .route({
      method: 'POST',
      path: '/PutTemplateAction',
      description: 'Put template post migration custom action.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        actionID: z
          .string()
          .regex(/[0-9a-zA-Z]$/)
          .min(1)
          .max(64)
          .meta({ description: 'Template post migration custom action ID.' }),
        actionName: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Template post migration custom action name.' }),
        active: z
          .boolean()
          .meta({ description: 'Template post migration custom action active status.' })
          .exactOptional(),
        category: z
          .enum([
            'DISASTER_RECOVERY',
            'OPERATING_SYSTEM',
            'LICENSE_AND_SUBSCRIPTION',
            'VALIDATION',
            'OBSERVABILITY',
            'SECURITY',
            'NETWORKING',
            'CONFIGURATION',
            'BACKUP',
            'OTHER',
          ])
          .meta({ description: 'Template post migration custom action category.' })
          .exactOptional(),
        description: z
          .string()
          .regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
          .min(0)
          .max(256)
          .meta({ description: 'Template post migration custom action description.' })
          .exactOptional(),
        documentIdentifier: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Template post migration custom action document identifier.' }),
        documentVersion: z
          .string()
          .regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
          .meta({ description: 'Template post migration custom action document version.' })
          .exactOptional(),
        externalParameters: z
          .record(z.string(), SsmExternalParameterSchema)
          .meta({ description: 'Template post migration custom action external parameters.' })
          .exactOptional(),
        launchConfigurationTemplateID: z
          .string()
          .regex(/^lct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Launch configuration template ID.' }),
        mustSucceedForCutover: z
          .boolean()
          .meta({ description: 'Template post migration custom action must succeed for cutover.' })
          .exactOptional(),
        operatingSystem: z
          .string()
          .regex(/^(linux|windows)$/)
          .meta({
            description:
              'Operating system eligible for this template post migration custom action.',
          })
          .exactOptional(),
        order: z
          .int()
          .min(1001)
          .max(10000)
          .meta({ description: 'Template post migration custom action order.' }),
        parameters: z
          .record(z.string(), SsmParameterStoreParametersSchema)
          .meta({ description: 'Template post migration custom action parameters.' })
          .exactOptional(),
        timeoutSeconds: z
          .int()
          .min(1)
          .meta({ description: 'Template post migration custom action timeout in seconds.' })
          .exactOptional(),
      }),
    )
    .output(TemplateActionDocumentSchema),
  postRemoveSourceServerAction: oc
    .route({
      method: 'POST',
      path: '/RemoveSourceServerAction',
      description: 'Remove source server post migration custom action.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        actionID: z
          .string()
          .regex(/[0-9a-zA-Z]$/)
          .min(1)
          .max(64)
          .meta({ description: 'Source server post migration custom action ID to remove.' }),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Source server ID of the post migration custom action to remove.' }),
      }),
    )
    .output(RemoveSourceServerActionResponseSchema),
  postRemoveTemplateAction: oc
    .route({
      method: 'POST',
      path: '/RemoveTemplateAction',
      description: 'Remove template post migration custom action.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        actionID: z
          .string()
          .regex(/[0-9a-zA-Z]$/)
          .min(1)
          .max(64)
          .meta({ description: 'Template post migration custom action ID to remove.' }),
        launchConfigurationTemplateID: z
          .string()
          .regex(/^lct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({
            description:
              'Launch configuration template ID of the post migration custom action to remove.',
          }),
      }),
    )
    .output(RemoveTemplateActionResponseSchema),
  postRetryDataReplication: oc
    .route({
      method: 'POST',
      path: '/RetryDataReplication',
      description:
        'Causes the data replication initiation sequence to begin immediately upon next Handshake for specified SourceServer IDs, regardless of when the previous initiation started. This command will not work if the SourceServer is not stalled or is in a DISCONNECTED or STOPPED state.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Retry data replication for Source Server ID.' }),
      }),
    )
    .output(SourceServerSchema),
  postStartCutover: oc
    .route({
      method: 'POST',
      path: '/StartCutover',
      description:
        'Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(200)
          .meta({ description: 'Start Cutover by Source Server IDs.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Start Cutover by Tags.' })
          .exactOptional(),
      }),
    )
    .output(StartCutoverResponseSchema),
  postStartExport: oc
    .route({
      method: 'POST',
      path: '/StartExport',
      description: 'Start export.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        s3Bucket: z
          .string()
          .regex(/^[a-zA-Z0-9.\-_]{1,255}$/)
          .meta({ description: 'Start export request s3 bucket.' }),
        s3BucketOwner: z
          .string()
          .regex(/[0-9]{12,}/)
          .length(12)
          .meta({ description: 'Start export request s3 bucket owner.' })
          .exactOptional(),
        s3Key: z
          .string()
          .regex(/^[^\x00]{1,1020}\.csv$/)
          .meta({ description: 'Start export request s3key.' }),
      }),
    )
    .output(StartExportResponseSchema),
  postStartImport: oc
    .route({
      method: 'POST',
      path: '/StartImport',
      description: 'Start import.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'Start import request client token.' })
          .exactOptional(),
        s3BucketSource: z
          .object({
            s3Bucket: z
              .intersection(
                S3BucketNameSchema,
                z.any().meta({ description: 'S3 bucket source s3 bucket.' }),
              )
              .exactOptional(),
            s3BucketOwner: z
              .intersection(
                AccountIDSchema,
                z.any().meta({ description: 'S3 bucket source s3 bucket owner.' }),
              )
              .exactOptional(),
            s3Key: z
              .intersection(S3KeySchema, z.any().meta({ description: 'S3 bucket source s3 key.' }))
              .exactOptional(),
          })
          .meta({ description: 'S3 bucket source.' }),
      }),
    )
    .output(StartImportResponseSchema),
  postStartReplication: oc
    .route({
      method: 'POST',
      path: '/StartReplication',
      description: 'Starts replication for SNAPSHOT_SHIPPING agents.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'ID of source server on which to start replication.' }),
      }),
    )
    .output(SourceServerSchema),
  postStartTest: oc
    .route({
      method: 'POST',
      path: '/StartTest',
      description:
        'Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to TESTING.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(200)
          .meta({ description: 'Start Test for Source Server IDs.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Start Test by Tags.' })
          .exactOptional(),
      }),
    )
    .output(StartTestResponseSchema),
  postTerminateTargetInstances: oc
    .route({
      method: 'POST',
      path: '/TerminateTargetInstances',
      description:
        'Starts a job that terminates specific launched EC2 Test and Cutover instances. This command will not work for any Source Server with a lifecycle.state of TESTING, CUTTING_OVER, or CUTOVER.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      z.object({
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(200)
          .meta({ description: 'Terminate Target instance by Source Server IDs.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Terminate Target instance by Tags.' })
          .exactOptional(),
      }),
    )
    .output(TerminateTargetInstancesResponseSchema),
  postUnarchiveApplication: oc
    .route({
      method: 'POST',
      path: '/UnarchiveApplication',
      description: 'Unarchive application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
      }),
    )
    .output(ApplicationSchema),
  postUnarchiveWave: oc
    .route({
      method: 'POST',
      path: '/UnarchiveWave',
      description: 'Unarchive wave.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        waveID: z
          .string()
          .regex(/^wave-[0-9a-zA-Z]{17}$/)
          .length(22)
          .meta({ description: 'Wave ID.' }),
      }),
    )
    .output(WaveSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        'Deletes the specified set of tags from the specified set of Application Migration Service resources.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string().min(20).max(2048),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
        ),
      }),
    ),
  postUpdateApplication: oc
    .route({
      method: 'POST',
      path: '/UpdateApplication',
      description: 'Update application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        applicationID: z
          .string()
          .regex(/^app-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Application ID.' }),
        description: z
          .string()
          .regex(/^[^\x00]*$/)
          .min(0)
          .max(600)
          .meta({ description: 'Application description.' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[^\s\x00]( *[^\s\x00])*$/)
          .min(1)
          .max(256)
          .meta({ description: 'Application name.' })
          .exactOptional(),
      }),
    )
    .output(ApplicationSchema),
  postUpdateLaunchConfiguration: oc
    .route({
      method: 'POST',
      path: '/UpdateLaunchConfiguration',
      description: 'Updates multiple LaunchConfigurations by Source Server ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        bootMode: z
          .enum(['LEGACY_BIOS', 'UEFI'])
          .meta({ description: 'Update Launch configuration boot mode request.' })
          .exactOptional(),
        copyPrivateIp: z
          .boolean()
          .meta({ description: 'Update Launch configuration copy Private IP request.' })
          .exactOptional(),
        copyTags: z
          .boolean()
          .meta({ description: 'Update Launch configuration copy Tags request.' })
          .exactOptional(),
        enableMapAutoTagging: z
          .boolean()
          .meta({ description: 'Enable map auto tagging.' })
          .exactOptional(),
        launchDisposition: z
          .enum(['STOPPED', 'STARTED'])
          .meta({ description: 'Update Launch configuration launch disposition request.' })
          .exactOptional(),
        licensing: z
          .object({
            osByol: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Configure BYOL OS licensing.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configure Licensing.' })
          .exactOptional(),
        mapAutoTaggingMpeID: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Launch configuration map auto tagging MPE ID.' })
          .exactOptional(),
        name: z
          .string()
          .min(0)
          .max(128)
          .meta({ description: 'Update Launch configuration name request.' })
          .exactOptional(),
        postLaunchActions: z
          .object({
            cloudWatchLogGroupName: z
              .intersection(
                CloudWatchLogGroupNameSchema,
                z
                  .any()
                  .meta({
                    description: "AWS Systems Manager Command's CloudWatch log group name.",
                  }),
              )
              .exactOptional(),
            deployment: z
              .intersection(
                PostLaunchActionsDeploymentTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                  }),
              )
              .exactOptional(),
            s3LogBucket: z
              .intersection(
                S3LogBucketNameSchema,
                z.any().meta({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
              )
              .exactOptional(),
            s3OutputKeyPrefix: z
              .intersection(
                BoundedStringSchema,
                z
                  .any()
                  .meta({
                    description: "AWS Systems Manager Command's logs S3 output key prefix.",
                  }),
              )
              .exactOptional(),
            ssmDocuments: z
              .intersection(
                SsmDocumentsSchema,
                z.any().meta({ description: 'AWS Systems Manager Documents.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Post Launch Actions to executed on the Test or Cutover instance.' })
          .exactOptional(),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Update Launch configuration by Source Server ID request.' }),
        targetInstanceTypeRightSizingMethod: z
          .enum(['NONE', 'BASIC'])
          .meta({
            description: 'Update Launch configuration Target instance right sizing request.',
          })
          .exactOptional(),
      }),
    )
    .output(LaunchConfigurationSchema),
  postUpdateLaunchConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/UpdateLaunchConfigurationTemplate',
      description: 'Updates an existing Launch Configuration Template by ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        associatePublicIpAddress: z
          .boolean()
          .meta({ description: 'Associate public Ip address.' })
          .exactOptional(),
        bootMode: z
          .enum(['LEGACY_BIOS', 'UEFI'])
          .meta({ description: 'Launch configuration template boot mode.' })
          .exactOptional(),
        copyPrivateIp: z.boolean().meta({ description: 'Copy private Ip.' }).exactOptional(),
        copyTags: z.boolean().meta({ description: 'Copy tags.' }).exactOptional(),
        enableMapAutoTagging: z
          .boolean()
          .meta({ description: 'Enable map auto tagging.' })
          .exactOptional(),
        largeVolumeConf: z
          .object({
            iops: z
              .intersection(
                PositiveIntegerSchema,
                z.any().meta({ description: 'Launch template disk iops configuration.' }),
              )
              .exactOptional(),
            throughput: z
              .intersection(
                PositiveIntegerSchema,
                z.any().meta({ description: 'Launch template disk throughput configuration.' }),
              )
              .exactOptional(),
            volumeType: z
              .intersection(
                VolumeTypeSchema,
                z.any().meta({ description: 'Launch template disk volume type configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Launch template disk configuration.' })
          .exactOptional(),
        launchConfigurationTemplateID: z
          .string()
          .regex(/^lct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Launch Configuration Template ID.' }),
        launchDisposition: z
          .enum(['STOPPED', 'STARTED'])
          .meta({ description: 'Launch disposition.' })
          .exactOptional(),
        licensing: z
          .object({
            osByol: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Configure BYOL OS licensing.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configure Licensing.' })
          .exactOptional(),
        mapAutoTaggingMpeID: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Launch configuration template map auto tagging MPE ID.' })
          .exactOptional(),
        postLaunchActions: z
          .object({
            cloudWatchLogGroupName: z
              .intersection(
                CloudWatchLogGroupNameSchema,
                z
                  .any()
                  .meta({
                    description: "AWS Systems Manager Command's CloudWatch log group name.",
                  }),
              )
              .exactOptional(),
            deployment: z
              .intersection(
                PostLaunchActionsDeploymentTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                  }),
              )
              .exactOptional(),
            s3LogBucket: z
              .intersection(
                S3LogBucketNameSchema,
                z.any().meta({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
              )
              .exactOptional(),
            s3OutputKeyPrefix: z
              .intersection(
                BoundedStringSchema,
                z
                  .any()
                  .meta({
                    description: "AWS Systems Manager Command's logs S3 output key prefix.",
                  }),
              )
              .exactOptional(),
            ssmDocuments: z
              .intersection(
                SsmDocumentsSchema,
                z.any().meta({ description: 'AWS Systems Manager Documents.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Post Launch Actions to executed on the Test or Cutover instance.' })
          .exactOptional(),
        smallVolumeConf: z
          .object({
            iops: z
              .intersection(
                PositiveIntegerSchema,
                z.any().meta({ description: 'Launch template disk iops configuration.' }),
              )
              .exactOptional(),
            throughput: z
              .intersection(
                PositiveIntegerSchema,
                z.any().meta({ description: 'Launch template disk throughput configuration.' }),
              )
              .exactOptional(),
            volumeType: z
              .intersection(
                VolumeTypeSchema,
                z.any().meta({ description: 'Launch template disk volume type configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Launch template disk configuration.' })
          .exactOptional(),
        smallVolumeMaxSize: z
          .int()
          .min(0)
          .meta({ description: 'Small volume maximum size.' })
          .exactOptional(),
        targetInstanceTypeRightSizingMethod: z
          .enum(['NONE', 'BASIC'])
          .meta({ description: 'Target instance type right-sizing method.' })
          .exactOptional(),
      }),
    )
    .output(LaunchConfigurationTemplateSchema),
  postUpdateReplicationConfiguration: oc
    .route({
      method: 'POST',
      path: '/UpdateReplicationConfiguration',
      description: 'Allows you to update multiple ReplicationConfigurations by Source Server ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        associateDefaultSecurityGroup: z
          .boolean()
          .meta({
            description:
              'Update replication configuration associate default Application Migration Service Security group request.',
          })
          .exactOptional(),
        bandwidthThrottling: z
          .int()
          .min(0)
          .meta({ description: 'Update replication configuration bandwidth throttling request.' })
          .exactOptional(),
        createPublicIP: z
          .boolean()
          .meta({ description: 'Update replication configuration create Public IP request.' })
          .exactOptional(),
        dataPlaneRouting: z
          .enum(['PRIVATE_IP', 'PUBLIC_IP'])
          .meta({ description: 'Update replication configuration data plane routing request.' })
          .exactOptional(),
        defaultLargeStagingDiskType: z
          .enum(['GP2', 'ST1', 'GP3'])
          .meta({
            description:
              'Update replication configuration use default large Staging Disk type request.',
          })
          .exactOptional(),
        ebsEncryption: z
          .enum(['DEFAULT', 'CUSTOM'])
          .meta({ description: 'Update replication configuration EBS encryption request.' })
          .exactOptional(),
        ebsEncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({ description: 'Update replication configuration EBS encryption key ARN request.' })
          .exactOptional(),
        name: z
          .string()
          .min(0)
          .max(128)
          .meta({ description: 'Update replication configuration name request.' })
          .exactOptional(),
        replicatedDisks: z
          .array(ReplicationConfigurationReplicatedDiskSchema)
          .min(0)
          .max(60)
          .meta({ description: 'Update replication configuration replicated disks request.' })
          .exactOptional(),
        replicationServerInstanceType: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              'Update replication configuration Replication Server instance type request.',
          })
          .exactOptional(),
        replicationServersSecurityGroupsIDs: z
          .array(SecurityGroupIDSchema)
          .min(0)
          .max(32)
          .meta({
            description:
              'Update replication configuration Replication Server Security Groups IDs request.',
          })
          .exactOptional(),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'Update replication configuration Source Server ID request.' }),
        stagingAreaSubnetId: z
          .string()
          .regex(/^subnet-[0-9a-fA-F]{8,}$/)
          .min(0)
          .max(255)
          .meta({ description: 'Update replication configuration Staging Area subnet request.' })
          .exactOptional(),
        stagingAreaTags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Update replication configuration Staging Area Tags request.' })
          .exactOptional(),
        useDedicatedReplicationServer: z
          .boolean()
          .meta({
            description:
              'Update replication configuration use dedicated Replication Server request.',
          })
          .exactOptional(),
      }),
    )
    .output(ReplicationConfigurationSchema),
  postUpdateReplicationConfigurationTemplate: oc
    .route({
      method: 'POST',
      path: '/UpdateReplicationConfigurationTemplate',
      description: 'Updates multiple ReplicationConfigurationTemplates by ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        arn: z
          .string()
          .min(20)
          .max(2048)
          .meta({ description: 'Update replication configuration template ARN request.' })
          .exactOptional(),
        associateDefaultSecurityGroup: z
          .boolean()
          .meta({
            description:
              'Update replication configuration template associate default Application Migration Service Security group request.',
          })
          .exactOptional(),
        bandwidthThrottling: z
          .int()
          .min(0)
          .meta({
            description: 'Update replication configuration template bandwidth throttling request.',
          })
          .exactOptional(),
        createPublicIP: z
          .boolean()
          .meta({
            description: 'Update replication configuration template create Public IP request.',
          })
          .exactOptional(),
        dataPlaneRouting: z
          .enum(['PRIVATE_IP', 'PUBLIC_IP'])
          .meta({
            description: 'Update replication configuration template data plane routing request.',
          })
          .exactOptional(),
        defaultLargeStagingDiskType: z
          .enum(['GP2', 'ST1', 'GP3'])
          .meta({
            description:
              'Update replication configuration template use default large Staging Disk type request.',
          })
          .exactOptional(),
        ebsEncryption: z
          .enum(['DEFAULT', 'CUSTOM'])
          .meta({
            description: 'Update replication configuration template EBS encryption request.',
          })
          .exactOptional(),
        ebsEncryptionKeyArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'Update replication configuration template EBS encryption key ARN request.',
          })
          .exactOptional(),
        replicationConfigurationTemplateID: z
          .string()
          .regex(/^rct-[0-9a-zA-Z]{17}$/)
          .length(21)
          .meta({ description: 'Update replication configuration template template ID request.' }),
        replicationServerInstanceType: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              'Update replication configuration template Replication Server instance type request.',
          })
          .exactOptional(),
        replicationServersSecurityGroupsIDs: z
          .array(SecurityGroupIDSchema)
          .min(0)
          .max(32)
          .meta({
            description:
              'Update replication configuration template Replication Server Security groups IDs request.',
          })
          .exactOptional(),
        stagingAreaSubnetId: z
          .string()
          .regex(/^subnet-[0-9a-fA-F]{8,}$/)
          .min(0)
          .max(255)
          .meta({
            description:
              'Update replication configuration template Staging Area subnet ID request.',
          })
          .exactOptional(),
        stagingAreaTags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'Update replication configuration template Staging Area Tags request.',
          })
          .exactOptional(),
        useDedicatedReplicationServer: z
          .boolean()
          .meta({
            description:
              'Update replication configuration template use dedicated Replication Server request.',
          })
          .exactOptional(),
      }),
    )
    .output(ReplicationConfigurationTemplateSchema),
  postUpdateSourceServerReplicationType: oc
    .route({
      method: 'POST',
      path: '/UpdateSourceServerReplicationType',
      description:
        'Allows you to change between the AGENT_BASED replication type and the SNAPSHOT_SHIPPING replication type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        replicationType: z
          .enum(['AGENT_BASED', 'SNAPSHOT_SHIPPING'])
          .meta({ description: 'Replication type to which to update source server.' }),
        sourceServerID: z
          .string()
          .regex(/^s-[0-9a-zA-Z]{17}$/)
          .length(19)
          .meta({ description: 'ID of source server on which to update replication type.' }),
      }),
    )
    .output(SourceServerSchema),
  postUpdateWave: oc
    .route({
      method: 'POST',
      path: '/UpdateWave',
      description: 'Update wave.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        description: z
          .string()
          .regex(/^[^\x00]*$/)
          .min(0)
          .max(600)
          .meta({ description: 'Wave description.' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[^\s\x00]( *[^\s\x00])*$/)
          .min(1)
          .max(256)
          .meta({ description: 'Wave name.' })
          .exactOptional(),
        waveID: z
          .string()
          .regex(/^wave-[0-9a-zA-Z]{17}$/)
          .length(22)
          .meta({ description: 'Wave ID.' }),
      }),
    )
    .output(WaveSchema),
}
