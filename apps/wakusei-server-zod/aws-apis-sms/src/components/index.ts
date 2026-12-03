import * as z from 'zod'

export const AppIdSchema = z.string()

export type AppIdSchema = z.infer<typeof AppIdSchema>

export const ImportedAppIdSchema = z.string()

export type ImportedAppIdSchema = z.infer<typeof ImportedAppIdSchema>

export const AppNameSchema = z.string()

export type AppNameSchema = z.infer<typeof AppNameSchema>

export const AppDescriptionSchema = z.string()

export type AppDescriptionSchema = z.infer<typeof AppDescriptionSchema>

export const AppStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'UPDATING',
  'DELETING',
  'DELETED',
  'DELETE_FAILED',
])

export type AppStatusSchema = z.infer<typeof AppStatusSchema>

export const AppStatusMessageSchema = z.string()

export type AppStatusMessageSchema = z.infer<typeof AppStatusMessageSchema>

export const AppReplicationConfigurationStatusSchema = z.enum(['NOT_CONFIGURED', 'CONFIGURED'])

export type AppReplicationConfigurationStatusSchema = z.infer<
  typeof AppReplicationConfigurationStatusSchema
>

export const AppReplicationStatusSchema = z.enum([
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

export type AppReplicationStatusSchema = z.infer<typeof AppReplicationStatusSchema>

export const AppReplicationStatusMessageSchema = z.string()

export type AppReplicationStatusMessageSchema = z.infer<typeof AppReplicationStatusMessageSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const AppLaunchConfigurationStatusSchema = z.enum(['NOT_CONFIGURED', 'CONFIGURED'])

export type AppLaunchConfigurationStatusSchema = z.infer<typeof AppLaunchConfigurationStatusSchema>

export const AppLaunchStatusSchema = z.enum([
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

export type AppLaunchStatusSchema = z.infer<typeof AppLaunchStatusSchema>

export const AppLaunchStatusMessageSchema = z.string()

export type AppLaunchStatusMessageSchema = z.infer<typeof AppLaunchStatusMessageSchema>

export const StackNameSchema = z.string()

export type StackNameSchema = z.infer<typeof StackNameSchema>

export const StackIdSchema = z.string()

export type StackIdSchema = z.infer<typeof StackIdSchema>

export const LaunchDetailsSchema = z
  .object({
    latestLaunchTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The latest time that this application was launched successfully.',
          }),
      )
      .exactOptional(),
    stackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({ description: 'The name of the latest stack launched for this application.' }),
      )
      .exactOptional(),
    stackId: z
      .intersection(
        StackIdSchema,
        z.any().meta({ description: 'The ID of the latest stack launched for this application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the latest launch of an application.' })

export type LaunchDetailsSchema = z.infer<typeof LaunchDetailsSchema>

export const RoleNameSchema = z.string()

export type RoleNameSchema = z.infer<typeof RoleNameSchema>

export const TotalServerGroupsSchema = z.int()

export type TotalServerGroupsSchema = z.infer<typeof TotalServerGroupsSchema>

export const TotalServersSchema = z.int()

export type TotalServersSchema = z.infer<typeof TotalServersSchema>

export const AppSummarySchema = z
  .object({
    appId: z
      .intersection(AppIdSchema, z.any().meta({ description: 'The unique ID of the application.' }))
      .exactOptional(),
    importedAppId: z
      .intersection(
        ImportedAppIdSchema,
        z.any().meta({ description: 'The ID of the application.' }),
      )
      .exactOptional(),
    name: z
      .intersection(AppNameSchema, z.any().meta({ description: 'The name of the application.' }))
      .exactOptional(),
    description: z
      .intersection(
        AppDescriptionSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
    status: z
      .intersection(AppStatusSchema, z.any().meta({ description: 'Status of the application.' }))
      .exactOptional(),
    statusMessage: z
      .intersection(
        AppStatusMessageSchema,
        z.any().meta({ description: 'A message related to the status of the application' }),
      )
      .exactOptional(),
    replicationConfigurationStatus: z
      .intersection(
        AppReplicationConfigurationStatusSchema,
        z.any().meta({ description: 'Status of the replication configuration.' }),
      )
      .exactOptional(),
    replicationStatus: z
      .intersection(
        AppReplicationStatusSchema,
        z.any().meta({ description: 'The replication status of the application.' }),
      )
      .exactOptional(),
    replicationStatusMessage: z
      .intersection(
        AppReplicationStatusMessageSchema,
        z
          .any()
          .meta({ description: 'A message related to the replication status of the application.' }),
      )
      .exactOptional(),
    latestReplicationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: "The timestamp of the application's most recent successful replication.",
          }),
      )
      .exactOptional(),
    launchConfigurationStatus: z
      .intersection(
        AppLaunchConfigurationStatusSchema,
        z.any().meta({ description: 'Status of the launch configuration.' }),
      )
      .exactOptional(),
    launchStatus: z
      .intersection(
        AppLaunchStatusSchema,
        z.any().meta({ description: 'The launch status of the application.' }),
      )
      .exactOptional(),
    launchStatusMessage: z
      .intersection(
        AppLaunchStatusMessageSchema,
        z.any().meta({ description: 'A message related to the launch status of the application.' }),
      )
      .exactOptional(),
    launchDetails: z
      .intersection(
        LaunchDetailsSchema,
        z.any().meta({ description: 'Details about the latest launch of the application.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The creation time of the application.' }),
      )
      .exactOptional(),
    lastModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last modified time of the application.' }),
      )
      .exactOptional(),
    roleName: z
      .intersection(
        RoleNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the service role in the customer's account used by Server Migration Service.",
          }),
      )
      .exactOptional(),
    totalServerGroups: z
      .intersection(
        TotalServerGroupsSchema,
        z.any().meta({ description: 'The number of server groups present in the application.' }),
      )
      .exactOptional(),
    totalServers: z
      .intersection(
        TotalServersSchema,
        z.any().meta({ description: 'The number of servers present in the application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the application.' })

export type AppSummarySchema = z.infer<typeof AppSummarySchema>

export const ServerGroupIdSchema = z.string()

export type ServerGroupIdSchema = z.infer<typeof ServerGroupIdSchema>

export const ServerGroupNameSchema = z.string()

export type ServerGroupNameSchema = z.infer<typeof ServerGroupNameSchema>

export const ServerIdSchema = z.string()

export type ServerIdSchema = z.infer<typeof ServerIdSchema>

export const ServerTypeSchema = z.literal('VIRTUAL_MACHINE')

export type ServerTypeSchema = z.infer<typeof ServerTypeSchema>

export const VmManagerIdSchema = z.string()

export type VmManagerIdSchema = z.infer<typeof VmManagerIdSchema>

export const VmIdSchema = z.string()

export type VmIdSchema = z.infer<typeof VmIdSchema>

export const VmServerAddressSchema = z
  .object({
    vmManagerId: z
      .intersection(VmManagerIdSchema, z.any().meta({ description: 'The ID of the VM manager.' }))
      .exactOptional(),
    vmId: z
      .intersection(VmIdSchema, z.any().meta({ description: 'The ID of the VM.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents a VM server location.' })

export type VmServerAddressSchema = z.infer<typeof VmServerAddressSchema>

export const VmNameSchema = z.string()

export type VmNameSchema = z.infer<typeof VmNameSchema>

export const VmManagerNameSchema = z.string()

export type VmManagerNameSchema = z.infer<typeof VmManagerNameSchema>

export const VmManagerTypeSchema = z.enum(['VSPHERE', 'SCVMM', 'HYPERV-MANAGER'])

export type VmManagerTypeSchema = z.infer<typeof VmManagerTypeSchema>

export const VmPathSchema = z.string()

export type VmPathSchema = z.infer<typeof VmPathSchema>

export const VmServerSchema = z
  .object({
    vmServerAddress: z
      .intersection(VmServerAddressSchema, z.any().meta({ description: 'The VM server location.' }))
      .exactOptional(),
    vmName: z
      .intersection(VmNameSchema, z.any().meta({ description: 'The name of the VM.' }))
      .exactOptional(),
    vmManagerName: z
      .intersection(
        VmManagerNameSchema,
        z.any().meta({ description: 'The name of the VM manager.' }),
      )
      .exactOptional(),
    vmManagerType: z
      .intersection(
        VmManagerTypeSchema,
        z.any().meta({ description: 'The type of VM management product.' }),
      )
      .exactOptional(),
    vmPath: z
      .intersection(
        VmPathSchema,
        z
          .any()
          .meta({
            description: 'The VM folder path in the vCenter Server virtual machine inventory tree.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a VM server.' })

export type VmServerSchema = z.infer<typeof VmServerSchema>

export const ReplicationJobIdSchema = z.string()

export type ReplicationJobIdSchema = z.infer<typeof ReplicationJobIdSchema>

export const ReplicationJobTerminatedSchema = z.boolean()

export type ReplicationJobTerminatedSchema = z.infer<typeof ReplicationJobTerminatedSchema>

export const ServerSchema = z
  .object({
    serverId: z
      .intersection(ServerIdSchema, z.any().meta({ description: 'The ID of the server.' }))
      .exactOptional(),
    serverType: z
      .intersection(ServerTypeSchema, z.any().meta({ description: 'The type of server.' }))
      .exactOptional(),
    vmServer: z
      .intersection(
        VmServerSchema,
        z.any().meta({ description: 'Information about the VM server.' }),
      )
      .exactOptional(),
    replicationJobId: z
      .intersection(
        ReplicationJobIdSchema,
        z.any().meta({ description: 'The ID of the replication job.' }),
      )
      .exactOptional(),
    replicationJobTerminated: z
      .intersection(
        ReplicationJobTerminatedSchema,
        z
          .any()
          .meta({ description: 'Indicates whether the replication job is deleted or failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a server.' })

export type ServerSchema = z.infer<typeof ServerSchema>

export const ServerListSchema = z.array(ServerSchema)

export type ServerListSchema = z.infer<typeof ServerListSchema>

export const ServerGroupSchema = z
  .object({
    serverGroupId: z
      .intersection(ServerGroupIdSchema, z.any().meta({ description: 'The ID of a server group.' }))
      .exactOptional(),
    name: z
      .intersection(
        ServerGroupNameSchema,
        z.any().meta({ description: 'The name of a server group.' }),
      )
      .exactOptional(),
    serverList: z
      .intersection(
        ServerListSchema,
        z.any().meta({ description: 'The servers that belong to a server group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Logical grouping of servers.' })

export type ServerGroupSchema = z.infer<typeof ServerGroupSchema>

export const ServerGroupsSchema = z.array(ServerGroupSchema)

export type ServerGroupsSchema = z.infer<typeof ServerGroupsSchema>

export const TagKeySchema = z.string()

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string()

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' }))
      .exactOptional(),
    value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Key/value pair that can be assigned to an application.' })

export type TagSchema = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema)

export type TagsSchema = z.infer<typeof TagsSchema>

export const CreateAppResponseSchema = z.object({
  appSummary: z
    .intersection(
      AppSummarySchema,
      z.any().meta({ description: 'A summary description of the application.' }),
    )
    .exactOptional(),
  serverGroups: z
    .intersection(
      ServerGroupsSchema,
      z.any().meta({ description: 'The server groups included in the application.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The tags associated with the application.' }),
    )
    .exactOptional(),
})

export type CreateAppResponseSchema = z.infer<typeof CreateAppResponseSchema>

export const ClientTokenSchema = z.string()

export type ClientTokenSchema = z.infer<typeof ClientTokenSchema>

export const CreateAppRequestSchema = z.object({
  name: z
    .intersection(AppNameSchema, z.any().meta({ description: 'The name of the new application.' }))
    .exactOptional(),
  description: z
    .intersection(
      AppDescriptionSchema,
      z.any().meta({ description: 'The description of the new application' }),
    )
    .exactOptional(),
  roleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the service role in the customer's account to be used by Server Migration Service.",
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of application creation.',
        }),
    )
    .exactOptional(),
  serverGroups: z
    .intersection(
      ServerGroupsSchema,
      z.any().meta({ description: 'The server groups to include in the application.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The tags to be associated with the application.' }),
    )
    .exactOptional(),
})

export type CreateAppRequestSchema = z.infer<typeof CreateAppRequestSchema>

export const UnauthorizedOperationExceptionSchema = z.any()

export type UnauthorizedOperationExceptionSchema = z.infer<
  typeof UnauthorizedOperationExceptionSchema
>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterExceptionSchema = z.infer<typeof InvalidParameterExceptionSchema>

export const MissingRequiredParameterExceptionSchema = z.any()

export type MissingRequiredParameterExceptionSchema = z.infer<
  typeof MissingRequiredParameterExceptionSchema
>

export const InternalErrorSchema = z.any()

export type InternalErrorSchema = z.infer<typeof InternalErrorSchema>

export const OperationNotPermittedExceptionSchema = z.any()

export type OperationNotPermittedExceptionSchema = z.infer<
  typeof OperationNotPermittedExceptionSchema
>

export const CreateReplicationJobResponseSchema = z.object({
  replicationJobId: z
    .intersection(
      ReplicationJobIdSchema,
      z.any().meta({ description: 'The unique identifier of the replication job.' }),
    )
    .exactOptional(),
})

export type CreateReplicationJobResponseSchema = z.infer<typeof CreateReplicationJobResponseSchema>

export const FrequencySchema = z.int()

export type FrequencySchema = z.infer<typeof FrequencySchema>

export const RunOnceSchema = z.boolean()

export type RunOnceSchema = z.infer<typeof RunOnceSchema>

export const LicenseTypeSchema = z.enum(['AWS', 'BYOL'])

export type LicenseTypeSchema = z.infer<typeof LicenseTypeSchema>

export const DescriptionSchema = z.string()

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const NumberOfRecentAmisToKeepSchema = z.int()

export type NumberOfRecentAmisToKeepSchema = z.infer<typeof NumberOfRecentAmisToKeepSchema>

export const EncryptedSchema = z.boolean()

export type EncryptedSchema = z.infer<typeof EncryptedSchema>

export const KmsKeyIdSchema = z.string()

export type KmsKeyIdSchema = z.infer<typeof KmsKeyIdSchema>

export const CreateReplicationJobRequestSchema = z.object({
  serverId: z.intersection(ServerIdSchema, z.any().meta({ description: 'The ID of the server.' })),
  seedReplicationTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The seed replication time.' }),
  ),
  frequency: z
    .intersection(
      FrequencySchema,
      z.any().meta({ description: 'The time between consecutive replication runs, in hours.' }),
    )
    .exactOptional(),
  runOnce: z
    .intersection(
      RunOnceSchema,
      z.any().meta({ description: 'Indicates whether to run the replication job one time.' }),
    )
    .exactOptional(),
  licenseType: z
    .intersection(
      LicenseTypeSchema,
      z
        .any()
        .meta({
          description:
            'The license type to be used for the AMI created by a successful replication run.',
        }),
    )
    .exactOptional(),
  roleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the IAM role to be used by the Server Migration Service.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the replication job.' }),
    )
    .exactOptional(),
  numberOfRecentAmisToKeep: z
    .intersection(
      NumberOfRecentAmisToKeepSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
        }),
    )
    .exactOptional(),
  encrypted: z
    .intersection(
      EncryptedSchema,
      z
        .any()
        .meta({ description: 'Indicates whether the replication job produces encrypted AMIs.' }),
    )
    .exactOptional(),
  kmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
        }),
    )
    .exactOptional(),
})

export type CreateReplicationJobRequestSchema = z.infer<typeof CreateReplicationJobRequestSchema>

export const ServerCannotBeReplicatedExceptionSchema = z.any()

export type ServerCannotBeReplicatedExceptionSchema = z.infer<
  typeof ServerCannotBeReplicatedExceptionSchema
>

export const ReplicationJobAlreadyExistsExceptionSchema = z.any()

export type ReplicationJobAlreadyExistsExceptionSchema = z.infer<
  typeof ReplicationJobAlreadyExistsExceptionSchema
>

export const NoConnectorsAvailableExceptionSchema = z.any()

export type NoConnectorsAvailableExceptionSchema = z.infer<
  typeof NoConnectorsAvailableExceptionSchema
>

export const TemporarilyUnavailableExceptionSchema = z.any()

export type TemporarilyUnavailableExceptionSchema = z.infer<
  typeof TemporarilyUnavailableExceptionSchema
>

export const DeleteAppResponseSchema = z.object({})

export type DeleteAppResponseSchema = z.infer<typeof DeleteAppResponseSchema>

export const ForceStopAppReplicationSchema = z.boolean()

export type ForceStopAppReplicationSchema = z.infer<typeof ForceStopAppReplicationSchema>

export const ForceTerminateAppSchema = z.boolean()

export type ForceTerminateAppSchema = z.infer<typeof ForceTerminateAppSchema>

export const DeleteAppRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
  forceStopAppReplication: z
    .intersection(
      ForceStopAppReplicationSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to stop all replication jobs corresponding to the servers in the application while deleting the application.',
        }),
    )
    .exactOptional(),
  forceTerminateApp: z
    .intersection(
      ForceTerminateAppSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to terminate the stack corresponding to the application while deleting the application.',
        }),
    )
    .exactOptional(),
})

