import * as z from 'zod'

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const EulaAcceptanceIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(0)
  .max(22)
  .meta({ description: 'The EULA acceptance ID.' })

export type EulaAcceptanceIdSchema = z.infer<typeof EulaAcceptanceIdSchema>

export const EulaIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(0)
  .max(22)
  .meta({ description: 'Represents a EULA resource.' })

export type EulaIdSchema = z.infer<typeof EulaIdSchema>

export const EulaAcceptanceSchema = z
  .object({
    acceptedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the EULA was accepted.' }),
      )
      .exactOptional(),
    acceptedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the person who accepted the EULA.' }),
      )
      .exactOptional(),
    accepteeId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the acceptee.' }))
      .exactOptional(),
    eulaAcceptanceId: z
      .intersection(
        EulaAcceptanceIdSchema,
        z.any().meta({ description: 'The EULA acceptance ID.' }),
      )
      .exactOptional(),
    eulaId: z
      .intersection(EulaIdSchema, z.any().meta({ description: 'The EULA ID.' }))
      .exactOptional(),
  })
  .meta({
    description: 'The acceptance of a EULA, required to use Amazon-provided streaming images.',
  })

export type EulaAcceptanceSchema = z.infer<typeof EulaAcceptanceSchema>

export const EulaAcceptanceListSchema = z.array(EulaAcceptanceSchema)

export type EulaAcceptanceListSchema = z.infer<typeof EulaAcceptanceListSchema>

export const AcceptEulasResponseSchema = z.object({
  eulaAcceptances: z
    .intersection(
      EulaAcceptanceListSchema,
      z.any().meta({ description: 'A collection of EULA acceptances.' }),
    )
    .exactOptional(),
})

export type AcceptEulasResponseSchema = z.infer<typeof AcceptEulasResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorExceptionSchema = z.infer<typeof InternalServerErrorExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededExceptionSchema = z.infer<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LaunchProfileDescriptionSchema = z
  .string()
  .min(0)
  .max(256)
  .meta({ description: 'A human-readable description of the launch profile.' })

export type LaunchProfileDescriptionSchema = z.infer<typeof LaunchProfileDescriptionSchema>

export const EC2SubnetIdSchema = z.string()

export type EC2SubnetIdSchema = z.infer<typeof EC2SubnetIdSchema>

export const EC2SubnetIdListSchema = z.array(EC2SubnetIdSchema).min(0).max(6)

export type EC2SubnetIdListSchema = z.infer<typeof EC2SubnetIdListSchema>

export const LaunchProfileIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(0)
  .max(22)

export type LaunchProfileIdSchema = z.infer<typeof LaunchProfileIdSchema>

export const LaunchProfileProtocolVersionSchema = z
  .string()
  .regex(/^2021\-03\-31$/)
  .min(0)
  .max(10)
  .meta({
    description:
      'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
  })

export type LaunchProfileProtocolVersionSchema = z.infer<typeof LaunchProfileProtocolVersionSchema>

export const LaunchProfileProtocolVersionListSchema = z.array(LaunchProfileProtocolVersionSchema)

export type LaunchProfileProtocolVersionListSchema = z.infer<
  typeof LaunchProfileProtocolVersionListSchema
>

export const LaunchProfileNameSchema = z.string().min(1).max(64)

export type LaunchProfileNameSchema = z.infer<typeof LaunchProfileNameSchema>

export const LaunchProfileStateSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'READY',
  'UPDATE_IN_PROGRESS',
  'DELETE_IN_PROGRESS',
  'DELETED',
  'DELETE_FAILED',
  'CREATE_FAILED',
  'UPDATE_FAILED',
])

export type LaunchProfileStateSchema = z.infer<typeof LaunchProfileStateSchema>

export const LaunchProfileStatusCodeSchema = z.enum([
  'LAUNCH_PROFILE_CREATED',
  'LAUNCH_PROFILE_UPDATED',
  'LAUNCH_PROFILE_DELETED',
  'LAUNCH_PROFILE_CREATE_IN_PROGRESS',
  'LAUNCH_PROFILE_UPDATE_IN_PROGRESS',
  'LAUNCH_PROFILE_DELETE_IN_PROGRESS',
  'INTERNAL_ERROR',
  'STREAMING_IMAGE_NOT_FOUND',
  'STREAMING_IMAGE_NOT_READY',
  'LAUNCH_PROFILE_WITH_STREAM_SESSIONS_NOT_DELETED',
  'ENCRYPTION_KEY_ACCESS_DENIED',
  'ENCRYPTION_KEY_NOT_FOUND',
  'INVALID_SUBNETS_PROVIDED',
  'INVALID_INSTANCE_TYPES_PROVIDED',
  'INVALID_SUBNETS_COMBINATION',
])

export type LaunchProfileStatusCodeSchema = z.infer<typeof LaunchProfileStatusCodeSchema>

export const AutomaticTerminationModeSchema = z.enum(['DEACTIVATED', 'ACTIVATED'])

export type AutomaticTerminationModeSchema = z.infer<typeof AutomaticTerminationModeSchema>

export const StreamingClipboardModeSchema = z.enum(['ENABLED', 'DISABLED'])

export type StreamingClipboardModeSchema = z.infer<typeof StreamingClipboardModeSchema>

export const StreamingInstanceTypeSchema = z.enum([
  'g4dn.xlarge',
  'g4dn.2xlarge',
  'g4dn.4xlarge',
  'g4dn.8xlarge',
  'g4dn.12xlarge',
  'g4dn.16xlarge',
  'g3.4xlarge',
  'g3s.xlarge',
  'g5.xlarge',
  'g5.2xlarge',
  'g5.4xlarge',
  'g5.8xlarge',
  'g5.16xlarge',
])

export type StreamingInstanceTypeSchema = z.infer<typeof StreamingInstanceTypeSchema>

export const StreamingInstanceTypeListSchema = z
  .array(StreamingInstanceTypeSchema)
  .min(1)
  .max(30)
  .meta({
    description:
      'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
  })

export type StreamingInstanceTypeListSchema = z.infer<typeof StreamingInstanceTypeListSchema>

export const StreamConfigurationMaxSessionLengthInMinutesSchema = z.int().min(1).max(43200)

export type StreamConfigurationMaxSessionLengthInMinutesSchema = z.infer<
  typeof StreamConfigurationMaxSessionLengthInMinutesSchema
>

export const StreamConfigurationMaxStoppedSessionLengthInMinutesSchema = z.int().min(0).max(5760)

export type StreamConfigurationMaxStoppedSessionLengthInMinutesSchema = z.infer<
  typeof StreamConfigurationMaxStoppedSessionLengthInMinutesSchema
>

export const StreamConfigurationMaxBackupsToRetainSchema = z.int().min(0).max(10)

export type StreamConfigurationMaxBackupsToRetainSchema = z.infer<
  typeof StreamConfigurationMaxBackupsToRetainSchema
>

export const SessionBackupModeSchema = z.enum(['AUTOMATIC', 'DEACTIVATED'])

export type SessionBackupModeSchema = z.infer<typeof SessionBackupModeSchema>

export const StreamConfigurationSessionBackupSchema = z
  .object({
    maxBackupsToRetain: z
      .intersection(
        StreamConfigurationMaxBackupsToRetainSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of backups that each streaming session created from this launch profile can have.',
          }),
      )
      .exactOptional(),
    mode: z
      .intersection(
        SessionBackupModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how artists sessions are backed up.</p> <p>Configures backups for streaming sessions launched with this launch profile. The default value is <code>DEACTIVATED</code>, which means that backups are deactivated. To allow backups, set this value to <code>AUTOMATIC</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configures how streaming sessions are backed up when launched from this launch profile.',
  })

export type StreamConfigurationSessionBackupSchema = z.infer<
  typeof StreamConfigurationSessionBackupSchema
>

export const SessionPersistenceModeSchema = z.enum(['DEACTIVATED', 'ACTIVATED'])

export type SessionPersistenceModeSchema = z.infer<typeof SessionPersistenceModeSchema>

export const StreamingSessionStorageModeSchema = z.literal('UPLOAD')

export type StreamingSessionStorageModeSchema = z.infer<typeof StreamingSessionStorageModeSchema>

export const StreamingSessionStorageModeListSchema = z
  .array(StreamingSessionStorageModeSchema)
  .min(1)

export type StreamingSessionStorageModeListSchema = z.infer<
  typeof StreamingSessionStorageModeListSchema
>

export const StreamingSessionStorageRootPathLinuxSchema = z
  .string()
  .regex(/^(\$HOME|\/)[\/]?([A-Za-z0-9-_]+\/)*([A-Za-z0-9_-]+)$/)
  .min(1)
  .max(128)

export type StreamingSessionStorageRootPathLinuxSchema = z.infer<
  typeof StreamingSessionStorageRootPathLinuxSchema
>

