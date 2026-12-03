import * as v from 'valibot'

export const AppIdSchema = v.string()

export type AppIdSchema = v.InferOutput<typeof AppIdSchema>

export const ImportedAppIdSchema = v.string()

export type ImportedAppIdSchema = v.InferOutput<typeof ImportedAppIdSchema>

export const AppNameSchema = v.string()

export type AppNameSchema = v.InferOutput<typeof AppNameSchema>

export const AppDescriptionSchema = v.string()

export type AppDescriptionSchema = v.InferOutput<typeof AppDescriptionSchema>

export const AppStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'UPDATING',
  'DELETING',
  'DELETED',
  'DELETE_FAILED',
])

export type AppStatusSchema = v.InferOutput<typeof AppStatusSchema>

export const AppStatusMessageSchema = v.string()

export type AppStatusMessageSchema = v.InferOutput<typeof AppStatusMessageSchema>

export const AppReplicationConfigurationStatusSchema = v.picklist(['NOT_CONFIGURED', 'CONFIGURED'])

export type AppReplicationConfigurationStatusSchema = v.InferOutput<
  typeof AppReplicationConfigurationStatusSchema
>

export const AppReplicationStatusSchema = v.picklist([
  'READY_FOR_CONFIGURATION',
  'CONFIGURATION_IN_PROGRESS',
  'CONFIGURATION_INVALID',
  'READY_FOR_REPLICATION',
  'VALIDATION_IN_PROGRESS',
  'REPLICATION_PENDING',
  'REPLICATION_IN_PROGRESS',
  'REPLICATED',
  'PARTIALLY_REPLICATED',
  'DELTA_REPLICATION_IN_PROGRESS',
  'DELTA_REPLICATED',
  'DELTA_REPLICATION_FAILED',
  'REPLICATION_FAILED',
  'REPLICATION_STOPPING',
  'REPLICATION_STOP_FAILED',
  'REPLICATION_STOPPED',
])

export type AppReplicationStatusSchema = v.InferOutput<typeof AppReplicationStatusSchema>

export const AppReplicationStatusMessageSchema = v.string()

export type AppReplicationStatusMessageSchema = v.InferOutput<
  typeof AppReplicationStatusMessageSchema
>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const AppLaunchConfigurationStatusSchema = v.picklist(['NOT_CONFIGURED', 'CONFIGURED'])

export type AppLaunchConfigurationStatusSchema = v.InferOutput<
  typeof AppLaunchConfigurationStatusSchema
>

export const AppLaunchStatusSchema = v.picklist([
  'READY_FOR_CONFIGURATION',
  'CONFIGURATION_IN_PROGRESS',
  'CONFIGURATION_INVALID',
  'READY_FOR_LAUNCH',
  'VALIDATION_IN_PROGRESS',
  'LAUNCH_PENDING',
  'LAUNCH_IN_PROGRESS',
  'LAUNCHED',
  'PARTIALLY_LAUNCHED',
  'DELTA_LAUNCH_IN_PROGRESS',
  'DELTA_LAUNCH_FAILED',
  'LAUNCH_FAILED',
  'TERMINATE_IN_PROGRESS',
  'TERMINATE_FAILED',
  'TERMINATED',
])

export type AppLaunchStatusSchema = v.InferOutput<typeof AppLaunchStatusSchema>

export const AppLaunchStatusMessageSchema = v.string()

export type AppLaunchStatusMessageSchema = v.InferOutput<typeof AppLaunchStatusMessageSchema>

export const StackNameSchema = v.string()

export type StackNameSchema = v.InferOutput<typeof StackNameSchema>

export const StackIdSchema = v.string()

export type StackIdSchema = v.InferOutput<typeof StackIdSchema>

export const LaunchDetailsSchema = v.pipe(
  v.partial(
    v.object({
      latestLaunchTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The latest time that this application was launched successfully.'),
        ),
      ]),
      stackName: v.intersect([
        StackNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the latest stack launched for this application.'),
        ),
      ]),
      stackId: v.intersect([
        StackIdSchema,
        v.pipe(v.any(), v.description('The ID of the latest stack launched for this application.')),
      ]),
    }),
  ),
  v.description('Details about the latest launch of an application.'),
)

export type LaunchDetailsSchema = v.InferOutput<typeof LaunchDetailsSchema>

export const RoleNameSchema = v.string()

export type RoleNameSchema = v.InferOutput<typeof RoleNameSchema>

export const TotalServerGroupsSchema = v.pipe(v.number(), v.integer())

export type TotalServerGroupsSchema = v.InferOutput<typeof TotalServerGroupsSchema>

export const TotalServersSchema = v.pipe(v.number(), v.integer())

export type TotalServersSchema = v.InferOutput<typeof TotalServersSchema>

export const AppSummarySchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the application.')),
      ]),
      importedAppId: v.intersect([
        ImportedAppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
      name: v.intersect([
        AppNameSchema,
        v.pipe(v.any(), v.description('The name of the application.')),
      ]),
      description: v.intersect([
        AppDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
      status: v.intersect([
        AppStatusSchema,
        v.pipe(v.any(), v.description('Status of the application.')),
      ]),
      statusMessage: v.intersect([
        AppStatusMessageSchema,
        v.pipe(v.any(), v.description('A message related to the status of the application')),
      ]),
      replicationConfigurationStatus: v.intersect([
        AppReplicationConfigurationStatusSchema,
        v.pipe(v.any(), v.description('Status of the replication configuration.')),
      ]),
      replicationStatus: v.intersect([
        AppReplicationStatusSchema,
        v.pipe(v.any(), v.description('The replication status of the application.')),
      ]),
      replicationStatusMessage: v.intersect([
        AppReplicationStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('A message related to the replication status of the application.'),
        ),
      ]),
      latestReplicationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description("The timestamp of the application's most recent successful replication."),
        ),
      ]),
      launchConfigurationStatus: v.intersect([
        AppLaunchConfigurationStatusSchema,
        v.pipe(v.any(), v.description('Status of the launch configuration.')),
      ]),
      launchStatus: v.intersect([
        AppLaunchStatusSchema,
        v.pipe(v.any(), v.description('The launch status of the application.')),
      ]),
      launchStatusMessage: v.intersect([
        AppLaunchStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('A message related to the launch status of the application.'),
        ),
      ]),
      launchDetails: v.intersect([
        LaunchDetailsSchema,
        v.pipe(v.any(), v.description('Details about the latest launch of the application.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The creation time of the application.')),
      ]),
      lastModified: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last modified time of the application.')),
      ]),
      roleName: v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service role in the customer's account used by Server Migration Service.",
          ),
        ),
      ]),
      totalServerGroups: v.intersect([
        TotalServerGroupsSchema,
        v.pipe(v.any(), v.description('The number of server groups present in the application.')),
      ]),
      totalServers: v.intersect([
        TotalServersSchema,
        v.pipe(v.any(), v.description('The number of servers present in the application.')),
      ]),
    }),
  ),
  v.description('Information about the application.'),
)

export type AppSummarySchema = v.InferOutput<typeof AppSummarySchema>

export const ServerGroupIdSchema = v.string()

export type ServerGroupIdSchema = v.InferOutput<typeof ServerGroupIdSchema>

export const ServerGroupNameSchema = v.string()

export type ServerGroupNameSchema = v.InferOutput<typeof ServerGroupNameSchema>

export const ServerIdSchema = v.string()

export type ServerIdSchema = v.InferOutput<typeof ServerIdSchema>

export const ServerTypeSchema = v.literal('VIRTUAL_MACHINE')

export type ServerTypeSchema = v.InferOutput<typeof ServerTypeSchema>

export const VmManagerIdSchema = v.string()

export type VmManagerIdSchema = v.InferOutput<typeof VmManagerIdSchema>

export const VmIdSchema = v.string()

export type VmIdSchema = v.InferOutput<typeof VmIdSchema>

export const VmServerAddressSchema = v.pipe(
  v.partial(
    v.object({
      vmManagerId: v.intersect([
        VmManagerIdSchema,
        v.pipe(v.any(), v.description('The ID of the VM manager.')),
      ]),
      vmId: v.intersect([VmIdSchema, v.pipe(v.any(), v.description('The ID of the VM.'))]),
    }),
  ),
  v.description('Represents a VM server location.'),
)

export type VmServerAddressSchema = v.InferOutput<typeof VmServerAddressSchema>

export const VmNameSchema = v.string()

export type VmNameSchema = v.InferOutput<typeof VmNameSchema>

