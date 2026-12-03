import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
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
      v.object({
        waveID: v.pipe(
          v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
          v.description('Wave ID.'),
        ),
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
      v.object({
        applicationIDs: v.pipe(
          v.pipe(v.array(ApplicationIDSchema), v.minLength(1), v.maxLength(50)),
          v.description('Application IDs list.'),
        ),
        waveID: v.pipe(
          v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
          v.description('Wave ID.'),
        ),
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
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(50)),
          v.description('Source server IDs list.'),
        ),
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
      v.object({
        lifeCycle: v.pipe(
          v.partial(
            v.object({
              state: v.intersect([
                ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The request to change the source server migration lifecycle state.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The request to change the source server migration lifecycle state.'),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description(
            'The request to change the source server migration lifecycle state by source server ID.',
          ),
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
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
            v.description('Application description.'),
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Application name.'),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('Application tags.')),
        ),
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
      v.partial(
        v.object({
          associatePublicIpAddress: v.pipe(
            v.boolean(),
            v.description('Associate public Ip address.'),
          ),
          bootMode: v.pipe(
            v.picklist(['LEGACY_BIOS', 'UEFI']),
            v.description('Launch configuration template boot mode.'),
          ),
          copyPrivateIp: v.pipe(v.boolean(), v.description('Copy private Ip.')),
          copyTags: v.pipe(v.boolean(), v.description('Copy tags.')),
          enableMapAutoTagging: v.pipe(v.boolean(), v.description('Enable map auto tagging.')),
          largeVolumeConf: v.pipe(
            v.partial(
              v.object({
                iops: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
                ]),
                throughput: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
                ]),
                volumeType: v.intersect([
                  VolumeTypeSchema,
                  v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
                ]),
              }),
            ),
            v.description('Launch template disk configuration.'),
          ),
          launchDisposition: v.pipe(
            v.picklist(['STOPPED', 'STARTED']),
            v.description('Launch disposition.'),
          ),
          licensing: v.pipe(
            v.partial(
              v.object({
                osByol: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Configure BYOL OS licensing.')),
                ]),
              }),
            ),
            v.description('Configure Licensing.'),
          ),
          mapAutoTaggingMpeID: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('Launch configuration template map auto tagging MPE ID.'),
          ),
          postLaunchActions: v.pipe(
            v.partial(
              v.object({
                cloudWatchLogGroupName: v.intersect([
                  CloudWatchLogGroupNameSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's CloudWatch log group name."),
                  ),
                ]),
                deployment: v.intersect([
                  PostLaunchActionsDeploymentTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                    ),
                  ),
                ]),
                s3LogBucket: v.intersect([
                  S3LogBucketNameSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's logs S3 log bucket."),
                  ),
                ]),
                s3OutputKeyPrefix: v.intersect([
                  BoundedStringSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's logs S3 output key prefix."),
                  ),
                ]),
                ssmDocuments: v.intersect([
                  SsmDocumentsSchema,
                  v.pipe(v.any(), v.description('AWS Systems Manager Documents.')),
                ]),
              }),
            ),
            v.description('Post Launch Actions to executed on the Test or Cutover instance.'),
          ),
          smallVolumeConf: v.pipe(
            v.partial(
              v.object({
                iops: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
                ]),
                throughput: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
                ]),
                volumeType: v.intersect([
                  VolumeTypeSchema,
                  v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
                ]),
              }),
            ),
            v.description('Launch template disk configuration.'),
          ),
          smallVolumeMaxSize: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Small volume maximum size.'),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Request to associate tags during creation of a Launch Configuration Template.',
            ),
          ),
          targetInstanceTypeRightSizingMethod: v.pipe(
            v.picklist(['NONE', 'BASIC']),
            v.description('Target instance type right-sizing method.'),
          ),
        }),
      ),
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
      v.object({
        associateDefaultSecurityGroup: v.pipe(
          v.boolean(),
          v.description(
            'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
          ),
        ),
        bandwidthThrottling: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Request to configure bandwidth throttling during Replication Settings template creation.',
          ),
        ),
        createPublicIP: v.pipe(
          v.boolean(),
          v.description(
            'Request to create Public IP during Replication Settings template creation.',
          ),
        ),
        dataPlaneRouting: v.pipe(
          v.picklist(['PRIVATE_IP', 'PUBLIC_IP']),
          v.description(
            'Request to configure data plane routing during Replication Settings template creation.',
          ),
        ),
        defaultLargeStagingDiskType: v.pipe(
          v.picklist(['GP2', 'ST1', 'GP3']),
          v.description(
            'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
          ),
        ),
        ebsEncryption: v.pipe(
          v.picklist(['DEFAULT', 'CUSTOM']),
          v.description(
            'Request to configure EBS encryption during Replication Settings template creation.',
          ),
        ),
        ebsEncryptionKeyArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'Request to configure an EBS encryption key during Replication Settings template creation.',
            ),
          ),
        ),
        replicationServerInstanceType: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description(
            'Request to configure the Replication Server instance type during Replication Settings template creation.',
          ),
        ),
        replicationServersSecurityGroupsIDs: v.pipe(
          v.pipe(v.array(SecurityGroupIDSchema), v.minLength(0), v.maxLength(32)),
          v.description(
            'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
          ),
        ),
        stagingAreaSubnetId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^subnet-[0-9a-fA-F]{8,}$/),
            v.minCodePoints(0),
            v.maxCodePoints(255),
          ),
          v.description(
            'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
          ),
        ),
        stagingAreaTags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Request to configure Staging Area tags during Replication Settings template creation.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Request to configure tags during Replication Settings template creation.',
            ),
          ),
        ),
        useDedicatedReplicationServer: v.pipe(
          v.boolean(),
          v.description(
            'Request to use Dedicated Replication Servers during Replication Settings template creation.',
          ),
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
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
            v.description('Wave description.'),
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Wave name.'),
        ),
        tags: v.optional(v.pipe(v.record(v.string(), TagValueSchema), v.description('Wave tags.'))),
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
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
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
      v.object({
        jobID: v.pipe(
          v.pipe(v.string(), v.regex(/^mgnjob-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
          v.description('Request to delete Job from service by Job ID.'),
        ),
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
      v.object({
        launchConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('ID of resource to be deleted.'),
        ),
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
      v.object({
        replicationConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^rct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description(
            'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
          ),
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
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Request to delete Source Server from service by Server ID.'),
        ),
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
      v.object({
        vcenterClientID: v.pipe(
          v.pipe(v.string(), v.regex(/^vcc-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('ID of resource to be deleted.'),
        ),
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
      v.object({
        waveID: v.pipe(
          v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
          v.description('Wave ID.'),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        jobID: v.pipe(
          v.pipe(v.string(), v.regex(/^mgnjob-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
          v.description('Request to describe Job log job ID.'),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                fromDate: v.intersect([
                  ISO8601DatetimeStringSchema,
                  v.pipe(v.any(), v.description('Request to describe Job log filters by date.')),
                ]),
                jobIDs: v.intersect([
                  DescribeJobsRequestFiltersJobIDsSchema,
                  v.pipe(v.any(), v.description('Request to describe Job log filters by job ID.')),
                ]),
                toDate: v.intersect([
                  ISO8601DatetimeStringSchema,
                  v.pipe(v.any(), v.description('Request to describe job log items by last date.')),
                ]),
              }),
            ),
            v.description('Request to describe Job log filters.'),
          ),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        launchConfigurationTemplateIDs: v.optional(
          v.pipe(
            v.pipe(v.array(LaunchConfigurationTemplateIDSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
            ),
          ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        replicationConfigurationTemplateIDs: v.optional(
          v.pipe(
            v.pipe(
              v.array(ReplicationConfigurationTemplateIDSchema),
              v.minLength(0),
              v.maxLength(200),
            ),
            v.description(
              'Request to describe Replication Configuration template by template IDs.',
            ),
          ),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                applicationIDs: v.intersect([
                  DescribeSourceServersRequestApplicationIDsSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by application IDs.'),
                  ),
                ]),
                isArchived: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by archived.'),
                  ),
                ]),
                lifeCycleStates: v.intersect([
                  LifeCycleStatesSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by life cycle states.'),
                  ),
                ]),
                replicationTypes: v.intersect([
                  ReplicationTypesSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by replication type.'),
                  ),
                ]),
                sourceServerIDs: v.intersect([
                  DescribeSourceServersRequestFiltersIDsSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by Source Server ID.'),
                  ),
                ]),
              }),
            ),
            v.description('Request to filter Source Servers list.'),
          ),
        ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))),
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
      v.object({
        applicationIDs: v.pipe(
          v.pipe(v.array(ApplicationIDSchema), v.minLength(1), v.maxLength(50)),
          v.description('Application IDs list.'),
        ),
        waveID: v.pipe(
          v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
          v.description('Wave ID.'),
        ),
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
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(50)),
          v.description('Source server IDs list.'),
        ),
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
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Request to disconnect Source Server from service by Server ID.'),
        ),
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
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Request to finalize Cutover by Source Server ID.'),
        ),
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
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Request to get Launch Configuration information by Source Server ID.'),
        ),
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
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Request to get Replication Configuration by Source Server ID.'),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                applicationIDs: v.intersect([
                  ApplicationIDsFilterSchema,
                  v.pipe(v.any(), v.description('Filter applications list by application ID.')),
                ]),
                isArchived: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Filter applications list by archival status.')),
                ]),
                waveIDs: v.intersect([
                  WaveIDsFilterSchema,
                  v.pipe(v.any(), v.description('Filter applications list by wave ID.')),
                ]),
              }),
            ),
            v.description('Applications list filters.'),
          ),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        exportID: v.pipe(
          v.pipe(v.string(), v.regex(/^export-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
          v.description('List export errors request export id.'),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                exportIDs: v.intersect([
                  ListExportsRequestFiltersExportIDsSchema,
                  v.pipe(v.any(), v.description('List exports request filters export ids.')),
                ]),
              }),
            ),
            v.description('List exports request filters.'),
          ),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        importID: v.pipe(
          v.pipe(v.string(), v.regex(/^import-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
          v.description('List import errors request import id.'),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                importIDs: v.intersect([
                  ImportIDsFilterSchema,
                  v.pipe(v.any(), v.description('List imports request filters import IDs.')),
                ]),
              }),
            ),
            v.description('List imports request filters.'),
          ),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                actionIDs: v.intersect([
                  ActionIDsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Action IDs to filter source server post migration custom actions by.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Source server post migration custom action filters.'),
          ),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Source server ID.'),
        ),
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
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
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
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        tags: v.pipe(v.record(v.string(), TagValueSchema), v.description('Tag resource by Tags.')),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                actionIDs: v.intersect([
                  ActionIDsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Action IDs to filter template post migration custom actions by.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Template post migration custom action filters.'),
          ),
        ),
        launchConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Launch configuration template ID.'),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                isArchived: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Filter waves list by archival status.')),
                ]),
                waveIDs: v.intersect([
                  WaveIDsFilterSchema,
                  v.pipe(v.any(), v.description('Filter waves list by wave ID.')),
                ]),
              }),
            ),
            v.description('Waves list filters.'),
          ),
        ),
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
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Mark as archived by Source Server ID.'),
        ),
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
      v.object({
        actionID: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Source server post migration custom action ID.'),
        ),
        actionName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Source server post migration custom action name.'),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Source server post migration custom action active status.'),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Source server post migration custom action category.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(256),
            ),
            v.description('Source server post migration custom action description.'),
          ),
        ),
        documentIdentifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('Source server post migration custom action document identifier.'),
        ),
        documentVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)),
            v.description('Source server post migration custom action document version.'),
          ),
        ),
        externalParameters: v.optional(
          v.pipe(
            v.record(v.string(), SsmExternalParameterSchema),
            v.description('Source server post migration custom action external parameters.'),
          ),
        ),
        mustSucceedForCutover: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Source server post migration custom action must succeed for cutover.'),
          ),
        ),
        order: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1001), v.maxValue(10000)),
          v.description('Source server post migration custom action order.'),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), SsmParameterStoreParametersSchema),
            v.description('Source server post migration custom action parameters.'),
          ),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Source server ID.'),
        ),
        timeoutSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Source server post migration custom action timeout in seconds.'),
          ),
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
      v.object({
        actionID: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Template post migration custom action ID.'),
        ),
        actionName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('Template post migration custom action name.'),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Template post migration custom action active status.'),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Template post migration custom action category.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(256),
            ),
            v.description('Template post migration custom action description.'),
          ),
        ),
        documentIdentifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('Template post migration custom action document identifier.'),
        ),
        documentVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)),
            v.description('Template post migration custom action document version.'),
          ),
        ),
        externalParameters: v.optional(
          v.pipe(
            v.record(v.string(), SsmExternalParameterSchema),
            v.description('Template post migration custom action external parameters.'),
          ),
        ),
        launchConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Launch configuration template ID.'),
        ),
        mustSucceedForCutover: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Template post migration custom action must succeed for cutover.'),
          ),
        ),
        operatingSystem: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(linux|windows)$/)),
            v.description(
              'Operating system eligible for this template post migration custom action.',
            ),
          ),
        ),
        order: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1001), v.maxValue(10000)),
          v.description('Template post migration custom action order.'),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), SsmParameterStoreParametersSchema),
            v.description('Template post migration custom action parameters.'),
          ),
        ),
        timeoutSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Template post migration custom action timeout in seconds.'),
          ),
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
      v.object({
        actionID: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Source server post migration custom action ID to remove.'),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Source server ID of the post migration custom action to remove.'),
        ),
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
      v.object({
        actionID: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Template post migration custom action ID to remove.'),
        ),
        launchConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description(
            'Launch configuration template ID of the post migration custom action to remove.',
          ),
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
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Retry data replication for Source Server ID.'),
        ),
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
      v.object({
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
          v.description('Start Cutover by Source Server IDs.'),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('Start Cutover by Tags.')),
        ),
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
      v.object({
        s3Bucket: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9.\-_]{1,255}$/)),
          v.description('Start export request s3 bucket.'),
        ),
        s3BucketOwner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{12,}/), v.codePoints(12)),
            v.description('Start export request s3 bucket owner.'),
          ),
        ),
        s3Key: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\x00]{1,1020}\.csv$/)),
          v.description('Start export request s3key.'),
        ),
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
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('Start import request client token.'),
          ),
        ),
        s3BucketSource: v.pipe(
          v.partial(
            v.object({
              s3Bucket: v.intersect([
                S3BucketNameSchema,
                v.pipe(v.any(), v.description('S3 bucket source s3 bucket.')),
              ]),
              s3BucketOwner: v.intersect([
                AccountIDSchema,
                v.pipe(v.any(), v.description('S3 bucket source s3 bucket owner.')),
              ]),
              s3Key: v.intersect([
                S3KeySchema,
                v.pipe(v.any(), v.description('S3 bucket source s3 key.')),
              ]),
            }),
          ),
          v.description('S3 bucket source.'),
        ),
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
      v.object({
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('ID of source server on which to start replication.'),
        ),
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
      v.object({
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
          v.description('Start Test for Source Server IDs.'),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('Start Test by Tags.')),
        ),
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
      v.object({
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
          v.description('Terminate Target instance by Source Server IDs.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Terminate Target instance by Tags.'),
          ),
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
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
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
      v.object({
        waveID: v.pipe(
          v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
          v.description('Wave ID.'),
        ),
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
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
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
      v.object({
        applicationID: v.pipe(
          v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Application ID.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
            v.description('Application description.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('Application name.'),
          ),
        ),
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
      v.object({
        bootMode: v.optional(
          v.pipe(
            v.picklist(['LEGACY_BIOS', 'UEFI']),
            v.description('Update Launch configuration boot mode request.'),
          ),
        ),
        copyPrivateIp: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Update Launch configuration copy Private IP request.'),
          ),
        ),
        copyTags: v.optional(
          v.pipe(v.boolean(), v.description('Update Launch configuration copy Tags request.')),
        ),
        enableMapAutoTagging: v.optional(
          v.pipe(v.boolean(), v.description('Enable map auto tagging.')),
        ),
        launchDisposition: v.optional(
          v.pipe(
            v.picklist(['STOPPED', 'STARTED']),
            v.description('Update Launch configuration launch disposition request.'),
          ),
        ),
        licensing: v.optional(
          v.pipe(
            v.partial(
              v.object({
                osByol: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Configure BYOL OS licensing.')),
                ]),
              }),
            ),
            v.description('Configure Licensing.'),
          ),
        ),
        mapAutoTaggingMpeID: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('Launch configuration map auto tagging MPE ID.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description('Update Launch configuration name request.'),
          ),
        ),
        postLaunchActions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cloudWatchLogGroupName: v.intersect([
                  CloudWatchLogGroupNameSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's CloudWatch log group name."),
                  ),
                ]),
                deployment: v.intersect([
                  PostLaunchActionsDeploymentTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                    ),
                  ),
                ]),
                s3LogBucket: v.intersect([
                  S3LogBucketNameSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's logs S3 log bucket."),
                  ),
                ]),
                s3OutputKeyPrefix: v.intersect([
                  BoundedStringSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's logs S3 output key prefix."),
                  ),
                ]),
                ssmDocuments: v.intersect([
                  SsmDocumentsSchema,
                  v.pipe(v.any(), v.description('AWS Systems Manager Documents.')),
                ]),
              }),
            ),
            v.description('Post Launch Actions to executed on the Test or Cutover instance.'),
          ),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Update Launch configuration by Source Server ID request.'),
        ),
        targetInstanceTypeRightSizingMethod: v.optional(
          v.pipe(
            v.picklist(['NONE', 'BASIC']),
            v.description('Update Launch configuration Target instance right sizing request.'),
          ),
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
      v.object({
        associatePublicIpAddress: v.optional(
          v.pipe(v.boolean(), v.description('Associate public Ip address.')),
        ),
        bootMode: v.optional(
          v.pipe(
            v.picklist(['LEGACY_BIOS', 'UEFI']),
            v.description('Launch configuration template boot mode.'),
          ),
        ),
        copyPrivateIp: v.optional(v.pipe(v.boolean(), v.description('Copy private Ip.'))),
        copyTags: v.optional(v.pipe(v.boolean(), v.description('Copy tags.'))),
        enableMapAutoTagging: v.optional(
          v.pipe(v.boolean(), v.description('Enable map auto tagging.')),
        ),
        largeVolumeConf: v.optional(
          v.pipe(
            v.partial(
              v.object({
                iops: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
                ]),
                throughput: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
                ]),
                volumeType: v.intersect([
                  VolumeTypeSchema,
                  v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
                ]),
              }),
            ),
            v.description('Launch template disk configuration.'),
          ),
        ),
        launchConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Launch Configuration Template ID.'),
        ),
        launchDisposition: v.optional(
          v.pipe(v.picklist(['STOPPED', 'STARTED']), v.description('Launch disposition.')),
        ),
        licensing: v.optional(
          v.pipe(
            v.partial(
              v.object({
                osByol: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Configure BYOL OS licensing.')),
                ]),
              }),
            ),
            v.description('Configure Licensing.'),
          ),
        ),
        mapAutoTaggingMpeID: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('Launch configuration template map auto tagging MPE ID.'),
          ),
        ),
        postLaunchActions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                cloudWatchLogGroupName: v.intersect([
                  CloudWatchLogGroupNameSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's CloudWatch log group name."),
                  ),
                ]),
                deployment: v.intersect([
                  PostLaunchActionsDeploymentTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                    ),
                  ),
                ]),
                s3LogBucket: v.intersect([
                  S3LogBucketNameSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's logs S3 log bucket."),
                  ),
                ]),
                s3OutputKeyPrefix: v.intersect([
                  BoundedStringSchema,
                  v.pipe(
                    v.any(),
                    v.description("AWS Systems Manager Command's logs S3 output key prefix."),
                  ),
                ]),
                ssmDocuments: v.intersect([
                  SsmDocumentsSchema,
                  v.pipe(v.any(), v.description('AWS Systems Manager Documents.')),
                ]),
              }),
            ),
            v.description('Post Launch Actions to executed on the Test or Cutover instance.'),
          ),
        ),
        smallVolumeConf: v.optional(
          v.pipe(
            v.partial(
              v.object({
                iops: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
                ]),
                throughput: v.intersect([
                  PositiveIntegerSchema,
                  v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
                ]),
                volumeType: v.intersect([
                  VolumeTypeSchema,
                  v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
                ]),
              }),
            ),
            v.description('Launch template disk configuration.'),
          ),
        ),
        smallVolumeMaxSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Small volume maximum size.'),
          ),
        ),
        targetInstanceTypeRightSizingMethod: v.optional(
          v.pipe(
            v.picklist(['NONE', 'BASIC']),
            v.description('Target instance type right-sizing method.'),
          ),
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
      v.object({
        associateDefaultSecurityGroup: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Update replication configuration associate default Application Migration Service Security group request.',
            ),
          ),
        ),
        bandwidthThrottling: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Update replication configuration bandwidth throttling request.'),
          ),
        ),
        createPublicIP: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Update replication configuration create Public IP request.'),
          ),
        ),
        dataPlaneRouting: v.optional(
          v.pipe(
            v.picklist(['PRIVATE_IP', 'PUBLIC_IP']),
            v.description('Update replication configuration data plane routing request.'),
          ),
        ),
        defaultLargeStagingDiskType: v.optional(
          v.pipe(
            v.picklist(['GP2', 'ST1', 'GP3']),
            v.description(
              'Update replication configuration use default large Staging Disk type request.',
            ),
          ),
        ),
        ebsEncryption: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'CUSTOM']),
            v.description('Update replication configuration EBS encryption request.'),
          ),
        ),
        ebsEncryptionKeyArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description('Update replication configuration EBS encryption key ARN request.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description('Update replication configuration name request.'),
          ),
        ),
        replicatedDisks: v.optional(
          v.pipe(
            v.pipe(
              v.array(ReplicationConfigurationReplicatedDiskSchema),
              v.minLength(0),
              v.maxLength(60),
            ),
            v.description('Update replication configuration replicated disks request.'),
          ),
        ),
        replicationServerInstanceType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'Update replication configuration Replication Server instance type request.',
            ),
          ),
        ),
        replicationServersSecurityGroupsIDs: v.optional(
          v.pipe(
            v.pipe(v.array(SecurityGroupIDSchema), v.minLength(0), v.maxLength(32)),
            v.description(
              'Update replication configuration Replication Server Security Groups IDs request.',
            ),
          ),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('Update replication configuration Source Server ID request.'),
        ),
        stagingAreaSubnetId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^subnet-[0-9a-fA-F]{8,}$/),
              v.minCodePoints(0),
              v.maxCodePoints(255),
            ),
            v.description('Update replication configuration Staging Area subnet request.'),
          ),
        ),
        stagingAreaTags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Update replication configuration Staging Area Tags request.'),
          ),
        ),
        useDedicatedReplicationServer: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Update replication configuration use dedicated Replication Server request.',
            ),
          ),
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
      v.object({
        arn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description('Update replication configuration template ARN request.'),
          ),
        ),
        associateDefaultSecurityGroup: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Update replication configuration template associate default Application Migration Service Security group request.',
            ),
          ),
        ),
        bandwidthThrottling: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Update replication configuration template bandwidth throttling request.',
            ),
          ),
        ),
        createPublicIP: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Update replication configuration template create Public IP request.'),
          ),
        ),
        dataPlaneRouting: v.optional(
          v.pipe(
            v.picklist(['PRIVATE_IP', 'PUBLIC_IP']),
            v.description('Update replication configuration template data plane routing request.'),
          ),
        ),
        defaultLargeStagingDiskType: v.optional(
          v.pipe(
            v.picklist(['GP2', 'ST1', 'GP3']),
            v.description(
              'Update replication configuration template use default large Staging Disk type request.',
            ),
          ),
        ),
        ebsEncryption: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'CUSTOM']),
            v.description('Update replication configuration template EBS encryption request.'),
          ),
        ),
        ebsEncryptionKeyArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'Update replication configuration template EBS encryption key ARN request.',
            ),
          ),
        ),
        replicationConfigurationTemplateID: v.pipe(
          v.pipe(v.string(), v.regex(/^rct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
          v.description('Update replication configuration template template ID request.'),
        ),
        replicationServerInstanceType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'Update replication configuration template Replication Server instance type request.',
            ),
          ),
        ),
        replicationServersSecurityGroupsIDs: v.optional(
          v.pipe(
            v.pipe(v.array(SecurityGroupIDSchema), v.minLength(0), v.maxLength(32)),
            v.description(
              'Update replication configuration template Replication Server Security groups IDs request.',
            ),
          ),
        ),
        stagingAreaSubnetId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^subnet-[0-9a-fA-F]{8,}$/),
              v.minCodePoints(0),
              v.maxCodePoints(255),
            ),
            v.description(
              'Update replication configuration template Staging Area subnet ID request.',
            ),
          ),
        ),
        stagingAreaTags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Update replication configuration template Staging Area Tags request.'),
          ),
        ),
        useDedicatedReplicationServer: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Update replication configuration template use dedicated Replication Server request.',
            ),
          ),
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
      v.object({
        replicationType: v.pipe(
          v.picklist(['AGENT_BASED', 'SNAPSHOT_SHIPPING']),
          v.description('Replication type to which to update source server.'),
        ),
        sourceServerID: v.pipe(
          v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
          v.description('ID of source server on which to update replication type.'),
        ),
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
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
            v.description('Wave description.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('Wave name.'),
          ),
        ),
        waveID: v.pipe(
          v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
          v.description('Wave ID.'),
        ),
      }),
    )
    .output(WaveSchema),
}