export const StreamingSessionStorageRootPathWindowsSchema = z
  .string()
  .regex(/^((\%HOMEPATH\%)|[a-zA-Z]:)[\\/](?:[a-zA-Z0-9_-]+[\\/])*[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)

export type StreamingSessionStorageRootPathWindowsSchema = z.infer<
  typeof StreamingSessionStorageRootPathWindowsSchema
>

export const StreamingSessionStorageRootSchema = z
  .object({
    linux: z
      .intersection(
        StreamingSessionStorageRootPathLinuxSchema,
        z
          .any()
          .meta({ description: 'The folder path in Linux workstations where files are uploaded.' }),
      )
      .exactOptional(),
    windows: z
      .intersection(
        StreamingSessionStorageRootPathWindowsSchema,
        z
          .any()
          .meta({
            description: 'The folder path in Windows workstations where files are uploaded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The upload storage root location (folder) on streaming workstations where files are uploaded.',
  })

export type StreamingSessionStorageRootSchema = z.infer<typeof StreamingSessionStorageRootSchema>

export const StreamConfigurationSessionStorageSchema = z
  .object({
    mode: z.intersection(
      StreamingSessionStorageModeListSchema,
      z
        .any()
        .meta({
          description:
            'Allows artists to upload files to their workstations. The only valid option is <code>UPLOAD</code>.',
        }),
    ),
    root: z
      .intersection(
        StreamingSessionStorageRootSchema,
        z
          .any()
          .meta({
            description: 'The configuration for the upload storage root of the streaming session.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for a streaming session’s upload storage.' })

export type StreamConfigurationSessionStorageSchema = z.infer<
  typeof StreamConfigurationSessionStorageSchema
>

export const StreamingImageIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(0)
  .max(22)

export type StreamingImageIdSchema = z.infer<typeof StreamingImageIdSchema>

export const StreamingImageIdListSchema = z
  .array(StreamingImageIdSchema)
  .min(1)
  .max(20)
  .meta({
    description:
      'A list of streaming image IDs that users can select from when launching a streaming session with this launch profile.',
  })

export type StreamingImageIdListSchema = z.infer<typeof StreamingImageIdListSchema>

export const VolumeIopsSchema = z.int().min(3000).max(16000)

export type VolumeIopsSchema = z.infer<typeof VolumeIopsSchema>

export const VolumeSizeInGiBSchema = z.int().min(100).max(16000)

export type VolumeSizeInGiBSchema = z.infer<typeof VolumeSizeInGiBSchema>

export const VolumeThroughputInMiBsSchema = z.int().min(125).max(1000)

export type VolumeThroughputInMiBsSchema = z.infer<typeof VolumeThroughputInMiBsSchema>

export const VolumeConfigurationSchema = z
  .object({
    iops: z
      .intersection(
        VolumeIopsSchema,
        z
          .any()
          .meta({
            description:
              'The number of I/O operations per second for the root volume that is attached to streaming session.',
          }),
      )
      .exactOptional(),
    size: z
      .intersection(
        VolumeSizeInGiBSchema,
        z
          .any()
          .meta({
            description:
              'The size of the root volume that is attached to the streaming session. The root volume size is measured in GiBs.',
          }),
      )
      .exactOptional(),
    throughput: z
      .intersection(
        VolumeThroughputInMiBsSchema,
        z
          .any()
          .meta({
            description:
              'The throughput to provision for the root volume that is attached to the streaming session. The throughput is measured in MiB/s.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
  })

export type VolumeConfigurationSchema = z.infer<typeof VolumeConfigurationSchema>

export const StreamConfigurationSchema = z
  .object({
    automaticTerminationMode: z
      .intersection(
        AutomaticTerminationModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
          }),
      )
      .exactOptional(),
    clipboardMode: z.intersection(
      StreamingClipboardModeSchema,
      z
        .any()
        .meta({
          description:
            'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
        }),
    ),
    ec2InstanceTypes: z.intersection(
      StreamingInstanceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
        }),
    ),
    maxSessionLengthInMinutes: z
      .intersection(
        StreamConfigurationMaxSessionLengthInMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
          }),
      )
      .exactOptional(),
    maxStoppedSessionLengthInMinutes: z
      .intersection(
        StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
          }),
      )
      .exactOptional(),
    sessionBackup: z
      .intersection(
        StreamConfigurationSessionBackupSchema,
        z.any().meta({ description: 'Information about the streaming session backup.' }),
      )
      .exactOptional(),
    sessionPersistenceMode: z
      .intersection(
        SessionPersistenceModeSchema,
        z
          .any()
          .meta({
            description:
              'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
          }),
      )
      .exactOptional(),
    sessionStorage: z
      .intersection(
        StreamConfigurationSessionStorageSchema,
        z.any().meta({ description: 'The upload storage for a streaming session.' }),
      )
      .exactOptional(),
    streamingImageIds: z.intersection(
      StreamingImageIdListSchema,
      z
        .any()
        .meta({
          description:
            'The streaming images that users can select from when launching a streaming session with this launch profile.',
        }),
    ),
    volumeConfiguration: z
      .intersection(
        VolumeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A configuration for a streaming session.' })

export type StreamConfigurationSchema = z.infer<typeof StreamConfigurationSchema>

export const LaunchProfileStudioComponentIdListSchema = z.array(StringSchema).min(1).max(100)

export type LaunchProfileStudioComponentIdListSchema = z.infer<
  typeof LaunchProfileStudioComponentIdListSchema
>

export const TagsSchema = z.record(z.string(), StringSchema)

export type TagsSchema = z.infer<typeof TagsSchema>

export const LaunchProfileValidationStateSchema = z.enum([
  'VALIDATION_NOT_STARTED',
  'VALIDATION_IN_PROGRESS',
  'VALIDATION_SUCCESS',
  'VALIDATION_FAILED',
  'VALIDATION_FAILED_INTERNAL_SERVER_ERROR',
])

export type LaunchProfileValidationStateSchema = z.infer<typeof LaunchProfileValidationStateSchema>

export const LaunchProfileValidationStatusCodeSchema = z.enum([
  'VALIDATION_NOT_STARTED',
  'VALIDATION_IN_PROGRESS',
  'VALIDATION_SUCCESS',
  'VALIDATION_FAILED_INVALID_SUBNET_ROUTE_TABLE_ASSOCIATION',
  'VALIDATION_FAILED_SUBNET_NOT_FOUND',
  'VALIDATION_FAILED_INVALID_SECURITY_GROUP_ASSOCIATION',
  'VALIDATION_FAILED_INVALID_ACTIVE_DIRECTORY',
  'VALIDATION_FAILED_UNAUTHORIZED',
  'VALIDATION_FAILED_INTERNAL_SERVER_ERROR',
])

export type LaunchProfileValidationStatusCodeSchema = z.infer<
  typeof LaunchProfileValidationStatusCodeSchema
>

export const LaunchProfileValidationStatusMessageSchema = z.string()

export type LaunchProfileValidationStatusMessageSchema = z.infer<
  typeof LaunchProfileValidationStatusMessageSchema
>

export const LaunchProfileValidationTypeSchema = z.enum([
  'VALIDATE_ACTIVE_DIRECTORY_STUDIO_COMPONENT',
  'VALIDATE_SUBNET_ASSOCIATION',
  'VALIDATE_NETWORK_ACL_ASSOCIATION',
  'VALIDATE_SECURITY_GROUP_ASSOCIATION',
])

export type LaunchProfileValidationTypeSchema = z.infer<typeof LaunchProfileValidationTypeSchema>

export const ValidationResultSchema = z
  .object({
    state: z.intersection(
      LaunchProfileValidationStateSchema,
      z.any().meta({ description: 'The current state.' }),
    ),
    statusCode: z.intersection(
      LaunchProfileValidationStatusCodeSchema,
      z
        .any()
        .meta({
          description:
            'The status code. This will contain the failure reason if the state is <code>VALIDATION_FAILED</code>.',
        }),
    ),
    statusMessage: z.intersection(
      LaunchProfileValidationStatusMessageSchema,
      z.any().meta({ description: 'The status message for the validation result.' }),
    ),
    type: z.intersection(
      LaunchProfileValidationTypeSchema,
      z.any().meta({ description: 'The type of the validation result.' }),
    ),
  })
  .meta({ description: 'The launch profile validation result.' })

export type ValidationResultSchema = z.infer<typeof ValidationResultSchema>

export const ValidationResultsSchema = z.array(ValidationResultSchema)

export type ValidationResultsSchema = z.infer<typeof ValidationResultsSchema>

export const LaunchProfileSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was created.' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user ID of the user that created the launch profile.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        LaunchProfileDescriptionSchema,
        z.any().meta({ description: 'A human-readable description of the launch profile.' }),
      )
      .exactOptional(),
    ec2SubnetIds: z
      .intersection(
        EC2SubnetIdListSchema,
        z.any().meta({ description: 'Unique identifiers for a collection of EC2 subnets.' }),
      )
      .exactOptional(),
    launchProfileId: z
      .intersection(
        LaunchProfileIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the launch profile used to control access from the streaming session.',
          }),
      )
      .exactOptional(),
    launchProfileProtocolVersions: z
      .intersection(
        LaunchProfileProtocolVersionListSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        LaunchProfileNameSchema,
        z.any().meta({ description: 'A friendly name for the launch profile.' }),
      )
      .exactOptional(),
    state: z
      .intersection(LaunchProfileStateSchema, z.any().meta({ description: 'The current state.' }))
      .exactOptional(),
    statusCode: z
      .intersection(
        LaunchProfileStatusCodeSchema,
        z.any().meta({ description: 'The status code.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for the launch profile.' }),
      )
      .exactOptional(),
    streamConfiguration: z
      .intersection(
        StreamConfigurationSchema,
        z.any().meta({ description: 'A configuration for a streaming session.' }),
      )
      .exactOptional(),
    studioComponentIds: z
      .intersection(
        LaunchProfileStudioComponentIdListSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifiers for a collection of studio components that can be used with this launch profile.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was updated.' }),
      )
      .exactOptional(),
    updatedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The user ID of the user that most recently updated the resource.',
          }),
      )
      .exactOptional(),
    validationResults: z
      .intersection(
        ValidationResultsSchema,
        z.any().meta({ description: 'The list of the latest validation results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A launch profile controls your artist workforce’s access to studio components, like compute farms, shared file systems, managed file systems, and license server configurations, as well as instance types and Amazon Machine Images (AMIs). </p> <p>Studio administrators create launch profiles in the Nimble Studio console. Artists can use their launch profiles to launch an instance from the Nimble Studio portal. Each user’s launch profile defines how they can launch a streaming session. By default, studio admins can use all launch profiles.</p>',
  })

export type LaunchProfileSchema = z.infer<typeof LaunchProfileSchema>

export const CreateLaunchProfileResponseSchema = z.object({
  launchProfile: z
    .intersection(LaunchProfileSchema, z.any().meta({ description: 'The launch profile.' }))
    .exactOptional(),
})

export type CreateLaunchProfileResponseSchema = z.infer<typeof CreateLaunchProfileResponseSchema>

export const StreamingImageDescriptionSchema = z
  .string()
  .min(0)
  .max(256)
  .meta({ description: 'The description.' })

export type StreamingImageDescriptionSchema = z.infer<typeof StreamingImageDescriptionSchema>

export const EC2ImageIdSchema = z.string().regex(/^ami-[0-9A-z]+$/)

export type EC2ImageIdSchema = z.infer<typeof EC2ImageIdSchema>

export const StreamingImageEncryptionConfigurationKeyArnSchema = z
  .string()
  .regex(/^arn:.*/)
  .min(4)

export type StreamingImageEncryptionConfigurationKeyArnSchema = z.infer<
  typeof StreamingImageEncryptionConfigurationKeyArnSchema
>

export const StreamingImageEncryptionConfigurationKeyTypeSchema = z.literal('CUSTOMER_MANAGED_KEY')

export type StreamingImageEncryptionConfigurationKeyTypeSchema = z.infer<
  typeof StreamingImageEncryptionConfigurationKeyTypeSchema
>

export const StreamingImageEncryptionConfigurationSchema = z
  .object({
    keyArn: z
      .intersection(
        StreamingImageEncryptionConfigurationKeyArnSchema,
        z.any().meta({ description: 'The ARN for a KMS key that is used to encrypt studio data.' }),
      )
      .exactOptional(),
    keyType: z.intersection(
      StreamingImageEncryptionConfigurationKeyTypeSchema,
      z.any().meta({ description: 'The type of KMS key that is used to encrypt studio data.' }),
    ),
  })
  .meta({ description: 'Specifies how a streaming image is encrypted.' })

export type StreamingImageEncryptionConfigurationSchema = z.infer<
  typeof StreamingImageEncryptionConfigurationSchema
>

export const EulaIdListSchema = z.array(StringSchema)

export type EulaIdListSchema = z.infer<typeof EulaIdListSchema>

export const StreamingImageNameSchema = z
  .string()
  .min(0)
  .max(64)
  .meta({ description: 'A friendly name for a streaming image resource.' })

export type StreamingImageNameSchema = z.infer<typeof StreamingImageNameSchema>

export const StreamingImageOwnerSchema = z
  .string()
  .meta({
    description:
      '<p>StreamingImageOwner is the owner of a particular streaming image.</p> <p>This string is either the studioId that contains the streaming image, or the word <code>AMAZON</code> for images provided by Nimble Studio.</p>',
  })

export type StreamingImageOwnerSchema = z.infer<typeof StreamingImageOwnerSchema>

export const StreamingImagePlatformSchema = z
  .string()
  .regex(/^[a-zA-Z]*$/)
  .meta({ description: 'The platform of this streaming image, either Windows or Linux.' })

export type StreamingImagePlatformSchema = z.infer<typeof StreamingImagePlatformSchema>

export const StreamingImageStateSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'READY',
  'DELETE_IN_PROGRESS',
  'DELETED',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type StreamingImageStateSchema = z.infer<typeof StreamingImageStateSchema>

export const StreamingImageStatusCodeSchema = z
  .enum([
    'STREAMING_IMAGE_CREATE_IN_PROGRESS',
    'STREAMING_IMAGE_READY',
    'STREAMING_IMAGE_DELETE_IN_PROGRESS',
    'STREAMING_IMAGE_DELETED',
    'STREAMING_IMAGE_UPDATE_IN_PROGRESS',
    'INTERNAL_ERROR',
    'ACCESS_DENIED',
  ])
  .meta({ description: 'The status code.' })

export type StreamingImageStatusCodeSchema = z.infer<typeof StreamingImageStatusCodeSchema>

export const StreamingImageSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StreamingImageDescriptionSchema,
        z.any().meta({ description: 'A human-readable description of the streaming image.' }),
      )
      .exactOptional(),
    ec2ImageId: z
      .intersection(
        EC2ImageIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of an EC2 machine image with which to create the streaming image.',
          }),
      )
      .exactOptional(),
    encryptionConfiguration: z
      .intersection(
        StreamingImageEncryptionConfigurationSchema,
        z.any().meta({ description: 'The encryption configuration.' }),
      )
      .exactOptional(),
    eulaIds: z
      .intersection(
        EulaIdListSchema,
        z
          .any()
          .meta({
            description:
              'The list of EULAs that must be accepted before a Streaming Session can be started using this streaming image.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StreamingImageNameSchema,
        z.any().meta({ description: 'A friendly name for a streaming image resource.' }),
      )
      .exactOptional(),
    owner: z
      .intersection(
        StreamingImageOwnerSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the streaming image, either the <code>studioId</code> that contains the streaming image, or <code>amazon</code> for images that are provided by Amazon Nimble Studio.',
          }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        StreamingImagePlatformSchema,
        z
          .any()
          .meta({ description: 'The platform of the streaming image, either Windows or Linux.' }),
      )
      .exactOptional(),
    state: z
      .intersection(StreamingImageStateSchema, z.any().meta({ description: 'The current state.' }))
      .exactOptional(),
    statusCode: z
      .intersection(
        StreamingImageStatusCodeSchema,
        z.any().meta({ description: 'The status code.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for the streaming image.' }),
      )
      .exactOptional(),
    streamingImageId: z
      .intersection(
        StreamingImageIdSchema,
        z.any().meta({ description: 'The ID of the streaming image.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a streaming image resource.</p> <p>Streaming images are used by studio users to select which operating system and software they want to use in a Nimble Studio streaming session.</p> <p>Amazon provides a number of streaming images that include popular 3rd-party software.</p> <p>You can create your own streaming images using an Amazon EC2 machine image that you create for this purpose. You can also include software that your users require.</p>',
  })

export type StreamingImageSchema = z.infer<typeof StreamingImageSchema>

export const CreateStreamingImageResponseSchema = z.object({
  streamingImage: z
    .intersection(StreamingImageSchema, z.any().meta({ description: 'The streaming image.' }))
    .exactOptional(),
})

export type CreateStreamingImageResponseSchema = z.infer<typeof CreateStreamingImageResponseSchema>

export const StreamingSessionIdSchema = z.string()

export type StreamingSessionIdSchema = z.infer<typeof StreamingSessionIdSchema>

export const StreamingSessionStateSchema = z
  .enum([
    'CREATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'READY',
    'DELETED',
    'CREATE_FAILED',
    'DELETE_FAILED',
    'STOP_IN_PROGRESS',
    'START_IN_PROGRESS',
    'STOPPED',
    'STOP_FAILED',
    'START_FAILED',
  ])
  .meta({ description: 'The streaming session state.' })

export type StreamingSessionStateSchema = z.infer<typeof StreamingSessionStateSchema>

export const StreamingSessionStatusCodeSchema = z.enum([
  'STREAMING_SESSION_READY',
  'STREAMING_SESSION_DELETED',
  'STREAMING_SESSION_CREATE_IN_PROGRESS',
  'STREAMING_SESSION_DELETE_IN_PROGRESS',
  'INTERNAL_ERROR',
  'INSUFFICIENT_CAPACITY',
  'ACTIVE_DIRECTORY_DOMAIN_JOIN_ERROR',
  'NETWORK_CONNECTION_ERROR',
  'INITIALIZATION_SCRIPT_ERROR',
  'DECRYPT_STREAMING_IMAGE_ERROR',
  'NETWORK_INTERFACE_ERROR',
  'STREAMING_SESSION_STOPPED',
  'STREAMING_SESSION_STARTED',
  'STREAMING_SESSION_STOP_IN_PROGRESS',
  'STREAMING_SESSION_START_IN_PROGRESS',
  'AMI_VALIDATION_ERROR',
])

export type StreamingSessionStatusCodeSchema = z.infer<typeof StreamingSessionStatusCodeSchema>

export const VolumeRetentionModeSchema = z.enum(['RETAIN', 'DELETE'])

export type VolumeRetentionModeSchema = z.infer<typeof VolumeRetentionModeSchema>

export const StreamingSessionSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          }),
      )
      .exactOptional(),
    automaticTerminationMode: z
      .intersection(
        AutomaticTerminationModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
          }),
      )
      .exactOptional(),
    backupMode: z
      .intersection(
        SessionBackupModeSchema,
        z.any().meta({ description: 'Shows the current backup setting of the session.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was created.' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The user ID of the user that created the streaming session.' }),
      )
      .exactOptional(),
    ec2InstanceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The EC2 Instance type used for the streaming session.' }),
      )
      .exactOptional(),
    launchProfileId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the launch profile used to control access from the streaming session.',
          }),
      )
      .exactOptional(),
    maxBackupsToRetain: z
      .intersection(
        StreamConfigurationMaxBackupsToRetainSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of backups of a streaming session that you can have. When the maximum number of backups is reached, the oldest backup is deleted.',
          }),
      )
      .exactOptional(),
    ownedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
          }),
      )
      .exactOptional(),
    sessionId: z
      .intersection(StreamingSessionIdSchema, z.any().meta({ description: 'The session ID.' }))
      .exactOptional(),
    sessionPersistenceMode: z
      .intersection(
        SessionPersistenceModeSchema,
        z
          .any()
          .meta({
            description:
              'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
          }),
      )
      .exactOptional(),
    startedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time the session entered <code>START_IN_PROGRESS</code> state.',
          }),
      )
      .exactOptional(),
    startedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The user ID of the user that started the streaming session.' }),
      )
      .exactOptional(),
    startedFromBackupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The backup ID used to restore a streaming session.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        StreamingSessionStateSchema,
        z.any().meta({ description: 'The current state.' }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        StreamingSessionStatusCodeSchema,
        z.any().meta({ description: 'The status code.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for the streaming session.' }),
      )
      .exactOptional(),
    stopAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the streaming session will automatically be stopped if the user doesn’t stop the session themselves. ',
          }),
      )
      .exactOptional(),
    stoppedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time the session entered <code>STOP_IN_PROGRESS</code> state.',
          }),
      )
      .exactOptional(),
    stoppedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The user ID of the user that stopped the streaming session.' }),
      )
      .exactOptional(),
    streamingImageId: z
      .intersection(
        StreamingImageIdSchema,
        z.any().meta({ description: 'The ID of the streaming image.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
      )
      .exactOptional(),
    terminateAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the streaming session will automatically terminate if not terminated by the user.',
          }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was updated.' }),
      )
      .exactOptional(),
    updatedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The user ID of the user that most recently updated the resource.',
          }),
      )
      .exactOptional(),
    volumeConfiguration: z
      .intersection(
        VolumeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
          }),
      )
      .exactOptional(),
    volumeRetentionMode: z
      .intersection(
        VolumeRetentionModeSchema,
        z
          .any()
          .meta({
            description:
              'Determine if an EBS volume created from this streaming session will be backed up.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A streaming session is a virtual workstation created using a particular launch profile.',
  })

export type StreamingSessionSchema = z.infer<typeof StreamingSessionSchema>

export const CreateStreamingSessionResponseSchema = z.object({
  session: z
    .intersection(StreamingSessionSchema, z.any().meta({ description: 'The session.' }))
    .exactOptional(),
})

export type CreateStreamingSessionResponseSchema = z.infer<
  typeof CreateStreamingSessionResponseSchema
>

export const StreamingSessionStreamStateSchema = z.enum([
  'READY',
  'CREATE_IN_PROGRESS',
  'DELETE_IN_PROGRESS',
  'DELETED',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type StreamingSessionStreamStateSchema = z.infer<typeof StreamingSessionStreamStateSchema>

export const StreamingSessionStreamStatusCodeSchema = z.enum([
  'STREAM_CREATE_IN_PROGRESS',
  'STREAM_READY',
  'STREAM_DELETE_IN_PROGRESS',
  'STREAM_DELETED',
  'INTERNAL_ERROR',
  'NETWORK_CONNECTION_ERROR',
])

export type StreamingSessionStreamStatusCodeSchema = z.infer<
  typeof StreamingSessionStreamStatusCodeSchema
>

export const SensitiveStringSchema = z.string()

export type SensitiveStringSchema = z.infer<typeof SensitiveStringSchema>

export const StreamingSessionStreamSchema = z
  .object({
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was created.' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The user ID of the user that created the streaming session stream.',
          }),
      )
      .exactOptional(),
    expiresAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource expires.' }),
      )
      .exactOptional(),
    ownedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        StreamingSessionStreamStateSchema,
        z.any().meta({ description: 'The current state.' }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        StreamingSessionStreamStatusCodeSchema,
        z.any().meta({ description: 'The streaming session stream status code.' }),
      )
      .exactOptional(),
    streamId: z
      .intersection(StringSchema, z.any().meta({ description: 'The stream ID.' }))
      .exactOptional(),
    url: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: 'The URL to connect to this stream using the DCV client.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A stream is an active connection to a streaming session, enabling a studio user to control the streaming session using a compatible client. Streaming session streams are compatible with the NICE DCV web client, included in the Nimble Studio portal, or the NICE DCV desktop client.',
  })