export type DeleteAppRequestSchema = z.infer<typeof DeleteAppRequestSchema>

export const DeleteAppLaunchConfigurationResponseSchema = z.object({})

export type DeleteAppLaunchConfigurationResponseSchema = z.infer<
  typeof DeleteAppLaunchConfigurationResponseSchema
>

export const DeleteAppLaunchConfigurationRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type DeleteAppLaunchConfigurationRequestSchema = z.infer<
  typeof DeleteAppLaunchConfigurationRequestSchema
>

export const DeleteAppReplicationConfigurationResponseSchema = z.object({})

export type DeleteAppReplicationConfigurationResponseSchema = z.infer<
  typeof DeleteAppReplicationConfigurationResponseSchema
>

export const DeleteAppReplicationConfigurationRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type DeleteAppReplicationConfigurationRequestSchema = z.infer<
  typeof DeleteAppReplicationConfigurationRequestSchema
>

export const DeleteAppValidationConfigurationResponseSchema = z.object({})

export type DeleteAppValidationConfigurationResponseSchema = z.infer<
  typeof DeleteAppValidationConfigurationResponseSchema
>

export const AppIdWithValidationSchema = z.string().regex(/^app-[0-9a-f]{17}$/)

export type AppIdWithValidationSchema = z.infer<typeof AppIdWithValidationSchema>