export const VmManagerNameSchema = v.string()

export type VmManagerNameSchema = v.InferOutput<typeof VmManagerNameSchema>

export const VmManagerTypeSchema = v.picklist(['VSPHERE', 'SCVMM', 'HYPERV-MANAGER'])

export type VmManagerTypeSchema = v.InferOutput<typeof VmManagerTypeSchema>

export const VmPathSchema = v.string()

export type VmPathSchema = v.InferOutput<typeof VmPathSchema>

export const VmServerSchema = v.pipe(
  v.partial(
    v.object({
      vmServerAddress: v.intersect([
        VmServerAddressSchema,
        v.pipe(v.any(), v.description('The VM server location.')),
      ]),
      vmName: v.intersect([VmNameSchema, v.pipe(v.any(), v.description('The name of the VM.'))]),
      vmManagerName: v.intersect([
        VmManagerNameSchema,
        v.pipe(v.any(), v.description('The name of the VM manager.')),
      ]),
      vmManagerType: v.intersect([
        VmManagerTypeSchema,
        v.pipe(v.any(), v.description('The type of VM management product.')),
      ]),
      vmPath: v.intersect([
        VmPathSchema,
        v.pipe(
          v.any(),
          v.description('The VM folder path in the vCenter Server virtual machine inventory tree.'),
        ),
      ]),
    }),
  ),
  v.description('Represents a VM server.'),
)

export type VmServerSchema = v.InferOutput<typeof VmServerSchema>

export const ReplicationJobIdSchema = v.string()

export type ReplicationJobIdSchema = v.InferOutput<typeof ReplicationJobIdSchema>

export const ReplicationJobTerminatedSchema = v.boolean()

export type ReplicationJobTerminatedSchema = v.InferOutput<typeof ReplicationJobTerminatedSchema>

export const ServerSchema = v.pipe(
  v.partial(
    v.object({
      serverId: v.intersect([
        ServerIdSchema,
        v.pipe(v.any(), v.description('The ID of the server.')),
      ]),
      serverType: v.intersect([
        ServerTypeSchema,
        v.pipe(v.any(), v.description('The type of server.')),
      ]),
      vmServer: v.intersect([
        VmServerSchema,
        v.pipe(v.any(), v.description('Information about the VM server.')),
      ]),
      replicationJobId: v.intersect([
        ReplicationJobIdSchema,
        v.pipe(v.any(), v.description('The ID of the replication job.')),
      ]),
      replicationJobTerminated: v.intersect([
        ReplicationJobTerminatedSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the replication job is deleted or failed.'),
        ),
      ]),
    }),
  ),
  v.description('Represents a server.'),
)

export type ServerSchema = v.InferOutput<typeof ServerSchema>

export const ServerListSchema = v.array(ServerSchema)

export type ServerListSchema = v.InferOutput<typeof ServerListSchema>

export const ServerGroupSchema = v.pipe(
  v.partial(
    v.object({
      serverGroupId: v.intersect([
        ServerGroupIdSchema,
        v.pipe(v.any(), v.description('The ID of a server group.')),
      ]),
      name: v.intersect([
        ServerGroupNameSchema,
        v.pipe(v.any(), v.description('The name of a server group.')),
      ]),
      serverList: v.intersect([
        ServerListSchema,
        v.pipe(v.any(), v.description('The servers that belong to a server group.')),
      ]),
    }),
  ),
  v.description('Logical grouping of servers.'),
)

export type ServerGroupSchema = v.InferOutput<typeof ServerGroupSchema>

export const ServerGroupsSchema = v.array(ServerGroupSchema)

export type ServerGroupsSchema = v.InferOutput<typeof ServerGroupsSchema>

export const TagKeySchema = v.string()

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.string()

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
      value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
    }),
  ),
  v.description('Key/value pair that can be assigned to an application.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.array(TagSchema)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const CreateAppResponseSchema = v.partial(
  v.object({
    appSummary: v.intersect([
      AppSummarySchema,
      v.pipe(v.any(), v.description('A summary description of the application.')),
    ]),
    serverGroups: v.intersect([
      ServerGroupsSchema,
      v.pipe(v.any(), v.description('The server groups included in the application.')),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags associated with the application.')),
    ]),
  }),
)

export type CreateAppResponseSchema = v.InferOutput<typeof CreateAppResponseSchema>

export const ClientTokenSchema = v.string()

export type ClientTokenSchema = v.InferOutput<typeof ClientTokenSchema>

export const CreateAppRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      AppNameSchema,
      v.pipe(v.any(), v.description('The name of the new application.')),
    ]),
    description: v.intersect([
      AppDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the new application')),
    ]),
    roleName: v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the service role in the customer's account to be used by Server Migration Service.",
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of application creation.',
        ),
      ),
    ]),
    serverGroups: v.intersect([
      ServerGroupsSchema,
      v.pipe(v.any(), v.description('The server groups to include in the application.')),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags to be associated with the application.')),
    ]),
  }),
)

export type CreateAppRequestSchema = v.InferOutput<typeof CreateAppRequestSchema>

export const UnauthorizedOperationExceptionSchema = v.any()

export type UnauthorizedOperationExceptionSchema = v.InferOutput<
  typeof UnauthorizedOperationExceptionSchema
>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterExceptionSchema = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const MissingRequiredParameterExceptionSchema = v.any()

export type MissingRequiredParameterExceptionSchema = v.InferOutput<
  typeof MissingRequiredParameterExceptionSchema
>

export const InternalErrorSchema = v.any()

export type InternalErrorSchema = v.InferOutput<typeof InternalErrorSchema>

export const OperationNotPermittedExceptionSchema = v.any()

export type OperationNotPermittedExceptionSchema = v.InferOutput<
  typeof OperationNotPermittedExceptionSchema
>

export const CreateReplicationJobResponseSchema = v.partial(
  v.object({
    replicationJobId: v.intersect([
      ReplicationJobIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the replication job.')),
    ]),
  }),
)

export type CreateReplicationJobResponseSchema = v.InferOutput<
  typeof CreateReplicationJobResponseSchema
>

export const FrequencySchema = v.pipe(v.number(), v.integer())

export type FrequencySchema = v.InferOutput<typeof FrequencySchema>

export const RunOnceSchema = v.boolean()

export type RunOnceSchema = v.InferOutput<typeof RunOnceSchema>

export const LicenseTypeSchema = v.picklist(['AWS', 'BYOL'])

export type LicenseTypeSchema = v.InferOutput<typeof LicenseTypeSchema>

export const DescriptionSchema = v.string()

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const NumberOfRecentAmisToKeepSchema = v.pipe(v.number(), v.integer())

export type NumberOfRecentAmisToKeepSchema = v.InferOutput<typeof NumberOfRecentAmisToKeepSchema>

export const EncryptedSchema = v.boolean()

export type EncryptedSchema = v.InferOutput<typeof EncryptedSchema>

export const KmsKeyIdSchema = v.string()

export type KmsKeyIdSchema = v.InferOutput<typeof KmsKeyIdSchema>

export const CreateReplicationJobRequestSchema = v.object({
  serverId: v.intersect([ServerIdSchema, v.pipe(v.any(), v.description('The ID of the server.'))]),
  seedReplicationTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The seed replication time.')),
  ]),
  frequency: v.optional(
    v.intersect([
      FrequencySchema,
      v.pipe(v.any(), v.description('The time between consecutive replication runs, in hours.')),
    ]),
  ),
  runOnce: v.optional(
    v.intersect([
      RunOnceSchema,
      v.pipe(v.any(), v.description('Indicates whether to run the replication job one time.')),
    ]),
  ),
  licenseType: v.optional(
    v.intersect([
      LicenseTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The license type to be used for the AMI created by a successful replication run.',
        ),
      ),
    ]),
  ),
  roleName: v.optional(
    v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IAM role to be used by the Server Migration Service.'),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the replication job.')),
    ]),
  ),
  numberOfRecentAmisToKeep: v.optional(
    v.intersect([
      NumberOfRecentAmisToKeepSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
        ),
      ),
    ]),
  ),
  encrypted: v.optional(
    v.intersect([
      EncryptedSchema,
      v.pipe(
        v.any(),
        v.description('Indicates whether the replication job produces encrypted AMIs.'),
      ),
    ]),
  ),
  kmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
        ),
      ),
    ]),
  ),
})

export type CreateReplicationJobRequestSchema = v.InferOutput<
  typeof CreateReplicationJobRequestSchema
>

export const ServerCannotBeReplicatedExceptionSchema = v.any()