export type StreamingSessionStreamSchema = z.infer<typeof StreamingSessionStreamSchema>

export const CreateStreamingSessionStreamResponseSchema = z.object({
  stream: z
    .intersection(StreamingSessionStreamSchema, z.any().meta({ description: 'The stream.' }))
    .exactOptional(),
})

export type CreateStreamingSessionStreamResponseSchema = z.infer<
  typeof CreateStreamingSessionStreamResponseSchema
>

export const RoleArnSchema = z.string().min(0).max(2048)

export type RoleArnSchema = z.infer<typeof RoleArnSchema>

export const StudioDisplayNameSchema = z.string().min(0).max(64)

export type StudioDisplayNameSchema = z.infer<typeof StudioDisplayNameSchema>

export const RegionSchema = z
  .string()
  .regex(/[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]/)
  .min(0)
  .max(50)

export type RegionSchema = z.infer<typeof RegionSchema>

export const StudioStateSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'READY',
  'UPDATE_IN_PROGRESS',
  'DELETE_IN_PROGRESS',
  'DELETED',
  'DELETE_FAILED',
  'CREATE_FAILED',
  'UPDATE_FAILED',
])

export type StudioStateSchema = z.infer<typeof StudioStateSchema>

export const StudioStatusCodeSchema = z
  .enum([
    'STUDIO_CREATED',
    'STUDIO_DELETED',
    'STUDIO_UPDATED',
    'STUDIO_CREATE_IN_PROGRESS',
    'STUDIO_UPDATE_IN_PROGRESS',
    'STUDIO_DELETE_IN_PROGRESS',
    'STUDIO_WITH_LAUNCH_PROFILES_NOT_DELETED',
    'STUDIO_WITH_STUDIO_COMPONENTS_NOT_DELETED',
    'STUDIO_WITH_STREAMING_IMAGES_NOT_DELETED',
    'AWS_SSO_NOT_ENABLED',
    'AWS_SSO_ACCESS_DENIED',
    'ROLE_NOT_OWNED_BY_STUDIO_OWNER',
    'ROLE_COULD_NOT_BE_ASSUMED',
    'INTERNAL_ERROR',
    'ENCRYPTION_KEY_NOT_FOUND',
    'ENCRYPTION_KEY_ACCESS_DENIED',
    'AWS_SSO_CONFIGURATION_REPAIRED',
    'AWS_SSO_CONFIGURATION_REPAIR_IN_PROGRESS',
    'AWS_STS_REGION_DISABLED',
  ])
  .meta({ description: 'The status code.' })

export type StudioStatusCodeSchema = z.infer<typeof StudioStatusCodeSchema>

export const StudioEncryptionConfigurationKeyArnSchema = z
  .string()
  .regex(/^arn:.*/)
  .min(4)
  .meta({
    description:
      'The Amazon Resource Name (ARN) for a KMS key that is used to encrypt studio data.',
  })

export type StudioEncryptionConfigurationKeyArnSchema = z.infer<
  typeof StudioEncryptionConfigurationKeyArnSchema
>

export const StudioEncryptionConfigurationKeyTypeSchema = z
  .enum(['AWS_OWNED_KEY', 'CUSTOMER_MANAGED_KEY'])
  .meta({ description: 'The type of KMS key that is used to encrypt studio data.' })

export type StudioEncryptionConfigurationKeyTypeSchema = z.infer<
  typeof StudioEncryptionConfigurationKeyTypeSchema
>

export const StudioEncryptionConfigurationSchema = z
  .object({
    keyArn: z
      .intersection(
        StudioEncryptionConfigurationKeyArnSchema,
        z.any().meta({ description: 'The ARN for a KMS key that is used to encrypt studio data.' }),
      )
      .exactOptional(),
    keyType: z.intersection(
      StudioEncryptionConfigurationKeyTypeSchema,
      z.any().meta({ description: 'The type of KMS key that is used to encrypt studio data.' }),
    ),
  })
  .meta({ description: 'Configuration of the encryption method that is used for the studio.' })

export type StudioEncryptionConfigurationSchema = z.infer<
  typeof StudioEncryptionConfigurationSchema
>

export const StudioNameSchema = z
  .string()
  .regex(/^[a-z0-9]*$/)
  .min(3)
  .max(64)

export type StudioNameSchema = z.infer<typeof StudioNameSchema>