export const DeleteAppValidationConfigurationRequestSchema = z.object({
  appId: z.intersection(
    AppIdWithValidationSchema,
    z.any().meta({ description: 'The ID of the application.' }),
  ),
})

export type DeleteAppValidationConfigurationRequestSchema = z.infer<
  typeof DeleteAppValidationConfigurationRequestSchema
>

export const DeleteReplicationJobResponseSchema = z.object({})

export type DeleteReplicationJobResponseSchema = z.infer<typeof DeleteReplicationJobResponseSchema>

export const DeleteReplicationJobRequestSchema = z.object({
  replicationJobId: z.intersection(
    ReplicationJobIdSchema,
    z.any().meta({ description: 'The ID of the replication job.' }),
  ),
})

export type DeleteReplicationJobRequestSchema = z.infer<typeof DeleteReplicationJobRequestSchema>

export const ReplicationJobNotFoundExceptionSchema = z.any()

export type ReplicationJobNotFoundExceptionSchema = z.infer<
  typeof ReplicationJobNotFoundExceptionSchema
>

export const DeleteServerCatalogResponseSchema = z.object({})

export type DeleteServerCatalogResponseSchema = z.infer<typeof DeleteServerCatalogResponseSchema>

export const DeleteServerCatalogRequestSchema = z.object({})

export type DeleteServerCatalogRequestSchema = z.infer<typeof DeleteServerCatalogRequestSchema>

export const DisassociateConnectorResponseSchema = z.object({})

export type DisassociateConnectorResponseSchema = z.infer<
  typeof DisassociateConnectorResponseSchema
>

export const ConnectorIdSchema = z.string()

export type ConnectorIdSchema = z.infer<typeof ConnectorIdSchema>

export const DisassociateConnectorRequestSchema = z.object({
  connectorId: z.intersection(
    ConnectorIdSchema,
    z.any().meta({ description: 'The ID of the connector.' }),
  ),
})

export type DisassociateConnectorRequestSchema = z.infer<typeof DisassociateConnectorRequestSchema>

export const S3BucketNameSchema = z.string().min(3).max(63)

export type S3BucketNameSchema = z.infer<typeof S3BucketNameSchema>

export const S3KeyNameSchema = z.string().max(1024)

export type S3KeyNameSchema = z.infer<typeof S3KeyNameSchema>

export const S3LocationSchema = z
  .object({
    bucket: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: 'The Amazon S3 bucket name.' }))
      .exactOptional(),
    key: z
      .intersection(S3KeyNameSchema, z.any().meta({ description: 'The Amazon S3 bucket key.' }))
      .exactOptional(),
  })
  .meta({ description: 'Location of an Amazon S3 object.' })

export type S3LocationSchema = z.infer<typeof S3LocationSchema>

export const GenerateChangeSetResponseSchema = z.object({
  s3Location: z
    .intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The location of the Amazon S3 object.' }),
    )
    .exactOptional(),
})

export type GenerateChangeSetResponseSchema = z.infer<typeof GenerateChangeSetResponseSchema>

export const OutputFormatSchema = z.enum(['JSON', 'YAML'])

export type OutputFormatSchema = z.infer<typeof OutputFormatSchema>

export const GenerateChangeSetRequestSchema = z.object({
  appId: z
    .intersection(
      AppIdSchema,
      z.any().meta({ description: 'The ID of the application associated with the change set.' }),
    )
    .exactOptional(),
  changesetFormat: z
    .intersection(
      OutputFormatSchema,
      z.any().meta({ description: 'The format for the change set.' }),
    )
    .exactOptional(),
})

export type GenerateChangeSetRequestSchema = z.infer<typeof GenerateChangeSetRequestSchema>

export const GenerateTemplateResponseSchema = z.object({
  s3Location: z
    .intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The location of the Amazon S3 object.' }),
    )
    .exactOptional(),
})

export type GenerateTemplateResponseSchema = z.infer<typeof GenerateTemplateResponseSchema>

export const GenerateTemplateRequestSchema = z.object({
  appId: z
    .intersection(
      AppIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the application associated with the CloudFormation template.',
        }),
    )
    .exactOptional(),
  templateFormat: z
    .intersection(
      OutputFormatSchema,
      z.any().meta({ description: 'The format for generating the CloudFormation template.' }),
    )
    .exactOptional(),
})

export type GenerateTemplateRequestSchema = z.infer<typeof GenerateTemplateRequestSchema>

export const GetAppResponseSchema = z.object({
  appSummary: z
    .intersection(
      AppSummarySchema,
      z.any().meta({ description: 'Information about the application.' }),
    )
    .exactOptional(),
  serverGroups: z
    .intersection(
      ServerGroupsSchema,
      z.any().meta({ description: 'The server groups that belong to the application.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The tags associated with the application.' }),
    )
    .exactOptional(),
})

export type GetAppResponseSchema = z.infer<typeof GetAppResponseSchema>

export const GetAppRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type GetAppRequestSchema = z.infer<typeof GetAppRequestSchema>

export const AutoLaunchSchema = z.boolean()

export type AutoLaunchSchema = z.infer<typeof AutoLaunchSchema>

export const LaunchOrderSchema = z.int()

export type LaunchOrderSchema = z.infer<typeof LaunchOrderSchema>

export const LogicalIdSchema = z.string()

export type LogicalIdSchema = z.infer<typeof LogicalIdSchema>

export const VPCSchema = z.string()

export type VPCSchema = z.infer<typeof VPCSchema>

export const SubnetSchema = z.string()

export type SubnetSchema = z.infer<typeof SubnetSchema>

export const SecurityGroupSchema = z.string()

export type SecurityGroupSchema = z.infer<typeof SecurityGroupSchema>

export const EC2KeyNameSchema = z.string()

export type EC2KeyNameSchema = z.infer<typeof EC2KeyNameSchema>