export type ServerCannotBeReplicatedExceptionSchema = v.InferOutput<
  typeof ServerCannotBeReplicatedExceptionSchema
>

export const ReplicationJobAlreadyExistsExceptionSchema = v.any()

export type ReplicationJobAlreadyExistsExceptionSchema = v.InferOutput<
  typeof ReplicationJobAlreadyExistsExceptionSchema
>

export const NoConnectorsAvailableExceptionSchema = v.any()

export type NoConnectorsAvailableExceptionSchema = v.InferOutput<
  typeof NoConnectorsAvailableExceptionSchema
>

export const TemporarilyUnavailableExceptionSchema = v.any()

export type TemporarilyUnavailableExceptionSchema = v.InferOutput<
  typeof TemporarilyUnavailableExceptionSchema
>

export const DeleteAppResponseSchema = v.partial(v.object({}))

export type DeleteAppResponseSchema = v.InferOutput<typeof DeleteAppResponseSchema>

export const ForceStopAppReplicationSchema = v.boolean()

export type ForceStopAppReplicationSchema = v.InferOutput<typeof ForceStopAppReplicationSchema>

export const ForceTerminateAppSchema = v.boolean()

export type ForceTerminateAppSchema = v.InferOutput<typeof ForceTerminateAppSchema>

export const DeleteAppRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
    forceStopAppReplication: v.intersect([
      ForceStopAppReplicationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to stop all replication jobs corresponding to the servers in the application while deleting the application.',
        ),
      ),
    ]),
    forceTerminateApp: v.intersect([
      ForceTerminateAppSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to terminate the stack corresponding to the application while deleting the application.',
        ),
      ),
    ]),
  }),
)

export type DeleteAppRequestSchema = v.InferOutput<typeof DeleteAppRequestSchema>

export const DeleteAppLaunchConfigurationResponseSchema = v.partial(v.object({}))

export type DeleteAppLaunchConfigurationResponseSchema = v.InferOutput<
  typeof DeleteAppLaunchConfigurationResponseSchema
>

export const DeleteAppLaunchConfigurationRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type DeleteAppLaunchConfigurationRequestSchema = v.InferOutput<
  typeof DeleteAppLaunchConfigurationRequestSchema
>

export const DeleteAppReplicationConfigurationResponseSchema = v.partial(v.object({}))

export type DeleteAppReplicationConfigurationResponseSchema = v.InferOutput<
  typeof DeleteAppReplicationConfigurationResponseSchema
>

export const DeleteAppReplicationConfigurationRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type DeleteAppReplicationConfigurationRequestSchema = v.InferOutput<
  typeof DeleteAppReplicationConfigurationRequestSchema
>

export const DeleteAppValidationConfigurationResponseSchema = v.partial(v.object({}))

export type DeleteAppValidationConfigurationResponseSchema = v.InferOutput<
  typeof DeleteAppValidationConfigurationResponseSchema
>

export const AppIdWithValidationSchema = v.pipe(v.string(), v.regex(/^app-[0-9a-f]{17}$/))

export type AppIdWithValidationSchema = v.InferOutput<typeof AppIdWithValidationSchema>

export const DeleteAppValidationConfigurationRequestSchema = v.object({
  appId: v.intersect([
    AppIdWithValidationSchema,
    v.pipe(v.any(), v.description('The ID of the application.')),
  ]),
})

export type DeleteAppValidationConfigurationRequestSchema = v.InferOutput<
  typeof DeleteAppValidationConfigurationRequestSchema
>

export const DeleteReplicationJobResponseSchema = v.partial(v.object({}))

export type DeleteReplicationJobResponseSchema = v.InferOutput<
  typeof DeleteReplicationJobResponseSchema
>

export const DeleteReplicationJobRequestSchema = v.object({
  replicationJobId: v.intersect([
    ReplicationJobIdSchema,
    v.pipe(v.any(), v.description('The ID of the replication job.')),
  ]),
})

export type DeleteReplicationJobRequestSchema = v.InferOutput<
  typeof DeleteReplicationJobRequestSchema
>

export const ReplicationJobNotFoundExceptionSchema = v.any()

export type ReplicationJobNotFoundExceptionSchema = v.InferOutput<
  typeof ReplicationJobNotFoundExceptionSchema
>

export const DeleteServerCatalogResponseSchema = v.partial(v.object({}))

export type DeleteServerCatalogResponseSchema = v.InferOutput<
  typeof DeleteServerCatalogResponseSchema
>

export const DeleteServerCatalogRequestSchema = v.partial(v.object({}))

export type DeleteServerCatalogRequestSchema = v.InferOutput<
  typeof DeleteServerCatalogRequestSchema
>

export const DisassociateConnectorResponseSchema = v.partial(v.object({}))

export type DisassociateConnectorResponseSchema = v.InferOutput<
  typeof DisassociateConnectorResponseSchema
>

export const ConnectorIdSchema = v.string()

export type ConnectorIdSchema = v.InferOutput<typeof ConnectorIdSchema>

export const DisassociateConnectorRequestSchema = v.object({
  connectorId: v.intersect([
    ConnectorIdSchema,
    v.pipe(v.any(), v.description('The ID of the connector.')),
  ]),
})

export type DisassociateConnectorRequestSchema = v.InferOutput<
  typeof DisassociateConnectorRequestSchema
>

export const S3BucketNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type S3BucketNameSchema = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeyNameSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type S3KeyNameSchema = v.InferOutput<typeof S3KeyNameSchema>

export const S3LocationSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
      ]),
      key: v.intersect([
        S3KeyNameSchema,
        v.pipe(v.any(), v.description('The Amazon S3 bucket key.')),
      ]),
    }),
  ),
  v.description('Location of an Amazon S3 object.'),
)

export type S3LocationSchema = v.InferOutput<typeof S3LocationSchema>

export const GenerateChangeSetResponseSchema = v.partial(
  v.object({
    s3Location: v.intersect([
      S3LocationSchema,
      v.pipe(v.any(), v.description('The location of the Amazon S3 object.')),
    ]),
  }),
)

export type GenerateChangeSetResponseSchema = v.InferOutput<typeof GenerateChangeSetResponseSchema>

export const OutputFormatSchema = v.picklist(['JSON', 'YAML'])

export type OutputFormatSchema = v.InferOutput<typeof OutputFormatSchema>

export const GenerateChangeSetRequestSchema = v.partial(
  v.object({
    appId: v.intersect([
      AppIdSchema,
      v.pipe(v.any(), v.description('The ID of the application associated with the change set.')),
    ]),
    changesetFormat: v.intersect([
      OutputFormatSchema,
      v.pipe(v.any(), v.description('The format for the change set.')),
    ]),
  }),
)

export type GenerateChangeSetRequestSchema = v.InferOutput<typeof GenerateChangeSetRequestSchema>

export const GenerateTemplateResponseSchema = v.partial(
  v.object({
    s3Location: v.intersect([
      S3LocationSchema,
      v.pipe(v.any(), v.description('The location of the Amazon S3 object.')),
    ]),
  }),
)

export type GenerateTemplateResponseSchema = v.InferOutput<typeof GenerateTemplateResponseSchema>

export const GenerateTemplateRequestSchema = v.partial(
  v.object({
    appId: v.intersect([
      AppIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the application associated with the CloudFormation template.'),
      ),
    ]),
    templateFormat: v.intersect([
      OutputFormatSchema,
      v.pipe(v.any(), v.description('The format for generating the CloudFormation template.')),
    ]),
  }),
)

export type GenerateTemplateRequestSchema = v.InferOutput<typeof GenerateTemplateRequestSchema>

export const GetAppResponseSchema = v.partial(
  v.object({
    appSummary: v.intersect([
      AppSummarySchema,
      v.pipe(v.any(), v.description('Information about the application.')),
    ]),
    serverGroups: v.intersect([
      ServerGroupsSchema,
      v.pipe(v.any(), v.description('The server groups that belong to the application.')),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags associated with the application.')),
    ]),
  }),
)

export type GetAppResponseSchema = v.InferOutput<typeof GetAppResponseSchema>

export const GetAppRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type GetAppRequestSchema = v.InferOutput<typeof GetAppRequestSchema>

export const AutoLaunchSchema = v.boolean()

export type AutoLaunchSchema = v.InferOutput<typeof AutoLaunchSchema>

export const LaunchOrderSchema = v.pipe(v.number(), v.integer())

export type LaunchOrderSchema = v.InferOutput<typeof LaunchOrderSchema>

export const LogicalIdSchema = v.string()