export const StudioSchema = z
  .object({
    adminRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that studio admins assume when logging in to the Nimble Studio portal.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was created.' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        StudioDisplayNameSchema,
        z.any().meta({ description: 'A friendly name for the studio.' }),
      )
      .exactOptional(),
    homeRegion: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the studio resource is located.',
          }),
      )
      .exactOptional(),
    ssoClientId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM Identity Center application client ID used to integrate with IAM Identity Center. This ID allows IAM Identity Center users to log in to Nimble Studio portal.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        StudioStateSchema,
        z.any().meta({ description: 'The current state of the studio resource.' }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        StudioStatusCodeSchema,
        z
          .any()
          .meta({
            description: 'Status codes that provide additional detail on the studio state.',
          }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Additional detail on the studio state.' }),
      )
      .exactOptional(),
    studioEncryptionConfiguration: z
      .intersection(
        StudioEncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Configuration of the encryption method that is used for the studio.',
          }),
      )
      .exactOptional(),
    studioId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for a studio resource. In Nimble Studio, all other resources are contained in a studio resource.',
          }),
      )
      .exactOptional(),
    studioName: z
      .intersection(
        StudioNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the studio, as included in the URL when accessing it in the Nimble Studio portal.',
          }),
      )
      .exactOptional(),
    studioUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The address of the web page for the studio.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was updated.' }),
      )
      .exactOptional(),
    userRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role that studio users assume when logging in to the Nimble Studio portal.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a studio resource.</p> <p>A studio is the core resource used with Nimble Studio. You must create a studio first, before any other resource type can be created. All other resources you create and manage in Nimble Studio are contained within a studio.</p> <p>When creating a studio, you must provides two IAM roles for use with the Nimble Studio portal. These roles are assumed by your users when they log in to the Nimble Studio portal via IAM Identity Center and your identity source.</p> <p>The user role must have the <code>AmazonNimbleStudio-StudioUser</code> managed policy attached for the portal to function properly.</p> <p>The admin role must have the <code>AmazonNimbleStudio-StudioAdmin</code> managed policy attached for the portal to function properly.</p> <p>Your studio roles must trust the <code>identity.nimble.amazonaws.com</code> service principal to function properly.</p>',
  })

export type StudioSchema = z.infer<typeof StudioSchema>

export const CreateStudioResponseSchema = z.object({
  studio: z
    .intersection(StudioSchema, z.any().meta({ description: 'Information about a studio.' }))
    .exactOptional(),
})

export type CreateStudioResponseSchema = z.infer<typeof CreateStudioResponseSchema>

export const ActiveDirectoryComputerAttributeNameSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({ description: 'The name for the LDAP attribute.' })

export type ActiveDirectoryComputerAttributeNameSchema = z.infer<
  typeof ActiveDirectoryComputerAttributeNameSchema
>

export const ActiveDirectoryComputerAttributeValueSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({ description: 'The value for the LDAP attribute.' })

export type ActiveDirectoryComputerAttributeValueSchema = z.infer<
  typeof ActiveDirectoryComputerAttributeValueSchema
>