export const UserDataSchema = z
  .object({
    s3Location: z
      .intersection(
        S3LocationSchema,
        z.any().meta({ description: 'Amazon S3 location of the user-data script.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A script that runs on first launch of an Amazon EC2 instance. Used for configuring the server during launch.',
  })

export type UserDataSchema = z.infer<typeof UserDataSchema>

export const InstanceTypeSchema = z.string()

export type InstanceTypeSchema = z.infer<typeof InstanceTypeSchema>

export const AssociatePublicIpAddressSchema = z.boolean()

export type AssociatePublicIpAddressSchema = z.infer<typeof AssociatePublicIpAddressSchema>

export const ScriptTypeSchema = z.enum(['SHELL_SCRIPT', 'POWERSHELL_SCRIPT'])

export type ScriptTypeSchema = z.infer<typeof ScriptTypeSchema>

export const ServerLaunchConfigurationSchema = z
  .object({
    server: z
      .intersection(
        ServerSchema,
        z
          .any()
          .meta({
            description: 'The ID of the server with which the launch configuration is associated.',
          }),
      )
      .exactOptional(),
    logicalId: z
      .intersection(
        LogicalIdSchema,
        z
          .any()
          .meta({ description: 'The logical ID of the server in the CloudFormation template.' }),
      )
      .exactOptional(),
    vpc: z
      .intersection(
        VPCSchema,
        z
          .any()
          .meta({ description: 'The ID of the VPC into which the server should be launched.' }),
      )
      .exactOptional(),
    subnet: z
      .intersection(
        SubnetSchema,
        z.any().meta({ description: 'The ID of the subnet the server should be launched into.' }),
      )
      .exactOptional(),
    securityGroup: z
      .intersection(
        SecurityGroupSchema,
        z
          .any()
          .meta({
            description: 'The ID of the security group that applies to the launched server.',
          }),
      )
      .exactOptional(),
    ec2KeyName: z
      .intersection(
        EC2KeyNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon EC2 SSH key to be used for connecting to the launched server.',
          }),
      )
      .exactOptional(),
    userData: z
      .intersection(
        UserDataSchema,
        z
          .any()
          .meta({
            description:
              'Location of the user-data script to be executed when launching the server.',
          }),
      )
      .exactOptional(),
    instanceType: z
      .intersection(
        InstanceTypeSchema,
        z.any().meta({ description: 'The instance type to use when launching the server.' }),
      )
      .exactOptional(),
    associatePublicIpAddress: z
      .intersection(
        AssociatePublicIpAddressSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a publicly accessible IP address is created when launching the server.',
          }),
      )
      .exactOptional(),
    iamInstanceProfileName: z
      .intersection(
        RoleNameSchema,
        z.any().meta({ description: 'The name of the IAM instance profile.' }),
      )
      .exactOptional(),
    configureScript: S3LocationSchema.exactOptional(),
    configureScriptType: z
      .intersection(
        ScriptTypeSchema,
        z.any().meta({ description: 'The type of configuration script.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Launch configuration for a server.' })

export type ServerLaunchConfigurationSchema = z.infer<typeof ServerLaunchConfigurationSchema>

export const ServerLaunchConfigurationsSchema = z.array(ServerLaunchConfigurationSchema)

export type ServerLaunchConfigurationsSchema = z.infer<typeof ServerLaunchConfigurationsSchema>

export const ServerGroupLaunchConfigurationSchema = z
  .object({
    serverGroupId: z
      .intersection(
        ServerGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the server group with which the launch configuration is associated.',
          }),
      )
      .exactOptional(),
    launchOrder: z
      .intersection(
        LaunchOrderSchema,
        z.any().meta({ description: 'The launch order of servers in the server group.' }),
      )
      .exactOptional(),
    serverLaunchConfigurations: z
      .intersection(
        ServerLaunchConfigurationsSchema,
        z.any().meta({ description: 'The launch configuration for servers in the server group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Launch configuration for a server group.' })

export type ServerGroupLaunchConfigurationSchema = z.infer<
  typeof ServerGroupLaunchConfigurationSchema
>

export const ServerGroupLaunchConfigurationsSchema = z.array(ServerGroupLaunchConfigurationSchema)

export type ServerGroupLaunchConfigurationsSchema = z.infer<
  typeof ServerGroupLaunchConfigurationsSchema
>

export const GetAppLaunchConfigurationResponseSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
  roleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the service role in the customer's account that CloudFormation uses to launch the application.",
        }),
    )
    .exactOptional(),
  autoLaunch: z
    .intersection(
      AutoLaunchSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the application is configured to launch automatically after replication is complete.',
        }),
    )
    .exactOptional(),
  serverGroupLaunchConfigurations: z
    .intersection(
      ServerGroupLaunchConfigurationsSchema,
      z
        .any()
        .meta({ description: 'The launch configurations for server groups in this application.' }),
    )
    .exactOptional(),
})

export type GetAppLaunchConfigurationResponseSchema = z.infer<
  typeof GetAppLaunchConfigurationResponseSchema
>

export const GetAppLaunchConfigurationRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type GetAppLaunchConfigurationRequestSchema = z.infer<
  typeof GetAppLaunchConfigurationRequestSchema
>