export type LogicalIdSchema = v.InferOutput<typeof LogicalIdSchema>

export const VPCSchema = v.string()

export type VPCSchema = v.InferOutput<typeof VPCSchema>

export const SubnetSchema = v.string()

export type SubnetSchema = v.InferOutput<typeof SubnetSchema>

export const SecurityGroupSchema = v.string()

export type SecurityGroupSchema = v.InferOutput<typeof SecurityGroupSchema>

export const EC2KeyNameSchema = v.string()

export type EC2KeyNameSchema = v.InferOutput<typeof EC2KeyNameSchema>

export const UserDataSchema = v.pipe(
  v.partial(
    v.object({
      s3Location: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('Amazon S3 location of the user-data script.')),
      ]),
    }),
  ),
  v.description(
    'A script that runs on first launch of an Amazon EC2 instance. Used for configuring the server during launch.',
  ),
)

export type UserDataSchema = v.InferOutput<typeof UserDataSchema>

export const InstanceTypeSchema = v.string()

export type InstanceTypeSchema = v.InferOutput<typeof InstanceTypeSchema>

export const AssociatePublicIpAddressSchema = v.boolean()

export type AssociatePublicIpAddressSchema = v.InferOutput<typeof AssociatePublicIpAddressSchema>

export const ScriptTypeSchema = v.picklist(['SHELL_SCRIPT', 'POWERSHELL_SCRIPT'])

export type ScriptTypeSchema = v.InferOutput<typeof ScriptTypeSchema>

export const ServerLaunchConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      server: v.intersect([
        ServerSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the server with which the launch configuration is associated.'),
        ),
      ]),
      logicalId: v.intersect([
        LogicalIdSchema,
        v.pipe(
          v.any(),
          v.description('The logical ID of the server in the CloudFormation template.'),
        ),
      ]),
      vpc: v.intersect([
        VPCSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the VPC into which the server should be launched.'),
        ),
      ]),
      subnet: v.intersect([
        SubnetSchema,
        v.pipe(v.any(), v.description('The ID of the subnet the server should be launched into.')),
      ]),
      securityGroup: v.intersect([
        SecurityGroupSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the security group that applies to the launched server.'),
        ),
      ]),
      ec2KeyName: v.intersect([
        EC2KeyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon EC2 SSH key to be used for connecting to the launched server.',
          ),
        ),
      ]),
      userData: v.intersect([
        UserDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Location of the user-data script to be executed when launching the server.',
          ),
        ),
      ]),
      instanceType: v.intersect([
        InstanceTypeSchema,
        v.pipe(v.any(), v.description('The instance type to use when launching the server.')),
      ]),
      associatePublicIpAddress: v.intersect([
        AssociatePublicIpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether a publicly accessible IP address is created when launching the server.',
          ),
        ),
      ]),
      iamInstanceProfileName: v.intersect([
        RoleNameSchema,
        v.pipe(v.any(), v.description('The name of the IAM instance profile.')),
      ]),
      configureScript: S3LocationSchema,
      configureScriptType: v.intersect([
        ScriptTypeSchema,
        v.pipe(v.any(), v.description('The type of configuration script.')),
      ]),
    }),
  ),
  v.description('Launch configuration for a server.'),
)

export type ServerLaunchConfigurationSchema = v.InferOutput<typeof ServerLaunchConfigurationSchema>

export const ServerLaunchConfigurationsSchema = v.array(ServerLaunchConfigurationSchema)

export type ServerLaunchConfigurationsSchema = v.InferOutput<
  typeof ServerLaunchConfigurationsSchema
>

export const ServerGroupLaunchConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      serverGroupId: v.intersect([
        ServerGroupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the server group with which the launch configuration is associated.',
          ),
        ),
      ]),
      launchOrder: v.intersect([
        LaunchOrderSchema,
        v.pipe(v.any(), v.description('The launch order of servers in the server group.')),
      ]),
      serverLaunchConfigurations: v.intersect([
        ServerLaunchConfigurationsSchema,
        v.pipe(v.any(), v.description('The launch configuration for servers in the server group.')),
      ]),
    }),
  ),
  v.description('Launch configuration for a server group.'),
)

export type ServerGroupLaunchConfigurationSchema = v.InferOutput<
  typeof ServerGroupLaunchConfigurationSchema
>

export const ServerGroupLaunchConfigurationsSchema = v.array(ServerGroupLaunchConfigurationSchema)

export type ServerGroupLaunchConfigurationsSchema = v.InferOutput<
  typeof ServerGroupLaunchConfigurationsSchema
>

export const GetAppLaunchConfigurationResponseSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
    roleName: v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the service role in the customer's account that CloudFormation uses to launch the application.",
        ),
      ),
    ]),
    autoLaunch: v.intersect([
      AutoLaunchSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the application is configured to launch automatically after replication is complete.',
        ),
      ),
    ]),
    serverGroupLaunchConfigurations: v.intersect([
      ServerGroupLaunchConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('The launch configurations for server groups in this application.'),
      ),
    ]),
  }),
)

export type GetAppLaunchConfigurationResponseSchema = v.InferOutput<
  typeof GetAppLaunchConfigurationResponseSchema
>

export const GetAppLaunchConfigurationRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type GetAppLaunchConfigurationRequestSchema = v.InferOutput<
  typeof GetAppLaunchConfigurationRequestSchema
>

export const ServerReplicationParametersSchema = v.pipe(
  v.partial(
    v.object({
      seedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The seed time for creating a replication job for the server.'),
        ),
      ]),
      frequency: v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description('The frequency of creating replication jobs for the server.'),
        ),
      ]),
      runOnce: v.intersect([
        RunOnceSchema,
        v.pipe(v.any(), v.description('Indicates whether to run the replication job one time.')),
      ]),
      licenseType: v.intersect([
        LicenseTypeSchema,
        v.pipe(
          v.any(),
          v.description('The license type for creating a replication job for the server.'),
        ),
      ]),
      numberOfRecentAmisToKeep: v.intersect([
        NumberOfRecentAmisToKeepSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of recent AMIs to keep when creating a replication job for this server.',
          ),
        ),
      ]),
      encrypted: v.intersect([
        EncryptedSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the replication job produces encrypted AMIs.'),
        ),
      ]),
      kmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The replication parameters for replicating a server.'),
)

export type ServerReplicationParametersSchema = v.InferOutput<
  typeof ServerReplicationParametersSchema
>

export const ServerReplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      server: v.intersect([
        ServerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the server with which this replication configuration is associated.',
          ),
        ),
      ]),
      serverReplicationParameters: v.intersect([
        ServerReplicationParametersSchema,
        v.pipe(v.any(), v.description('The parameters for replicating the server.')),
      ]),
    }),
  ),
  v.description('Replication configuration of a server.'),
)

export type ServerReplicationConfigurationSchema = v.InferOutput<
  typeof ServerReplicationConfigurationSchema
>

export const ServerReplicationConfigurationsSchema = v.array(ServerReplicationConfigurationSchema)

export type ServerReplicationConfigurationsSchema = v.InferOutput<
  typeof ServerReplicationConfigurationsSchema
>

export const ServerGroupReplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      serverGroupId: v.intersect([
        ServerGroupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the server group with which this replication configuration is associated.',
          ),
        ),
      ]),
      serverReplicationConfigurations: v.intersect([
        ServerReplicationConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('The replication configuration for servers in the server group.'),
        ),
      ]),
    }),
  ),
  v.description('Replication configuration for a server group.'),
)

export type ServerGroupReplicationConfigurationSchema = v.InferOutput<
  typeof ServerGroupReplicationConfigurationSchema
>

export const ServerGroupReplicationConfigurationsSchema = v.array(
  ServerGroupReplicationConfigurationSchema,
)

export type ServerGroupReplicationConfigurationsSchema = v.InferOutput<
  typeof ServerGroupReplicationConfigurationsSchema
>

export const GetAppReplicationConfigurationResponseSchema = v.partial(
  v.object({
    serverGroupReplicationConfigurations: v.intersect([
      ServerGroupReplicationConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The replication configurations associated with server groups in this application.',
        ),
      ),
    ]),
  }),
)

export type GetAppReplicationConfigurationResponseSchema = v.InferOutput<
  typeof GetAppReplicationConfigurationResponseSchema
>

export const GetAppReplicationConfigurationRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type GetAppReplicationConfigurationRequestSchema = v.InferOutput<
  typeof GetAppReplicationConfigurationRequestSchema
>