export const ActiveDirectoryComputerAttributeSchema = z
  .object({
    name: z
      .intersection(
        ActiveDirectoryComputerAttributeNameSchema,
        z.any().meta({ description: 'The name for the LDAP attribute.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        ActiveDirectoryComputerAttributeValueSchema,
        z.any().meta({ description: 'The value for the LDAP attribute.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An LDAP attribute of an Active Directory computer account, in the form of a name:value pair.',
  })

export type ActiveDirectoryComputerAttributeSchema = z.infer<
  typeof ActiveDirectoryComputerAttributeSchema
>

export const ActiveDirectoryComputerAttributeListSchema = z
  .array(ActiveDirectoryComputerAttributeSchema)
  .min(0)
  .max(50)
  .meta({
    description:
      'A collection of LDAP attributes to apply to Active Directory computer accounts that are created for streaming sessions.',
  })

export type ActiveDirectoryComputerAttributeListSchema = z.infer<
  typeof ActiveDirectoryComputerAttributeListSchema
>

export const DirectoryIdSchema = z.string()

export type DirectoryIdSchema = z.infer<typeof DirectoryIdSchema>

export const ActiveDirectoryOrganizationalUnitDistinguishedNameSchema = z
  .string()
  .min(1)
  .max(2000)
  .meta({
    description:
      'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
  })

export type ActiveDirectoryOrganizationalUnitDistinguishedNameSchema = z.infer<
  typeof ActiveDirectoryOrganizationalUnitDistinguishedNameSchema
>

export const ActiveDirectoryConfigurationSchema = z
  .object({
    computerAttributes: z
      .intersection(
        ActiveDirectoryComputerAttributeListSchema,
        z
          .any()
          .meta({
            description: 'A collection of custom attributes for an Active Directory computer.',
          }),
      )
      .exactOptional(),
    directoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The directory ID of the Directory Service for Microsoft Active Directory to access using this studio component.',
          }),
      )
      .exactOptional(),
    organizationalUnitDistinguishedName: z
      .intersection(
        ActiveDirectoryOrganizationalUnitDistinguishedNameSchema,
        z
          .any()
          .meta({
            description:
              'The distinguished name (DN) and organizational unit (OU) of an Active Directory computer.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
  })

export type ActiveDirectoryConfigurationSchema = z.infer<typeof ActiveDirectoryConfigurationSchema>

export const ComputeFarmConfigurationSchema = z
  .object({
    activeDirectoryUser: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of an Active Directory user that is used on ComputeFarm worker instances.',
          }),
      )
      .exactOptional(),
    endpoint: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint of the ComputeFarm that is accessed by the studio component resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The configuration for a render farm that is associated with a studio resource.',
  })

export type ComputeFarmConfigurationSchema = z.infer<typeof ComputeFarmConfigurationSchema>

export const LicenseServiceConfigurationSchema = z
  .object({
    endpoint: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint of the license service that is accessed by the studio component resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for a license service that is associated with a studio resource.',
  })

export type LicenseServiceConfigurationSchema = z.infer<typeof LicenseServiceConfigurationSchema>

export const LinuxMountPointSchema = z
  .string()
  .regex(/^(\/?|(\$HOME)?(\/[^\/\n\s\\]+)*)$/)
  .min(0)
  .max(128)

export type LinuxMountPointSchema = z.infer<typeof LinuxMountPointSchema>

export const WindowsMountDriveSchema = z.string().regex(/^[A-Z]$/)

export type WindowsMountDriveSchema = z.infer<typeof WindowsMountDriveSchema>

export const SharedFileSystemConfigurationSchema = z
  .object({
    endpoint: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint of the shared file system that is accessed by the studio component resource.',
          }),
      )
      .exactOptional(),
    fileSystemId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for a file system.' }),
      )
      .exactOptional(),
    linuxMountPoint: z
      .intersection(
        LinuxMountPointSchema,
        z
          .any()
          .meta({
            description:
              'The mount location for a shared file system on a Linux virtual workstation.',
          }),
      )
      .exactOptional(),
    shareName: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: 'The name of the file share.' }),
      )
      .exactOptional(),
    windowsMountDrive: z
      .intersection(
        WindowsMountDriveSchema,
        z
          .any()
          .meta({
            description:
              'The mount location for a shared file system on a Windows virtual workstation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for a shared file storage system that is associated with a studio resource.',
  })

export type SharedFileSystemConfigurationSchema = z.infer<
  typeof SharedFileSystemConfigurationSchema
>

export const StudioComponentConfigurationSchema = z
  .object({
    activeDirectoryConfiguration: z
      .intersection(
        ActiveDirectoryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
          }),
      )
      .exactOptional(),
    computeFarmConfiguration: z
      .intersection(
        ComputeFarmConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for a render farm that is associated with a studio resource.',
          }),
      )
      .exactOptional(),
    licenseServiceConfiguration: z
      .intersection(
        LicenseServiceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for a license service that is associated with a studio resource.',
          }),
      )
      .exactOptional(),
    sharedFileSystemConfiguration: z
      .intersection(
        SharedFileSystemConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for a shared file storage system that is associated with a studio resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of the studio component, based on component type.' })

export type StudioComponentConfigurationSchema = z.infer<typeof StudioComponentConfigurationSchema>

export const StudioComponentDescriptionSchema = z.string().min(0).max(256)

export type StudioComponentDescriptionSchema = z.infer<typeof StudioComponentDescriptionSchema>

export const SecurityGroupIdSchema = z.string()

export type SecurityGroupIdSchema = z.infer<typeof SecurityGroupIdSchema>

export const StudioComponentSecurityGroupIdListSchema = z
  .array(SecurityGroupIdSchema)
  .min(0)
  .max(30)

export type StudioComponentSecurityGroupIdListSchema = z.infer<
  typeof StudioComponentSecurityGroupIdListSchema
>

export const LaunchProfilePlatformSchema = z.enum(['LINUX', 'WINDOWS'])

export type LaunchProfilePlatformSchema = z.infer<typeof LaunchProfilePlatformSchema>

export const StudioComponentInitializationScriptRunContextSchema = z.enum([
  'SYSTEM_INITIALIZATION',
  'USER_INITIALIZATION',
])

export type StudioComponentInitializationScriptRunContextSchema = z.infer<
  typeof StudioComponentInitializationScriptRunContextSchema
>

export const StudioComponentInitializationScriptContentSchema = z.string().min(1).max(5120)

export type StudioComponentInitializationScriptContentSchema = z.infer<
  typeof StudioComponentInitializationScriptContentSchema
>

export const StudioComponentInitializationScriptSchema = z
  .object({
    launchProfileProtocolVersion: z
      .intersection(
        LaunchProfileProtocolVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        LaunchProfilePlatformSchema,
        z
          .any()
          .meta({
            description: 'The platform of the initialization script, either Windows or Linux.',
          }),
      )
      .exactOptional(),
    runContext: z
      .intersection(
        StudioComponentInitializationScriptRunContextSchema,
        z.any().meta({ description: 'The method to use when running the initialization script.' }),
      )
      .exactOptional(),
    script: z
      .intersection(
        StudioComponentInitializationScriptContentSchema,
        z.any().meta({ description: 'The initialization script.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Initialization scripts for studio components.' })

export type StudioComponentInitializationScriptSchema = z.infer<
  typeof StudioComponentInitializationScriptSchema
>

export const StudioComponentInitializationScriptListSchema = z.array(
  StudioComponentInitializationScriptSchema,
)

export type StudioComponentInitializationScriptListSchema = z.infer<
  typeof StudioComponentInitializationScriptListSchema
>

export const StudioComponentNameSchema = z.string().min(0).max(64)

export type StudioComponentNameSchema = z.infer<typeof StudioComponentNameSchema>

export const ScriptParameterKeySchema = z
  .string()
  .regex(/^[a-zA-Z_][a-zA-Z0-9_]+$/)
  .min(1)
  .max(64)
  .meta({ description: 'A script parameter key.' })

export type ScriptParameterKeySchema = z.infer<typeof ScriptParameterKeySchema>

export const ScriptParameterValueSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ description: 'A script parameter value.' })

export type ScriptParameterValueSchema = z.infer<typeof ScriptParameterValueSchema>

export const ScriptParameterKeyValueSchema = z
  .object({
    key: z
      .intersection(
        ScriptParameterKeySchema,
        z.any().meta({ description: 'A script parameter key.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        ScriptParameterValueSchema,
        z.any().meta({ description: 'A script parameter value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A parameter for a studio component script, in the form of a key-value pair.',
  })

export type ScriptParameterKeyValueSchema = z.infer<typeof ScriptParameterKeyValueSchema>

export const StudioComponentScriptParameterKeyValueListSchema = z
  .array(ScriptParameterKeyValueSchema)
  .min(0)
  .max(30)

export type StudioComponentScriptParameterKeyValueListSchema = z.infer<
  typeof StudioComponentScriptParameterKeyValueListSchema
>

export const StudioComponentStateSchema = z
  .enum([
    'CREATE_IN_PROGRESS',
    'READY',
    'UPDATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'DELETE_FAILED',
    'CREATE_FAILED',
    'UPDATE_FAILED',
  ])
  .meta({
    description:
      '<p>The current state of the studio component resource.</p> <p>While a studio component is being created, modified, or deleted, its state will be <code>CREATE_IN_PROGRESS</code>, <code>UPDATE_IN_PROGRESS</code>, or <code>DELETE_IN_PROGRESS</code>.</p> <p>These are called <i>transition states</i>.</p> <p>No modifications may be made to the studio component while it is in a transition state.</p> <p>If creation of the resource fails, the state will change to <code>CREATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why creation failed. The resource in this state will automatically be deleted from your account after a period of time.</p> <p>If updating the resource fails, the state will change to <code>UPDATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked.</p> <p>If deleting the resource fails, the state will change to <code>DELETE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked. After the resource is deleted successfully, it will change to the <code>DELETED</code> state. The resource will no longer count against service quotas and cannot be used or acted upon any futher. It will be removed from your account after a period of time.</p>',
  })

export type StudioComponentStateSchema = z.infer<typeof StudioComponentStateSchema>

export const StudioComponentStatusCodeSchema = z
  .enum([
    'ACTIVE_DIRECTORY_ALREADY_EXISTS',
    'STUDIO_COMPONENT_CREATED',
    'STUDIO_COMPONENT_UPDATED',
    'STUDIO_COMPONENT_DELETED',
    'ENCRYPTION_KEY_ACCESS_DENIED',
    'ENCRYPTION_KEY_NOT_FOUND',
    'STUDIO_COMPONENT_CREATE_IN_PROGRESS',
    'STUDIO_COMPONENT_UPDATE_IN_PROGRESS',
    'STUDIO_COMPONENT_DELETE_IN_PROGRESS',
    'INTERNAL_ERROR',
  ])
  .meta({
    description:
      '<p>The current status of the studio component resource.</p> <p>When the resource is in the <code>READY</code> state, the status code signals what the last mutation made to the resource was.</p> <p>When the resource is in a <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, or <code>DELETE_FAILED</code> state, the status code signals what went wrong and why the mutation failed.</p>',
  })

export type StudioComponentStatusCodeSchema = z.infer<typeof StudioComponentStatusCodeSchema>

export const StudioComponentIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]*$/)
  .min(0)
  .max(22)

export type StudioComponentIdSchema = z.infer<typeof StudioComponentIdSchema>

export const StudioComponentSubtypeSchema = z.enum([
  'AWS_MANAGED_MICROSOFT_AD',
  'AMAZON_FSX_FOR_WINDOWS',
  'AMAZON_FSX_FOR_LUSTRE',
  'CUSTOM',
])

export type StudioComponentSubtypeSchema = z.infer<typeof StudioComponentSubtypeSchema>

export const StudioComponentTypeSchema = z.enum([
  'ACTIVE_DIRECTORY',
  'SHARED_FILE_SYSTEM',
  'COMPUTE_FARM',
  'LICENSE_SERVICE',
  'CUSTOM',
])

export type StudioComponentTypeSchema = z.infer<typeof StudioComponentTypeSchema>

export const StudioComponentSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          }),
      )
      .exactOptional(),
    configuration: z
      .intersection(
        StudioComponentConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The configuration of the studio component, based on component type.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was created.' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user ID of the user that created the studio component.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StudioComponentDescriptionSchema,
        z
          .any()
          .meta({ description: 'A human-readable description for the studio component resource.' }),
      )
      .exactOptional(),
    ec2SecurityGroupIds: z
      .intersection(
        StudioComponentSecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description: 'The EC2 security groups that control access to the studio component.',
          }),
      )
      .exactOptional(),
    initializationScripts: z
      .intersection(
        StudioComponentInitializationScriptListSchema,
        z.any().meta({ description: 'Initialization scripts for studio components.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StudioComponentNameSchema,
        z.any().meta({ description: 'A friendly name for the studio component resource.' }),
      )
      .exactOptional(),
    runtimeRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          }),
      )
      .exactOptional(),
    scriptParameters: z
      .intersection(
        StudioComponentScriptParameterKeyValueListSchema,
        z.any().meta({ description: 'Parameters for the studio component scripts.' }),
      )
      .exactOptional(),
    secureInitializationRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(StudioComponentStateSchema, z.any().meta({ description: 'The current state.' }))
      .exactOptional(),
    statusCode: z
      .intersection(
        StudioComponentStatusCodeSchema,
        z.any().meta({ description: 'The status code.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for the studio component.' }),
      )
      .exactOptional(),
    studioComponentId: z
      .intersection(
        StudioComponentIdSchema,
        z.any().meta({ description: 'The unique identifier for a studio component resource.' }),
      )
      .exactOptional(),
    subtype: z
      .intersection(
        StudioComponentSubtypeSchema,
        z.any().meta({ description: 'The specific subtype of a studio component.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        StudioComponentTypeSchema,
        z.any().meta({ description: 'The type of the studio component.' }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was updated.' }),
      )
      .exactOptional(),
    updatedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The user ID of the user that most recently updated the resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A studio component represents a network resource to be used by a studio's users and workflows. A typical studio contains studio components for each of the following: render farm, Active Directory, licensing, and file system.</p> <p>Access to a studio component is managed by specifying security groups for the resource, as well as its endpoint.</p> <p>A studio component also has a set of initialization scripts that are returned by <code>GetLaunchProfileInitialization</code>. These initialization scripts run on streaming sessions when they start. They provide users with flexibility in controlling how the studio resources are configured on a streaming session.</p>",
  })

export type StudioComponentSchema = z.infer<typeof StudioComponentSchema>

export const CreateStudioComponentResponseSchema = z.object({
  studioComponent: z
    .intersection(
      StudioComponentSchema,
      z.any().meta({ description: 'Information about the studio component.' }),
    )
    .exactOptional(),
})

export type CreateStudioComponentResponseSchema = z.infer<
  typeof CreateStudioComponentResponseSchema
>

export const DeleteLaunchProfileResponseSchema = z.object({
  launchProfile: z
    .intersection(LaunchProfileSchema, z.any().meta({ description: 'The launch profile.' }))
    .exactOptional(),
})

export type DeleteLaunchProfileResponseSchema = z.infer<typeof DeleteLaunchProfileResponseSchema>

export const DeleteLaunchProfileMemberResponseSchema = z.object({})

export type DeleteLaunchProfileMemberResponseSchema = z.infer<
  typeof DeleteLaunchProfileMemberResponseSchema
>

export const DeleteStreamingImageResponseSchema = z.object({
  streamingImage: z
    .intersection(StreamingImageSchema, z.any().meta({ description: 'The streaming image.' }))
    .exactOptional(),
})

export type DeleteStreamingImageResponseSchema = z.infer<typeof DeleteStreamingImageResponseSchema>

export const DeleteStreamingSessionResponseSchema = z.object({
  session: z
    .intersection(StreamingSessionSchema, z.any().meta({ description: 'The session.' }))
    .exactOptional(),
})

export type DeleteStreamingSessionResponseSchema = z.infer<
  typeof DeleteStreamingSessionResponseSchema
>

export const DeleteStudioResponseSchema = z.object({
  studio: z.intersection(
    StudioSchema,
    z.any().meta({ description: 'Information about a studio.' }),
  ),
})

export type DeleteStudioResponseSchema = z.infer<typeof DeleteStudioResponseSchema>

export const DeleteStudioComponentResponseSchema = z.object({
  studioComponent: z
    .intersection(
      StudioComponentSchema,
      z.any().meta({ description: 'Information about the studio component.' }),
    )
    .exactOptional(),
})

export type DeleteStudioComponentResponseSchema = z.infer<
  typeof DeleteStudioComponentResponseSchema
>

export const DeleteStudioMemberResponseSchema = z.object({})

export type DeleteStudioMemberResponseSchema = z.infer<typeof DeleteStudioMemberResponseSchema>

export const EulaNameSchema = z.string().min(0).max(64)

export type EulaNameSchema = z.infer<typeof EulaNameSchema>

export const EulaSchema = z
  .object({
    content: z
      .intersection(StringSchema, z.any().meta({ description: 'The EULA content.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was created.' }),
      )
      .exactOptional(),
    eulaId: z
      .intersection(EulaIdSchema, z.any().meta({ description: 'The EULA ID.' }))
      .exactOptional(),
    name: z
      .intersection(EulaNameSchema, z.any().meta({ description: 'The name for the EULA.' }))
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a EULA resource.' })

export type EulaSchema = z.infer<typeof EulaSchema>

export const GetEulaResponseSchema = z.object({
  eula: z.intersection(EulaSchema, z.any().meta({ description: 'The EULA.' })).exactOptional(),
})

export type GetEulaResponseSchema = z.infer<typeof GetEulaResponseSchema>

export const GetLaunchProfileResponseSchema = z.object({
  launchProfile: z
    .intersection(LaunchProfileSchema, z.any().meta({ description: 'The launch profile.' }))
    .exactOptional(),
})

export type GetLaunchProfileResponseSchema = z.infer<typeof GetLaunchProfileResponseSchema>

export const StreamingImageListSchema = z.array(StreamingImageSchema)

export type StreamingImageListSchema = z.infer<typeof StreamingImageListSchema>

export const StudioComponentSummarySchema = z
  .object({
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was created.' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user ID of the user that created the studio component.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StudioComponentDescriptionSchema,
        z.any().meta({ description: 'The description.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StudioComponentNameSchema,
        z.any().meta({ description: 'The name for the studio component.' }),
      )
      .exactOptional(),
    studioComponentId: z
      .intersection(
        StudioComponentIdSchema,
        z.any().meta({ description: 'The unique identifier for a studio component resource.' }),
      )
      .exactOptional(),
    subtype: z
      .intersection(
        StudioComponentSubtypeSchema,
        z.any().meta({ description: 'The specific subtype of a studio component.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        StudioComponentTypeSchema,
        z.any().meta({ description: 'The type of the studio component.' }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The ISO timestamp in seconds for when the resource was updated.' }),
      )
      .exactOptional(),
    updatedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The user ID of the user that most recently updated the resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "The studio component's summary." })

export type StudioComponentSummarySchema = z.infer<typeof StudioComponentSummarySchema>

export const StudioComponentSummaryListSchema = z.array(StudioComponentSummarySchema)

export type StudioComponentSummaryListSchema = z.infer<typeof StudioComponentSummaryListSchema>

export const GetLaunchProfileDetailsResponseSchema = z.object({
  launchProfile: z
    .intersection(LaunchProfileSchema, z.any().meta({ description: 'The launch profile.' }))
    .exactOptional(),
  streamingImages: z
    .intersection(
      StreamingImageListSchema,
      z.any().meta({ description: 'A collection of streaming images.' }),
    )
    .exactOptional(),
  studioComponentSummaries: z
    .intersection(
      StudioComponentSummaryListSchema,
      z.any().meta({ description: 'A collection of studio component summaries.' }),
    )
    .exactOptional(),
})

export type GetLaunchProfileDetailsResponseSchema = z.infer<
  typeof GetLaunchProfileDetailsResponseSchema
>

export const ActiveDirectoryDnsIpAddressSchema = z.string()

export type ActiveDirectoryDnsIpAddressSchema = z.infer<typeof ActiveDirectoryDnsIpAddressSchema>

export const ActiveDirectoryDnsIpAddressListSchema = z
  .array(ActiveDirectoryDnsIpAddressSchema)
  .min(0)
  .max(10)

export type ActiveDirectoryDnsIpAddressListSchema = z.infer<
  typeof ActiveDirectoryDnsIpAddressListSchema
>

export const LaunchProfileInitializationActiveDirectorySchema = z
  .object({
    computerAttributes: z
      .intersection(
        ActiveDirectoryComputerAttributeListSchema,
        z
          .any()
          .meta({
            description: 'A collection of custom attributes for an Active Directory computer.',
          }),
      )
      .exactOptional(),
    directoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The directory ID of the Directory Service for Microsoft Active Directory to access using this launch profile.',
          }),
      )
      .exactOptional(),
    directoryName: z
      .intersection(StringSchema, z.any().meta({ description: 'The directory name.' }))
      .exactOptional(),
    dnsIpAddresses: z
      .intersection(
        ActiveDirectoryDnsIpAddressListSchema,
        z.any().meta({ description: 'The DNS IP address.' }),
      )
      .exactOptional(),
    organizationalUnitDistinguishedName: z
      .intersection(
        ActiveDirectoryOrganizationalUnitDistinguishedNameSchema,
        z.any().meta({ description: 'The name for the organizational unit distinguished name.' }),
      )
      .exactOptional(),
    studioComponentId: z
      .intersection(
        StudioComponentIdSchema,
        z.any().meta({ description: 'The unique identifier for a studio component resource.' }),
      )
      .exactOptional(),
    studioComponentName: z
      .intersection(
        StudioComponentNameSchema,
        z.any().meta({ description: 'The name for the studio component.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The launch profile initialization Active Directory contains information required for the launch profile to connect to the Active Directory.',
  })

export type LaunchProfileInitializationActiveDirectorySchema = z.infer<
  typeof LaunchProfileInitializationActiveDirectorySchema
>

export const LaunchProfileSecurityGroupIdListSchema = z.array(SecurityGroupIdSchema).min(1)

export type LaunchProfileSecurityGroupIdListSchema = z.infer<
  typeof LaunchProfileSecurityGroupIdListSchema
>

export const LaunchPurposeSchema = z
  .string()
  .regex(/^[A-Z0-9_]+$/)
  .min(0)
  .max(64)
  .meta({ description: 'The launch purpose.' })

export type LaunchPurposeSchema = z.infer<typeof LaunchPurposeSchema>

export const LaunchProfileInitializationScriptSchema = z
  .object({
    runtimeRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          }),
      )
      .exactOptional(),
    script: z
      .intersection(
        StudioComponentInitializationScriptContentSchema,
        z.any().meta({ description: 'The initialization script.' }),
      )
      .exactOptional(),
    secureInitializationRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          }),
      )
      .exactOptional(),
    studioComponentId: z
      .intersection(
        StudioComponentIdSchema,
        z.any().meta({ description: 'The unique identifier for a studio component resource.' }),
      )
      .exactOptional(),
    studioComponentName: z
      .intersection(
        StudioComponentNameSchema,
        z.any().meta({ description: 'The name for the studio component.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The launch profile initialization script is used when start streaming session runs.',
  })

export type LaunchProfileInitializationScriptSchema = z.infer<
  typeof LaunchProfileInitializationScriptSchema
>

export const LaunchProfileInitializationScriptListSchema = z.array(
  LaunchProfileInitializationScriptSchema,
)

export type LaunchProfileInitializationScriptListSchema = z.infer<
  typeof LaunchProfileInitializationScriptListSchema
>

export const LaunchProfileInitializationSchema = z
  .object({
    activeDirectory: z
      .intersection(
        LaunchProfileInitializationActiveDirectorySchema,
        z
          .any()
          .meta({
            description: 'A <code>LaunchProfileInitializationActiveDirectory</code> resource.',
          }),
      )
      .exactOptional(),
    ec2SecurityGroupIds: z
      .intersection(
        LaunchProfileSecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description: 'The EC2 security groups that control access to the studio component.',
          }),
      )
      .exactOptional(),
    launchProfileId: z
      .intersection(
        LaunchProfileIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the launch profile used to control access from the streaming session.',
          }),
      )
      .exactOptional(),
    launchProfileProtocolVersion: z
      .intersection(
        LaunchProfileProtocolVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          }),
      )
      .exactOptional(),
    launchPurpose: z
      .intersection(LaunchPurposeSchema, z.any().meta({ description: 'The launch purpose.' }))
      .exactOptional(),
    name: z
      .intersection(
        LaunchProfileNameSchema,
        z.any().meta({ description: 'The name for the launch profile.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        LaunchProfilePlatformSchema,
        z
          .any()
          .meta({ description: 'The platform of the launch platform, either Windows or Linux.' }),
      )
      .exactOptional(),
    systemInitializationScripts: z
      .intersection(
        LaunchProfileInitializationScriptListSchema,
        z.any().meta({ description: 'The system initializtion scripts.' }),
      )
      .exactOptional(),
    userInitializationScripts: z
      .intersection(
        LaunchProfileInitializationScriptListSchema,
        z.any().meta({ description: 'The user initializtion scripts.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A launch profile initialization contains information required for a workstation or server to connect to a launch profile.</p> <p>This includes scripts, endpoints, security groups, subnets, and other configuration.</p>',
  })

export type LaunchProfileInitializationSchema = z.infer<typeof LaunchProfileInitializationSchema>

export const GetLaunchProfileInitializationResponseSchema = z.object({
  launchProfileInitialization: z
    .intersection(
      LaunchProfileInitializationSchema,
      z.any().meta({ description: 'The launch profile initialization.' }),
    )
    .exactOptional(),
})

export type GetLaunchProfileInitializationResponseSchema = z.infer<
  typeof GetLaunchProfileInitializationResponseSchema
>

export const LaunchProfilePersonaSchema = z.literal('USER')

export type LaunchProfilePersonaSchema = z.infer<typeof LaunchProfilePersonaSchema>

export const LaunchProfileMembershipSchema = z
  .object({
    identityStoreId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the identity store.' }))
      .exactOptional(),
    persona: z
      .intersection(LaunchProfilePersonaSchema, z.any().meta({ description: 'The persona.' }))
      .exactOptional(),
    principalId: z
      .intersection(StringSchema, z.any().meta({ description: 'The principal ID.' }))
      .exactOptional(),
    sid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Active Directory Security Identifier for this user, if available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Studio admins can use launch profile membership to delegate launch profile access to studio users in the Nimble Studio portal without writing or maintaining complex IAM policies. A launch profile member is a user association from your studio identity source who is granted permissions to a launch profile.</p> <p>A launch profile member (type USER) provides the following permissions to that launch profile:</p> <ul> <li> <p>GetLaunchProfile</p> </li> <li> <p>GetLaunchProfileInitialization</p> </li> <li> <p>GetLaunchProfileMembers</p> </li> <li> <p>GetLaunchProfileMember</p> </li> <li> <p>CreateStreamingSession</p> </li> <li> <p>GetLaunchProfileDetails</p> </li> </ul>',
  })

export type LaunchProfileMembershipSchema = z.infer<typeof LaunchProfileMembershipSchema>

export const GetLaunchProfileMemberResponseSchema = z.object({
  member: z
    .intersection(LaunchProfileMembershipSchema, z.any().meta({ description: 'The member.' }))
    .exactOptional(),
})

export type GetLaunchProfileMemberResponseSchema = z.infer<
  typeof GetLaunchProfileMemberResponseSchema
>

export const GetStreamingImageResponseSchema = z.object({
  streamingImage: z
    .intersection(StreamingImageSchema, z.any().meta({ description: 'The streaming image.' }))
    .exactOptional(),
})

export type GetStreamingImageResponseSchema = z.infer<typeof GetStreamingImageResponseSchema>

export const GetStreamingSessionResponseSchema = z.object({
  session: z
    .intersection(StreamingSessionSchema, z.any().meta({ description: 'The session.' }))
    .exactOptional(),
})

export type GetStreamingSessionResponseSchema = z.infer<typeof GetStreamingSessionResponseSchema>

export const StreamingSessionBackupSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          }),
      )
      .exactOptional(),
    backupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the backup.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The ISO timestamp in for when the resource was created.' }),
      )
      .exactOptional(),
    launchProfileId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the launch profile which allowed the backups for the streaming session.',
          }),
      )
      .exactOptional(),
    ownedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user ID of the user that owns the streaming session.' }),
      )
      .exactOptional(),
    sessionId: z
      .intersection(
        StreamingSessionIdSchema,
        z
          .any()
          .meta({
            description: 'The streaming session ID for the <code>StreamingSessionBackup</code>.',
          }),
      )
      .exactOptional(),
    state: StreamingSessionStateSchema.exactOptional(),
    statusCode: z
      .intersection(
        StreamingSessionStatusCodeSchema,
        z.any().meta({ description: 'The status code.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for the streaming session backup.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the streaming session backup.' })

export type StreamingSessionBackupSchema = z.infer<typeof StreamingSessionBackupSchema>

export const GetStreamingSessionBackupResponseSchema = z.object({
  streamingSessionBackup: z
    .intersection(
      StreamingSessionBackupSchema,
      z.any().meta({ description: 'Information about the streaming session backup.' }),
    )
    .exactOptional(),
})

export type GetStreamingSessionBackupResponseSchema = z.infer<
  typeof GetStreamingSessionBackupResponseSchema
>

export const GetStreamingSessionStreamResponseSchema = z.object({
  stream: z
    .intersection(StreamingSessionStreamSchema, z.any().meta({ description: 'The stream.' }))
    .exactOptional(),
})

export type GetStreamingSessionStreamResponseSchema = z.infer<
  typeof GetStreamingSessionStreamResponseSchema
>

export const GetStudioResponseSchema = z.object({
  studio: z.intersection(
    StudioSchema,
    z.any().meta({ description: 'Information about a studio.' }),
  ),
})

export type GetStudioResponseSchema = z.infer<typeof GetStudioResponseSchema>

export const GetStudioComponentResponseSchema = z.object({
  studioComponent: z
    .intersection(
      StudioComponentSchema,
      z.any().meta({ description: 'Information about the studio component.' }),
    )
    .exactOptional(),
})

export type GetStudioComponentResponseSchema = z.infer<typeof GetStudioComponentResponseSchema>

export const StudioPersonaSchema = z.literal('ADMINISTRATOR')

export type StudioPersonaSchema = z.infer<typeof StudioPersonaSchema>

export const StudioMembershipSchema = z
  .object({
    identityStoreId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the identity store.' }))
      .exactOptional(),
    persona: z
      .intersection(StudioPersonaSchema, z.any().meta({ description: 'The persona.' }))
      .exactOptional(),
    principalId: z
      .intersection(StringSchema, z.any().meta({ description: 'The principal ID.' }))
      .exactOptional(),
    sid: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Active Directory Security Identifier for this user, if available.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A studio member is an association of a user from your studio identity source to elevated permissions that they are granted in the studio.</p> <p>When you add a user to your studio using the Nimble Studio console, they are given access to the studio's IAM Identity Center application and are given access to log in to the Nimble Studio portal. These users have the permissions provided by the studio's user IAM role and do not appear in the studio membership collection. Only studio admins appear in studio membership.</p> <p>When you add a user to studio membership with the ADMIN persona, upon logging in to the Nimble Studio portal, they are granted permissions specified by the Studio's Admin IAM role.</p>",
  })

export type StudioMembershipSchema = z.infer<typeof StudioMembershipSchema>

export const GetStudioMemberResponseSchema = z.object({
  member: z
    .intersection(StudioMembershipSchema, z.any().meta({ description: 'The member.' }))
    .exactOptional(),
})

export type GetStudioMemberResponseSchema = z.infer<typeof GetStudioMemberResponseSchema>

export const ListEulaAcceptancesResponseSchema = z.object({
  eulaAcceptances: z
    .intersection(
      EulaAcceptanceListSchema,
      z.any().meta({ description: 'A collection of EULA acceptances.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListEulaAcceptancesResponseSchema = z.infer<typeof ListEulaAcceptancesResponseSchema>

export const EulaListSchema = z.array(EulaSchema)

export type EulaListSchema = z.infer<typeof EulaListSchema>

export const ListEulasResponseSchema = z.object({
  eulas: z
    .intersection(EulaListSchema, z.any().meta({ description: 'A collection of EULA resources.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListEulasResponseSchema = z.infer<typeof ListEulasResponseSchema>

export const LaunchProfileMembershipListSchema = z
  .array(LaunchProfileMembershipSchema)
  .min(0)
  .max(20)

export type LaunchProfileMembershipListSchema = z.infer<typeof LaunchProfileMembershipListSchema>

export const ListLaunchProfileMembersResponseSchema = z.object({
  members: z
    .intersection(
      LaunchProfileMembershipListSchema,
      z.any().meta({ description: 'A list of members.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListLaunchProfileMembersResponseSchema = z.infer<
  typeof ListLaunchProfileMembersResponseSchema
>

export const LaunchProfileListSchema = z.array(LaunchProfileSchema)

export type LaunchProfileListSchema = z.infer<typeof LaunchProfileListSchema>

export const ListLaunchProfilesResponseSchema = z.object({
  launchProfiles: z
    .intersection(
      LaunchProfileListSchema,
      z.any().meta({ description: 'A collection of launch profiles.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListLaunchProfilesResponseSchema = z.infer<typeof ListLaunchProfilesResponseSchema>

export const ListStreamingImagesResponseSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  streamingImages: z
    .intersection(
      StreamingImageListSchema,
      z.any().meta({ description: 'A collection of streaming images.' }),
    )
    .exactOptional(),
})

export type ListStreamingImagesResponseSchema = z.infer<typeof ListStreamingImagesResponseSchema>

export const StreamingSessionBackupListSchema = z.array(StreamingSessionBackupSchema)

export type StreamingSessionBackupListSchema = z.infer<typeof StreamingSessionBackupListSchema>

export const ListStreamingSessionBackupsResponseSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  streamingSessionBackups: z
    .intersection(
      StreamingSessionBackupListSchema,
      z.any().meta({ description: 'Information about the streaming session backups.' }),
    )
    .exactOptional(),
})

export type ListStreamingSessionBackupsResponseSchema = z.infer<
  typeof ListStreamingSessionBackupsResponseSchema
>

export const StreamingSessionListSchema = z.array(StreamingSessionSchema)

export type StreamingSessionListSchema = z.infer<typeof StreamingSessionListSchema>

export const ListStreamingSessionsResponseSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  sessions: z
    .intersection(
      StreamingSessionListSchema,
      z.any().meta({ description: 'A collection of streaming sessions.' }),
    )
    .exactOptional(),
})

export type ListStreamingSessionsResponseSchema = z.infer<
  typeof ListStreamingSessionsResponseSchema
>

export const StudioComponentListSchema = z.array(StudioComponentSchema).min(0).max(50)

export type StudioComponentListSchema = z.infer<typeof StudioComponentListSchema>

export const ListStudioComponentsResponseSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  studioComponents: z
    .intersection(
      StudioComponentListSchema,
      z.any().meta({ description: 'A collection of studio components.' }),
    )
    .exactOptional(),
})

export type ListStudioComponentsResponseSchema = z.infer<typeof ListStudioComponentsResponseSchema>

export const StudioMembershipListSchema = z.array(StudioMembershipSchema).min(0).max(20)

export type StudioMembershipListSchema = z.infer<typeof StudioMembershipListSchema>

export const ListStudioMembersResponseSchema = z.object({
  members: z
    .intersection(
      StudioMembershipListSchema,
      z.any().meta({ description: 'A list of admin members.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListStudioMembersResponseSchema = z.infer<typeof ListStudioMembersResponseSchema>

export const StudioListSchema = z.array(StudioSchema)

export type StudioListSchema = z.infer<typeof StudioListSchema>

export const ListStudiosResponseSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  studios: z.intersection(
    StudioListSchema,
    z.any().meta({ description: 'A collection of studios.' }),
  ),
})

export type ListStudiosResponseSchema = z.infer<typeof ListStudiosResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutLaunchProfileMembersResponseSchema = z.object({})

export type PutLaunchProfileMembersResponseSchema = z.infer<
  typeof PutLaunchProfileMembersResponseSchema
>

export const NewLaunchProfileMemberSchema = z
  .object({
    persona: z.intersection(
      LaunchProfilePersonaSchema,
      z.any().meta({ description: 'The persona.' }),
    ),
    principalId: z.intersection(StringSchema, z.any().meta({ description: 'The principal ID.' })),
  })
  .meta({ description: 'A new member that is added to a launch profile.' })

export type NewLaunchProfileMemberSchema = z.infer<typeof NewLaunchProfileMemberSchema>

export const PutStudioMembersResponseSchema = z.object({})

export type PutStudioMembersResponseSchema = z.infer<typeof PutStudioMembersResponseSchema>

export const NewStudioMemberSchema = z
  .object({
    persona: z.intersection(StudioPersonaSchema, z.any().meta({ description: 'The persona.' })),
    principalId: z.intersection(StringSchema, z.any().meta({ description: 'The principal ID.' })),
  })
  .meta({ description: "A new studio user's membership." })

export type NewStudioMemberSchema = z.infer<typeof NewStudioMemberSchema>

export const StartStreamingSessionResponseSchema = z.object({
  session: StreamingSessionSchema.exactOptional(),
})

export type StartStreamingSessionResponseSchema = z.infer<
  typeof StartStreamingSessionResponseSchema
>

export const StartStudioSSOConfigurationRepairResponseSchema = z.object({
  studio: z.intersection(
    StudioSchema,
    z.any().meta({ description: 'Information about a studio.' }),
  ),
})

export type StartStudioSSOConfigurationRepairResponseSchema = z.infer<
  typeof StartStudioSSOConfigurationRepairResponseSchema
>

export const StopStreamingSessionResponseSchema = z.object({
  session: StreamingSessionSchema.exactOptional(),
})

export type StopStreamingSessionResponseSchema = z.infer<typeof StopStreamingSessionResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const UpdateLaunchProfileResponseSchema = z.object({
  launchProfile: z
    .intersection(LaunchProfileSchema, z.any().meta({ description: 'The launch profile.' }))
    .exactOptional(),
})

export type UpdateLaunchProfileResponseSchema = z.infer<typeof UpdateLaunchProfileResponseSchema>

export const UpdateLaunchProfileMemberResponseSchema = z.object({
  member: z
    .intersection(
      LaunchProfileMembershipSchema,
      z.any().meta({ description: 'The updated member. ' }),
    )
    .exactOptional(),
})

export type UpdateLaunchProfileMemberResponseSchema = z.infer<
  typeof UpdateLaunchProfileMemberResponseSchema
>

export const UpdateStreamingImageResponseSchema = z.object({
  streamingImage: StreamingImageSchema.exactOptional(),
})

export type UpdateStreamingImageResponseSchema = z.infer<typeof UpdateStreamingImageResponseSchema>

export const UpdateStudioResponseSchema = z.object({
  studio: z.intersection(
    StudioSchema,
    z.any().meta({ description: 'Information about a studio.' }),
  ),
})

export type UpdateStudioResponseSchema = z.infer<typeof UpdateStudioResponseSchema>

export const UpdateStudioComponentResponseSchema = z.object({
  studioComponent: z
    .intersection(
      StudioComponentSchema,
      z.any().meta({ description: 'Information about the studio component.' }),
    )
    .exactOptional(),
})

export type UpdateStudioComponentResponseSchema = z.infer<
  typeof UpdateStudioComponentResponseSchema
>

export const ClientTokenSchema = z.string().min(1).max(64)

export type ClientTokenSchema = z.infer<typeof ClientTokenSchema>

export const AcceptEulasRequestSchema = z.object({
  eulaIds: z
    .intersection(EulaIdListSchema, z.any().meta({ description: 'The EULA ID.' }))
    .exactOptional(),
})

export type AcceptEulasRequestSchema = z.infer<typeof AcceptEulasRequestSchema>

export const StreamConfigurationCreateSchema = z
  .object({
    automaticTerminationMode: z
      .intersection(
        AutomaticTerminationModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
          }),
      )
      .exactOptional(),
    clipboardMode: z.intersection(
      StreamingClipboardModeSchema,
      z
        .any()
        .meta({
          description:
            'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
        }),
    ),
    ec2InstanceTypes: z.intersection(
      StreamingInstanceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
        }),
    ),
    maxSessionLengthInMinutes: z
      .intersection(
        StreamConfigurationMaxSessionLengthInMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
          }),
      )
      .exactOptional(),
    maxStoppedSessionLengthInMinutes: z
      .intersection(
        StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
          }),
      )
      .exactOptional(),
    sessionBackup: z
      .intersection(
        StreamConfigurationSessionBackupSchema,
        z
          .any()
          .meta({
            description:
              'Configures how streaming sessions are backed up when launched from this launch profile.',
          }),
      )
      .exactOptional(),
    sessionPersistenceMode: z
      .intersection(
        SessionPersistenceModeSchema,
        z
          .any()
          .meta({
            description:
              'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
          }),
      )
      .exactOptional(),
    sessionStorage: z
      .intersection(
        StreamConfigurationSessionStorageSchema,
        z
          .any()
          .meta({
            description:
              'The upload storage for a streaming workstation that is created using this launch profile.',
          }),
      )
      .exactOptional(),
    streamingImageIds: z.intersection(
      StreamingImageIdListSchema,
      z
        .any()
        .meta({
          description:
            'The streaming images that users can select from when launching a streaming session with this launch profile.',
        }),
    ),
    volumeConfiguration: z
      .intersection(
        VolumeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for streaming workstations created using this launch profile.',
  })

export type StreamConfigurationCreateSchema = z.infer<typeof StreamConfigurationCreateSchema>

export const CreateLaunchProfileRequestSchema = z.object({
  description: z
    .intersection(LaunchProfileDescriptionSchema, z.any().meta({ description: 'The description.' }))
    .exactOptional(),
  ec2SubnetIds: z.intersection(
    EC2SubnetIdListSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
      }),
  ),
  launchProfileProtocolVersions: z.intersection(
    LaunchProfileProtocolVersionListSchema,
    z
      .any()
      .meta({
        description:
          'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
      }),
  ),
  name: z.intersection(
    LaunchProfileNameSchema,
    z.any().meta({ description: 'The name for the launch profile.' }),
  ),
  streamConfiguration: z.intersection(
    StreamConfigurationCreateSchema,
    z.any().meta({ description: 'A configuration for a streaming session.' }),
  ),
  studioComponentIds: z.intersection(
    LaunchProfileStudioComponentIdListSchema,
    z
      .any()
      .meta({
        description:
          'Unique identifiers for a collection of studio components that can be used with this launch profile.',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
    )
    .exactOptional(),
})

export type CreateLaunchProfileRequestSchema = z.infer<typeof CreateLaunchProfileRequestSchema>

export const CreateStreamingImageRequestSchema = z.object({
  description: z
    .intersection(
      StreamingImageDescriptionSchema,
      z.any().meta({ description: 'A human-readable description of the streaming image.' }),
    )
    .exactOptional(),
  ec2ImageId: z.intersection(
    EC2ImageIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of an EC2 machine image with which to create this streaming image.',
      }),
  ),
  name: z.intersection(
    StreamingImageNameSchema,
    z.any().meta({ description: 'A friendly name for a streaming image resource.' }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
    )
    .exactOptional(),
})

export type CreateStreamingImageRequestSchema = z.infer<typeof CreateStreamingImageRequestSchema>

export const CreateStreamingSessionRequestSchema = z.object({
  ec2InstanceType: z
    .intersection(
      StreamingInstanceTypeSchema,
      z.any().meta({ description: 'The EC2 Instance type used for the streaming session.' }),
    )
    .exactOptional(),
  launchProfileId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the launch profile used to control access from the streaming session.',
      }),
  ),
  ownedBy: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
        }),
    )
    .exactOptional(),
  streamingImageId: z
    .intersection(
      StreamingImageIdSchema,
      z.any().meta({ description: 'The ID of the streaming image.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
    )
    .exactOptional(),
})

export type CreateStreamingSessionRequestSchema = z.infer<
  typeof CreateStreamingSessionRequestSchema
>

export const StreamingSessionStreamExpirationInSecondsSchema = z.int().min(60).max(3600)

export type StreamingSessionStreamExpirationInSecondsSchema = z.infer<
  typeof StreamingSessionStreamExpirationInSecondsSchema
>

export const CreateStreamingSessionStreamRequestSchema = z.object({
  expirationInSeconds: z
    .intersection(
      StreamingSessionStreamExpirationInSecondsSchema,
      z.any().meta({ description: 'The expiration time in seconds.' }),
    )
    .exactOptional(),
})

export type CreateStreamingSessionStreamRequestSchema = z.infer<
  typeof CreateStreamingSessionStreamRequestSchema
>

export const CreateStudioComponentRequestSchema = z.object({
  configuration: z
    .intersection(
      StudioComponentConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration of the studio component, based on component type.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StudioComponentDescriptionSchema,
      z.any().meta({ description: 'The description.' }),
    )
    .exactOptional(),
  ec2SecurityGroupIds: z
    .intersection(
      StudioComponentSecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description: 'The EC2 security groups that control access to the studio component.',
        }),
    )
    .exactOptional(),
  initializationScripts: z
    .intersection(
      StudioComponentInitializationScriptListSchema,
      z.any().meta({ description: 'Initialization scripts for studio components.' }),
    )
    .exactOptional(),
  name: z.intersection(
    StudioComponentNameSchema,
    z.any().meta({ description: 'The name for the studio component.' }),
  ),
  runtimeRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        }),
    )
    .exactOptional(),
  scriptParameters: z
    .intersection(
      StudioComponentScriptParameterKeyValueListSchema,
      z.any().meta({ description: 'Parameters for the studio component scripts.' }),
    )
    .exactOptional(),
  secureInitializationRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        }),
    )
    .exactOptional(),
  subtype: z
    .intersection(
      StudioComponentSubtypeSchema,
      z.any().meta({ description: 'The specific subtype of a studio component.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
    )
    .exactOptional(),
  type: z.intersection(
    StudioComponentTypeSchema,
    z.any().meta({ description: 'The type of the studio component.' }),
  ),
})