export const ServerReplicationParametersSchema = z
  .object({
    seedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The seed time for creating a replication job for the server.' }),
      )
      .exactOptional(),
    frequency: z
      .intersection(
        FrequencySchema,
        z.any().meta({ description: 'The frequency of creating replication jobs for the server.' }),
      )
      .exactOptional(),
    runOnce: z
      .intersection(
        RunOnceSchema,
        z.any().meta({ description: 'Indicates whether to run the replication job one time.' }),
      )
      .exactOptional(),
    licenseType: z
      .intersection(
        LicenseTypeSchema,
        z
          .any()
          .meta({ description: 'The license type for creating a replication job for the server.' }),
      )
      .exactOptional(),
    numberOfRecentAmisToKeep: z
      .intersection(
        NumberOfRecentAmisToKeepSchema,
        z
          .any()
          .meta({
            description:
              'The number of recent AMIs to keep when creating a replication job for this server.',
          }),
      )
      .exactOptional(),
    encrypted: z
      .intersection(
        EncryptedSchema,
        z
          .any()
          .meta({ description: 'Indicates whether the replication job produces encrypted AMIs.' }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The replication parameters for replicating a server.' })

export type ServerReplicationParametersSchema = z.infer<typeof ServerReplicationParametersSchema>

export const ServerReplicationConfigurationSchema = z
  .object({
    server: z
      .intersection(
        ServerSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the server with which this replication configuration is associated.',
          }),
      )
      .exactOptional(),
    serverReplicationParameters: z
      .intersection(
        ServerReplicationParametersSchema,
        z.any().meta({ description: 'The parameters for replicating the server.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Replication configuration of a server.' })

export type ServerReplicationConfigurationSchema = z.infer<
  typeof ServerReplicationConfigurationSchema
>

export const ServerReplicationConfigurationsSchema = z.array(ServerReplicationConfigurationSchema)

export type ServerReplicationConfigurationsSchema = z.infer<
  typeof ServerReplicationConfigurationsSchema
>

export const ServerGroupReplicationConfigurationSchema = z
  .object({
    serverGroupId: z
      .intersection(
        ServerGroupIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the server group with which this replication configuration is associated.',
          }),
      )
      .exactOptional(),
    serverReplicationConfigurations: z
      .intersection(
        ServerReplicationConfigurationsSchema,
        z
          .any()
          .meta({ description: 'The replication configuration for servers in the server group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Replication configuration for a server group.' })

export type ServerGroupReplicationConfigurationSchema = z.infer<
  typeof ServerGroupReplicationConfigurationSchema
>

export const ServerGroupReplicationConfigurationsSchema = z.array(
  ServerGroupReplicationConfigurationSchema,
)

export type ServerGroupReplicationConfigurationsSchema = z.infer<
  typeof ServerGroupReplicationConfigurationsSchema
>

export const GetAppReplicationConfigurationResponseSchema = z.object({
  serverGroupReplicationConfigurations: z
    .intersection(
      ServerGroupReplicationConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'The replication configurations associated with server groups in this application.',
        }),
    )
    .exactOptional(),
})

export type GetAppReplicationConfigurationResponseSchema = z.infer<
  typeof GetAppReplicationConfigurationResponseSchema
>

export const GetAppReplicationConfigurationRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type GetAppReplicationConfigurationRequestSchema = z.infer<
  typeof GetAppReplicationConfigurationRequestSchema
>

export const ValidationIdSchema = z.string().regex(/^val-[0-9a-f]{17}$/)

export type ValidationIdSchema = z.infer<typeof ValidationIdSchema>

export const NonEmptyStringWithMaxLen255Schema = z
  .string()
  .regex(/^[\S]+$/)
  .min(1)
  .max(255)

export type NonEmptyStringWithMaxLen255Schema = z.infer<typeof NonEmptyStringWithMaxLen255Schema>

export const AppValidationStrategySchema = z.literal('SSM')

export type AppValidationStrategySchema = z.infer<typeof AppValidationStrategySchema>

export const SourceSchema = z
  .object({ s3Location: S3LocationSchema.exactOptional() })
  .meta({ description: 'Contains the location of a validation script.' })

export type SourceSchema = z.infer<typeof SourceSchema>

export const InstanceIdSchema = z.string().regex(/(^i-(\w{8}|\w{17})$)|(^mi-\w{17}$)/)

export type InstanceIdSchema = z.infer<typeof InstanceIdSchema>

export const CommandSchema = z.string().min(1).max(64000)

export type CommandSchema = z.infer<typeof CommandSchema>

export const ExecutionTimeoutSecondsSchema = z.int().min(60).max(28800)

export type ExecutionTimeoutSecondsSchema = z.infer<typeof ExecutionTimeoutSecondsSchema>

export const BucketNameSchema = z.string()

export type BucketNameSchema = z.infer<typeof BucketNameSchema>

export const SSMValidationParametersSchema = z
  .object({
    source: z
      .intersection(
        SourceSchema,
        z.any().meta({ description: 'The location of the validation script.' }),
      )
      .exactOptional(),
    instanceId: z
      .intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the instance. The instance must have the following tag: UserForSMSApplicationValidation=true.',
          }),
      )
      .exactOptional(),
    scriptType: z
      .intersection(
        ScriptTypeSchema,
        z.any().meta({ description: 'The type of validation script.' }),
      )
      .exactOptional(),
    command: z
      .intersection(
        CommandSchema,
        z.any().meta({ description: 'The command to run the validation script.' }),
      )
      .exactOptional(),
    executionTimeoutSeconds: z
      .intersection(
        ExecutionTimeoutSecondsSchema,
        z.any().meta({ description: 'The timeout interval, in seconds.' }),
      )
      .exactOptional(),
    outputS3BucketName: z
      .intersection(
        BucketNameSchema,
        z.any().meta({ description: 'The name of the S3 bucket for output.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains validation parameters.' })

export type SSMValidationParametersSchema = z.infer<typeof SSMValidationParametersSchema>

export const AppValidationConfigurationSchema = z
  .object({
    validationId: z
      .intersection(ValidationIdSchema, z.any().meta({ description: 'The ID of the validation.' }))
      .exactOptional(),
    name: z
      .intersection(
        NonEmptyStringWithMaxLen255Schema,
        z.any().meta({ description: 'The name of the configuration.' }),
      )
      .exactOptional(),
    appValidationStrategy: z
      .intersection(
        AppValidationStrategySchema,
        z.any().meta({ description: 'The validation strategy.' }),
      )
      .exactOptional(),
    ssmValidationParameters: z
      .intersection(
        SSMValidationParametersSchema,
        z.any().meta({ description: 'The validation parameters.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration for validating an application.' })

export type AppValidationConfigurationSchema = z.infer<typeof AppValidationConfigurationSchema>

export const AppValidationConfigurationsSchema = z.array(AppValidationConfigurationSchema)

export type AppValidationConfigurationsSchema = z.infer<typeof AppValidationConfigurationsSchema>

export const ServerValidationStrategySchema = z.literal('USERDATA')

export type ServerValidationStrategySchema = z.infer<typeof ServerValidationStrategySchema>

export const UserDataValidationParametersSchema = z
  .object({
    source: z
      .intersection(
        SourceSchema,
        z.any().meta({ description: 'The location of the validation script.' }),
      )
      .exactOptional(),
    scriptType: z
      .intersection(
        ScriptTypeSchema,
        z.any().meta({ description: 'The type of validation script.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains validation parameters.' })

export type UserDataValidationParametersSchema = z.infer<typeof UserDataValidationParametersSchema>

export const ServerValidationConfigurationSchema = z
  .object({
    server: ServerSchema.exactOptional(),
    validationId: z
      .intersection(ValidationIdSchema, z.any().meta({ description: 'The ID of the validation.' }))
      .exactOptional(),
    name: z
      .intersection(
        NonEmptyStringWithMaxLen255Schema,
        z.any().meta({ description: 'The name of the configuration.' }),
      )
      .exactOptional(),
    serverValidationStrategy: z
      .intersection(
        ServerValidationStrategySchema,
        z.any().meta({ description: 'The validation strategy.' }),
      )
      .exactOptional(),
    userDataValidationParameters: z
      .intersection(
        UserDataValidationParametersSchema,
        z.any().meta({ description: 'The validation parameters.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration for validating an instance.' })

export type ServerValidationConfigurationSchema = z.infer<
  typeof ServerValidationConfigurationSchema
>

export const ServerValidationConfigurationsSchema = z.array(ServerValidationConfigurationSchema)

export type ServerValidationConfigurationsSchema = z.infer<
  typeof ServerValidationConfigurationsSchema
>

export const ServerGroupValidationConfigurationSchema = z
  .object({
    serverGroupId: z
      .intersection(
        ServerGroupIdSchema,
        z.any().meta({ description: 'The ID of the server group.' }),
      )
      .exactOptional(),
    serverValidationConfigurations: z
      .intersection(
        ServerValidationConfigurationsSchema,
        z.any().meta({ description: 'The validation configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration for validating an instance.' })

export type ServerGroupValidationConfigurationSchema = z.infer<
  typeof ServerGroupValidationConfigurationSchema
>

export const ServerGroupValidationConfigurationsSchema = z.array(
  ServerGroupValidationConfigurationSchema,
)

export type ServerGroupValidationConfigurationsSchema = z.infer<
  typeof ServerGroupValidationConfigurationsSchema
>

export const GetAppValidationConfigurationResponseSchema = z.object({
  appValidationConfigurations: z
    .intersection(
      AppValidationConfigurationsSchema,
      z.any().meta({ description: 'The configuration for application validation.' }),
    )
    .exactOptional(),
  serverGroupValidationConfigurations: z
    .intersection(
      ServerGroupValidationConfigurationsSchema,
      z.any().meta({ description: 'The configuration for instance validation.' }),
    )
    .exactOptional(),
})

export type GetAppValidationConfigurationResponseSchema = z.infer<
  typeof GetAppValidationConfigurationResponseSchema
>

export const GetAppValidationConfigurationRequestSchema = z.object({
  appId: z.intersection(
    AppIdWithValidationSchema,
    z.any().meta({ description: 'The ID of the application.' }),
  ),
})

export type GetAppValidationConfigurationRequestSchema = z.infer<
  typeof GetAppValidationConfigurationRequestSchema
>

export const ValidationStatusSchema = z.enum([
  'READY_FOR_VALIDATION',
  'PENDING',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
])

export type ValidationStatusSchema = z.infer<typeof ValidationStatusSchema>

export const ValidationStatusMessageSchema = z.string().max(2500)

export type ValidationStatusMessageSchema = z.infer<typeof ValidationStatusMessageSchema>

export const SSMOutputSchema = z
  .object({ s3Location: S3LocationSchema.exactOptional() })
  .meta({ description: 'Contains the location of validation output.' })

export type SSMOutputSchema = z.infer<typeof SSMOutputSchema>

export const AppValidationOutputSchema = z
  .object({
    ssmOutput: z
      .intersection(
        SSMOutputSchema,
        z.any().meta({ description: 'Output from using SSM to validate the application.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Output from validating an application.' })

export type AppValidationOutputSchema = z.infer<typeof AppValidationOutputSchema>

export const ServerValidationOutputSchema = z
  .object({ server: ServerSchema.exactOptional() })
  .meta({ description: 'Contains output from validating an instance.' })

export type ServerValidationOutputSchema = z.infer<typeof ServerValidationOutputSchema>

export const ValidationOutputSchema = z
  .object({
    validationId: z
      .intersection(ValidationIdSchema, z.any().meta({ description: 'The ID of the validation.' }))
      .exactOptional(),
    name: z
      .intersection(
        NonEmptyStringWithMaxLen255Schema,
        z.any().meta({ description: 'The name of the validation.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ValidationStatusSchema,
        z.any().meta({ description: 'The status of the validation.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        ValidationStatusMessageSchema,
        z.any().meta({ description: 'The status message.' }),
      )
      .exactOptional(),
    latestValidationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The latest time that the validation was performed.' }),
      )
      .exactOptional(),
    appValidationOutput: z
      .intersection(
        AppValidationOutputSchema,
        z.any().meta({ description: 'The output from validating an application.' }),
      )
      .exactOptional(),
    serverValidationOutput: z
      .intersection(
        ServerValidationOutputSchema,
        z.any().meta({ description: 'The output from validation an instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains validation output.' })

export type ValidationOutputSchema = z.infer<typeof ValidationOutputSchema>

export const ValidationOutputListSchema = z.array(ValidationOutputSchema)

export type ValidationOutputListSchema = z.infer<typeof ValidationOutputListSchema>

export const GetAppValidationOutputResponseSchema = z.object({
  validationOutputList: z
    .intersection(
      ValidationOutputListSchema,
      z.any().meta({ description: 'The validation output.' }),
    )
    .exactOptional(),
})

export type GetAppValidationOutputResponseSchema = z.infer<
  typeof GetAppValidationOutputResponseSchema
>

export const GetAppValidationOutputRequestSchema = z.object({
  appId: z.intersection(
    AppIdWithValidationSchema,
    z.any().meta({ description: 'The ID of the application.' }),
  ),
})

export type GetAppValidationOutputRequestSchema = z.infer<
  typeof GetAppValidationOutputRequestSchema
>

export const ConnectorVersionSchema = z.string()

export type ConnectorVersionSchema = z.infer<typeof ConnectorVersionSchema>

export const ConnectorStatusSchema = z.enum(['HEALTHY', 'UNHEALTHY'])

export type ConnectorStatusSchema = z.infer<typeof ConnectorStatusSchema>

export const ConnectorCapabilitySchema = z.enum([
  'VSPHERE',
  'SCVMM',
  'HYPERV-MANAGER',
  'SNAPSHOT_BATCHING',
  'SMS_OPTIMIZED',
])

export type ConnectorCapabilitySchema = z.infer<typeof ConnectorCapabilitySchema>

export const ConnectorCapabilityListSchema = z.array(ConnectorCapabilitySchema)

export type ConnectorCapabilityListSchema = z.infer<typeof ConnectorCapabilityListSchema>

export const IpAddressSchema = z.string()

export type IpAddressSchema = z.infer<typeof IpAddressSchema>

export const MacAddressSchema = z.string()

export type MacAddressSchema = z.infer<typeof MacAddressSchema>

export const ConnectorSchema = z
  .object({
    connectorId: z
      .intersection(ConnectorIdSchema, z.any().meta({ description: 'The ID of the connector.' }))
      .exactOptional(),
    version: z
      .intersection(ConnectorVersionSchema, z.any().meta({ description: 'The connector version.' }))
      .exactOptional(),
    status: z
      .intersection(
        ConnectorStatusSchema,
        z.any().meta({ description: 'The status of the connector.' }),
      )
      .exactOptional(),
    capabilityList: z
      .intersection(
        ConnectorCapabilityListSchema,
        z.any().meta({ description: 'The capabilities of the connector.' }),
      )
      .exactOptional(),
    vmManagerName: z
      .intersection(
        VmManagerNameSchema,
        z.any().meta({ description: 'The name of the VM manager.' }),
      )
      .exactOptional(),
    vmManagerType: z
      .intersection(
        VmManagerTypeSchema,
        z.any().meta({ description: 'The VM management product.' }),
      )
      .exactOptional(),
    vmManagerId: z
      .intersection(VmManagerIdSchema, z.any().meta({ description: 'The ID of the VM manager.' }))
      .exactOptional(),
    ipAddress: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: 'The IP address of the connector.' }),
      )
      .exactOptional(),
    macAddress: z
      .intersection(
        MacAddressSchema,
        z.any().meta({ description: 'The MAC address of the connector.' }),
      )
      .exactOptional(),
    associatedOn: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the connector was associated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a connector.' })

export type ConnectorSchema = z.infer<typeof ConnectorSchema>

export const ConnectorListSchema = z.array(ConnectorSchema)

export type ConnectorListSchema = z.infer<typeof ConnectorListSchema>

export const NextTokenSchema = z.string()

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const GetConnectorsResponseSchema = z.object({
  connectorList: z
    .intersection(
      ConnectorListSchema,
      z.any().meta({ description: 'Information about the registered connectors.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type GetConnectorsResponseSchema = z.infer<typeof GetConnectorsResponseSchema>

export const MaxResultsSchema = z.int()

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const GetConnectorsRequestSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
})

export type GetConnectorsRequestSchema = z.infer<typeof GetConnectorsRequestSchema>

export const AmiIdSchema = z.string()

export type AmiIdSchema = z.infer<typeof AmiIdSchema>

export const ReplicationJobStateSchema = z.enum([
  'PENDING',
  'ACTIVE',
  'FAILED',
  'DELETING',
  'DELETED',
  'COMPLETED',
  'PAUSED_ON_FAILURE',
  'FAILING',
])

export type ReplicationJobStateSchema = z.infer<typeof ReplicationJobStateSchema>

export const ReplicationJobStatusMessageSchema = z.string()

export type ReplicationJobStatusMessageSchema = z.infer<typeof ReplicationJobStatusMessageSchema>

export const ReplicationRunIdSchema = z.string()

export type ReplicationRunIdSchema = z.infer<typeof ReplicationRunIdSchema>

export const ReplicationRunStateSchema = z.enum([
  'PENDING',
  'MISSED',
  'ACTIVE',
  'FAILED',
  'COMPLETED',
  'DELETING',
  'DELETED',
])

export type ReplicationRunStateSchema = z.infer<typeof ReplicationRunStateSchema>

export const ReplicationRunTypeSchema = z.enum(['ON_DEMAND', 'AUTOMATIC'])

export type ReplicationRunTypeSchema = z.infer<typeof ReplicationRunTypeSchema>

export const ReplicationRunStageSchema = z.string()

export type ReplicationRunStageSchema = z.infer<typeof ReplicationRunStageSchema>

export const ReplicationRunStageProgressSchema = z.string()

export type ReplicationRunStageProgressSchema = z.infer<typeof ReplicationRunStageProgressSchema>

export const ReplicationRunStageDetailsSchema = z
  .object({
    stage: z
      .intersection(
        ReplicationRunStageSchema,
        z.any().meta({ description: 'The current stage of a replication run.' }),
      )
      .exactOptional(),
    stageProgress: z
      .intersection(
        ReplicationRunStageProgressSchema,
        z.any().meta({ description: 'The progress of the current stage of a replication run.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the current stage of a replication run.' })

export type ReplicationRunStageDetailsSchema = z.infer<typeof ReplicationRunStageDetailsSchema>

export const ReplicationRunStatusMessageSchema = z.string()

export type ReplicationRunStatusMessageSchema = z.infer<typeof ReplicationRunStatusMessageSchema>

export const ReplicationRunSchema = z
  .object({
    replicationRunId: z
      .intersection(
        ReplicationRunIdSchema,
        z.any().meta({ description: 'The ID of the replication run.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ReplicationRunStateSchema,
        z.any().meta({ description: 'The state of the replication run.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ReplicationRunTypeSchema,
        z.any().meta({ description: 'The type of replication run.' }),
      )
      .exactOptional(),
    stageDetails: z
      .intersection(
        ReplicationRunStageDetailsSchema,
        z.any().meta({ description: 'Details about the current stage of the replication run.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        ReplicationRunStatusMessageSchema,
        z
          .any()
          .meta({ description: 'The description of the current status of the replication job.' }),
      )
      .exactOptional(),
    amiId: z
      .intersection(
        AmiIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Machine Image (AMI) from the replication run.',
          }),
      )
      .exactOptional(),
    scheduledStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start time of the next replication run.' }),
      )
      .exactOptional(),
    completedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The completion time of the last replication run.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the replication run.' }),
      )
      .exactOptional(),
    encrypted: z
      .intersection(
        EncryptedSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the replication run should produce an encrypted AMI.',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a replication run.' })

export type ReplicationRunSchema = z.infer<typeof ReplicationRunSchema>

export const ReplicationRunListSchema = z.array(ReplicationRunSchema)

export type ReplicationRunListSchema = z.infer<typeof ReplicationRunListSchema>

export const ReplicationJobSchema = z
  .object({
    replicationJobId: z
      .intersection(
        ReplicationJobIdSchema,
        z.any().meta({ description: 'The ID of the replication job.' }),
      )
      .exactOptional(),
    serverId: z
      .intersection(ServerIdSchema, z.any().meta({ description: 'The ID of the server.' }))
      .exactOptional(),
    serverType: z
      .intersection(ServerTypeSchema, z.any().meta({ description: 'The type of server.' }))
      .exactOptional(),
    vmServer: z
      .intersection(
        VmServerSchema,
        z.any().meta({ description: 'Information about the VM server.' }),
      )
      .exactOptional(),
    seedReplicationTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The seed replication time.' }))
      .exactOptional(),
    frequency: z
      .intersection(
        FrequencySchema,
        z.any().meta({ description: 'The time between consecutive replication runs, in hours.' }),
      )
      .exactOptional(),
    runOnce: z
      .intersection(
        RunOnceSchema,
        z.any().meta({ description: 'Indicates whether to run the replication job one time.' }),
      )
      .exactOptional(),
    nextReplicationRunStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The start time of the next replication run.' }),
      )
      .exactOptional(),
    licenseType: z
      .intersection(
        LicenseTypeSchema,
        z
          .any()
          .meta({
            description:
              'The license type to be used for the AMI created by a successful replication run.',
          }),
      )
      .exactOptional(),
    roleName: z
      .intersection(
        RoleNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the IAM role to be used by Server Migration Service.',
          }),
      )
      .exactOptional(),
    latestAmiId: z
      .intersection(
        AmiIdSchema,
        z.any().meta({ description: 'The ID of the latest Amazon Machine Image (AMI).' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ReplicationJobStateSchema,
        z.any().meta({ description: 'The state of the replication job.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        ReplicationJobStatusMessageSchema,
        z
          .any()
          .meta({ description: 'The description of the current status of the replication job.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the replication job.' }),
      )
      .exactOptional(),
    numberOfRecentAmisToKeep: z
      .intersection(
        NumberOfRecentAmisToKeepSchema,
        z
          .any()
          .meta({
            description:
              "The number of recent AMIs to keep in the customer's account for a replication job. By default, the value is set to zero, meaning that all AMIs are kept.",
          }),
      )
      .exactOptional(),
    encrypted: z
      .intersection(
        EncryptedSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the replication job should produce encrypted AMIs.',
          }),
      )
      .exactOptional(),
    kmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following: </p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
          }),
      )
      .exactOptional(),
    replicationRunList: z
      .intersection(
        ReplicationRunListSchema,
        z.any().meta({ description: 'Information about the replication runs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a replication job.' })

export type ReplicationJobSchema = z.infer<typeof ReplicationJobSchema>

export const ReplicationJobListSchema = z.array(ReplicationJobSchema)

export type ReplicationJobListSchema = z.infer<typeof ReplicationJobListSchema>

export const GetReplicationJobsResponseSchema = z.object({
  replicationJobList: z
    .intersection(
      ReplicationJobListSchema,
      z.any().meta({ description: 'Information about the replication jobs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type GetReplicationJobsResponseSchema = z.infer<typeof GetReplicationJobsResponseSchema>

export const GetReplicationJobsRequestSchema = z.object({
  replicationJobId: z
    .intersection(
      ReplicationJobIdSchema,
      z.any().meta({ description: 'The ID of the replication job.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
})

export type GetReplicationJobsRequestSchema = z.infer<typeof GetReplicationJobsRequestSchema>

export const GetReplicationRunsResponseSchema = z.object({
  replicationJob: z
    .intersection(
      ReplicationJobSchema,
      z.any().meta({ description: 'Information about the replication job.' }),
    )
    .exactOptional(),
  replicationRunList: z
    .intersection(
      ReplicationRunListSchema,
      z.any().meta({ description: 'Information about the replication runs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type GetReplicationRunsResponseSchema = z.infer<typeof GetReplicationRunsResponseSchema>

export const GetReplicationRunsRequestSchema = z.object({
  replicationJobId: z.intersection(
    ReplicationJobIdSchema,
    z.any().meta({ description: 'The ID of the replication job.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
})

export type GetReplicationRunsRequestSchema = z.infer<typeof GetReplicationRunsRequestSchema>

export const ServerCatalogStatusSchema = z.enum([
  'NOT_IMPORTED',
  'IMPORTING',
  'AVAILABLE',
  'DELETED',
  'EXPIRED',
])

export type ServerCatalogStatusSchema = z.infer<typeof ServerCatalogStatusSchema>

export const GetServersResponseSchema = z.object({
  lastModifiedOn: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the server was last modified.' }),
    )
    .exactOptional(),
  serverCatalogStatus: z
    .intersection(
      ServerCatalogStatusSchema,
      z.any().meta({ description: 'The status of the server catalog.' }),
    )
    .exactOptional(),
  serverList: z
    .intersection(ServerListSchema, z.any().meta({ description: 'Information about the servers.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type GetServersResponseSchema = z.infer<typeof GetServersResponseSchema>

export const VmServerAddressListSchema = z.array(VmServerAddressSchema)

export type VmServerAddressListSchema = z.infer<typeof VmServerAddressListSchema>

export const GetServersRequestSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
  vmServerAddressList: z
    .intersection(VmServerAddressListSchema, z.any().meta({ description: 'The server addresses.' }))
    .exactOptional(),
})

export type GetServersRequestSchema = z.infer<typeof GetServersRequestSchema>

export const ImportAppCatalogResponseSchema = z.object({})

export type ImportAppCatalogResponseSchema = z.infer<typeof ImportAppCatalogResponseSchema>

export const ImportAppCatalogRequestSchema = z.object({
  roleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service role. If you omit this parameter, we create a service-linked role for Migration Hub in your account. Otherwise, the role that you provide must have the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/new-customer-setup.html#sms-managed">policy and trust policy</a> described in the <i>Migration Hub User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type ImportAppCatalogRequestSchema = z.infer<typeof ImportAppCatalogRequestSchema>

export const ImportServerCatalogResponseSchema = z.object({})

export type ImportServerCatalogResponseSchema = z.infer<typeof ImportServerCatalogResponseSchema>

export const ImportServerCatalogRequestSchema = z.object({})

export type ImportServerCatalogRequestSchema = z.infer<typeof ImportServerCatalogRequestSchema>

export const LaunchAppResponseSchema = z.object({})

export type LaunchAppResponseSchema = z.infer<typeof LaunchAppResponseSchema>

export const LaunchAppRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type LaunchAppRequestSchema = z.infer<typeof LaunchAppRequestSchema>

export const AppsSchema = z.array(AppSummarySchema)

export type AppsSchema = z.infer<typeof AppsSchema>

export const ListAppsResponseSchema = z.object({
  apps: z
    .intersection(AppsSchema, z.any().meta({ description: 'The application summaries.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListAppsResponseSchema = z.infer<typeof ListAppsResponseSchema>

export const AppIdsSchema = z.array(AppIdSchema)

export type AppIdsSchema = z.infer<typeof AppIdsSchema>

export const ListAppsRequestSchema = z.object({
  appIds: z
    .intersection(AppIdsSchema, z.any().meta({ description: 'The unique application IDs.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. The default value is 100. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. ',
        }),
    )
    .exactOptional(),
})

export type ListAppsRequestSchema = z.infer<typeof ListAppsRequestSchema>

export const NotifyAppValidationOutputResponseSchema = z.object({})

export type NotifyAppValidationOutputResponseSchema = z.infer<
  typeof NotifyAppValidationOutputResponseSchema
>

export const NotificationContextSchema = z
  .object({
    validationId: z
      .intersection(ValidationIdSchema, z.any().meta({ description: 'The ID of the validation.' }))
      .exactOptional(),
    status: z
      .intersection(
        ValidationStatusSchema,
        z.any().meta({ description: 'The status of the validation.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        ValidationStatusMessageSchema,
        z.any().meta({ description: 'The status message.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the status of validating an application.' })

export type NotificationContextSchema = z.infer<typeof NotificationContextSchema>

export const NotifyAppValidationOutputRequestSchema = z.object({
  appId: z.intersection(
    AppIdWithValidationSchema,
    z.any().meta({ description: 'The ID of the application.' }),
  ),
  notificationContext: z
    .intersection(
      NotificationContextSchema,
      z.any().meta({ description: 'The notification information.' }),
    )
    .exactOptional(),
})

export type NotifyAppValidationOutputRequestSchema = z.infer<
  typeof NotifyAppValidationOutputRequestSchema
>

export const PutAppLaunchConfigurationResponseSchema = z.object({})

export type PutAppLaunchConfigurationResponseSchema = z.infer<
  typeof PutAppLaunchConfigurationResponseSchema
>

export const PutAppLaunchConfigurationRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
  roleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of service role in the customer's account that CloudFormation uses to launch the application.",
        }),
    )
    .exactOptional(),
  autoLaunch: z
    .intersection(
      AutoLaunchSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the application is configured to launch automatically after replication is complete.',
        }),
    )
    .exactOptional(),
  serverGroupLaunchConfigurations: z
    .intersection(
      ServerGroupLaunchConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'Information about the launch configurations for server groups in the application.',
        }),
    )
    .exactOptional(),
})

export type PutAppLaunchConfigurationRequestSchema = z.infer<
  typeof PutAppLaunchConfigurationRequestSchema
>

export const PutAppReplicationConfigurationResponseSchema = z.object({})

export type PutAppReplicationConfigurationResponseSchema = z.infer<
  typeof PutAppReplicationConfigurationResponseSchema
>

export const PutAppReplicationConfigurationRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
  serverGroupReplicationConfigurations: z
    .intersection(
      ServerGroupReplicationConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'Information about the replication configurations for server groups in the application.',
        }),
    )
    .exactOptional(),
})

export type PutAppReplicationConfigurationRequestSchema = z.infer<
  typeof PutAppReplicationConfigurationRequestSchema
>

export const PutAppValidationConfigurationResponseSchema = z.object({})

export type PutAppValidationConfigurationResponseSchema = z.infer<
  typeof PutAppValidationConfigurationResponseSchema
>

export const PutAppValidationConfigurationRequestSchema = z.object({
  appId: z.intersection(
    AppIdWithValidationSchema,
    z.any().meta({ description: 'The ID of the application.' }),
  ),
  appValidationConfigurations: z
    .intersection(
      AppValidationConfigurationsSchema,
      z.any().meta({ description: 'The configuration for application validation.' }),
    )
    .exactOptional(),
  serverGroupValidationConfigurations: z
    .intersection(
      ServerGroupValidationConfigurationsSchema,
      z.any().meta({ description: 'The configuration for instance validation.' }),
    )
    .exactOptional(),
})

export type PutAppValidationConfigurationRequestSchema = z.infer<
  typeof PutAppValidationConfigurationRequestSchema
>

export const StartAppReplicationResponseSchema = z.object({})

export type StartAppReplicationResponseSchema = z.infer<typeof StartAppReplicationResponseSchema>

export const StartAppReplicationRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type StartAppReplicationRequestSchema = z.infer<typeof StartAppReplicationRequestSchema>

export const StartOnDemandAppReplicationResponseSchema = z.object({})

export type StartOnDemandAppReplicationResponseSchema = z.infer<
  typeof StartOnDemandAppReplicationResponseSchema
>

export const StartOnDemandAppReplicationRequestSchema = z.object({
  appId: z.intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' })),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the replication run.' }),
    )
    .exactOptional(),
})

export type StartOnDemandAppReplicationRequestSchema = z.infer<
  typeof StartOnDemandAppReplicationRequestSchema
>

export const StartOnDemandReplicationRunResponseSchema = z.object({
  replicationRunId: z
    .intersection(
      ReplicationRunIdSchema,
      z.any().meta({ description: 'The ID of the replication run.' }),
    )
    .exactOptional(),
})

export type StartOnDemandReplicationRunResponseSchema = z.infer<
  typeof StartOnDemandReplicationRunResponseSchema
>

export const StartOnDemandReplicationRunRequestSchema = z.object({
  replicationJobId: z.intersection(
    ReplicationJobIdSchema,
    z.any().meta({ description: 'The ID of the replication job.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the replication run.' }),
    )
    .exactOptional(),
})

export type StartOnDemandReplicationRunRequestSchema = z.infer<
  typeof StartOnDemandReplicationRunRequestSchema
>

export const ReplicationRunLimitExceededExceptionSchema = z.any()

export type ReplicationRunLimitExceededExceptionSchema = z.infer<
  typeof ReplicationRunLimitExceededExceptionSchema
>

export const DryRunOperationExceptionSchema = z.any()

export type DryRunOperationExceptionSchema = z.infer<typeof DryRunOperationExceptionSchema>

export const StopAppReplicationResponseSchema = z.object({})

export type StopAppReplicationResponseSchema = z.infer<typeof StopAppReplicationResponseSchema>

export const StopAppReplicationRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type StopAppReplicationRequestSchema = z.infer<typeof StopAppReplicationRequestSchema>

export const TerminateAppResponseSchema = z.object({})

export type TerminateAppResponseSchema = z.infer<typeof TerminateAppResponseSchema>

export const TerminateAppRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
})

export type TerminateAppRequestSchema = z.infer<typeof TerminateAppRequestSchema>

export const UpdateAppResponseSchema = z.object({
  appSummary: z
    .intersection(
      AppSummarySchema,
      z.any().meta({ description: 'A summary description of the application.' }),
    )
    .exactOptional(),
  serverGroups: z
    .intersection(
      ServerGroupsSchema,
      z.any().meta({ description: 'The updated server groups in the application.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The tags associated with the application.' }),
    )
    .exactOptional(),
})

export type UpdateAppResponseSchema = z.infer<typeof UpdateAppResponseSchema>

export const UpdateAppRequestSchema = z.object({
  appId: z
    .intersection(AppIdSchema, z.any().meta({ description: 'The ID of the application.' }))
    .exactOptional(),
  name: z
    .intersection(AppNameSchema, z.any().meta({ description: 'The new name of the application.' }))
    .exactOptional(),
  description: z
    .intersection(
      AppDescriptionSchema,
      z.any().meta({ description: 'The new description of the application.' }),
    )
    .exactOptional(),
  roleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the service role in the customer's account used by Server Migration Service.",
        }),
    )
    .exactOptional(),
  serverGroups: z
    .intersection(
      ServerGroupsSchema,
      z.any().meta({ description: 'The server groups in the application to update.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The tags to associate with the application.' }),
    )
    .exactOptional(),
})

export type UpdateAppRequestSchema = z.infer<typeof UpdateAppRequestSchema>

export const UpdateReplicationJobResponseSchema = z.object({})

export type UpdateReplicationJobResponseSchema = z.infer<typeof UpdateReplicationJobResponseSchema>

export const UpdateReplicationJobRequestSchema = z.object({
  replicationJobId: z.intersection(
    ReplicationJobIdSchema,
    z.any().meta({ description: 'The ID of the replication job.' }),
  ),
  frequency: z
    .intersection(
      FrequencySchema,
      z.any().meta({ description: 'The time between consecutive replication runs, in hours.' }),
    )
    .exactOptional(),
  nextReplicationRunStartTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The start time of the next replication run.' }),
    )
    .exactOptional(),
  licenseType: z
    .intersection(
      LicenseTypeSchema,
      z
        .any()
        .meta({
          description:
            'The license type to be used for the AMI created by a successful replication run.',
        }),
    )
    .exactOptional(),
  roleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({ description: 'The name of the IAM role to be used by Server Migration Service.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the replication job.' }),
    )
    .exactOptional(),
  numberOfRecentAmisToKeep: z
    .intersection(
      NumberOfRecentAmisToKeepSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
        }),
    )
    .exactOptional(),
  encrypted: z
    .intersection(
      EncryptedSchema,
      z
        .any()
        .meta({
          description:
            'When true, the replication job produces encrypted AMIs. For more information, <code>KmsKeyId</code>.',
        }),
    )
    .exactOptional(),
  kmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateReplicationJobRequestSchema = z.infer<typeof UpdateReplicationJobRequestSchema>