export const ValidationIdSchema = v.pipe(v.string(), v.regex(/^val-[0-9a-f]{17}$/))

export type ValidationIdSchema = v.InferOutput<typeof ValidationIdSchema>

export const NonEmptyStringWithMaxLen255Schema = v.pipe(
  v.string(),
  v.regex(/^[\S]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type NonEmptyStringWithMaxLen255Schema = v.InferOutput<
  typeof NonEmptyStringWithMaxLen255Schema
>

export const AppValidationStrategySchema = v.literal('SSM')

export type AppValidationStrategySchema = v.InferOutput<typeof AppValidationStrategySchema>

export const SourceSchema = v.pipe(
  v.partial(v.object({ s3Location: S3LocationSchema })),
  v.description('Contains the location of a validation script.'),
)

export type SourceSchema = v.InferOutput<typeof SourceSchema>

export const InstanceIdSchema = v.pipe(v.string(), v.regex(/(^i-(\w{8}|\w{17})$)|(^mi-\w{17}$)/))

export type InstanceIdSchema = v.InferOutput<typeof InstanceIdSchema>

export const CommandSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64000))

export type CommandSchema = v.InferOutput<typeof CommandSchema>

export const ExecutionTimeoutSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(28800),
)

export type ExecutionTimeoutSecondsSchema = v.InferOutput<typeof ExecutionTimeoutSecondsSchema>

export const BucketNameSchema = v.string()

export type BucketNameSchema = v.InferOutput<typeof BucketNameSchema>

export const SSMValidationParametersSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The location of the validation script.')),
      ]),
      instanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the instance. The instance must have the following tag: UserForSMSApplicationValidation=true.',
          ),
        ),
      ]),
      scriptType: v.intersect([
        ScriptTypeSchema,
        v.pipe(v.any(), v.description('The type of validation script.')),
      ]),
      command: v.intersect([
        CommandSchema,
        v.pipe(v.any(), v.description('The command to run the validation script.')),
      ]),
      executionTimeoutSeconds: v.intersect([
        ExecutionTimeoutSecondsSchema,
        v.pipe(v.any(), v.description('The timeout interval, in seconds.')),
      ]),
      outputS3BucketName: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the S3 bucket for output.')),
      ]),
    }),
  ),
  v.description('Contains validation parameters.'),
)

export type SSMValidationParametersSchema = v.InferOutput<typeof SSMValidationParametersSchema>

export const AppValidationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      validationId: v.intersect([
        ValidationIdSchema,
        v.pipe(v.any(), v.description('The ID of the validation.')),
      ]),
      name: v.intersect([
        NonEmptyStringWithMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the configuration.')),
      ]),
      appValidationStrategy: v.intersect([
        AppValidationStrategySchema,
        v.pipe(v.any(), v.description('The validation strategy.')),
      ]),
      ssmValidationParameters: v.intersect([
        SSMValidationParametersSchema,
        v.pipe(v.any(), v.description('The validation parameters.')),
      ]),
    }),
  ),
  v.description('Configuration for validating an application.'),
)

export type AppValidationConfigurationSchema = v.InferOutput<
  typeof AppValidationConfigurationSchema
>

export const AppValidationConfigurationsSchema = v.array(AppValidationConfigurationSchema)

export type AppValidationConfigurationsSchema = v.InferOutput<
  typeof AppValidationConfigurationsSchema
>

export const ServerValidationStrategySchema = v.literal('USERDATA')

export type ServerValidationStrategySchema = v.InferOutput<typeof ServerValidationStrategySchema>

export const UserDataValidationParametersSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description('The location of the validation script.')),
      ]),
      scriptType: v.intersect([
        ScriptTypeSchema,
        v.pipe(v.any(), v.description('The type of validation script.')),
      ]),
    }),
  ),
  v.description('Contains validation parameters.'),
)

export type UserDataValidationParametersSchema = v.InferOutput<
  typeof UserDataValidationParametersSchema
>

export const ServerValidationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      server: ServerSchema,
      validationId: v.intersect([
        ValidationIdSchema,
        v.pipe(v.any(), v.description('The ID of the validation.')),
      ]),
      name: v.intersect([
        NonEmptyStringWithMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the configuration.')),
      ]),
      serverValidationStrategy: v.intersect([
        ServerValidationStrategySchema,
        v.pipe(v.any(), v.description('The validation strategy.')),
      ]),
      userDataValidationParameters: v.intersect([
        UserDataValidationParametersSchema,
        v.pipe(v.any(), v.description('The validation parameters.')),
      ]),
    }),
  ),
  v.description('Configuration for validating an instance.'),
)

export type ServerValidationConfigurationSchema = v.InferOutput<
  typeof ServerValidationConfigurationSchema
>

export const ServerValidationConfigurationsSchema = v.array(ServerValidationConfigurationSchema)

export type ServerValidationConfigurationsSchema = v.InferOutput<
  typeof ServerValidationConfigurationsSchema
>

export const ServerGroupValidationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      serverGroupId: v.intersect([
        ServerGroupIdSchema,
        v.pipe(v.any(), v.description('The ID of the server group.')),
      ]),
      serverValidationConfigurations: v.intersect([
        ServerValidationConfigurationsSchema,
        v.pipe(v.any(), v.description('The validation configuration.')),
      ]),
    }),
  ),
  v.description('Configuration for validating an instance.'),
)

export type ServerGroupValidationConfigurationSchema = v.InferOutput<
  typeof ServerGroupValidationConfigurationSchema
>

export const ServerGroupValidationConfigurationsSchema = v.array(
  ServerGroupValidationConfigurationSchema,
)

export type ServerGroupValidationConfigurationsSchema = v.InferOutput<
  typeof ServerGroupValidationConfigurationsSchema
>

export const GetAppValidationConfigurationResponseSchema = v.partial(
  v.object({
    appValidationConfigurations: v.intersect([
      AppValidationConfigurationsSchema,
      v.pipe(v.any(), v.description('The configuration for application validation.')),
    ]),
    serverGroupValidationConfigurations: v.intersect([
      ServerGroupValidationConfigurationsSchema,
      v.pipe(v.any(), v.description('The configuration for instance validation.')),
    ]),
  }),
)

export type GetAppValidationConfigurationResponseSchema = v.InferOutput<
  typeof GetAppValidationConfigurationResponseSchema
>

export const GetAppValidationConfigurationRequestSchema = v.object({
  appId: v.intersect([
    AppIdWithValidationSchema,
    v.pipe(v.any(), v.description('The ID of the application.')),
  ]),
})

export type GetAppValidationConfigurationRequestSchema = v.InferOutput<
  typeof GetAppValidationConfigurationRequestSchema
>

export const ValidationStatusSchema = v.picklist([
  'READY_FOR_VALIDATION',
  'PENDING',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
])

export type ValidationStatusSchema = v.InferOutput<typeof ValidationStatusSchema>

export const ValidationStatusMessageSchema = v.pipe(v.string(), v.maxCodePoints(2500))

export type ValidationStatusMessageSchema = v.InferOutput<typeof ValidationStatusMessageSchema>

export const SSMOutputSchema = v.pipe(
  v.partial(v.object({ s3Location: S3LocationSchema })),
  v.description('Contains the location of validation output.'),
)

export type SSMOutputSchema = v.InferOutput<typeof SSMOutputSchema>

export const AppValidationOutputSchema = v.pipe(
  v.partial(
    v.object({
      ssmOutput: v.intersect([
        SSMOutputSchema,
        v.pipe(v.any(), v.description('Output from using SSM to validate the application.')),
      ]),
    }),
  ),
  v.description('Output from validating an application.'),
)

export type AppValidationOutputSchema = v.InferOutput<typeof AppValidationOutputSchema>

export const ServerValidationOutputSchema = v.pipe(
  v.partial(v.object({ server: ServerSchema })),
  v.description('Contains output from validating an instance.'),
)

export type ServerValidationOutputSchema = v.InferOutput<typeof ServerValidationOutputSchema>

export const ValidationOutputSchema = v.pipe(
  v.partial(
    v.object({
      validationId: v.intersect([
        ValidationIdSchema,
        v.pipe(v.any(), v.description('The ID of the validation.')),
      ]),
      name: v.intersect([
        NonEmptyStringWithMaxLen255Schema,
        v.pipe(v.any(), v.description('The name of the validation.')),
      ]),
      status: v.intersect([
        ValidationStatusSchema,
        v.pipe(v.any(), v.description('The status of the validation.')),
      ]),
      statusMessage: v.intersect([
        ValidationStatusMessageSchema,
        v.pipe(v.any(), v.description('The status message.')),
      ]),
      latestValidationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The latest time that the validation was performed.')),
      ]),
      appValidationOutput: v.intersect([
        AppValidationOutputSchema,
        v.pipe(v.any(), v.description('The output from validating an application.')),
      ]),
      serverValidationOutput: v.intersect([
        ServerValidationOutputSchema,
        v.pipe(v.any(), v.description('The output from validation an instance.')),
      ]),
    }),
  ),
  v.description('Contains validation output.'),
)