export type CreateStudioComponentRequestSchema = z.infer<typeof CreateStudioComponentRequestSchema>

export const CreateStudioRequestSchema = z.object({
  adminRoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
      }),
  ),
  displayName: z.intersection(
    StudioDisplayNameSchema,
    z.any().meta({ description: 'A friendly name for the studio.' }),
  ),
  studioEncryptionConfiguration: z
    .intersection(
      StudioEncryptionConfigurationSchema,
      z.any().meta({ description: 'The studio encryption configuration.' }),
    )
    .exactOptional(),
  studioName: z.intersection(
    StudioNameSchema,
    z
      .any()
      .meta({
        description:
          'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
    )
    .exactOptional(),
  userRoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
      }),
  ),
})

export type CreateStudioRequestSchema = z.infer<typeof CreateStudioRequestSchema>

export const DeleteLaunchProfileMemberRequestSchema = z.object({})

export type DeleteLaunchProfileMemberRequestSchema = z.infer<
  typeof DeleteLaunchProfileMemberRequestSchema
>

export const DeleteLaunchProfileRequestSchema = z.object({})

export type DeleteLaunchProfileRequestSchema = z.infer<typeof DeleteLaunchProfileRequestSchema>

export const DeleteStreamingImageRequestSchema = z.object({})

