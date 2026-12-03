import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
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
      type({
        waveID: type('string')
          .and(/^wave-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('Wave ID.'),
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
      type({
        applicationIDs: type(type(ApplicationIDSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Application IDs list.'),
        waveID: type('string')
          .and(/^wave-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('Wave ID.'),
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
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Source server IDs list.'),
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
      type({
        lifeCycle: type({
          'state?': type(ChangeServerLifeCycleStateSourceServerLifecycleStateSchema).and(
            type('unknown').describe(
              'The request to change the source server migration lifecycle state.',
            ),
          ),
        }).describe('The request to change the source server migration lifecycle state.'),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe(
            'The request to change the source server migration lifecycle state by source server ID.',
          ),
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
      type({
        'description?': type('string')
          .and(/^[^\x00]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
          .describe('Application description.'),
        name: type('string')
          .and(/^[^\s\x00]( *[^\s\x00])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Application name.'),
        'tags?': type({ '[string]': TagValueSchema }).describe('Application tags.'),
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
      type({
        'associatePublicIpAddress?': type('boolean').describe('Associate public Ip address.'),
        'bootMode?': type("'LEGACY_BIOS' | 'UEFI'").describe(
          'Launch configuration template boot mode.',
        ),
        'copyPrivateIp?': type('boolean').describe('Copy private Ip.'),
        'copyTags?': type('boolean').describe('Copy tags.'),
        'enableMapAutoTagging?': type('boolean').describe('Enable map auto tagging.'),
        'largeVolumeConf?': type({
          'iops?': type(PositiveIntegerSchema).and(
            type('unknown').describe('Launch template disk iops configuration.'),
          ),
          'throughput?': type(PositiveIntegerSchema).and(
            type('unknown').describe('Launch template disk throughput configuration.'),
          ),
          'volumeType?': type(VolumeTypeSchema).and(
            type('unknown').describe('Launch template disk volume type configuration.'),
          ),
        }).describe('Launch template disk configuration.'),
        'launchDisposition?': type("'STOPPED' | 'STARTED'").describe('Launch disposition.'),
        'licensing?': type({
          'osByol?': type(BooleanSchema).and(
            type('unknown').describe('Configure BYOL OS licensing.'),
          ),
        }).describe('Configure Licensing.'),
        'mapAutoTaggingMpeID?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Launch configuration template map auto tagging MPE ID.'),
        'postLaunchActions?': type({
          'cloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
            type('unknown').describe("AWS Systems Manager Command's CloudWatch log group name."),
          ),
          'deployment?': type(PostLaunchActionsDeploymentTypeSchema).and(
            type('unknown').describe(
              'Deployment type in which AWS Systems Manager Documents will be executed.',
            ),
          ),
          's3LogBucket?': type(S3LogBucketNameSchema).and(
            type('unknown').describe("AWS Systems Manager Command's logs S3 log bucket."),
          ),
          's3OutputKeyPrefix?': type(BoundedStringSchema).and(
            type('unknown').describe("AWS Systems Manager Command's logs S3 output key prefix."),
          ),
          'ssmDocuments?': type(SsmDocumentsSchema).and(
            type('unknown').describe('AWS Systems Manager Documents.'),
          ),
        }).describe('Post Launch Actions to executed on the Test or Cutover instance.'),
        'smallVolumeConf?': type({
          'iops?': type(PositiveIntegerSchema).and(
            type('unknown').describe('Launch template disk iops configuration.'),
          ),
          'throughput?': type(PositiveIntegerSchema).and(
            type('unknown').describe('Launch template disk throughput configuration.'),
          ),
          'volumeType?': type(VolumeTypeSchema).and(
            type('unknown').describe('Launch template disk volume type configuration.'),
          ),
        }).describe('Launch template disk configuration.'),
        'smallVolumeMaxSize?': type('number.integer >= 0').describe('Small volume maximum size.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Request to associate tags during creation of a Launch Configuration Template.',
        ),
        'targetInstanceTypeRightSizingMethod?': type("'NONE' | 'BASIC'").describe(
          'Target instance type right-sizing method.',
        ),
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
      type({
        associateDefaultSecurityGroup: type('boolean').describe(
          'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
        ),
        bandwidthThrottling: type('number.integer >= 0').describe(
          'Request to configure bandwidth throttling during Replication Settings template creation.',
        ),
        createPublicIP: type('boolean').describe(
          'Request to create Public IP during Replication Settings template creation.',
        ),
        dataPlaneRouting: type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
          'Request to configure data plane routing during Replication Settings template creation.',
        ),
        defaultLargeStagingDiskType: type("'GP2' | 'ST1' | 'GP3'").describe(
          'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
        ),
        ebsEncryption: type("'DEFAULT' | 'CUSTOM'").describe(
          'Request to configure EBS encryption during Replication Settings template creation.',
        ),
        'ebsEncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Request to configure an EBS encryption key during Replication Settings template creation.',
          ),
        replicationServerInstanceType: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Request to configure the Replication Server instance type during Replication Settings template creation.',
          ),
        replicationServersSecurityGroupsIDs: type(type(SecurityGroupIDSchema).array())
          .and(type('0 <= unknown[] <= 32'))
          .describe(
            'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
          ),
        stagingAreaSubnetId: type('string')
          .and(/^subnet-[0-9a-fA-F]{8,}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
          ),
        stagingAreaTags: type({ '[string]': TagValueSchema }).describe(
          'Request to configure Staging Area tags during Replication Settings template creation.',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Request to configure tags during Replication Settings template creation.',
        ),
        useDedicatedReplicationServer: type('boolean').describe(
          'Request to use Dedicated Replication Servers during Replication Settings template creation.',
        ),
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
      type({
        'description?': type('string')
          .and(/^[^\x00]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
          .describe('Wave description.'),
        name: type('string')
          .and(/^[^\s\x00]( *[^\s\x00])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Wave name.'),
        'tags?': type({ '[string]': TagValueSchema }).describe('Wave tags.'),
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
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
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
      type({
        jobID: type('string')
          .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Request to delete Job from service by Job ID.'),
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
      type({
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('ID of resource to be deleted.'),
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
      type({
        replicationConfigurationTemplateID: type('string')
          .and(/^rct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe(
            'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
          ),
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
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Request to delete Source Server from service by Server ID.'),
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
      type({
        vcenterClientID: type('string')
          .and(/^vcc-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('ID of resource to be deleted.'),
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
      type({
        waveID: type('string')
          .and(/^wave-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('Wave ID.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        jobID: type('string')
          .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Request to describe Job log job ID.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type({
          'fromDate?': type(ISO8601DatetimeStringSchema).and(
            type('unknown').describe('Request to describe Job log filters by date.'),
          ),
          'jobIDs?': type(DescribeJobsRequestFiltersJobIDsSchema).and(
            type('unknown').describe('Request to describe Job log filters by job ID.'),
          ),
          'toDate?': type(ISO8601DatetimeStringSchema).and(
            type('unknown').describe('Request to describe job log items by last date.'),
          ),
        }).describe('Request to describe Job log filters.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'launchConfigurationTemplateIDs?': type(type(LaunchConfigurationTemplateIDSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
          ),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'replicationConfigurationTemplateIDs?': type(
          type(ReplicationConfigurationTemplateIDSchema).array(),
        )
          .and(type('0 <= unknown[] <= 200'))
          .describe('Request to describe Replication Configuration template by template IDs.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type({
          'applicationIDs?': type(DescribeSourceServersRequestApplicationIDsSchema).and(
            type('unknown').describe('Request to filter Source Servers list by application IDs.'),
          ),
          'isArchived?': type(BooleanSchema).and(
            type('unknown').describe('Request to filter Source Servers list by archived.'),
          ),
          'lifeCycleStates?': type(LifeCycleStatesSchema).and(
            type('unknown').describe('Request to filter Source Servers list by life cycle states.'),
          ),
          'replicationTypes?': type(ReplicationTypesSchema).and(
            type('unknown').describe('Request to filter Source Servers list by replication type.'),
          ),
          'sourceServerIDs?': type(DescribeSourceServersRequestFiltersIDsSchema).and(
            type('unknown').describe('Request to filter Source Servers list by Source Server ID.'),
          ),
        }).describe('Request to filter Source Servers list.'),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
      type({
        applicationIDs: type(type(ApplicationIDSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Application IDs list.'),
        waveID: type('string')
          .and(/^wave-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('Wave ID.'),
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
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Source server IDs list.'),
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
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Request to disconnect Source Server from service by Server ID.'),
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
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Request to finalize Cutover by Source Server ID.'),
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
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Request to get Launch Configuration information by Source Server ID.'),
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
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Request to get Replication Configuration by Source Server ID.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type({
          'applicationIDs?': type(ApplicationIDsFilterSchema).and(
            type('unknown').describe('Filter applications list by application ID.'),
          ),
          'isArchived?': type(BooleanSchema).and(
            type('unknown').describe('Filter applications list by archival status.'),
          ),
          'waveIDs?': type(WaveIDsFilterSchema).and(
            type('unknown').describe('Filter applications list by wave ID.'),
          ),
        }).describe('Applications list filters.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        exportID: type('string')
          .and(/^export-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('List export errors request export id.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type({
          'exportIDs?': type(ListExportsRequestFiltersExportIDsSchema).and(
            type('unknown').describe('List exports request filters export ids.'),
          ),
        }).describe('List exports request filters.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        importID: type('string')
          .and(/^import-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('List import errors request import id.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type({
          'importIDs?': type(ImportIDsFilterSchema).and(
            type('unknown').describe('List imports request filters import IDs.'),
          ),
        }).describe('List imports request filters.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type({
          'actionIDs?': type(ActionIDsSchema).and(
            type('unknown').describe(
              'Action IDs to filter source server post migration custom actions by.',
            ),
          ),
        }).describe('Source server post migration custom action filters.'),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Source server ID.'),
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
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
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
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tags: type({ '[string]': TagValueSchema }).describe('Tag resource by Tags.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type({
          'actionIDs?': type(ActionIDsSchema).and(
            type('unknown').describe(
              'Action IDs to filter template post migration custom actions by.',
            ),
          ),
        }).describe('Template post migration custom action filters.'),
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Launch configuration template ID.'),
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
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'filters?': type({
          'isArchived?': type(BooleanSchema).and(
            type('unknown').describe('Filter waves list by archival status.'),
          ),
          'waveIDs?': type(WaveIDsFilterSchema).and(
            type('unknown').describe('Filter waves list by wave ID.'),
          ),
        }).describe('Waves list filters.'),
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
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Mark as archived by Source Server ID.'),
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
      type({
        actionID: type('string')
          .and(/[0-9a-zA-Z]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Source server post migration custom action ID.'),
        actionName: type('string')
          .and(/^[^\s\x00]( *[^\s\x00])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Source server post migration custom action name.'),
        'active?': type('boolean').describe(
          'Source server post migration custom action active status.',
        ),
        'category?': type(
          "'DISASTER_RECOVERY' | 'OPERATING_SYSTEM' | 'LICENSE_AND_SUBSCRIPTION' | 'VALIDATION' | 'OBSERVABILITY' | 'SECURITY' | 'NETWORKING' | 'CONFIGURATION' | 'BACKUP' | 'OTHER'",
        ).describe('Source server post migration custom action category.'),
        'description?': type('string')
          .and(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Source server post migration custom action description.'),
        documentIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Source server post migration custom action document identifier.'),
        'documentVersion?': type('string')
          .and(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
          .describe('Source server post migration custom action document version.'),
        'externalParameters?': type({ '[string]': SsmExternalParameterSchema }).describe(
          'Source server post migration custom action external parameters.',
        ),
        'mustSucceedForCutover?': type('boolean').describe(
          'Source server post migration custom action must succeed for cutover.',
        ),
        order: type('number.integer >= 1001 & number.integer <= 10000').describe(
          'Source server post migration custom action order.',
        ),
        'parameters?': type({ '[string]': SsmParameterStoreParametersSchema }).describe(
          'Source server post migration custom action parameters.',
        ),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Source server ID.'),
        'timeoutSeconds?': type('number.integer >= 1').describe(
          'Source server post migration custom action timeout in seconds.',
        ),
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
      type({
        actionID: type('string')
          .and(/[0-9a-zA-Z]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Template post migration custom action ID.'),
        actionName: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Template post migration custom action name.'),
        'active?': type('boolean').describe('Template post migration custom action active status.'),
        'category?': type(
          "'DISASTER_RECOVERY' | 'OPERATING_SYSTEM' | 'LICENSE_AND_SUBSCRIPTION' | 'VALIDATION' | 'OBSERVABILITY' | 'SECURITY' | 'NETWORKING' | 'CONFIGURATION' | 'BACKUP' | 'OTHER'",
        ).describe('Template post migration custom action category.'),
        'description?': type('string')
          .and(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Template post migration custom action description.'),
        documentIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Template post migration custom action document identifier.'),
        'documentVersion?': type('string')
          .and(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
          .describe('Template post migration custom action document version.'),
        'externalParameters?': type({ '[string]': SsmExternalParameterSchema }).describe(
          'Template post migration custom action external parameters.',
        ),
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Launch configuration template ID.'),
        'mustSucceedForCutover?': type('boolean').describe(
          'Template post migration custom action must succeed for cutover.',
        ),
        'operatingSystem?': type('string')
          .and(/^(linux|windows)$/)
          .describe('Operating system eligible for this template post migration custom action.'),
        order: type('number.integer >= 1001 & number.integer <= 10000').describe(
          'Template post migration custom action order.',
        ),
        'parameters?': type({ '[string]': SsmParameterStoreParametersSchema }).describe(
          'Template post migration custom action parameters.',
        ),
        'timeoutSeconds?': type('number.integer >= 1').describe(
          'Template post migration custom action timeout in seconds.',
        ),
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
      type({
        actionID: type('string')
          .and(/[0-9a-zA-Z]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Source server post migration custom action ID to remove.'),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Source server ID of the post migration custom action to remove.'),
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
      type({
        actionID: type('string')
          .and(/[0-9a-zA-Z]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Template post migration custom action ID to remove.'),
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe(
            'Launch configuration template ID of the post migration custom action to remove.',
          ),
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
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Retry data replication for Source Server ID.'),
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
      type({
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe('Start Cutover by Source Server IDs.'),
        'tags?': type({ '[string]': TagValueSchema }).describe('Start Cutover by Tags.'),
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
      type({
        s3Bucket: type('string')
          .and(/^[a-zA-Z0-9.\-_]{1,255}$/)
          .describe('Start export request s3 bucket.'),
        's3BucketOwner?': type('string')
          .and(/[0-9]{12,}/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe('Start export request s3 bucket owner.'),
        s3Key: type('string')
          .and(/^[^\x00]{1,1020}\.csv$/)
          .describe('Start export request s3key.'),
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
      type({
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Start import request client token.'),
        s3BucketSource: type({
          's3Bucket?': type(S3BucketNameSchema).and(
            type('unknown').describe('S3 bucket source s3 bucket.'),
          ),
          's3BucketOwner?': type(AccountIDSchema).and(
            type('unknown').describe('S3 bucket source s3 bucket owner.'),
          ),
          's3Key?': type(S3KeySchema).and(type('unknown').describe('S3 bucket source s3 key.')),
        }).describe('S3 bucket source.'),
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
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('ID of source server on which to start replication.'),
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
      type({
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe('Start Test for Source Server IDs.'),
        'tags?': type({ '[string]': TagValueSchema }).describe('Start Test by Tags.'),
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
      type({
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe('Terminate Target instance by Source Server IDs.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Terminate Target instance by Tags.',
        ),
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
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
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
      type({
        waveID: type('string')
          .and(/^wave-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('Wave ID.'),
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
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagKeySchema).array(),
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
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
        'description?': type('string')
          .and(/^[^\x00]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
          .describe('Application description.'),
        'name?': type('string')
          .and(/^[^\s\x00]( *[^\s\x00])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Application name.'),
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
      type({
        'bootMode?': type("'LEGACY_BIOS' | 'UEFI'").describe(
          'Update Launch configuration boot mode request.',
        ),
        'copyPrivateIp?': type('boolean').describe(
          'Update Launch configuration copy Private IP request.',
        ),
        'copyTags?': type('boolean').describe('Update Launch configuration copy Tags request.'),
        'enableMapAutoTagging?': type('boolean').describe('Enable map auto tagging.'),
        'launchDisposition?': type("'STOPPED' | 'STARTED'").describe(
          'Update Launch configuration launch disposition request.',
        ),
        'licensing?': type({
          'osByol?': type(BooleanSchema).and(
            type('unknown').describe('Configure BYOL OS licensing.'),
          ),
        }).describe('Configure Licensing.'),
        'mapAutoTaggingMpeID?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Launch configuration map auto tagging MPE ID.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Update Launch configuration name request.'),
        'postLaunchActions?': type({
          'cloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
            type('unknown').describe("AWS Systems Manager Command's CloudWatch log group name."),
          ),
          'deployment?': type(PostLaunchActionsDeploymentTypeSchema).and(
            type('unknown').describe(
              'Deployment type in which AWS Systems Manager Documents will be executed.',
            ),
          ),
          's3LogBucket?': type(S3LogBucketNameSchema).and(
            type('unknown').describe("AWS Systems Manager Command's logs S3 log bucket."),
          ),
          's3OutputKeyPrefix?': type(BoundedStringSchema).and(
            type('unknown').describe("AWS Systems Manager Command's logs S3 output key prefix."),
          ),
          'ssmDocuments?': type(SsmDocumentsSchema).and(
            type('unknown').describe('AWS Systems Manager Documents.'),
          ),
        }).describe('Post Launch Actions to executed on the Test or Cutover instance.'),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Update Launch configuration by Source Server ID request.'),
        'targetInstanceTypeRightSizingMethod?': type("'NONE' | 'BASIC'").describe(
          'Update Launch configuration Target instance right sizing request.',
        ),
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
      type({
        'associatePublicIpAddress?': type('boolean').describe('Associate public Ip address.'),
        'bootMode?': type("'LEGACY_BIOS' | 'UEFI'").describe(
          'Launch configuration template boot mode.',
        ),
        'copyPrivateIp?': type('boolean').describe('Copy private Ip.'),
        'copyTags?': type('boolean').describe('Copy tags.'),
        'enableMapAutoTagging?': type('boolean').describe('Enable map auto tagging.'),
        'largeVolumeConf?': type({
          'iops?': type(PositiveIntegerSchema).and(
            type('unknown').describe('Launch template disk iops configuration.'),
          ),
          'throughput?': type(PositiveIntegerSchema).and(
            type('unknown').describe('Launch template disk throughput configuration.'),
          ),
          'volumeType?': type(VolumeTypeSchema).and(
            type('unknown').describe('Launch template disk volume type configuration.'),
          ),
        }).describe('Launch template disk configuration.'),
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Launch Configuration Template ID.'),
        'launchDisposition?': type("'STOPPED' | 'STARTED'").describe('Launch disposition.'),
        'licensing?': type({
          'osByol?': type(BooleanSchema).and(
            type('unknown').describe('Configure BYOL OS licensing.'),
          ),
        }).describe('Configure Licensing.'),
        'mapAutoTaggingMpeID?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Launch configuration template map auto tagging MPE ID.'),
        'postLaunchActions?': type({
          'cloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
            type('unknown').describe("AWS Systems Manager Command's CloudWatch log group name."),
          ),
          'deployment?': type(PostLaunchActionsDeploymentTypeSchema).and(
            type('unknown').describe(
              'Deployment type in which AWS Systems Manager Documents will be executed.',
            ),
          ),
          's3LogBucket?': type(S3LogBucketNameSchema).and(
            type('unknown').describe("AWS Systems Manager Command's logs S3 log bucket."),
          ),
          's3OutputKeyPrefix?': type(BoundedStringSchema).and(
            type('unknown').describe("AWS Systems Manager Command's logs S3 output key prefix."),
          ),
          'ssmDocuments?': type(SsmDocumentsSchema).and(
            type('unknown').describe('AWS Systems Manager Documents.'),
          ),
        }).describe('Post Launch Actions to executed on the Test or Cutover instance.'),
        'smallVolumeConf?': type({
          'iops?': type(PositiveIntegerSchema).and(
            type('unknown').describe('Launch template disk iops configuration.'),
          ),
          'throughput?': type(PositiveIntegerSchema).and(
            type('unknown').describe('Launch template disk throughput configuration.'),
          ),
          'volumeType?': type(VolumeTypeSchema).and(
            type('unknown').describe('Launch template disk volume type configuration.'),
          ),
        }).describe('Launch template disk configuration.'),
        'smallVolumeMaxSize?': type('number.integer >= 0').describe('Small volume maximum size.'),
        'targetInstanceTypeRightSizingMethod?': type("'NONE' | 'BASIC'").describe(
          'Target instance type right-sizing method.',
        ),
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
      type({
        'associateDefaultSecurityGroup?': type('boolean').describe(
          'Update replication configuration associate default Application Migration Service Security group request.',
        ),
        'bandwidthThrottling?': type('number.integer >= 0').describe(
          'Update replication configuration bandwidth throttling request.',
        ),
        'createPublicIP?': type('boolean').describe(
          'Update replication configuration create Public IP request.',
        ),
        'dataPlaneRouting?': type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
          'Update replication configuration data plane routing request.',
        ),
        'defaultLargeStagingDiskType?': type("'GP2' | 'ST1' | 'GP3'").describe(
          'Update replication configuration use default large Staging Disk type request.',
        ),
        'ebsEncryption?': type("'DEFAULT' | 'CUSTOM'").describe(
          'Update replication configuration EBS encryption request.',
        ),
        'ebsEncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Update replication configuration EBS encryption key ARN request.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Update replication configuration name request.'),
        'replicatedDisks?': type(type(ReplicationConfigurationReplicatedDiskSchema).array())
          .and(type('0 <= unknown[] <= 60'))
          .describe('Update replication configuration replicated disks request.'),
        'replicationServerInstanceType?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Update replication configuration Replication Server instance type request.'),
        'replicationServersSecurityGroupsIDs?': type(type(SecurityGroupIDSchema).array())
          .and(type('0 <= unknown[] <= 32'))
          .describe(
            'Update replication configuration Replication Server Security Groups IDs request.',
          ),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Update replication configuration Source Server ID request.'),
        'stagingAreaSubnetId?': type('string')
          .and(/^subnet-[0-9a-fA-F]{8,}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Update replication configuration Staging Area subnet request.'),
        'stagingAreaTags?': type({ '[string]': TagValueSchema }).describe(
          'Update replication configuration Staging Area Tags request.',
        ),
        'useDedicatedReplicationServer?': type('boolean').describe(
          'Update replication configuration use dedicated Replication Server request.',
        ),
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
      type({
        'arn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Update replication configuration template ARN request.'),
        'associateDefaultSecurityGroup?': type('boolean').describe(
          'Update replication configuration template associate default Application Migration Service Security group request.',
        ),
        'bandwidthThrottling?': type('number.integer >= 0').describe(
          'Update replication configuration template bandwidth throttling request.',
        ),
        'createPublicIP?': type('boolean').describe(
          'Update replication configuration template create Public IP request.',
        ),
        'dataPlaneRouting?': type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
          'Update replication configuration template data plane routing request.',
        ),
        'defaultLargeStagingDiskType?': type("'GP2' | 'ST1' | 'GP3'").describe(
          'Update replication configuration template use default large Staging Disk type request.',
        ),
        'ebsEncryption?': type("'DEFAULT' | 'CUSTOM'").describe(
          'Update replication configuration template EBS encryption request.',
        ),
        'ebsEncryptionKeyArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Update replication configuration template EBS encryption key ARN request.'),
        replicationConfigurationTemplateID: type('string')
          .and(/^rct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Update replication configuration template template ID request.'),
        'replicationServerInstanceType?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Update replication configuration template Replication Server instance type request.',
          ),
        'replicationServersSecurityGroupsIDs?': type(type(SecurityGroupIDSchema).array())
          .and(type('0 <= unknown[] <= 32'))
          .describe(
            'Update replication configuration template Replication Server Security groups IDs request.',
          ),
        'stagingAreaSubnetId?': type('string')
          .and(/^subnet-[0-9a-fA-F]{8,}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Update replication configuration template Staging Area subnet ID request.'),
        'stagingAreaTags?': type({ '[string]': TagValueSchema }).describe(
          'Update replication configuration template Staging Area Tags request.',
        ),
        'useDedicatedReplicationServer?': type('boolean').describe(
          'Update replication configuration template use dedicated Replication Server request.',
        ),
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
      type({
        replicationType: type("'AGENT_BASED' | 'SNAPSHOT_SHIPPING'").describe(
          'Replication type to which to update source server.',
        ),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('ID of source server on which to update replication type.'),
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
      type({
        'description?': type('string')
          .and(/^[^\x00]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
          .describe('Wave description.'),
        'name?': type('string')
          .and(/^[^\s\x00]( *[^\s\x00])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Wave name.'),
        waveID: type('string')
          .and(/^wave-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('Wave ID.'),
      }),
    )
    .output(WaveSchema),
}