export type ValidationOutputSchema = v.InferOutput<typeof ValidationOutputSchema>

export const ValidationOutputListSchema = v.array(ValidationOutputSchema)

export type ValidationOutputListSchema = v.InferOutput<typeof ValidationOutputListSchema>

export const GetAppValidationOutputResponseSchema = v.partial(
  v.object({
    validationOutputList: v.intersect([
      ValidationOutputListSchema,
      v.pipe(v.any(), v.description('The validation output.')),
    ]),
  }),
)

export type GetAppValidationOutputResponseSchema = v.InferOutput<
  typeof GetAppValidationOutputResponseSchema
>

export const GetAppValidationOutputRequestSchema = v.object({
  appId: v.intersect([
    AppIdWithValidationSchema,
    v.pipe(v.any(), v.description('The ID of the application.')),
  ]),
})

export type GetAppValidationOutputRequestSchema = v.InferOutput<
  typeof GetAppValidationOutputRequestSchema
>

export const ConnectorVersionSchema = v.string()

export type ConnectorVersionSchema = v.InferOutput<typeof ConnectorVersionSchema>

export const ConnectorStatusSchema = v.picklist(['HEALTHY', 'UNHEALTHY'])

export type ConnectorStatusSchema = v.InferOutput<typeof ConnectorStatusSchema>

export const ConnectorCapabilitySchema = v.picklist([
  'VSPHERE',
  'SCVMM',
  'HYPERV-MANAGER',
  'SNAPSHOT_BATCHING',
  'SMS_OPTIMIZED',
])

export type ConnectorCapabilitySchema = v.InferOutput<typeof ConnectorCapabilitySchema>

export const ConnectorCapabilityListSchema = v.array(ConnectorCapabilitySchema)

export type ConnectorCapabilityListSchema = v.InferOutput<typeof ConnectorCapabilityListSchema>

export const IpAddressSchema = v.string()

export type IpAddressSchema = v.InferOutput<typeof IpAddressSchema>

export const MacAddressSchema = v.string()

export type MacAddressSchema = v.InferOutput<typeof MacAddressSchema>

export const ConnectorSchema = v.pipe(
  v.partial(
    v.object({
      connectorId: v.intersect([
        ConnectorIdSchema,
        v.pipe(v.any(), v.description('The ID of the connector.')),
      ]),
      version: v.intersect([
        ConnectorVersionSchema,
        v.pipe(v.any(), v.description('The connector version.')),
      ]),
      status: v.intersect([
        ConnectorStatusSchema,
        v.pipe(v.any(), v.description('The status of the connector.')),
      ]),
      capabilityList: v.intersect([
        ConnectorCapabilityListSchema,
        v.pipe(v.any(), v.description('The capabilities of the connector.')),
      ]),
      vmManagerName: v.intersect([
        VmManagerNameSchema,
        v.pipe(v.any(), v.description('The name of the VM manager.')),
      ]),
      vmManagerType: v.intersect([
        VmManagerTypeSchema,
        v.pipe(v.any(), v.description('The VM management product.')),
      ]),
      vmManagerId: v.intersect([
        VmManagerIdSchema,
        v.pipe(v.any(), v.description('The ID of the VM manager.')),
      ]),
      ipAddress: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description('The IP address of the connector.')),
      ]),
      macAddress: v.intersect([
        MacAddressSchema,
        v.pipe(v.any(), v.description('The MAC address of the connector.')),
      ]),
      associatedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the connector was associated.')),
      ]),
    }),
  ),
  v.description('Represents a connector.'),
)

export type ConnectorSchema = v.InferOutput<typeof ConnectorSchema>

export const ConnectorListSchema = v.array(ConnectorSchema)

export type ConnectorListSchema = v.InferOutput<typeof ConnectorListSchema>

export const NextTokenSchema = v.string()

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const GetConnectorsResponseSchema = v.partial(
  v.object({
    connectorList: v.intersect([
      ConnectorListSchema,
      v.pipe(v.any(), v.description('Information about the registered connectors.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type GetConnectorsResponseSchema = v.InferOutput<typeof GetConnectorsResponseSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer())

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const GetConnectorsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
  }),
)

export type GetConnectorsRequestSchema = v.InferOutput<typeof GetConnectorsRequestSchema>

export const AmiIdSchema = v.string()

export type AmiIdSchema = v.InferOutput<typeof AmiIdSchema>

export const ReplicationJobStateSchema = v.picklist([
  'PENDING',
  'ACTIVE',
  'FAILED',
  'DELETING',
  'DELETED',
  'COMPLETED',
  'PAUSED_ON_FAILURE',
  'FAILING',
])

export type ReplicationJobStateSchema = v.InferOutput<typeof ReplicationJobStateSchema>

export const ReplicationJobStatusMessageSchema = v.string()

export type ReplicationJobStatusMessageSchema = v.InferOutput<
  typeof ReplicationJobStatusMessageSchema
>

export const ReplicationRunIdSchema = v.string()

export type ReplicationRunIdSchema = v.InferOutput<typeof ReplicationRunIdSchema>

export const ReplicationRunStateSchema = v.picklist([
  'PENDING',
  'MISSED',
  'ACTIVE',
  'FAILED',
  'COMPLETED',
  'DELETING',
  'DELETED',
])

export type ReplicationRunStateSchema = v.InferOutput<typeof ReplicationRunStateSchema>

export const ReplicationRunTypeSchema = v.picklist(['ON_DEMAND', 'AUTOMATIC'])

export type ReplicationRunTypeSchema = v.InferOutput<typeof ReplicationRunTypeSchema>

export const ReplicationRunStageSchema = v.string()

export type ReplicationRunStageSchema = v.InferOutput<typeof ReplicationRunStageSchema>

export const ReplicationRunStageProgressSchema = v.string()

export type ReplicationRunStageProgressSchema = v.InferOutput<
  typeof ReplicationRunStageProgressSchema
>

export const ReplicationRunStageDetailsSchema = v.pipe(
  v.partial(
    v.object({
      stage: v.intersect([
        ReplicationRunStageSchema,
        v.pipe(v.any(), v.description('The current stage of a replication run.')),
      ]),
      stageProgress: v.intersect([
        ReplicationRunStageProgressSchema,
        v.pipe(v.any(), v.description('The progress of the current stage of a replication run.')),
      ]),
    }),
  ),
  v.description('Details of the current stage of a replication run.'),
)

export type ReplicationRunStageDetailsSchema = v.InferOutput<
  typeof ReplicationRunStageDetailsSchema
>

export const ReplicationRunStatusMessageSchema = v.string()

export type ReplicationRunStatusMessageSchema = v.InferOutput<
  typeof ReplicationRunStatusMessageSchema
>

export const ReplicationRunSchema = v.pipe(
  v.partial(
    v.object({
      replicationRunId: v.intersect([
        ReplicationRunIdSchema,
        v.pipe(v.any(), v.description('The ID of the replication run.')),
      ]),
      state: v.intersect([
        ReplicationRunStateSchema,
        v.pipe(v.any(), v.description('The state of the replication run.')),
      ]),
      type: v.intersect([
        ReplicationRunTypeSchema,
        v.pipe(v.any(), v.description('The type of replication run.')),
      ]),
      stageDetails: v.intersect([
        ReplicationRunStageDetailsSchema,
        v.pipe(v.any(), v.description('Details about the current stage of the replication run.')),
      ]),
      statusMessage: v.intersect([
        ReplicationRunStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('The description of the current status of the replication job.'),
        ),
      ]),
      amiId: v.intersect([
        AmiIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Machine Image (AMI) from the replication run.'),
        ),
      ]),
      scheduledStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time of the next replication run.')),
      ]),
      completedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The completion time of the last replication run.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the replication run.')),
      ]),
      encrypted: v.intersect([
        EncryptedSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the replication run should produce an encrypted AMI.'),
        ),
      ]),
      kmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a replication run.'),
)

export type ReplicationRunSchema = v.InferOutput<typeof ReplicationRunSchema>