export type DeleteStreamingImageRequestSchema = z.infer<typeof DeleteStreamingImageRequestSchema>

export const DeleteStreamingSessionRequestSchema = z.object({})

export type DeleteStreamingSessionRequestSchema = z.infer<
  typeof DeleteStreamingSessionRequestSchema
>

export const DeleteStudioComponentRequestSchema = z.object({})

export type DeleteStudioComponentRequestSchema = z.infer<typeof DeleteStudioComponentRequestSchema>

export const DeleteStudioMemberRequestSchema = z.object({})

export type DeleteStudioMemberRequestSchema = z.infer<typeof DeleteStudioMemberRequestSchema>

export const DeleteStudioRequestSchema = z.object({})

export type DeleteStudioRequestSchema = z.infer<typeof DeleteStudioRequestSchema>

export const GetEulaRequestSchema = z.object({})

export type GetEulaRequestSchema = z.infer<typeof GetEulaRequestSchema>

export const GetLaunchProfileDetailsRequestSchema = z.object({})

export type GetLaunchProfileDetailsRequestSchema = z.infer<
  typeof GetLaunchProfileDetailsRequestSchema
>

export const StringListSchema = z.array(StringSchema)

export type StringListSchema = z.infer<typeof StringListSchema>

export const GetLaunchProfileInitializationRequestSchema = z.object({})