export const ReplicationRunListSchema = v.array(ReplicationRunSchema)

export type ReplicationRunListSchema = v.InferOutput<typeof ReplicationRunListSchema>

export const ReplicationJobSchema = v.pipe(
  v.partial(
    v.object({
      replicationJobId: v.intersect([
        ReplicationJobIdSchema,
        v.pipe(v.any(), v.description('The ID of the replication job.')),
      ]),
      serverId: v.intersect([
        ServerIdSchema,
        v.pipe(v.any(), v.description('The ID of the server.')),
      ]),
      serverType: v.intersect([
        ServerTypeSchema,
        v.pipe(v.any(), v.description('The type of server.')),
      ]),
      vmServer: v.intersect([
        VmServerSchema,
        v.pipe(v.any(), v.description('Information about the VM server.')),
      ]),
      seedReplicationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The seed replication time.')),
      ]),
      frequency: v.intersect([
        FrequencySchema,
        v.pipe(v.any(), v.description('The time between consecutive replication runs, in hours.')),
      ]),
      runOnce: v.intersect([
        RunOnceSchema,
        v.pipe(v.any(), v.description('Indicates whether to run the replication job one time.')),
      ]),
      nextReplicationRunStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time of the next replication run.')),
      ]),
      licenseType: v.intersect([
        LicenseTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The license type to be used for the AMI created by a successful replication run.',
          ),
        ),
      ]),
      roleName: v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the IAM role to be used by Server Migration Service.'),
        ),
      ]),
      latestAmiId: v.intersect([
        AmiIdSchema,
        v.pipe(v.any(), v.description('The ID of the latest Amazon Machine Image (AMI).')),
      ]),
      state: v.intersect([
        ReplicationJobStateSchema,
        v.pipe(v.any(), v.description('The state of the replication job.')),
      ]),
      statusMessage: v.intersect([
        ReplicationJobStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('The description of the current status of the replication job.'),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the replication job.')),
      ]),
      numberOfRecentAmisToKeep: v.intersect([
        NumberOfRecentAmisToKeepSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of recent AMIs to keep in the customer's account for a replication job. By default, the value is set to zero, meaning that all AMIs are kept.",
          ),
        ),
      ]),
      encrypted: v.intersect([
        EncryptedSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the replication job should produce encrypted AMIs.'),
        ),
      ]),
      kmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following: </p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
          ),
        ),
      ]),
      replicationRunList: v.intersect([
        ReplicationRunListSchema,
        v.pipe(v.any(), v.description('Information about the replication runs.')),
      ]),
    }),
  ),
  v.description('Represents a replication job.'),
)

export type ReplicationJobSchema = v.InferOutput<typeof ReplicationJobSchema>

export const ReplicationJobListSchema = v.array(ReplicationJobSchema)

export type ReplicationJobListSchema = v.InferOutput<typeof ReplicationJobListSchema>

export const GetReplicationJobsResponseSchema = v.partial(
  v.object({
    replicationJobList: v.intersect([
      ReplicationJobListSchema,
      v.pipe(v.any(), v.description('Information about the replication jobs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type GetReplicationJobsResponseSchema = v.InferOutput<
  typeof GetReplicationJobsResponseSchema
>

export const GetReplicationJobsRequestSchema = v.partial(
  v.object({
    replicationJobId: v.intersect([
      ReplicationJobIdSchema,
      v.pipe(v.any(), v.description('The ID of the replication job.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
  }),
)

export type GetReplicationJobsRequestSchema = v.InferOutput<typeof GetReplicationJobsRequestSchema>

export const GetReplicationRunsResponseSchema = v.partial(
  v.object({
    replicationJob: v.intersect([
      ReplicationJobSchema,
      v.pipe(v.any(), v.description('Information about the replication job.')),
    ]),
    replicationRunList: v.intersect([
      ReplicationRunListSchema,
      v.pipe(v.any(), v.description('Information about the replication runs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type GetReplicationRunsResponseSchema = v.InferOutput<
  typeof GetReplicationRunsResponseSchema
>

export const GetReplicationRunsRequestSchema = v.object({
  replicationJobId: v.intersect([
    ReplicationJobIdSchema,
    v.pipe(v.any(), v.description('The ID of the replication job.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
  ),
})

export type GetReplicationRunsRequestSchema = v.InferOutput<typeof GetReplicationRunsRequestSchema>

export const ServerCatalogStatusSchema = v.picklist([
  'NOT_IMPORTED',
  'IMPORTING',
  'AVAILABLE',
  'DELETED',
  'EXPIRED',
])

export type ServerCatalogStatusSchema = v.InferOutput<typeof ServerCatalogStatusSchema>

export const GetServersResponseSchema = v.partial(
  v.object({
    lastModifiedOn: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the server was last modified.')),
    ]),
    serverCatalogStatus: v.intersect([
      ServerCatalogStatusSchema,
      v.pipe(v.any(), v.description('The status of the server catalog.')),
    ]),
    serverList: v.intersect([
      ServerListSchema,
      v.pipe(v.any(), v.description('Information about the servers.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type GetServersResponseSchema = v.InferOutput<typeof GetServersResponseSchema>

export const VmServerAddressListSchema = v.array(VmServerAddressSchema)

export type VmServerAddressListSchema = v.InferOutput<typeof VmServerAddressListSchema>

export const GetServersRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        ),
      ),
    ]),
    vmServerAddressList: v.intersect([
      VmServerAddressListSchema,
      v.pipe(v.any(), v.description('The server addresses.')),
    ]),
  }),
)

export type GetServersRequestSchema = v.InferOutput<typeof GetServersRequestSchema>

export const ImportAppCatalogResponseSchema = v.partial(v.object({}))

export type ImportAppCatalogResponseSchema = v.InferOutput<typeof ImportAppCatalogResponseSchema>

export const ImportAppCatalogRequestSchema = v.partial(
  v.object({
    roleName: v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service role. If you omit this parameter, we create a service-linked role for Migration Hub in your account. Otherwise, the role that you provide must have the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/new-customer-setup.html#sms-managed">policy and trust policy</a> described in the <i>Migration Hub User Guide</i>.',
        ),
      ),
    ]),
  }),
)

export type ImportAppCatalogRequestSchema = v.InferOutput<typeof ImportAppCatalogRequestSchema>

export const ImportServerCatalogResponseSchema = v.partial(v.object({}))

export type ImportServerCatalogResponseSchema = v.InferOutput<
  typeof ImportServerCatalogResponseSchema
>

export const ImportServerCatalogRequestSchema = v.partial(v.object({}))

export type ImportServerCatalogRequestSchema = v.InferOutput<
  typeof ImportServerCatalogRequestSchema
>

export const LaunchAppResponseSchema = v.partial(v.object({}))

export type LaunchAppResponseSchema = v.InferOutput<typeof LaunchAppResponseSchema>

export const LaunchAppRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type LaunchAppRequestSchema = v.InferOutput<typeof LaunchAppRequestSchema>

export const AppsSchema = v.array(AppSummarySchema)

export type AppsSchema = v.InferOutput<typeof AppsSchema>

export const ListAppsResponseSchema = v.partial(
  v.object({
    apps: v.intersect([AppsSchema, v.pipe(v.any(), v.description('The application summaries.'))]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListAppsResponseSchema = v.InferOutput<typeof ListAppsResponseSchema>

export const AppIdsSchema = v.array(AppIdSchema)

export type AppIdsSchema = v.InferOutput<typeof AppIdsSchema>

export const ListAppsRequestSchema = v.partial(
  v.object({
    appIds: v.intersect([
      AppIdsSchema,
      v.pipe(v.any(), v.description('The unique application IDs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next set of results.')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in a single call. The default value is 100. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. ',
        ),
      ),
    ]),
  }),
)

export type ListAppsRequestSchema = v.InferOutput<typeof ListAppsRequestSchema>

export const NotifyAppValidationOutputResponseSchema = v.partial(v.object({}))

export type NotifyAppValidationOutputResponseSchema = v.InferOutput<
  typeof NotifyAppValidationOutputResponseSchema
>

export const NotificationContextSchema = v.pipe(
  v.partial(
    v.object({
      validationId: v.intersect([
        ValidationIdSchema,
        v.pipe(v.any(), v.description('The ID of the validation.')),
      ]),
      status: v.intersect([
        ValidationStatusSchema,
        v.pipe(v.any(), v.description('The status of the validation.')),
      ]),
      statusMessage: v.intersect([
        ValidationStatusMessageSchema,
        v.pipe(v.any(), v.description('The status message.')),
      ]),
    }),
  ),
  v.description('Contains the status of validating an application.'),
)

export type NotificationContextSchema = v.InferOutput<typeof NotificationContextSchema>

export const NotifyAppValidationOutputRequestSchema = v.object({
  appId: v.intersect([
    AppIdWithValidationSchema,
    v.pipe(v.any(), v.description('The ID of the application.')),
  ]),
  notificationContext: v.optional(
    v.intersect([
      NotificationContextSchema,
      v.pipe(v.any(), v.description('The notification information.')),
    ]),
  ),
})

export type NotifyAppValidationOutputRequestSchema = v.InferOutput<
  typeof NotifyAppValidationOutputRequestSchema
>

export const PutAppLaunchConfigurationResponseSchema = v.partial(v.object({}))

export type PutAppLaunchConfigurationResponseSchema = v.InferOutput<
  typeof PutAppLaunchConfigurationResponseSchema
>

export const PutAppLaunchConfigurationRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
    roleName: v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of service role in the customer's account that CloudFormation uses to launch the application.",
        ),
      ),
    ]),
    autoLaunch: v.intersect([
      AutoLaunchSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the application is configured to launch automatically after replication is complete.',
        ),
      ),
    ]),
    serverGroupLaunchConfigurations: v.intersect([
      ServerGroupLaunchConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the launch configurations for server groups in the application.',
        ),
      ),
    ]),
  }),
)

export type PutAppLaunchConfigurationRequestSchema = v.InferOutput<
  typeof PutAppLaunchConfigurationRequestSchema
>

export const PutAppReplicationConfigurationResponseSchema = v.partial(v.object({}))

export type PutAppReplicationConfigurationResponseSchema = v.InferOutput<
  typeof PutAppReplicationConfigurationResponseSchema
>

export const PutAppReplicationConfigurationRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
    serverGroupReplicationConfigurations: v.intersect([
      ServerGroupReplicationConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the replication configurations for server groups in the application.',
        ),
      ),
    ]),
  }),
)

export type PutAppReplicationConfigurationRequestSchema = v.InferOutput<
  typeof PutAppReplicationConfigurationRequestSchema
>

export const PutAppValidationConfigurationResponseSchema = v.partial(v.object({}))

export type PutAppValidationConfigurationResponseSchema = v.InferOutput<
  typeof PutAppValidationConfigurationResponseSchema
>

export const PutAppValidationConfigurationRequestSchema = v.object({
  appId: v.intersect([
    AppIdWithValidationSchema,
    v.pipe(v.any(), v.description('The ID of the application.')),
  ]),
  appValidationConfigurations: v.optional(
    v.intersect([
      AppValidationConfigurationsSchema,
      v.pipe(v.any(), v.description('The configuration for application validation.')),
    ]),
  ),
  serverGroupValidationConfigurations: v.optional(
    v.intersect([
      ServerGroupValidationConfigurationsSchema,
      v.pipe(v.any(), v.description('The configuration for instance validation.')),
    ]),
  ),
})

export type PutAppValidationConfigurationRequestSchema = v.InferOutput<
  typeof PutAppValidationConfigurationRequestSchema
>

export const StartAppReplicationResponseSchema = v.partial(v.object({}))

export type StartAppReplicationResponseSchema = v.InferOutput<
  typeof StartAppReplicationResponseSchema
>

export const StartAppReplicationRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type StartAppReplicationRequestSchema = v.InferOutput<
  typeof StartAppReplicationRequestSchema
>

export const StartOnDemandAppReplicationResponseSchema = v.partial(v.object({}))

export type StartOnDemandAppReplicationResponseSchema = v.InferOutput<
  typeof StartOnDemandAppReplicationResponseSchema
>

export const StartOnDemandAppReplicationRequestSchema = v.object({
  appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the replication run.')),
    ]),
  ),
})

export type StartOnDemandAppReplicationRequestSchema = v.InferOutput<
  typeof StartOnDemandAppReplicationRequestSchema
>

export const StartOnDemandReplicationRunResponseSchema = v.partial(
  v.object({
    replicationRunId: v.intersect([
      ReplicationRunIdSchema,
      v.pipe(v.any(), v.description('The ID of the replication run.')),
    ]),
  }),
)

export type StartOnDemandReplicationRunResponseSchema = v.InferOutput<
  typeof StartOnDemandReplicationRunResponseSchema
>

export const StartOnDemandReplicationRunRequestSchema = v.object({
  replicationJobId: v.intersect([
    ReplicationJobIdSchema,
    v.pipe(v.any(), v.description('The ID of the replication job.')),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the replication run.')),
    ]),
  ),
})

export type StartOnDemandReplicationRunRequestSchema = v.InferOutput<
  typeof StartOnDemandReplicationRunRequestSchema
>

export const ReplicationRunLimitExceededExceptionSchema = v.any()

export type ReplicationRunLimitExceededExceptionSchema = v.InferOutput<
  typeof ReplicationRunLimitExceededExceptionSchema
>

export const DryRunOperationExceptionSchema = v.any()

export type DryRunOperationExceptionSchema = v.InferOutput<typeof DryRunOperationExceptionSchema>

export const StopAppReplicationResponseSchema = v.partial(v.object({}))

export type StopAppReplicationResponseSchema = v.InferOutput<
  typeof StopAppReplicationResponseSchema
>

export const StopAppReplicationRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type StopAppReplicationRequestSchema = v.InferOutput<typeof StopAppReplicationRequestSchema>

export const TerminateAppResponseSchema = v.partial(v.object({}))

export type TerminateAppResponseSchema = v.InferOutput<typeof TerminateAppResponseSchema>

export const TerminateAppRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
  }),
)

export type TerminateAppRequestSchema = v.InferOutput<typeof TerminateAppRequestSchema>

export const UpdateAppResponseSchema = v.partial(
  v.object({
    appSummary: v.intersect([
      AppSummarySchema,
      v.pipe(v.any(), v.description('A summary description of the application.')),
    ]),
    serverGroups: v.intersect([
      ServerGroupsSchema,
      v.pipe(v.any(), v.description('The updated server groups in the application.')),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags associated with the application.')),
    ]),
  }),
)

export type UpdateAppResponseSchema = v.InferOutput<typeof UpdateAppResponseSchema>

export const UpdateAppRequestSchema = v.partial(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
    name: v.intersect([
      AppNameSchema,
      v.pipe(v.any(), v.description('The new name of the application.')),
    ]),
    description: v.intersect([
      AppDescriptionSchema,
      v.pipe(v.any(), v.description('The new description of the application.')),
    ]),
    roleName: v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the service role in the customer's account used by Server Migration Service.",
        ),
      ),
    ]),
    serverGroups: v.intersect([
      ServerGroupsSchema,
      v.pipe(v.any(), v.description('The server groups in the application to update.')),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The tags to associate with the application.')),
    ]),
  }),
)

export type UpdateAppRequestSchema = v.InferOutput<typeof UpdateAppRequestSchema>

export const UpdateReplicationJobResponseSchema = v.partial(v.object({}))

export type UpdateReplicationJobResponseSchema = v.InferOutput<
  typeof UpdateReplicationJobResponseSchema
>

export const UpdateReplicationJobRequestSchema = v.object({
  replicationJobId: v.intersect([
    ReplicationJobIdSchema,
    v.pipe(v.any(), v.description('The ID of the replication job.')),
  ]),
  frequency: v.optional(
    v.intersect([
      FrequencySchema,
      v.pipe(v.any(), v.description('The time between consecutive replication runs, in hours.')),
    ]),
  ),
  nextReplicationRunStartTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The start time of the next replication run.')),
    ]),
  ),
  licenseType: v.optional(
    v.intersect([
      LicenseTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The license type to be used for the AMI created by a successful replication run.',
        ),
      ),
    ]),
  ),
  roleName: v.optional(
    v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IAM role to be used by Server Migration Service.'),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the replication job.')),
    ]),
  ),
  numberOfRecentAmisToKeep: v.optional(
    v.intersect([
      NumberOfRecentAmisToKeepSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
        ),
      ),
    ]),
  ),
  encrypted: v.optional(
    v.intersect([
      EncryptedSchema,
      v.pipe(
        v.any(),
        v.description(
          'When true, the replication job produces encrypted AMIs. For more information, <code>KmsKeyId</code>.',
        ),
      ),
    ]),
  ),
  kmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateReplicationJobRequestSchema = v.InferOutput<
  typeof UpdateReplicationJobRequestSchema
>