export type GetLaunchProfileInitializationRequestSchema = z.infer<
  typeof GetLaunchProfileInitializationRequestSchema
>

export const GetLaunchProfileMemberRequestSchema = z.object({})

export type GetLaunchProfileMemberRequestSchema = z.infer<
  typeof GetLaunchProfileMemberRequestSchema
>

export const GetLaunchProfileRequestSchema = z.object({})

export type GetLaunchProfileRequestSchema = z.infer<typeof GetLaunchProfileRequestSchema>

export const GetStreamingImageRequestSchema = z.object({})

export type GetStreamingImageRequestSchema = z.infer<typeof GetStreamingImageRequestSchema>

export const GetStreamingSessionBackupRequestSchema = z.object({})

export type GetStreamingSessionBackupRequestSchema = z.infer<
  typeof GetStreamingSessionBackupRequestSchema
>

export const GetStreamingSessionRequestSchema = z.object({})

export type GetStreamingSessionRequestSchema = z.infer<typeof GetStreamingSessionRequestSchema>

export const GetStreamingSessionStreamRequestSchema = z.object({})

export type GetStreamingSessionStreamRequestSchema = z.infer<
  typeof GetStreamingSessionStreamRequestSchema
>

export const GetStudioComponentRequestSchema = z.object({})

export type GetStudioComponentRequestSchema = z.infer<typeof GetStudioComponentRequestSchema>

export const GetStudioMemberRequestSchema = z.object({})

export type GetStudioMemberRequestSchema = z.infer<typeof GetStudioMemberRequestSchema>

export const GetStudioRequestSchema = z.object({})

export type GetStudioRequestSchema = z.infer<typeof GetStudioRequestSchema>

export const LaunchProfileStateListSchema = z.array(LaunchProfileStateSchema)

export type LaunchProfileStateListSchema = z.infer<typeof LaunchProfileStateListSchema>

export const ListEulaAcceptancesRequestSchema = z.object({})

export type ListEulaAcceptancesRequestSchema = z.infer<typeof ListEulaAcceptancesRequestSchema>

export const ListEulasRequestSchema = z.object({})

export type ListEulasRequestSchema = z.infer<typeof ListEulasRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListLaunchProfileMembersRequestSchema = z.object({})

export type ListLaunchProfileMembersRequestSchema = z.infer<
  typeof ListLaunchProfileMembersRequestSchema
>

export const ListLaunchProfilesRequestSchema = z.object({})

export type ListLaunchProfilesRequestSchema = z.infer<typeof ListLaunchProfilesRequestSchema>

export const ListStreamingImagesRequestSchema = z.object({})

export type ListStreamingImagesRequestSchema = z.infer<typeof ListStreamingImagesRequestSchema>

export const ListStreamingSessionBackupsRequestSchema = z.object({})

export type ListStreamingSessionBackupsRequestSchema = z.infer<
  typeof ListStreamingSessionBackupsRequestSchema
>

export const ListStreamingSessionsRequestSchema = z.object({})

export type ListStreamingSessionsRequestSchema = z.infer<typeof ListStreamingSessionsRequestSchema>

export const StudioComponentStateListSchema = z.array(StudioComponentStateSchema)

export type StudioComponentStateListSchema = z.infer<typeof StudioComponentStateListSchema>

export const StudioComponentTypeListSchema = z.array(StudioComponentTypeSchema)

export type StudioComponentTypeListSchema = z.infer<typeof StudioComponentTypeListSchema>

export const ListStudioComponentsRequestSchema = z.object({})

export type ListStudioComponentsRequestSchema = z.infer<typeof ListStudioComponentsRequestSchema>

export const ListStudioMembersRequestSchema = z.object({})

export type ListStudioMembersRequestSchema = z.infer<typeof ListStudioMembersRequestSchema>

export const ListStudiosRequestSchema = z.object({})

export type ListStudiosRequestSchema = z.infer<typeof ListStudiosRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const NewLaunchProfileMemberListSchema = z.array(NewLaunchProfileMemberSchema).min(1).max(20)

export type NewLaunchProfileMemberListSchema = z.infer<typeof NewLaunchProfileMemberListSchema>

export const NewStudioMemberListSchema = z.array(NewStudioMemberSchema).min(1).max(20)

export type NewStudioMemberListSchema = z.infer<typeof NewStudioMemberListSchema>

export const PutLaunchProfileMembersRequestSchema = z.object({
  identityStoreId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The ID of the identity store.' }),
  ),
  members: z.intersection(
    NewLaunchProfileMemberListSchema,
    z.any().meta({ description: 'A list of members.' }),
  ),
})

export type PutLaunchProfileMembersRequestSchema = z.infer<
  typeof PutLaunchProfileMembersRequestSchema
>

export const PutStudioMembersRequestSchema = z.object({
  identityStoreId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The ID of the identity store.' }),
  ),
  members: z.intersection(
    NewStudioMemberListSchema,
    z.any().meta({ description: 'A list of members.' }),
  ),
})

export type PutStudioMembersRequestSchema = z.infer<typeof PutStudioMembersRequestSchema>

export const StartStreamingSessionRequestSchema = z.object({
  backupId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the backup.' }))
    .exactOptional(),
})

export type StartStreamingSessionRequestSchema = z.infer<typeof StartStreamingSessionRequestSchema>

export const StartStudioSSOConfigurationRepairRequestSchema = z.object({})

export type StartStudioSSOConfigurationRepairRequestSchema = z.infer<
  typeof StartStudioSSOConfigurationRepairRequestSchema
>

export const StopStreamingSessionRequestSchema = z.object({
  volumeRetentionMode: z
    .intersection(
      VolumeRetentionModeSchema,
      z
        .any()
        .meta({
          description:
            'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
        }),
    )
    .exactOptional(),
})

export type StopStreamingSessionRequestSchema = z.infer<typeof StopStreamingSessionRequestSchema>

export const TagResourceRequestSchema = z.object({
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
    )
    .exactOptional(),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateLaunchProfileMemberRequestSchema = z.object({
  persona: z.intersection(
    LaunchProfilePersonaSchema,
    z.any().meta({ description: 'The persona.' }),
  ),
})

export type UpdateLaunchProfileMemberRequestSchema = z.infer<
  typeof UpdateLaunchProfileMemberRequestSchema
>

export const UpdateLaunchProfileRequestSchema = z.object({
  description: z
    .intersection(LaunchProfileDescriptionSchema, z.any().meta({ description: 'The description.' }))
    .exactOptional(),
  launchProfileProtocolVersions: z
    .intersection(
      LaunchProfileProtocolVersionListSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      LaunchProfileNameSchema,
      z.any().meta({ description: 'The name for the launch profile.' }),
    )
    .exactOptional(),
  streamConfiguration: z
    .intersection(
      StreamConfigurationCreateSchema,
      z.any().meta({ description: 'A configuration for a streaming session.' }),
    )
    .exactOptional(),
  studioComponentIds: z
    .intersection(
      LaunchProfileStudioComponentIdListSchema,
      z
        .any()
        .meta({
          description:
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        }),
    )
    .exactOptional(),
})

export type UpdateLaunchProfileRequestSchema = z.infer<typeof UpdateLaunchProfileRequestSchema>

export const UpdateStreamingImageRequestSchema = z.object({
  description: z
    .intersection(
      StreamingImageDescriptionSchema,
      z.any().meta({ description: 'The description.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      StreamingImageNameSchema,
      z.any().meta({ description: 'The name for the streaming image.' }),
    )
    .exactOptional(),
})

export type UpdateStreamingImageRequestSchema = z.infer<typeof UpdateStreamingImageRequestSchema>

export const UpdateStudioComponentRequestSchema = z.object({
  configuration: z
    .intersection(
      StudioComponentConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration of the studio component, based on component type.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StudioComponentDescriptionSchema,
      z.any().meta({ description: 'The description.' }),
    )
    .exactOptional(),
  ec2SecurityGroupIds: z
    .intersection(
      StudioComponentSecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description: 'The EC2 security groups that control access to the studio component.',
        }),
    )
    .exactOptional(),
  initializationScripts: z
    .intersection(
      StudioComponentInitializationScriptListSchema,
      z.any().meta({ description: 'Initialization scripts for studio components.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      StudioComponentNameSchema,
      z.any().meta({ description: 'The name for the studio component.' }),
    )
    .exactOptional(),
  runtimeRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        }),
    )
    .exactOptional(),
  scriptParameters: z
    .intersection(
      StudioComponentScriptParameterKeyValueListSchema,
      z.any().meta({ description: 'Parameters for the studio component scripts.' }),
    )
    .exactOptional(),
  secureInitializationRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        }),
    )
    .exactOptional(),
  subtype: z
    .intersection(
      StudioComponentSubtypeSchema,
      z.any().meta({ description: 'The specific subtype of a studio component.' }),
    )
    .exactOptional(),
  type: z
    .intersection(
      StudioComponentTypeSchema,
      z.any().meta({ description: 'The type of the studio component.' }),
    )
    .exactOptional(),
})

export type UpdateStudioComponentRequestSchema = z.infer<typeof UpdateStudioComponentRequestSchema>

export const UpdateStudioRequestSchema = z.object({
  adminRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
        }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      StudioDisplayNameSchema,
      z.any().meta({ description: 'A friendly name for the studio.' }),
    )
    .exactOptional(),
  userRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
        }),
    )
    .exactOptional(),
})

export type UpdateStudioRequestSchema = z.infer<typeof UpdateStudioRequestSchema>
