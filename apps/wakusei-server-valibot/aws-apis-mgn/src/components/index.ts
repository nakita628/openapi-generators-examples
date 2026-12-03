import * as v from 'valibot'

export const ApplicationHealthStatusSchema = v.picklist(['HEALTHY', 'LAGGING', 'ERROR'])

export type ApplicationHealthStatusSchema = v.InferOutput<typeof ApplicationHealthStatusSchema>

export const ISO8601DatetimeStringSchema = v.pipe(
  v.string(),
  v.regex(
    /^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\.[0-9]+)?Z$/,
  ),
  v.minCodePoints(19),
  v.maxCodePoints(32),
)

export type ISO8601DatetimeStringSchema = v.InferOutput<typeof ISO8601DatetimeStringSchema>

export const ApplicationProgressStatusSchema = v.picklist([
  'NOT_STARTED',
  'IN_PROGRESS',
  'COMPLETED',
])

export type ApplicationProgressStatusSchema = v.InferOutput<typeof ApplicationProgressStatusSchema>

export const PositiveIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type PositiveIntegerSchema = v.InferOutput<typeof PositiveIntegerSchema>

export const ApplicationAggregatedStatusSchema = v.pipe(
  v.partial(
    v.object({
      healthStatus: v.intersect([
        ApplicationHealthStatusSchema,
        v.pipe(v.any(), v.description('Application aggregated status health status.')),
      ]),
      lastUpdateDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Application aggregated status last update dateTime.')),
      ]),
      progressStatus: v.intersect([
        ApplicationProgressStatusSchema,
        v.pipe(v.any(), v.description('Application aggregated status progress status.')),
      ]),
      totalSourceServers: v.intersect([
        PositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Application aggregated status total source servers amount.'),
        ),
      ]),
    }),
  ),
  v.description('Application aggregated status.'),
)

export type ApplicationAggregatedStatusSchema = v.InferOutput<
  typeof ApplicationAggregatedStatusSchema
>

export const ApplicationIDSchema = v.pipe(
  v.string(),
  v.regex(/^app-[0-9a-zA-Z]{17}$/),
  v.codePoints(21),
)

export type ApplicationIDSchema = v.InferOutput<typeof ApplicationIDSchema>

export const ARNSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type ARNSchema = v.InferOutput<typeof ARNSchema>

export const ApplicationDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^[^\x00]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(600),
)

export type ApplicationDescriptionSchema = v.InferOutput<typeof ApplicationDescriptionSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const ApplicationNameSchema = v.pipe(
  v.string(),
  v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ApplicationNameSchema = v.InferOutput<typeof ApplicationNameSchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagsMapSchema = v.record(v.string(), TagValueSchema)

export type TagsMapSchema = v.InferOutput<typeof TagsMapSchema>

export const WaveIDSchema = v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22))

export type WaveIDSchema = v.InferOutput<typeof WaveIDSchema>

export const ApplicationSchema = v.partial(
  v.object({
    applicationAggregatedStatus: v.intersect([
      ApplicationAggregatedStatusSchema,
      v.pipe(v.any(), v.description('Application aggregated status.')),
    ]),
    applicationID: v.intersect([
      ApplicationIDSchema,
      v.pipe(v.any(), v.description('Application ID.')),
    ]),
    arn: v.intersect([ARNSchema, v.pipe(v.any(), v.description('Application ARN.'))]),
    creationDateTime: v.intersect([
      ISO8601DatetimeStringSchema,
      v.pipe(v.any(), v.description('Application creation dateTime.')),
    ]),
    description: v.intersect([
      ApplicationDescriptionSchema,
      v.pipe(v.any(), v.description('Application description.')),
    ]),
    isArchived: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Application archival status.')),
    ]),
    lastModifiedDateTime: v.intersect([
      ISO8601DatetimeStringSchema,
      v.pipe(v.any(), v.description('Application last modified dateTime.')),
    ]),
    name: v.intersect([ApplicationNameSchema, v.pipe(v.any(), v.description('Application name.'))]),
    tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Application tags.'))]),
    waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Application wave ID.'))]),
  }),
)

export type ApplicationSchema = v.InferOutput<typeof ApplicationSchema>

export const UninitializedAccountExceptionSchema = v.any()

export type UninitializedAccountExceptionSchema = v.InferOutput<
  typeof UninitializedAccountExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const WaveDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^[^\x00]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(600),
)

export type WaveDescriptionSchema = v.InferOutput<typeof WaveDescriptionSchema>

export const WaveNameSchema = v.pipe(
  v.string(),
  v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type WaveNameSchema = v.InferOutput<typeof WaveNameSchema>

export const WaveHealthStatusSchema = v.picklist(['HEALTHY', 'LAGGING', 'ERROR'])

export type WaveHealthStatusSchema = v.InferOutput<typeof WaveHealthStatusSchema>

export const WaveProgressStatusSchema = v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'])

export type WaveProgressStatusSchema = v.InferOutput<typeof WaveProgressStatusSchema>

export const WaveAggregatedStatusSchema = v.pipe(
  v.partial(
    v.object({
      healthStatus: v.intersect([
        WaveHealthStatusSchema,
        v.pipe(v.any(), v.description('Wave aggregated status health status.')),
      ]),
      lastUpdateDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Wave aggregated status last update dateTime.')),
      ]),
      progressStatus: v.intersect([
        WaveProgressStatusSchema,
        v.pipe(v.any(), v.description('Wave aggregated status progress status.')),
      ]),
      replicationStartedDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'DateTime marking when the first source server in the wave started replication.',
          ),
        ),
      ]),
      totalApplications: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Wave aggregated status total applications amount.')),
      ]),
    }),
  ),
  v.description('Wave aggregated status.'),
)

export type WaveAggregatedStatusSchema = v.InferOutput<typeof WaveAggregatedStatusSchema>

export const WaveSchema = v.partial(
  v.object({
    arn: v.intersect([ARNSchema, v.pipe(v.any(), v.description('Wave ARN.'))]),
    creationDateTime: v.intersect([
      ISO8601DatetimeStringSchema,
      v.pipe(v.any(), v.description('Wave creation dateTime.')),
    ]),
    description: v.intersect([
      WaveDescriptionSchema,
      v.pipe(v.any(), v.description('Wave description.')),
    ]),
    isArchived: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Wave archival status.')),
    ]),
    lastModifiedDateTime: v.intersect([
      ISO8601DatetimeStringSchema,
      v.pipe(v.any(), v.description('Wave last modified dateTime.')),
    ]),
    name: v.intersect([WaveNameSchema, v.pipe(v.any(), v.description('Wave name.'))]),
    tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Wave tags.'))]),
    waveAggregatedStatus: v.intersect([
      WaveAggregatedStatusSchema,
      v.pipe(v.any(), v.description('Wave aggregated status.')),
    ]),
    waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
  }),
)

export type WaveSchema = v.InferOutput<typeof WaveSchema>

export const AssociateApplicationsResponseSchema = v.partial(v.object({}))

export type AssociateApplicationsResponseSchema = v.InferOutput<
  typeof AssociateApplicationsResponseSchema
>

export const AssociateSourceServersResponseSchema = v.partial(v.object({}))

export type AssociateSourceServersResponseSchema = v.InferOutput<
  typeof AssociateSourceServersResponseSchema
>

export const SourceServerIDSchema = v.pipe(
  v.string(),
  v.regex(/^s-[0-9a-zA-Z]{17}$/),
  v.codePoints(19),
)

export type SourceServerIDSchema = v.InferOutput<typeof SourceServerIDSchema>

export const DataReplicationErrorStringSchema = v.picklist([
  'AGENT_NOT_SEEN',
  'SNAPSHOTS_FAILURE',
  'NOT_CONVERGING',
  'UNSTABLE_NETWORK',
  'FAILED_TO_CREATE_SECURITY_GROUP',
  'FAILED_TO_LAUNCH_REPLICATION_SERVER',
  'FAILED_TO_BOOT_REPLICATION_SERVER',
  'FAILED_TO_AUTHENTICATE_WITH_SERVICE',
  'FAILED_TO_DOWNLOAD_REPLICATION_SOFTWARE',
  'FAILED_TO_CREATE_STAGING_DISKS',
  'FAILED_TO_ATTACH_STAGING_DISKS',
  'FAILED_TO_PAIR_REPLICATION_SERVER_WITH_AGENT',
  'FAILED_TO_CONNECT_AGENT_TO_REPLICATION_SERVER',
  'FAILED_TO_START_DATA_TRANSFER',
  'UNSUPPORTED_VM_CONFIGURATION',
  'LAST_SNAPSHOT_JOB_FAILED',
])

export type DataReplicationErrorStringSchema = v.InferOutput<
  typeof DataReplicationErrorStringSchema
>

export const LargeBoundedStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(65536),
)

export type LargeBoundedStringSchema = v.InferOutput<typeof LargeBoundedStringSchema>

export const DataReplicationErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: v.intersect([
        DataReplicationErrorStringSchema,
        v.pipe(v.any(), v.description('Error in data replication.')),
      ]),
      rawError: v.intersect([
        LargeBoundedStringSchema,
        v.pipe(v.any(), v.description('Error in data replication.')),
      ]),
    }),
  ),
  v.description('Error in data replication.'),
)

export type DataReplicationErrorSchema = v.InferOutput<typeof DataReplicationErrorSchema>

export const DataReplicationInitiationStepNameSchema = v.picklist([
  'WAIT',
  'CREATE_SECURITY_GROUP',
  'LAUNCH_REPLICATION_SERVER',
  'BOOT_REPLICATION_SERVER',
  'AUTHENTICATE_WITH_SERVICE',
  'DOWNLOAD_REPLICATION_SOFTWARE',
  'CREATE_STAGING_DISKS',
  'ATTACH_STAGING_DISKS',
  'PAIR_REPLICATION_SERVER_WITH_AGENT',
  'CONNECT_AGENT_TO_REPLICATION_SERVER',
  'START_DATA_TRANSFER',
])

export type DataReplicationInitiationStepNameSchema = v.InferOutput<
  typeof DataReplicationInitiationStepNameSchema
>

export const DataReplicationInitiationStepStatusSchema = v.picklist([
  'NOT_STARTED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'SKIPPED',
])

export type DataReplicationInitiationStepStatusSchema = v.InferOutput<
  typeof DataReplicationInitiationStepStatusSchema
>

export const DataReplicationInitiationStepSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        DataReplicationInitiationStepNameSchema,
        v.pipe(v.any(), v.description('Request to query data initiation step name.')),
      ]),
      status: v.intersect([
        DataReplicationInitiationStepStatusSchema,
        v.pipe(v.any(), v.description('Request to query data initiation status.')),
      ]),
    }),
  ),
  v.description('Data replication initiation step.'),
)

export type DataReplicationInitiationStepSchema = v.InferOutput<
  typeof DataReplicationInitiationStepSchema
>

export const DataReplicationInitiationStepsSchema = v.array(DataReplicationInitiationStepSchema)

export type DataReplicationInitiationStepsSchema = v.InferOutput<
  typeof DataReplicationInitiationStepsSchema
>

export const DataReplicationInitiationSchema = v.pipe(
  v.partial(
    v.object({
      nextAttemptDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Request to query next data initiation date and time.')),
      ]),
      startDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Request to query data initiation start date and time.')),
      ]),
      steps: v.intersect([
        DataReplicationInitiationStepsSchema,
        v.pipe(v.any(), v.description('Request to query data initiation steps.')),
      ]),
    }),
  ),
  v.description('Data replication initiation.'),
)

export type DataReplicationInitiationSchema = v.InferOutput<typeof DataReplicationInitiationSchema>

export const DataReplicationStateSchema = v.picklist([
  'STOPPED',
  'INITIATING',
  'INITIAL_SYNC',
  'BACKLOG',
  'CREATING_SNAPSHOT',
  'CONTINUOUS',
  'PAUSED',
  'RESCAN',
  'STALLED',
  'DISCONNECTED',
  'PENDING_SNAPSHOT_SHIPPING',
  'SHIPPING_SNAPSHOT',
])

export type DataReplicationStateSchema = v.InferOutput<typeof DataReplicationStateSchema>

export const ISO8601DurationStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ISO8601DurationStringSchema = v.InferOutput<typeof ISO8601DurationStringSchema>

export const BoundedStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type BoundedStringSchema = v.InferOutput<typeof BoundedStringSchema>

export const DataReplicationInfoReplicatedDiskSchema = v.pipe(
  v.partial(
    v.object({
      backloggedStorageBytes: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Request to query data replication backlog size in bytes.')),
      ]),
      deviceName: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Request to query device name.')),
      ]),
      replicatedStorageBytes: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Request to query amount of data replicated in bytes.')),
      ]),
      rescannedStorageBytes: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Request to query amount of data rescanned in bytes.')),
      ]),
      totalStorageBytes: v.intersect([
        PositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Request to query total amount of data replicated in bytes.'),
        ),
      ]),
    }),
  ),
  v.description('Request to query disks replicated.'),
)

export type DataReplicationInfoReplicatedDiskSchema = v.InferOutput<
  typeof DataReplicationInfoReplicatedDiskSchema
>

export const DataReplicationInfoReplicatedDisksSchema = v.pipe(
  v.array(DataReplicationInfoReplicatedDiskSchema),
  v.minLength(0),
  v.maxLength(60),
)

export type DataReplicationInfoReplicatedDisksSchema = v.InferOutput<
  typeof DataReplicationInfoReplicatedDisksSchema
>

export const DataReplicationInfoSchema = v.pipe(
  v.partial(
    v.object({
      dataReplicationError: v.intersect([
        DataReplicationErrorSchema,
        v.pipe(v.any(), v.description('Error in obtaining data replication info.')),
      ]),
      dataReplicationInitiation: v.intersect([
        DataReplicationInitiationSchema,
        v.pipe(
          v.any(),
          v.description('Request to query whether data replication has been initiated.'),
        ),
      ]),
      dataReplicationState: v.intersect([
        DataReplicationStateSchema,
        v.pipe(v.any(), v.description('Request to query the data replication state.')),
      ]),
      etaDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(
          v.any(),
          v.description('Request to query the time when data replication will be complete.'),
        ),
      ]),
      lagDuration: v.intersect([
        ISO8601DurationStringSchema,
        v.pipe(v.any(), v.description('Request to query data replication lag duration.')),
      ]),
      lastSnapshotDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Request to query data replication last snapshot time.')),
      ]),
      replicatedDisks: v.intersect([
        DataReplicationInfoReplicatedDisksSchema,
        v.pipe(v.any(), v.description('Request to query disks replicated.')),
      ]),
    }),
  ),
  v.description('Request data replication info.'),
)

export type DataReplicationInfoSchema = v.InferOutput<typeof DataReplicationInfoSchema>

export const EC2InstanceIDSchema = v.pipe(
  v.string(),
  v.regex(/^i-[0-9a-fA-F]{8,}$/),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type EC2InstanceIDSchema = v.InferOutput<typeof EC2InstanceIDSchema>

export const FirstBootSchema = v.picklist(['WAITING', 'SUCCEEDED', 'UNKNOWN', 'STOPPED'])

export type FirstBootSchema = v.InferOutput<typeof FirstBootSchema>

export const JobIDSchema = v.pipe(v.string(), v.regex(/^mgnjob-[0-9a-zA-Z]{17}$/), v.codePoints(24))

export type JobIDSchema = v.InferOutput<typeof JobIDSchema>

export const LaunchedInstanceSchema = v.pipe(
  v.partial(
    v.object({
      ec2InstanceID: v.intersect([
        EC2InstanceIDSchema,
        v.pipe(v.any(), v.description('Launched instance EC2 ID.')),
      ]),
      firstBoot: v.intersect([
        FirstBootSchema,
        v.pipe(v.any(), v.description('Launched instance first boot.')),
      ]),
      jobID: v.intersect([
        JobIDSchema,
        v.pipe(v.any(), v.description('Launched instance Job ID.')),
      ]),
    }),
  ),
  v.description('Launched instance.'),
)

export type LaunchedInstanceSchema = v.InferOutput<typeof LaunchedInstanceSchema>

export const LifeCycleLastCutoverFinalizedSchema = v.pipe(
  v.partial(
    v.object({
      apiCallDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Lifecycle Cutover finalized date and time.')),
      ]),
    }),
  ),
  v.description('Lifecycle Cutover finalized'),
)

export type LifeCycleLastCutoverFinalizedSchema = v.InferOutput<
  typeof LifeCycleLastCutoverFinalizedSchema
>

export const LifeCycleLastCutoverInitiatedSchema = v.pipe(
  v.partial(
    v.object({
      apiCallDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      jobID: v.intersect([
        JobIDSchema,
        v.pipe(v.any(), v.description('Lifecycle last Cutover initiated by Job ID.')),
      ]),
    }),
  ),
  v.description('Lifecycle last Cutover initiated.'),
)

export type LifeCycleLastCutoverInitiatedSchema = v.InferOutput<
  typeof LifeCycleLastCutoverInitiatedSchema
>

export const LifeCycleLastCutoverRevertedSchema = v.pipe(
  v.partial(
    v.object({
      apiCallDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Lifecycle last Cutover reverted API call date time.')),
      ]),
    }),
  ),
  v.description('Lifecycle last Cutover reverted.'),
)

export type LifeCycleLastCutoverRevertedSchema = v.InferOutput<
  typeof LifeCycleLastCutoverRevertedSchema
>

export const LifeCycleLastCutoverSchema = v.pipe(
  v.partial(
    v.object({
      finalized: v.intersect([
        LifeCycleLastCutoverFinalizedSchema,
        v.pipe(v.any(), v.description('Lifecycle Cutover finalized date and time.')),
      ]),
      initiated: v.intersect([
        LifeCycleLastCutoverInitiatedSchema,
        v.pipe(v.any(), v.description('Lifecycle last Cutover initiated.')),
      ]),
      reverted: v.intersect([
        LifeCycleLastCutoverRevertedSchema,
        v.pipe(v.any(), v.description('Lifecycle last Cutover reverted.')),
      ]),
    }),
  ),
  v.description('Lifecycle last Cutover .'),
)

export type LifeCycleLastCutoverSchema = v.InferOutput<typeof LifeCycleLastCutoverSchema>

export const LifeCycleLastTestFinalizedSchema = v.pipe(
  v.partial(
    v.object({
      apiCallDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Lifecycle Test failed API call date and time.')),
      ]),
    }),
  ),
  v.description('Lifecycle last Test finalized.'),
)

export type LifeCycleLastTestFinalizedSchema = v.InferOutput<
  typeof LifeCycleLastTestFinalizedSchema
>

export const LifeCycleLastTestInitiatedSchema = v.pipe(
  v.partial(
    v.object({
      apiCallDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Lifecycle last Test initiated API call date and time.')),
      ]),
      jobID: v.intersect([
        JobIDSchema,
        v.pipe(v.any(), v.description('Lifecycle last Test initiated Job ID.')),
      ]),
    }),
  ),
  v.description('Lifecycle last Test initiated.'),
)

export type LifeCycleLastTestInitiatedSchema = v.InferOutput<
  typeof LifeCycleLastTestInitiatedSchema
>

export const LifeCycleLastTestRevertedSchema = v.pipe(
  v.partial(
    v.object({
      apiCallDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Lifecycle last Test reverted API call date and time.')),
      ]),
    }),
  ),
  v.description('Lifecycle last Test reverted.'),
)

export type LifeCycleLastTestRevertedSchema = v.InferOutput<typeof LifeCycleLastTestRevertedSchema>

export const LifeCycleLastTestSchema = v.pipe(
  v.partial(
    v.object({
      finalized: v.intersect([
        LifeCycleLastTestFinalizedSchema,
        v.pipe(v.any(), v.description('Lifecycle last Test finalized.')),
      ]),
      initiated: v.intersect([
        LifeCycleLastTestInitiatedSchema,
        v.pipe(v.any(), v.description('Lifecycle last Test initiated.')),
      ]),
      reverted: v.intersect([
        LifeCycleLastTestRevertedSchema,
        v.pipe(v.any(), v.description('Lifecycle last Test reverted.')),
      ]),
    }),
  ),
  v.description('Lifecycle last Test.'),
)

export type LifeCycleLastTestSchema = v.InferOutput<typeof LifeCycleLastTestSchema>

export const LifeCycleStateSchema = v.picklist([
  'STOPPED',
  'NOT_READY',
  'READY_FOR_TEST',
  'TESTING',
  'READY_FOR_CUTOVER',
  'CUTTING_OVER',
  'CUTOVER',
  'DISCONNECTED',
  'DISCOVERED',
  'PENDING_INSTALLATION',
])

export type LifeCycleStateSchema = v.InferOutput<typeof LifeCycleStateSchema>

export const LifeCycleSchema = v.pipe(
  v.partial(
    v.object({
      addedToServiceDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Lifecycle added to service data and time.')),
      ]),
      elapsedReplicationDuration: v.intersect([
        ISO8601DurationStringSchema,
        v.pipe(v.any(), v.description('Lifecycle elapsed time and duration.')),
      ]),
      firstByteDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Lifecycle replication initiation date and time.')),
      ]),
      lastCutover: v.intersect([
        LifeCycleLastCutoverSchema,
        v.pipe(v.any(), v.description('Lifecycle last Cutover.')),
      ]),
      lastSeenByServiceDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Lifecycle last seen date and time.')),
      ]),
      lastTest: v.intersect([
        LifeCycleLastTestSchema,
        v.pipe(v.any(), v.description('Lifecycle last Test.')),
      ]),
      state: v.intersect([
        LifeCycleStateSchema,
        v.pipe(v.any(), v.description('Lifecycle state.')),
      ]),
    }),
  ),
  v.description('Lifecycle.'),
)

export type LifeCycleSchema = v.InferOutput<typeof LifeCycleSchema>

export const ReplicationTypeSchema = v.picklist(['AGENT_BASED', 'SNAPSHOT_SHIPPING'])

export type ReplicationTypeSchema = v.InferOutput<typeof ReplicationTypeSchema>

export const CPUSchema = v.pipe(
  v.partial(
    v.object({
      cores: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('The number of CPU cores on the source server.')),
      ]),
      modelName: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description("The source server's CPU model name.")),
      ]),
    }),
  ),
  v.description('Source server CPU information.'),
)

export type CPUSchema = v.InferOutput<typeof CPUSchema>

export const CpusSchema = v.pipe(v.array(CPUSchema), v.minLength(0), v.maxLength(256))

export type CpusSchema = v.InferOutput<typeof CpusSchema>

export const DiskSchema = v.pipe(
  v.partial(
    v.object({
      bytes: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('The amount of storage on the disk in bytes.')),
      ]),
      deviceName: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('The disk or device name.')),
      ]),
    }),
  ),
  v.description('The disk identifier.'),
)

export type DiskSchema = v.InferOutput<typeof DiskSchema>

export const DisksSchema = v.pipe(v.array(DiskSchema), v.minLength(0), v.maxLength(1000))

export type DisksSchema = v.InferOutput<typeof DisksSchema>

export const IdentificationHintsSchema = v.pipe(
  v.partial(
    v.object({
      awsInstanceID: v.intersect([
        EC2InstanceIDSchema,
        v.pipe(v.any(), v.description('AWS Instance ID identification hint.')),
      ]),
      fqdn: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('FQDN address identification hint.')),
      ]),
      hostname: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Hostname identification hint.')),
      ]),
      vmPath: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('vCenter VM path identification hint.')),
      ]),
      vmWareUuid: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('vmWare UUID identification hint.')),
      ]),
    }),
  ),
  v.description('Identification hints.'),
)

export type IdentificationHintsSchema = v.InferOutput<typeof IdentificationHintsSchema>

export const IPsListSchema = v.array(BoundedStringSchema)

export type IPsListSchema = v.InferOutput<typeof IPsListSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      ips: v.intersect([IPsListSchema, v.pipe(v.any(), v.description('Network interface IPs.'))]),
      isPrimary: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Network interface primary IP.')),
      ]),
      macAddress: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Network interface Mac address.')),
      ]),
    }),
  ),
  v.description('Network interface.'),
)

export type NetworkInterfaceSchema = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = v.pipe(
  v.array(NetworkInterfaceSchema),
  v.minLength(0),
  v.maxLength(32),
)

export type NetworkInterfacesSchema = v.InferOutput<typeof NetworkInterfacesSchema>

export const OSSchema = v.pipe(
  v.partial(
    v.object({
      fullString: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('OS full string.')),
      ]),
    }),
  ),
  v.description('Operating System.'),
)

export type OSSchema = v.InferOutput<typeof OSSchema>

export const EC2InstanceTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))

export type EC2InstanceTypeSchema = v.InferOutput<typeof EC2InstanceTypeSchema>

export const SourcePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      cpus: v.intersect([CpusSchema, v.pipe(v.any(), v.description('Source Server CPUs.'))]),
      disks: v.intersect([DisksSchema, v.pipe(v.any(), v.description('Source Server disks.'))]),
      identificationHints: v.intersect([
        IdentificationHintsSchema,
        v.pipe(v.any(), v.description('Source server identification hints.')),
      ]),
      lastUpdatedDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Source server last update date and time.')),
      ]),
      networkInterfaces: v.intersect([
        NetworkInterfacesSchema,
        v.pipe(v.any(), v.description('Source server network interfaces.')),
      ]),
      os: v.intersect([OSSchema, v.pipe(v.any(), v.description('Source server OS.'))]),
      ramBytes: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Source server RAM in bytes.')),
      ]),
      recommendedInstanceType: v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(v.any(), v.description('Source server recommended instance type.')),
      ]),
    }),
  ),
  v.description('Source server properties.'),
)

export type SourcePropertiesSchema = v.InferOutput<typeof SourcePropertiesSchema>

export const VcenterClientIDSchema = v.pipe(
  v.string(),
  v.regex(/^vcc-[0-9a-zA-Z]{17}$/),
  v.codePoints(21),
)

export type VcenterClientIDSchema = v.InferOutput<typeof VcenterClientIDSchema>

export const SourceServerSchema = v.partial(
  v.object({
    applicationID: v.intersect([
      ApplicationIDSchema,
      v.pipe(v.any(), v.description('Source server application ID.')),
    ]),
    arn: v.intersect([ARNSchema, v.pipe(v.any(), v.description('Source server ARN.'))]),
    dataReplicationInfo: v.intersect([
      DataReplicationInfoSchema,
      v.pipe(v.any(), v.description('Source server data replication info.')),
    ]),
    fqdnForActionFramework: v.intersect([
      BoundedStringSchema,
      v.pipe(v.any(), v.description('Source server fqdn for action framework.')),
    ]),
    isArchived: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Source server archived status.')),
    ]),
    launchedInstance: v.intersect([
      LaunchedInstanceSchema,
      v.pipe(v.any(), v.description('Source server launched instance.')),
    ]),
    lifeCycle: v.intersect([
      LifeCycleSchema,
      v.pipe(v.any(), v.description('Source server lifecycle state.')),
    ]),
    replicationType: v.intersect([
      ReplicationTypeSchema,
      v.pipe(v.any(), v.description('Source server replication type.')),
    ]),
    sourceProperties: v.intersect([
      SourcePropertiesSchema,
      v.pipe(v.any(), v.description('Source server properties.')),
    ]),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Source server ID.')),
    ]),
    tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Source server Tags.'))]),
    userProvidedID: v.intersect([
      BoundedStringSchema,
      v.pipe(v.any(), v.description('Source server user provided ID.')),
    ]),
    vcenterClientID: v.intersect([
      VcenterClientIDSchema,
      v.pipe(v.any(), v.description('Source server vCenter client id.')),
    ]),
  }),
)

export type SourceServerSchema = v.InferOutput<typeof SourceServerSchema>

export const ChangeServerLifeCycleStateSourceServerLifecycleStateSchema = v.picklist([
  'READY_FOR_TEST',
  'READY_FOR_CUTOVER',
  'CUTOVER',
])

export type ChangeServerLifeCycleStateSourceServerLifecycleStateSchema = v.InferOutput<
  typeof ChangeServerLifeCycleStateSourceServerLifecycleStateSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const BootModeSchema = v.picklist(['LEGACY_BIOS', 'UEFI'])

export type BootModeSchema = v.InferOutput<typeof BootModeSchema>

export const EC2LaunchConfigurationTemplateIDSchema = v.pipe(
  v.string(),
  v.regex(/^lt-[0-9a-z]{17}$/),
  v.codePoints(20),
)

export type EC2LaunchConfigurationTemplateIDSchema = v.InferOutput<
  typeof EC2LaunchConfigurationTemplateIDSchema
>

export const VolumeTypeSchema = v.picklist(['io1', 'io2', 'gp3', 'gp2', 'st1', 'sc1', 'standard'])

export type VolumeTypeSchema = v.InferOutput<typeof VolumeTypeSchema>

export const LaunchTemplateDiskConfSchema = v.pipe(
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
)

export type LaunchTemplateDiskConfSchema = v.InferOutput<typeof LaunchTemplateDiskConfSchema>

export const LaunchConfigurationTemplateIDSchema = v.pipe(
  v.string(),
  v.regex(/^lct-[0-9a-zA-Z]{17}$/),
  v.codePoints(21),
)

export type LaunchConfigurationTemplateIDSchema = v.InferOutput<
  typeof LaunchConfigurationTemplateIDSchema
>

export const LaunchDispositionSchema = v.picklist(['STOPPED', 'STARTED'])

export type LaunchDispositionSchema = v.InferOutput<typeof LaunchDispositionSchema>

export const LicensingSchema = v.pipe(
  v.partial(
    v.object({
      osByol: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Configure BYOL OS licensing.')),
      ]),
    }),
  ),
  v.description('Configure Licensing.'),
)

export type LicensingSchema = v.InferOutput<typeof LicensingSchema>

export const CloudWatchLogGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/^[\.\-_\/#A-Za-z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type CloudWatchLogGroupNameSchema = v.InferOutput<typeof CloudWatchLogGroupNameSchema>

export const PostLaunchActionsDeploymentTypeSchema = v.picklist([
  'TEST_AND_CUTOVER',
  'CUTOVER_ONLY',
  'TEST_ONLY',
])

export type PostLaunchActionsDeploymentTypeSchema = v.InferOutput<
  typeof PostLaunchActionsDeploymentTypeSchema
>

export const S3LogBucketNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type S3LogBucketNameSchema = v.InferOutput<typeof S3LogBucketNameSchema>

export const JmesPathStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_\[\]]+)*$/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type JmesPathStringSchema = v.InferOutput<typeof JmesPathStringSchema>

export const SsmExternalParameterSchema = v.pipe(
  v.partial(
    v.object({
      dynamicPath: v.intersect([
        JmesPathStringSchema,
        v.pipe(
          v.any(),
          v.description('AWS Systems Manager Document external parameters dynamic path.'),
        ),
      ]),
    }),
  ),
  v.description('AWS Systems Manager Document external parameter.'),
)

export type SsmExternalParameterSchema = v.InferOutput<typeof SsmExternalParameterSchema>

export const SsmDocumentExternalParametersSchema = v.record(v.string(), SsmExternalParameterSchema)

export type SsmDocumentExternalParametersSchema = v.InferOutput<
  typeof SsmDocumentExternalParametersSchema
>

export const SsmParameterStoreParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z0-9_\.-])+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type SsmParameterStoreParameterNameSchema = v.InferOutput<
  typeof SsmParameterStoreParameterNameSchema
>

export const SsmParameterStoreParameterTypeSchema = v.literal('STRING')

export type SsmParameterStoreParameterTypeSchema = v.InferOutput<
  typeof SsmParameterStoreParameterTypeSchema
>

export const SsmParameterStoreParameterSchema = v.pipe(
  v.object({
    parameterName: v.intersect([
      SsmParameterStoreParameterNameSchema,
      v.pipe(v.any(), v.description('AWS Systems Manager Parameter Store parameter name.')),
    ]),
    parameterType: v.intersect([
      SsmParameterStoreParameterTypeSchema,
      v.pipe(v.any(), v.description('AWS Systems Manager Parameter Store parameter type.')),
    ]),
  }),
  v.description('AWS Systems Manager Parameter Store parameter.'),
)

export type SsmParameterStoreParameterSchema = v.InferOutput<
  typeof SsmParameterStoreParameterSchema
>

export const SsmParameterStoreParametersSchema = v.pipe(
  v.array(SsmParameterStoreParameterSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type SsmParameterStoreParametersSchema = v.InferOutput<
  typeof SsmParameterStoreParametersSchema
>

export const SsmDocumentParametersSchema = v.record(v.string(), SsmParameterStoreParametersSchema)

export type SsmDocumentParametersSchema = v.InferOutput<typeof SsmDocumentParametersSchema>

export const SsmDocumentNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z0-9\/:_\.-])+$/),
  v.minCodePoints(3),
  v.maxCodePoints(172),
)

export type SsmDocumentNameSchema = v.InferOutput<typeof SsmDocumentNameSchema>

export const StrictlyPositiveIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type StrictlyPositiveIntegerSchema = v.InferOutput<typeof StrictlyPositiveIntegerSchema>

export const SsmDocumentSchema = v.pipe(
  v.object({
    actionName: v.intersect([
      BoundedStringSchema,
      v.pipe(v.any(), v.description('User-friendly name for the AWS Systems Manager Document.')),
    ]),
    externalParameters: v.optional(
      v.intersect([
        SsmDocumentExternalParametersSchema,
        v.pipe(v.any(), v.description('AWS Systems Manager Document external parameters.')),
      ]),
    ),
    mustSucceedForCutover: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('If true, Cutover will not be enabled if the document has failed.'),
        ),
      ]),
    ),
    parameters: v.optional(
      v.intersect([
        SsmDocumentParametersSchema,
        v.pipe(v.any(), v.description('AWS Systems Manager Document parameters.')),
      ]),
    ),
    ssmDocumentName: v.intersect([
      SsmDocumentNameSchema,
      v.pipe(v.any(), v.description('AWS Systems Manager Document name or full ARN.')),
    ]),
    timeoutSeconds: v.optional(
      v.intersect([
        StrictlyPositiveIntegerSchema,
        v.pipe(v.any(), v.description('AWS Systems Manager Document timeout seconds.')),
      ]),
    ),
  }),
  v.description('AWS Systems Manager Document.'),
)

export type SsmDocumentSchema = v.InferOutput<typeof SsmDocumentSchema>

export const SsmDocumentsSchema = v.pipe(
  v.array(SsmDocumentSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type SsmDocumentsSchema = v.InferOutput<typeof SsmDocumentsSchema>

export const PostLaunchActionsSchema = v.pipe(
  v.partial(
    v.object({
      cloudWatchLogGroupName: v.intersect([
        CloudWatchLogGroupNameSchema,
        v.pipe(v.any(), v.description("AWS Systems Manager Command's CloudWatch log group name.")),
      ]),
      deployment: v.intersect([
        PostLaunchActionsDeploymentTypeSchema,
        v.pipe(
          v.any(),
          v.description('Deployment type in which AWS Systems Manager Documents will be executed.'),
        ),
      ]),
      s3LogBucket: v.intersect([
        S3LogBucketNameSchema,
        v.pipe(v.any(), v.description("AWS Systems Manager Command's logs S3 log bucket.")),
      ]),
      s3OutputKeyPrefix: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description("AWS Systems Manager Command's logs S3 output key prefix.")),
      ]),
      ssmDocuments: v.intersect([
        SsmDocumentsSchema,
        v.pipe(v.any(), v.description('AWS Systems Manager Documents.')),
      ]),
    }),
  ),
  v.description('Post Launch Actions to executed on the Test or Cutover instance.'),
)

export type PostLaunchActionsSchema = v.InferOutput<typeof PostLaunchActionsSchema>

export const TargetInstanceTypeRightSizingMethodSchema = v.picklist(['NONE', 'BASIC'])

export type TargetInstanceTypeRightSizingMethodSchema = v.InferOutput<
  typeof TargetInstanceTypeRightSizingMethodSchema
>

export const LaunchConfigurationTemplateSchema = v.object({
  arn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('ARN of the Launch Configuration Template.')),
    ]),
  ),
  associatePublicIpAddress: v.optional(
    v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Associate public Ip address.'))]),
  ),
  bootMode: v.optional(
    v.intersect([
      BootModeSchema,
      v.pipe(v.any(), v.description('Launch configuration template boot mode.')),
    ]),
  ),
  copyPrivateIp: v.optional(
    v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy private Ip.'))]),
  ),
  copyTags: v.optional(v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy tags.'))])),
  ec2LaunchTemplateID: v.optional(
    v.intersect([
      EC2LaunchConfigurationTemplateIDSchema,
      v.pipe(v.any(), v.description('EC2 launch template ID.')),
    ]),
  ),
  enableMapAutoTagging: v.optional(
    v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Enable map auto tagging.'))]),
  ),
  largeVolumeConf: v.optional(
    v.intersect([
      LaunchTemplateDiskConfSchema,
      v.pipe(v.any(), v.description('Large volume config.')),
    ]),
  ),
  launchConfigurationTemplateID: v.intersect([
    LaunchConfigurationTemplateIDSchema,
    v.pipe(v.any(), v.description('ID of the Launch Configuration Template.')),
  ]),
  launchDisposition: v.optional(
    v.intersect([LaunchDispositionSchema, v.pipe(v.any(), v.description('Launch disposition.'))]),
  ),
  licensing: v.optional(LicensingSchema),
  mapAutoTaggingMpeID: v.optional(
    v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('Launch configuration template map auto tagging MPE ID.')),
    ]),
  ),
  postLaunchActions: v.optional(
    v.intersect([
      PostLaunchActionsSchema,
      v.pipe(v.any(), v.description('Post Launch Actions of the Launch Configuration Template.')),
    ]),
  ),
  smallVolumeConf: v.optional(
    v.intersect([
      LaunchTemplateDiskConfSchema,
      v.pipe(v.any(), v.description('Small volume config.')),
    ]),
  ),
  smallVolumeMaxSize: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description('Small volume maximum size.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Tags of the Launch Configuration Template.')),
    ]),
  ),
  targetInstanceTypeRightSizingMethod: v.optional(
    v.intersect([
      TargetInstanceTypeRightSizingMethodSchema,
      v.pipe(v.any(), v.description('Target instance type right-sizing method.')),
    ]),
  ),
})

export type LaunchConfigurationTemplateSchema = v.InferOutput<
  typeof LaunchConfigurationTemplateSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ReplicationConfigurationDataPlaneRoutingSchema = v.picklist([
  'PRIVATE_IP',
  'PUBLIC_IP',
])

export type ReplicationConfigurationDataPlaneRoutingSchema = v.InferOutput<
  typeof ReplicationConfigurationDataPlaneRoutingSchema
>

export const ReplicationConfigurationDefaultLargeStagingDiskTypeSchema = v.picklist([
  'GP2',
  'ST1',
  'GP3',
])

export type ReplicationConfigurationDefaultLargeStagingDiskTypeSchema = v.InferOutput<
  typeof ReplicationConfigurationDefaultLargeStagingDiskTypeSchema
>

export const ReplicationConfigurationEbsEncryptionSchema = v.picklist(['DEFAULT', 'CUSTOM'])

export type ReplicationConfigurationEbsEncryptionSchema = v.InferOutput<
  typeof ReplicationConfigurationEbsEncryptionSchema
>

export const ReplicationConfigurationTemplateIDSchema = v.pipe(
  v.string(),
  v.regex(/^rct-[0-9a-zA-Z]{17}$/),
  v.codePoints(21),
)

export type ReplicationConfigurationTemplateIDSchema = v.InferOutput<
  typeof ReplicationConfigurationTemplateIDSchema
>

export const SecurityGroupIDSchema = v.pipe(
  v.string(),
  v.regex(/^sg-[0-9a-fA-F]{8,}$/),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type SecurityGroupIDSchema = v.InferOutput<typeof SecurityGroupIDSchema>

export const ReplicationServersSecurityGroupsIDsSchema = v.pipe(
  v.array(SecurityGroupIDSchema),
  v.minLength(0),
  v.maxLength(32),
)

export type ReplicationServersSecurityGroupsIDsSchema = v.InferOutput<
  typeof ReplicationServersSecurityGroupsIDsSchema
>

export const SubnetIDSchema = v.pipe(
  v.string(),
  v.regex(/^subnet-[0-9a-fA-F]{8,}$/),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type SubnetIDSchema = v.InferOutput<typeof SubnetIDSchema>

export const ReplicationConfigurationTemplateSchema = v.object({
  arn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('Replication Configuration template ARN.')),
    ]),
  ),
  associateDefaultSecurityGroup: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Replication Configuration template associate default Application Migration Service Security group.',
        ),
      ),
    ]),
  ),
  bandwidthThrottling: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description('Replication Configuration template bandwidth throttling.')),
    ]),
  ),
  createPublicIP: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Replication Configuration template create Public IP.')),
    ]),
  ),
  dataPlaneRouting: v.optional(
    v.intersect([
      ReplicationConfigurationDataPlaneRoutingSchema,
      v.pipe(v.any(), v.description('Replication Configuration template data plane routing.')),
    ]),
  ),
  defaultLargeStagingDiskType: v.optional(
    v.intersect([
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
      v.pipe(
        v.any(),
        v.description('Replication Configuration template use default large Staging Disk type.'),
      ),
    ]),
  ),
  ebsEncryption: v.optional(
    v.intersect([
      ReplicationConfigurationEbsEncryptionSchema,
      v.pipe(v.any(), v.description('Replication Configuration template EBS encryption.')),
    ]),
  ),
  ebsEncryptionKeyArn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('Replication Configuration template EBS encryption key ARN.')),
    ]),
  ),
  replicationConfigurationTemplateID: v.intersect([
    ReplicationConfigurationTemplateIDSchema,
    v.pipe(v.any(), v.description('Replication Configuration template ID.')),
  ]),
  replicationServerInstanceType: v.optional(
    v.intersect([
      EC2InstanceTypeSchema,
      v.pipe(v.any(), v.description('Replication Configuration template server instance type.')),
    ]),
  ),
  replicationServersSecurityGroupsIDs: v.optional(
    v.intersect([
      ReplicationServersSecurityGroupsIDsSchema,
      v.pipe(
        v.any(),
        v.description('Replication Configuration template server Security Groups IDs.'),
      ),
    ]),
  ),
  stagingAreaSubnetId: v.optional(
    v.intersect([
      SubnetIDSchema,
      v.pipe(v.any(), v.description('Replication Configuration template Staging Area subnet ID.')),
    ]),
  ),
  stagingAreaTags: v.optional(
    v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Replication Configuration template Staging Area Tags.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Replication Configuration template Tags.')),
    ]),
  ),
  useDedicatedReplicationServer: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Replication Configuration template use Dedicated Replication Server.'),
      ),
    ]),
  ),
})

export type ReplicationConfigurationTemplateSchema = v.InferOutput<
  typeof ReplicationConfigurationTemplateSchema
>

export const DeleteApplicationResponseSchema = v.partial(v.object({}))

export type DeleteApplicationResponseSchema = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const DeleteJobResponseSchema = v.partial(v.object({}))

export type DeleteJobResponseSchema = v.InferOutput<typeof DeleteJobResponseSchema>

export const DeleteLaunchConfigurationTemplateResponseSchema = v.partial(v.object({}))

export type DeleteLaunchConfigurationTemplateResponseSchema = v.InferOutput<
  typeof DeleteLaunchConfigurationTemplateResponseSchema
>

export const DeleteReplicationConfigurationTemplateResponseSchema = v.partial(v.object({}))

export type DeleteReplicationConfigurationTemplateResponseSchema = v.InferOutput<
  typeof DeleteReplicationConfigurationTemplateResponseSchema
>

export const DeleteSourceServerResponseSchema = v.partial(v.object({}))

export type DeleteSourceServerResponseSchema = v.InferOutput<
  typeof DeleteSourceServerResponseSchema
>

export const DeleteWaveResponseSchema = v.partial(v.object({}))

export type DeleteWaveResponseSchema = v.InferOutput<typeof DeleteWaveResponseSchema>

export const JobLogEventSchema = v.picklist([
  'JOB_START',
  'SERVER_SKIPPED',
  'CLEANUP_START',
  'CLEANUP_END',
  'CLEANUP_FAIL',
  'SNAPSHOT_START',
  'SNAPSHOT_END',
  'SNAPSHOT_FAIL',
  'USING_PREVIOUS_SNAPSHOT',
  'CONVERSION_START',
  'CONVERSION_END',
  'CONVERSION_FAIL',
  'LAUNCH_START',
  'LAUNCH_FAILED',
  'JOB_CANCEL',
  'JOB_END',
])

export type JobLogEventSchema = v.InferOutput<typeof JobLogEventSchema>

export const JobLogEventDataSchema = v.pipe(
  v.partial(
    v.object({
      conversionServerID: v.intersect([
        EC2InstanceIDSchema,
        v.pipe(v.any(), v.description('Job Event conversion Server ID.')),
      ]),
      rawError: v.intersect([
        LargeBoundedStringSchema,
        v.pipe(v.any(), v.description('Job error.')),
      ]),
      sourceServerID: v.intersect([
        SourceServerIDSchema,
        v.pipe(v.any(), v.description('Job Event Source Server ID.')),
      ]),
      targetInstanceID: v.intersect([
        EC2InstanceIDSchema,
        v.pipe(v.any(), v.description('Job Event Target instance ID.')),
      ]),
    }),
  ),
  v.description('Job log data'),
)

export type JobLogEventDataSchema = v.InferOutput<typeof JobLogEventDataSchema>

export const JobLogSchema = v.pipe(
  v.partial(
    v.object({
      event: v.intersect([JobLogEventSchema, v.pipe(v.any(), v.description('Job log event.'))]),
      eventData: v.intersect([
        JobLogEventDataSchema,
        v.pipe(v.any(), v.description('Job event data')),
      ]),
      logDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Job log event date and time.')),
      ]),
    }),
  ),
  v.description('Job log.'),
)

export type JobLogSchema = v.InferOutput<typeof JobLogSchema>

export const JobLogsSchema = v.array(JobLogSchema)

export type JobLogsSchema = v.InferOutput<typeof JobLogsSchema>

export const PaginationTokenSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type PaginationTokenSchema = v.InferOutput<typeof PaginationTokenSchema>

export const DescribeJobLogItemsResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      JobLogsSchema,
      v.pipe(v.any(), v.description('Request to describe Job log response items.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Request to describe Job log response next token.')),
    ]),
  }),
)

export type DescribeJobLogItemsResponseSchema = v.InferOutput<
  typeof DescribeJobLogItemsResponseSchema
>

export const InitiatedBySchema = v.picklist([
  'START_TEST',
  'START_CUTOVER',
  'DIAGNOSTIC',
  'TERMINATE',
])

export type InitiatedBySchema = v.InferOutput<typeof InitiatedBySchema>

export const LaunchStatusSchema = v.picklist([
  'PENDING',
  'IN_PROGRESS',
  'LAUNCHED',
  'FAILED',
  'TERMINATED',
])

export type LaunchStatusSchema = v.InferOutput<typeof LaunchStatusSchema>

export const PostLaunchActionExecutionStatusSchema = v.picklist([
  'IN_PROGRESS',
  'SUCCESS',
  'FAILED',
])

export type PostLaunchActionExecutionStatusSchema = v.InferOutput<
  typeof PostLaunchActionExecutionStatusSchema
>

export const SsmDocumentTypeSchema = v.picklist(['AUTOMATION', 'COMMAND'])

export type SsmDocumentTypeSchema = v.InferOutput<typeof SsmDocumentTypeSchema>

export const JobPostLaunchActionsLaunchStatusSchema = v.pipe(
  v.partial(
    v.object({
      executionID: v.intersect([
        BoundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "AWS Systems Manager Document's execution ID of the of the Job Post Launch Actions.",
          ),
        ),
      ]),
      executionStatus: v.intersect([
        PostLaunchActionExecutionStatusSchema,
        v.pipe(v.any(), v.description("AWS Systems Manager Document's execution status.")),
      ]),
      failureReason: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description("AWS Systems Manager Document's failure reason.")),
      ]),
      ssmDocument: v.intersect([
        SsmDocumentSchema,
        v.pipe(
          v.any(),
          v.description("AWS Systems Manager's Document of the of the Job Post Launch Actions."),
        ),
      ]),
      ssmDocumentType: v.intersect([
        SsmDocumentTypeSchema,
        v.pipe(v.any(), v.description('AWS Systems Manager Document type.')),
      ]),
    }),
  ),
  v.description('Launch Status of the Job Post Launch Actions.'),
)

export type JobPostLaunchActionsLaunchStatusSchema = v.InferOutput<
  typeof JobPostLaunchActionsLaunchStatusSchema
>

export const PostLaunchActionsLaunchStatusListSchema = v.array(
  JobPostLaunchActionsLaunchStatusSchema,
)

export type PostLaunchActionsLaunchStatusListSchema = v.InferOutput<
  typeof PostLaunchActionsLaunchStatusListSchema
>

export const PostLaunchActionsStatusSchema = v.pipe(
  v.partial(
    v.object({
      postLaunchActionsLaunchStatusList: v.intersect([
        PostLaunchActionsLaunchStatusListSchema,
        v.pipe(v.any(), v.description('List of Post Launch Action status.')),
      ]),
      ssmAgentDiscoveryDatetime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time where the AWS Systems Manager was detected as running on the Test or Cutover instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Status of the Post Launch Actions running on the Test or Cutover instance.'),
)

export type PostLaunchActionsStatusSchema = v.InferOutput<typeof PostLaunchActionsStatusSchema>

export const ParticipatingServerSchema = v.pipe(
  v.object({
    launchStatus: v.optional(
      v.intersect([
        LaunchStatusSchema,
        v.pipe(v.any(), v.description('Participating server launch status.')),
      ]),
    ),
    launchedEc2InstanceID: v.optional(
      v.intersect([
        EC2InstanceIDSchema,
        v.pipe(v.any(), v.description("Participating server's launched ec2 instance ID.")),
      ]),
    ),
    postLaunchActionsStatus: v.optional(
      v.intersect([
        PostLaunchActionsStatusSchema,
        v.pipe(v.any(), v.description("Participating server's Post Launch Actions Status.")),
      ]),
    ),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Participating server Source Server ID.')),
    ]),
  }),
  v.description('Server participating in Job.'),
)

export type ParticipatingServerSchema = v.InferOutput<typeof ParticipatingServerSchema>

export const ParticipatingServersSchema = v.array(ParticipatingServerSchema)

export type ParticipatingServersSchema = v.InferOutput<typeof ParticipatingServersSchema>

export const JobStatusSchema = v.picklist(['PENDING', 'STARTED', 'COMPLETED'])

export type JobStatusSchema = v.InferOutput<typeof JobStatusSchema>

export const JobTypeSchema = v.picklist(['LAUNCH', 'TERMINATE'])

export type JobTypeSchema = v.InferOutput<typeof JobTypeSchema>

export const JobSchema = v.pipe(
  v.object({
    arn: v.optional(
      v.intersect([ARNSchema, v.pipe(v.any(), v.description('the ARN of the specific Job.'))]),
    ),
    creationDateTime: v.optional(
      v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Job creation time.')),
      ]),
    ),
    endDateTime: v.optional(
      v.intersect([ISO8601DatetimeStringSchema, v.pipe(v.any(), v.description('Job end time.'))]),
    ),
    initiatedBy: v.optional(
      v.intersect([InitiatedBySchema, v.pipe(v.any(), v.description('Job initiated by field.'))]),
    ),
    jobID: v.intersect([JobIDSchema, v.pipe(v.any(), v.description('Job ID.'))]),
    participatingServers: v.optional(
      v.intersect([
        ParticipatingServersSchema,
        v.pipe(v.any(), v.description('Servers participating in a specific Job.')),
      ]),
    ),
    status: v.optional(
      v.intersect([JobStatusSchema, v.pipe(v.any(), v.description('Job status.'))]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags associated with specific Job.')),
      ]),
    ),
    type: v.optional(v.intersect([JobTypeSchema, v.pipe(v.any(), v.description('Job type.'))])),
  }),
  v.description('Job.'),
)

export type JobSchema = v.InferOutput<typeof JobSchema>

export const JobsListSchema = v.array(JobSchema)

export type JobsListSchema = v.InferOutput<typeof JobsListSchema>

export const DescribeJobsResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      JobsListSchema,
      v.pipe(v.any(), v.description('Request to describe Job log items.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Request to describe Job response by next token.')),
    ]),
  }),
)

export type DescribeJobsResponseSchema = v.InferOutput<typeof DescribeJobsResponseSchema>

export const DescribeJobsRequestFiltersJobIDsSchema = v.pipe(
  v.array(JobIDSchema),
  v.minLength(0),
  v.maxLength(1000),
)

export type DescribeJobsRequestFiltersJobIDsSchema = v.InferOutput<
  typeof DescribeJobsRequestFiltersJobIDsSchema
>

export const LaunchConfigurationTemplatesSchema = v.pipe(
  v.array(LaunchConfigurationTemplateSchema),
  v.minLength(0),
  v.maxLength(200),
)

export type LaunchConfigurationTemplatesSchema = v.InferOutput<
  typeof LaunchConfigurationTemplatesSchema
>

export const DescribeLaunchConfigurationTemplatesResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      LaunchConfigurationTemplatesSchema,
      v.pipe(
        v.any(),
        v.description('List of items returned by DescribeLaunchConfigurationTemplates.'),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('Next pagination token returned from DescribeLaunchConfigurationTemplates.'),
      ),
    ]),
  }),
)

export type DescribeLaunchConfigurationTemplatesResponseSchema = v.InferOutput<
  typeof DescribeLaunchConfigurationTemplatesResponseSchema
>

export const ReplicationConfigurationTemplatesSchema = v.array(
  ReplicationConfigurationTemplateSchema,
)

export type ReplicationConfigurationTemplatesSchema = v.InferOutput<
  typeof ReplicationConfigurationTemplatesSchema
>

export const DescribeReplicationConfigurationTemplatesResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      ReplicationConfigurationTemplatesSchema,
      v.pipe(
        v.any(),
        v.description('Request to describe Replication Configuration template by items.'),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('Request to describe Replication Configuration template by next token.'),
      ),
    ]),
  }),
)

export type DescribeReplicationConfigurationTemplatesResponseSchema = v.InferOutput<
  typeof DescribeReplicationConfigurationTemplatesResponseSchema
>

export const SourceServersListSchema = v.array(SourceServerSchema)

export type SourceServersListSchema = v.InferOutput<typeof SourceServersListSchema>

export const DescribeSourceServersResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      SourceServersListSchema,
      v.pipe(v.any(), v.description('Request to filter Source Servers list by item.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Request to filter Source Servers next token.')),
    ]),
  }),
)

export type DescribeSourceServersResponseSchema = v.InferOutput<
  typeof DescribeSourceServersResponseSchema
>

export const DescribeSourceServersRequestApplicationIDsSchema = v.pipe(
  v.array(ApplicationIDSchema),
  v.minLength(0),
  v.maxLength(200),
)

export type DescribeSourceServersRequestApplicationIDsSchema = v.InferOutput<
  typeof DescribeSourceServersRequestApplicationIDsSchema
>

export const LifeCycleStatesSchema = v.pipe(
  v.array(LifeCycleStateSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type LifeCycleStatesSchema = v.InferOutput<typeof LifeCycleStatesSchema>

export const ReplicationTypesSchema = v.pipe(
  v.array(ReplicationTypeSchema),
  v.minLength(0),
  v.maxLength(2),
)

export type ReplicationTypesSchema = v.InferOutput<typeof ReplicationTypesSchema>

export const DescribeSourceServersRequestFiltersIDsSchema = v.pipe(
  v.array(SourceServerIDSchema),
  v.minLength(0),
  v.maxLength(200),
)

export type DescribeSourceServersRequestFiltersIDsSchema = v.InferOutput<
  typeof DescribeSourceServersRequestFiltersIDsSchema
>

export const VcenterClientSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([ARNSchema, v.pipe(v.any(), v.description('Arn of vCenter client.'))]),
      datacenterName: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Datacenter name of vCenter client.')),
      ]),
      hostname: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Hostname of vCenter client .')),
      ]),
      lastSeenDatetime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Last seen time of vCenter client.')),
      ]),
      sourceServerTags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags for Source Server of vCenter client.')),
      ]),
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags for vCenter client.')),
      ]),
      vcenterClientID: v.intersect([
        VcenterClientIDSchema,
        v.pipe(v.any(), v.description('ID of vCenter client.')),
      ]),
      vcenterUUID: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Vcenter UUID of vCenter client.')),
      ]),
    }),
  ),
  v.description('vCenter client.'),
)

export type VcenterClientSchema = v.InferOutput<typeof VcenterClientSchema>

export const VcenterClientListSchema = v.array(VcenterClientSchema)

export type VcenterClientListSchema = v.InferOutput<typeof VcenterClientListSchema>

export const DescribeVcenterClientsResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      VcenterClientListSchema,
      v.pipe(v.any(), v.description('List of items returned by DescribeVcenterClients.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Next pagination token returned from DescribeVcenterClients.')),
    ]),
  }),
)

export type DescribeVcenterClientsResponseSchema = v.InferOutput<
  typeof DescribeVcenterClientsResponseSchema
>

export const DisassociateApplicationsResponseSchema = v.partial(v.object({}))

export type DisassociateApplicationsResponseSchema = v.InferOutput<
  typeof DisassociateApplicationsResponseSchema
>

export const DisassociateSourceServersResponseSchema = v.partial(v.object({}))

export type DisassociateSourceServersResponseSchema = v.InferOutput<
  typeof DisassociateSourceServersResponseSchema
>

export const SmallBoundedStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))

export type SmallBoundedStringSchema = v.InferOutput<typeof SmallBoundedStringSchema>

export const LaunchConfigurationSchema = v.partial(
  v.object({
    bootMode: v.intersect([
      BootModeSchema,
      v.pipe(v.any(), v.description('Launch configuration boot mode.')),
    ]),
    copyPrivateIp: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Copy Private IP during Launch Configuration.')),
    ]),
    copyTags: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Copy Tags during Launch Configuration.')),
    ]),
    ec2LaunchTemplateID: v.intersect([
      BoundedStringSchema,
      v.pipe(v.any(), v.description('Launch configuration EC2 Launch template ID.')),
    ]),
    enableMapAutoTagging: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Enable map auto tagging.')),
    ]),
    launchDisposition: v.intersect([
      LaunchDispositionSchema,
      v.pipe(v.any(), v.description('Launch disposition for launch configuration.')),
    ]),
    licensing: v.intersect([
      LicensingSchema,
      v.pipe(v.any(), v.description('Launch configuration OS licensing.')),
    ]),
    mapAutoTaggingMpeID: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('Map auto tagging MPE ID.')),
    ]),
    name: v.intersect([
      SmallBoundedStringSchema,
      v.pipe(v.any(), v.description('Launch configuration name.')),
    ]),
    postLaunchActions: PostLaunchActionsSchema,
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Launch configuration Source Server ID.')),
    ]),
    targetInstanceTypeRightSizingMethod: v.intersect([
      TargetInstanceTypeRightSizingMethodSchema,
      v.pipe(
        v.any(),
        v.description('Launch configuration Target instance type right sizing method.'),
      ),
    ]),
  }),
)

export type LaunchConfigurationSchema = v.InferOutput<typeof LaunchConfigurationSchema>

export const ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema = v.picklist([
  'AUTO',
  'GP2',
  'IO1',
  'SC1',
  'ST1',
  'STANDARD',
  'GP3',
  'IO2',
])

export type ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema = v.InferOutput<
  typeof ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema
>

export const ReplicationConfigurationReplicatedDiskSchema = v.pipe(
  v.partial(
    v.object({
      deviceName: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Replication Configuration replicated disk device name.')),
      ]),
      iops: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Replication Configuration replicated disk IOPs.')),
      ]),
      isBootDisk: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Replication Configuration replicated disk boot disk.')),
      ]),
      stagingDiskType: v.intersect([
        ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration replicated disk staging disk type.'),
        ),
      ]),
      throughput: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Replication Configuration replicated disk throughput.')),
      ]),
    }),
  ),
  v.description('Replication Configuration replicated disk.'),
)

export type ReplicationConfigurationReplicatedDiskSchema = v.InferOutput<
  typeof ReplicationConfigurationReplicatedDiskSchema
>

export const ReplicationConfigurationReplicatedDisksSchema = v.pipe(
  v.array(ReplicationConfigurationReplicatedDiskSchema),
  v.minLength(0),
  v.maxLength(60),
)

export type ReplicationConfigurationReplicatedDisksSchema = v.InferOutput<
  typeof ReplicationConfigurationReplicatedDisksSchema
>

export const ReplicationConfigurationSchema = v.partial(
  v.object({
    associateDefaultSecurityGroup: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Replication Configuration associate default Application Migration Service Security Group.',
        ),
      ),
    ]),
    bandwidthThrottling: v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description('Replication Configuration set bandwidth throttling.')),
    ]),
    createPublicIP: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Replication Configuration create Public IP.')),
    ]),
    dataPlaneRouting: v.intersect([
      ReplicationConfigurationDataPlaneRoutingSchema,
      v.pipe(v.any(), v.description('Replication Configuration data plane routing.')),
    ]),
    defaultLargeStagingDiskType: v.intersect([
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
      v.pipe(v.any(), v.description('Replication Configuration use default large Staging Disks.')),
    ]),
    ebsEncryption: v.intersect([
      ReplicationConfigurationEbsEncryptionSchema,
      v.pipe(v.any(), v.description('Replication Configuration EBS encryption.')),
    ]),
    ebsEncryptionKeyArn: v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('Replication Configuration EBS encryption key ARN.')),
    ]),
    name: v.intersect([
      SmallBoundedStringSchema,
      v.pipe(v.any(), v.description('Replication Configuration name.')),
    ]),
    replicatedDisks: v.intersect([
      ReplicationConfigurationReplicatedDisksSchema,
      v.pipe(v.any(), v.description('Replication Configuration replicated disks.')),
    ]),
    replicationServerInstanceType: v.intersect([
      EC2InstanceTypeSchema,
      v.pipe(v.any(), v.description('Replication Configuration Replication Server instance type.')),
    ]),
    replicationServersSecurityGroupsIDs: v.intersect([
      ReplicationServersSecurityGroupsIDsSchema,
      v.pipe(
        v.any(),
        v.description('Replication Configuration Replication Server Security Group IDs.'),
      ),
    ]),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Replication Configuration Source Server ID.')),
    ]),
    stagingAreaSubnetId: v.intersect([
      SubnetIDSchema,
      v.pipe(v.any(), v.description('Replication Configuration Staging Area subnet ID.')),
    ]),
    stagingAreaTags: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Replication Configuration Staging Area tags.')),
    ]),
    useDedicatedReplicationServer: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Replication Configuration use Dedicated Replication Server.')),
    ]),
  }),
)

export type ReplicationConfigurationSchema = v.InferOutput<typeof ReplicationConfigurationSchema>

export const InitializeServiceResponseSchema = v.partial(v.object({}))

export type InitializeServiceResponseSchema = v.InferOutput<typeof InitializeServiceResponseSchema>

export const ApplicationsListSchema = v.array(ApplicationSchema)

export type ApplicationsListSchema = v.InferOutput<typeof ApplicationsListSchema>

export const ListApplicationsResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      ApplicationsListSchema,
      v.pipe(v.any(), v.description('Applications list.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Response next token.')),
    ]),
  }),
)

export type ListApplicationsResponseSchema = v.InferOutput<typeof ListApplicationsResponseSchema>

export const ApplicationIDsFilterSchema = v.pipe(
  v.array(ApplicationIDSchema),
  v.minLength(0),
  v.maxLength(200),
)

export type ApplicationIDsFilterSchema = v.InferOutput<typeof ApplicationIDsFilterSchema>

export const WaveIDsFilterSchema = v.pipe(v.array(WaveIDSchema), v.minLength(0), v.maxLength(200))

export type WaveIDsFilterSchema = v.InferOutput<typeof WaveIDsFilterSchema>

export const ExportErrorDataSchema = v.pipe(
  v.partial(
    v.object({
      rawError: v.intersect([
        LargeBoundedStringSchema,
        v.pipe(v.any(), v.description('Export errors data raw error.')),
      ]),
    }),
  ),
  v.description('Export errors data.'),
)

export type ExportErrorDataSchema = v.InferOutput<typeof ExportErrorDataSchema>

export const ExportTaskErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorData: v.intersect([
        ExportErrorDataSchema,
        v.pipe(v.any(), v.description('Export task error data.')),
      ]),
      errorDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Export task error datetime.')),
      ]),
    }),
  ),
  v.description('Export task error.'),
)

export type ExportTaskErrorSchema = v.InferOutput<typeof ExportTaskErrorSchema>

export const ExportErrorsSchema = v.array(ExportTaskErrorSchema)

export type ExportErrorsSchema = v.InferOutput<typeof ExportErrorsSchema>

export const ListExportErrorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        ExportErrorsSchema,
        v.pipe(v.any(), v.description('List export errors response items.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('List export errors response next token.')),
      ]),
    }),
  ),
  v.description('List export errors response.'),
)

export type ListExportErrorsResponseSchema = v.InferOutput<typeof ListExportErrorsResponseSchema>

export const ExportIDSchema = v.pipe(
  v.string(),
  v.regex(/^export-[0-9a-zA-Z]{17}$/),
  v.codePoints(24),
)

export type ExportIDSchema = v.InferOutput<typeof ExportIDSchema>

export const FloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type FloatSchema = v.InferOutput<typeof FloatSchema>

export const S3BucketNameSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9.\-_]{1,255}$/))

export type S3BucketNameSchema = v.InferOutput<typeof S3BucketNameSchema>

export const AccountIDSchema = v.pipe(v.string(), v.regex(/[0-9]{12,}/), v.codePoints(12))

export type AccountIDSchema = v.InferOutput<typeof AccountIDSchema>

export const S3KeySchema = v.pipe(v.string(), v.regex(/^[^\x00]{1,1020}\.csv$/))

export type S3KeySchema = v.InferOutput<typeof S3KeySchema>

export const ExportStatusSchema = v.picklist(['PENDING', 'STARTED', 'FAILED', 'SUCCEEDED'])

export type ExportStatusSchema = v.InferOutput<typeof ExportStatusSchema>

export const ExportTaskSummarySchema = v.pipe(
  v.partial(
    v.object({
      applicationsCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Export task summary applications count.')),
      ]),
      serversCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Export task summary servers count.')),
      ]),
      wavesCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Export task summary waves count.')),
      ]),
    }),
  ),
  v.description('Export task summary.'),
)

export type ExportTaskSummarySchema = v.InferOutput<typeof ExportTaskSummarySchema>

export const ExportTaskSchema = v.pipe(
  v.partial(
    v.object({
      creationDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Export task creation datetime.')),
      ]),
      endDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Export task end datetime.')),
      ]),
      exportID: v.intersect([ExportIDSchema, v.pipe(v.any(), v.description('Export task id.'))]),
      progressPercentage: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('Export task progress percentage.')),
      ]),
      s3Bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('Export task s3 bucket.')),
      ]),
      s3BucketOwner: v.intersect([
        AccountIDSchema,
        v.pipe(v.any(), v.description('Export task s3 bucket owner.')),
      ]),
      s3Key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('Export task s3 key.'))]),
      status: v.intersect([
        ExportStatusSchema,
        v.pipe(v.any(), v.description('Export task status.')),
      ]),
      summary: v.intersect([
        ExportTaskSummarySchema,
        v.pipe(v.any(), v.description('Export task summary.')),
      ]),
    }),
  ),
  v.description('Export task.'),
)

export type ExportTaskSchema = v.InferOutput<typeof ExportTaskSchema>

export const ExportsListSchema = v.array(ExportTaskSchema)

export type ExportsListSchema = v.InferOutput<typeof ExportsListSchema>

export const ListExportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        ExportsListSchema,
        v.pipe(v.any(), v.description('List export response items.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('List export response next token.')),
      ]),
    }),
  ),
  v.description('List export response.'),
)

export type ListExportsResponseSchema = v.InferOutput<typeof ListExportsResponseSchema>

export const ListExportsRequestFiltersExportIDsSchema = v.pipe(
  v.array(ExportIDSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ListExportsRequestFiltersExportIDsSchema = v.InferOutput<
  typeof ListExportsRequestFiltersExportIDsSchema
>

export const ImportErrorDataSchema = v.pipe(
  v.partial(
    v.object({
      applicationID: v.intersect([
        ApplicationIDSchema,
        v.pipe(v.any(), v.description('Import error data application ID.')),
      ]),
      ec2LaunchTemplateID: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Import error data ec2 LaunchTemplate ID.')),
      ]),
      rawError: v.intersect([
        LargeBoundedStringSchema,
        v.pipe(v.any(), v.description('Import error data raw error.')),
      ]),
      rowNumber: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Import error data row number.')),
      ]),
      sourceServerID: v.intersect([
        SourceServerIDSchema,
        v.pipe(v.any(), v.description('Import error data source server ID.')),
      ]),
      waveID: v.intersect([
        WaveIDSchema,
        v.pipe(v.any(), v.description('Import error data wave id.')),
      ]),
    }),
  ),
  v.description('Import error data.'),
)

export type ImportErrorDataSchema = v.InferOutput<typeof ImportErrorDataSchema>

export const ImportErrorTypeSchema = v.picklist(['VALIDATION_ERROR', 'PROCESSING_ERROR'])

export type ImportErrorTypeSchema = v.InferOutput<typeof ImportErrorTypeSchema>

export const ImportTaskErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorData: v.intersect([
        ImportErrorDataSchema,
        v.pipe(v.any(), v.description('Import task error data.')),
      ]),
      errorDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Import task error datetime.')),
      ]),
      errorType: v.intersect([
        ImportErrorTypeSchema,
        v.pipe(v.any(), v.description('Import task error type.')),
      ]),
    }),
  ),
  v.description('Import task error.'),
)

export type ImportTaskErrorSchema = v.InferOutput<typeof ImportTaskErrorSchema>

export const ImportErrorsSchema = v.array(ImportTaskErrorSchema)

export type ImportErrorsSchema = v.InferOutput<typeof ImportErrorsSchema>

export const ListImportErrorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        ImportErrorsSchema,
        v.pipe(v.any(), v.description('List imports errors response items.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('List imports errors response next token.')),
      ]),
    }),
  ),
  v.description('List imports errors response.'),
)

export type ListImportErrorsResponseSchema = v.InferOutput<typeof ListImportErrorsResponseSchema>

export const ImportIDSchema = v.pipe(
  v.string(),
  v.regex(/^import-[0-9a-zA-Z]{17}$/),
  v.codePoints(24),
)

export type ImportIDSchema = v.InferOutput<typeof ImportIDSchema>

export const S3BucketSourceSchema = v.pipe(
  v.object({
    s3Bucket: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description('S3 bucket source s3 bucket.')),
    ]),
    s3BucketOwner: v.optional(
      v.intersect([
        AccountIDSchema,
        v.pipe(v.any(), v.description('S3 bucket source s3 bucket owner.')),
      ]),
    ),
    s3Key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('S3 bucket source s3 key.'))]),
  }),
  v.description('S3 bucket source.'),
)

export type S3BucketSourceSchema = v.InferOutput<typeof S3BucketSourceSchema>

export const ImportStatusSchema = v.picklist(['PENDING', 'STARTED', 'FAILED', 'SUCCEEDED'])

export type ImportStatusSchema = v.InferOutput<typeof ImportStatusSchema>

export const ImportTaskSummaryApplicationsSchema = v.pipe(
  v.partial(
    v.object({
      createdCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Import task summary applications created count.')),
      ]),
      modifiedCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Import task summary applications modified count.')),
      ]),
    }),
  ),
  v.description('Import task summary applications.'),
)

export type ImportTaskSummaryApplicationsSchema = v.InferOutput<
  typeof ImportTaskSummaryApplicationsSchema
>

export const ImportTaskSummaryServersSchema = v.pipe(
  v.partial(
    v.object({
      createdCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Import task summary servers created count.')),
      ]),
      modifiedCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Import task summary servers modified count.')),
      ]),
    }),
  ),
  v.description('Import task summary servers.'),
)

export type ImportTaskSummaryServersSchema = v.InferOutput<typeof ImportTaskSummaryServersSchema>

export const ImportTaskSummaryWavesSchema = v.pipe(
  v.partial(
    v.object({
      createdCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Import task summery waves created count.')),
      ]),
      modifiedCount: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Import task summery waves modified count.')),
      ]),
    }),
  ),
  v.description('Import task summery waves.'),
)

export type ImportTaskSummaryWavesSchema = v.InferOutput<typeof ImportTaskSummaryWavesSchema>

export const ImportTaskSummarySchema = v.pipe(
  v.partial(
    v.object({
      applications: v.intersect([
        ImportTaskSummaryApplicationsSchema,
        v.pipe(v.any(), v.description('Import task summary applications.')),
      ]),
      servers: v.intersect([
        ImportTaskSummaryServersSchema,
        v.pipe(v.any(), v.description('Import task summary servers.')),
      ]),
      waves: v.intersect([
        ImportTaskSummaryWavesSchema,
        v.pipe(v.any(), v.description('Import task summary waves.')),
      ]),
    }),
  ),
  v.description('Import task summary.'),
)

export type ImportTaskSummarySchema = v.InferOutput<typeof ImportTaskSummarySchema>

export const ImportTaskSchema = v.pipe(
  v.partial(
    v.object({
      creationDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Import task creation datetime.')),
      ]),
      endDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Import task end datetime.')),
      ]),
      importID: v.intersect([ImportIDSchema, v.pipe(v.any(), v.description('Import task id.'))]),
      progressPercentage: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('Import task progress percentage.')),
      ]),
      s3BucketSource: v.intersect([
        S3BucketSourceSchema,
        v.pipe(v.any(), v.description('Import task s3 bucket source.')),
      ]),
      status: v.intersect([
        ImportStatusSchema,
        v.pipe(v.any(), v.description('Import task status.')),
      ]),
      summary: v.intersect([
        ImportTaskSummarySchema,
        v.pipe(v.any(), v.description('Import task summary.')),
      ]),
    }),
  ),
  v.description('Import task.'),
)

export type ImportTaskSchema = v.InferOutput<typeof ImportTaskSchema>

export const ImportListSchema = v.array(ImportTaskSchema)

export type ImportListSchema = v.InferOutput<typeof ImportListSchema>

export const ListImportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        ImportListSchema,
        v.pipe(v.any(), v.description('List import response items.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('List import response next token.')),
      ]),
    }),
  ),
  v.description('List import response.'),
)

export type ListImportsResponseSchema = v.InferOutput<typeof ListImportsResponseSchema>

export const ImportIDsFilterSchema = v.pipe(
  v.array(ImportIDSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ImportIDsFilterSchema = v.InferOutput<typeof ImportIDsFilterSchema>

export const ActionIDSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-zA-Z]$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ActionIDSchema = v.InferOutput<typeof ActionIDSchema>

export const ActionNameSchema = v.pipe(
  v.string(),
  v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ActionNameSchema = v.InferOutput<typeof ActionNameSchema>

export const ActionCategorySchema = v.picklist([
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

export type ActionCategorySchema = v.InferOutput<typeof ActionCategorySchema>

export const ActionDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type ActionDescriptionSchema = v.InferOutput<typeof ActionDescriptionSchema>

export const DocumentVersionSchema = v.pipe(v.string(), v.regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/))

export type DocumentVersionSchema = v.InferOutput<typeof DocumentVersionSchema>

export const OrderTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1001), v.maxValue(10000))

export type OrderTypeSchema = v.InferOutput<typeof OrderTypeSchema>

export const SourceServerActionDocumentSchema = v.partial(
  v.object({
    actionID: v.intersect([
      ActionIDSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action ID.')),
    ]),
    actionName: v.intersect([
      ActionNameSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action name.')),
    ]),
    active: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action active status.')),
    ]),
    category: v.intersect([
      ActionCategorySchema,
      v.pipe(v.any(), v.description('Source server post migration custom action category.')),
    ]),
    description: v.intersect([
      ActionDescriptionSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action description.')),
    ]),
    documentIdentifier: v.intersect([
      BoundedStringSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action document identifier.'),
      ),
    ]),
    documentVersion: v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action document version.'),
      ),
    ]),
    externalParameters: v.intersect([
      SsmDocumentExternalParametersSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action external parameters.'),
      ),
    ]),
    mustSucceedForCutover: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action must succeed for cutover.'),
      ),
    ]),
    order: v.intersect([
      OrderTypeSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action order.')),
    ]),
    parameters: v.intersect([
      SsmDocumentParametersSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action parameters.')),
    ]),
    timeoutSeconds: v.intersect([
      StrictlyPositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action timeout in seconds.'),
      ),
    ]),
  }),
)

export type SourceServerActionDocumentSchema = v.InferOutput<
  typeof SourceServerActionDocumentSchema
>

export const SourceServerActionDocumentsSchema = v.pipe(
  v.array(SourceServerActionDocumentSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type SourceServerActionDocumentsSchema = v.InferOutput<
  typeof SourceServerActionDocumentsSchema
>

export const ListSourceServerActionsResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      SourceServerActionDocumentsSchema,
      v.pipe(v.any(), v.description('List of source server post migration custom actions.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Next token returned when listing source server post migration custom actions.',
        ),
      ),
    ]),
  }),
)

export type ListSourceServerActionsResponseSchema = v.InferOutput<
  typeof ListSourceServerActionsResponseSchema
>

export const ActionIDsSchema = v.pipe(v.array(ActionIDSchema), v.minLength(0), v.maxLength(100))

export type ActionIDsSchema = v.InferOutput<typeof ActionIDsSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('List tags for resource response.')),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const OperatingSystemStringSchema = v.pipe(v.string(), v.regex(/^(linux|windows)$/))

export type OperatingSystemStringSchema = v.InferOutput<typeof OperatingSystemStringSchema>

export const TemplateActionDocumentSchema = v.partial(
  v.object({
    actionID: v.intersect([
      ActionIDSchema,
      v.pipe(v.any(), v.description('Template post migration custom action ID.')),
    ]),
    actionName: v.intersect([
      BoundedStringSchema,
      v.pipe(v.any(), v.description('Template post migration custom action name.')),
    ]),
    active: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Template post migration custom action active status.')),
    ]),
    category: v.intersect([
      ActionCategorySchema,
      v.pipe(v.any(), v.description('Template post migration custom action category.')),
    ]),
    description: v.intersect([
      ActionDescriptionSchema,
      v.pipe(v.any(), v.description('Template post migration custom action description.')),
    ]),
    documentIdentifier: v.intersect([
      BoundedStringSchema,
      v.pipe(v.any(), v.description('Template post migration custom action document identifier.')),
    ]),
    documentVersion: v.intersect([
      DocumentVersionSchema,
      v.pipe(v.any(), v.description('Template post migration custom action document version.')),
    ]),
    externalParameters: v.intersect([
      SsmDocumentExternalParametersSchema,
      v.pipe(v.any(), v.description('Template post migration custom action external parameters.')),
    ]),
    mustSucceedForCutover: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Template post migration custom action must succeed for cutover.'),
      ),
    ]),
    operatingSystem: v.intersect([
      OperatingSystemStringSchema,
      v.pipe(
        v.any(),
        v.description('Operating system eligible for this template post migration custom action.'),
      ),
    ]),
    order: v.intersect([
      OrderTypeSchema,
      v.pipe(v.any(), v.description('Template post migration custom action order.')),
    ]),
    parameters: v.intersect([
      SsmDocumentParametersSchema,
      v.pipe(v.any(), v.description('Template post migration custom action parameters.')),
    ]),
    timeoutSeconds: v.intersect([
      StrictlyPositiveIntegerSchema,
      v.pipe(v.any(), v.description('Template post migration custom action timeout in seconds.')),
    ]),
  }),
)

export type TemplateActionDocumentSchema = v.InferOutput<typeof TemplateActionDocumentSchema>

export const TemplateActionDocumentsSchema = v.pipe(
  v.array(TemplateActionDocumentSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type TemplateActionDocumentsSchema = v.InferOutput<typeof TemplateActionDocumentsSchema>

export const ListTemplateActionsResponseSchema = v.partial(
  v.object({
    items: v.intersect([
      TemplateActionDocumentsSchema,
      v.pipe(v.any(), v.description('List of template post migration custom actions.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('Next token returned when listing template post migration custom actions.'),
      ),
    ]),
  }),
)

export type ListTemplateActionsResponseSchema = v.InferOutput<
  typeof ListTemplateActionsResponseSchema
>

export const WavesListSchema = v.array(WaveSchema)

export type WavesListSchema = v.InferOutput<typeof WavesListSchema>

export const ListWavesResponseSchema = v.partial(
  v.object({
    items: v.intersect([WavesListSchema, v.pipe(v.any(), v.description('Waves list.'))]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Response next token.')),
    ]),
  }),
)

export type ListWavesResponseSchema = v.InferOutput<typeof ListWavesResponseSchema>

export const RemoveSourceServerActionResponseSchema = v.partial(v.object({}))

export type RemoveSourceServerActionResponseSchema = v.InferOutput<
  typeof RemoveSourceServerActionResponseSchema
>

export const RemoveTemplateActionResponseSchema = v.partial(v.object({}))

export type RemoveTemplateActionResponseSchema = v.InferOutput<
  typeof RemoveTemplateActionResponseSchema
>

export const StartCutoverResponseSchema = v.partial(
  v.object({
    job: v.intersect([JobSchema, v.pipe(v.any(), v.description('Start Cutover Job response.'))]),
  }),
)

export type StartCutoverResponseSchema = v.InferOutput<typeof StartCutoverResponseSchema>

export const StartExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      exportTask: v.intersect([
        ExportTaskSchema,
        v.pipe(v.any(), v.description('Start export response export task.')),
      ]),
    }),
  ),
  v.description('Start export response.'),
)

export type StartExportResponseSchema = v.InferOutput<typeof StartExportResponseSchema>

export const StartImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      importTask: v.intersect([
        ImportTaskSchema,
        v.pipe(v.any(), v.description('Start import response import task.')),
      ]),
    }),
  ),
  v.description('Start import response.'),
)

export type StartImportResponseSchema = v.InferOutput<typeof StartImportResponseSchema>

export const StartTestResponseSchema = v.partial(
  v.object({
    job: v.intersect([JobSchema, v.pipe(v.any(), v.description('Start Test Job response.'))]),
  }),
)

export type StartTestResponseSchema = v.InferOutput<typeof StartTestResponseSchema>

export const TerminateTargetInstancesResponseSchema = v.partial(
  v.object({
    job: v.intersect([
      JobSchema,
      v.pipe(v.any(), v.description('Terminate Target instance Job response.')),
    ]),
  }),
)

export type TerminateTargetInstancesResponseSchema = v.InferOutput<
  typeof TerminateTargetInstancesResponseSchema
>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const ApplicationIDsSchema = v.pipe(
  v.array(ApplicationIDSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type ApplicationIDsSchema = v.InferOutput<typeof ApplicationIDsSchema>

export const ArchiveApplicationRequestSchema = v.object({
  applicationID: v.intersect([
    ApplicationIDSchema,
    v.pipe(v.any(), v.description('Application ID.')),
  ]),
})

export type ArchiveApplicationRequestSchema = v.InferOutput<typeof ArchiveApplicationRequestSchema>

export const ArchiveWaveRequestSchema = v.object({
  waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
})

export type ArchiveWaveRequestSchema = v.InferOutput<typeof ArchiveWaveRequestSchema>

export const AssociateApplicationsRequestSchema = v.object({
  applicationIDs: v.intersect([
    ApplicationIDsSchema,
    v.pipe(v.any(), v.description('Application IDs list.')),
  ]),
  waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
})

export type AssociateApplicationsRequestSchema = v.InferOutput<
  typeof AssociateApplicationsRequestSchema
>

export const AssociateSourceServersRequestSourceServerIDsSchema = v.pipe(
  v.array(SourceServerIDSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type AssociateSourceServersRequestSourceServerIDsSchema = v.InferOutput<
  typeof AssociateSourceServersRequestSourceServerIDsSchema
>

export const AssociateSourceServersRequestSchema = v.object({
  applicationID: v.intersect([
    ApplicationIDSchema,
    v.pipe(v.any(), v.description('Application ID.')),
  ]),
  sourceServerIDs: v.intersect([
    AssociateSourceServersRequestSourceServerIDsSchema,
    v.pipe(v.any(), v.description('Source server IDs list.')),
  ]),
})

export type AssociateSourceServersRequestSchema = v.InferOutput<
  typeof AssociateSourceServersRequestSchema
>

export const ChangeServerLifeCycleStateSourceServerLifecycleSchema = v.pipe(
  v.object({
    state: v.intersect([
      ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
      v.pipe(
        v.any(),
        v.description('The request to change the source server migration lifecycle state.'),
      ),
    ]),
  }),
  v.description('The request to change the source server migration lifecycle state.'),
)

export type ChangeServerLifeCycleStateSourceServerLifecycleSchema = v.InferOutput<
  typeof ChangeServerLifeCycleStateSourceServerLifecycleSchema
>

export const ChangeServerLifeCycleStateRequestSchema = v.object({
  lifeCycle: v.intersect([
    ChangeServerLifeCycleStateSourceServerLifecycleSchema,
    v.pipe(
      v.any(),
      v.description('The request to change the source server migration lifecycle state.'),
    ),
  ]),
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(
      v.any(),
      v.description(
        'The request to change the source server migration lifecycle state by source server ID.',
      ),
    ),
  ]),
})

export type ChangeServerLifeCycleStateRequestSchema = v.InferOutput<
  typeof ChangeServerLifeCycleStateRequestSchema
>

export const ClientIdempotencyTokenSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(64),
)

export type ClientIdempotencyTokenSchema = v.InferOutput<typeof ClientIdempotencyTokenSchema>

export const CreateApplicationRequestSchema = v.object({
  description: v.optional(
    v.intersect([
      ApplicationDescriptionSchema,
      v.pipe(v.any(), v.description('Application description.')),
    ]),
  ),
  name: v.intersect([ApplicationNameSchema, v.pipe(v.any(), v.description('Application name.'))]),
  tags: v.optional(
    v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Application tags.'))]),
  ),
})

export type CreateApplicationRequestSchema = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateLaunchConfigurationTemplateRequestSchema = v.partial(
  v.object({
    associatePublicIpAddress: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Associate public Ip address.')),
    ]),
    bootMode: v.intersect([
      BootModeSchema,
      v.pipe(v.any(), v.description('Launch configuration template boot mode.')),
    ]),
    copyPrivateIp: v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy private Ip.'))]),
    copyTags: v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy tags.'))]),
    enableMapAutoTagging: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Enable map auto tagging.')),
    ]),
    largeVolumeConf: v.intersect([
      LaunchTemplateDiskConfSchema,
      v.pipe(v.any(), v.description('Large volume config.')),
    ]),
    launchDisposition: v.intersect([
      LaunchDispositionSchema,
      v.pipe(v.any(), v.description('Launch disposition.')),
    ]),
    licensing: LicensingSchema,
    mapAutoTaggingMpeID: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('Launch configuration template map auto tagging MPE ID.')),
    ]),
    postLaunchActions: v.intersect([
      PostLaunchActionsSchema,
      v.pipe(v.any(), v.description('Launch configuration template post launch actions.')),
    ]),
    smallVolumeConf: v.intersect([
      LaunchTemplateDiskConfSchema,
      v.pipe(v.any(), v.description('Small volume config.')),
    ]),
    smallVolumeMaxSize: v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description('Small volume maximum size.')),
    ]),
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to associate tags during creation of a Launch Configuration Template.',
        ),
      ),
    ]),
    targetInstanceTypeRightSizingMethod: v.intersect([
      TargetInstanceTypeRightSizingMethodSchema,
      v.pipe(v.any(), v.description('Target instance type right-sizing method.')),
    ]),
  }),
)

export type CreateLaunchConfigurationTemplateRequestSchema = v.InferOutput<
  typeof CreateLaunchConfigurationTemplateRequestSchema
>

export const CreateReplicationConfigurationTemplateRequestSchema = v.object({
  associateDefaultSecurityGroup: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
      ),
    ),
  ]),
  bandwidthThrottling: v.intersect([
    PositiveIntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to configure bandwidth throttling during Replication Settings template creation.',
      ),
    ),
  ]),
  createPublicIP: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description('Request to create Public IP during Replication Settings template creation.'),
    ),
  ]),
  dataPlaneRouting: v.intersect([
    ReplicationConfigurationDataPlaneRoutingSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to configure data plane routing during Replication Settings template creation.',
      ),
    ),
  ]),
  defaultLargeStagingDiskType: v.intersect([
    ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
      ),
    ),
  ]),
  ebsEncryption: v.intersect([
    ReplicationConfigurationEbsEncryptionSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to configure EBS encryption during Replication Settings template creation.',
      ),
    ),
  ]),
  ebsEncryptionKeyArn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure an EBS encryption key during Replication Settings template creation.',
        ),
      ),
    ]),
  ),
  replicationServerInstanceType: v.intersect([
    EC2InstanceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to configure the Replication Server instance type during Replication Settings template creation.',
      ),
    ),
  ]),
  replicationServersSecurityGroupsIDs: v.intersect([
    ReplicationServersSecurityGroupsIDsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
      ),
    ),
  ]),
  stagingAreaSubnetId: v.intersect([
    SubnetIDSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
      ),
    ),
  ]),
  stagingAreaTags: v.intersect([
    TagsMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to configure Staging Area tags during Replication Settings template creation.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagsMapSchema,
      v.pipe(
        v.any(),
        v.description('Request to configure tags during Replication Settings template creation.'),
      ),
    ]),
  ),
  useDedicatedReplicationServer: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to use Dedicated Replication Servers during Replication Settings template creation.',
      ),
    ),
  ]),
})

export type CreateReplicationConfigurationTemplateRequestSchema = v.InferOutput<
  typeof CreateReplicationConfigurationTemplateRequestSchema
>

export const CreateWaveRequestSchema = v.object({
  description: v.optional(
    v.intersect([WaveDescriptionSchema, v.pipe(v.any(), v.description('Wave description.'))]),
  ),
  name: v.intersect([WaveNameSchema, v.pipe(v.any(), v.description('Wave name.'))]),
  tags: v.optional(v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Wave tags.'))])),
})

export type CreateWaveRequestSchema = v.InferOutput<typeof CreateWaveRequestSchema>

export const DeleteApplicationRequestSchema = v.object({
  applicationID: v.intersect([
    ApplicationIDSchema,
    v.pipe(v.any(), v.description('Application ID.')),
  ]),
})

export type DeleteApplicationRequestSchema = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteJobRequestSchema = v.object({
  jobID: v.intersect([
    JobIDSchema,
    v.pipe(v.any(), v.description('Request to delete Job from service by Job ID.')),
  ]),
})

export type DeleteJobRequestSchema = v.InferOutput<typeof DeleteJobRequestSchema>

export const DeleteLaunchConfigurationTemplateRequestSchema = v.object({
  launchConfigurationTemplateID: v.intersect([
    LaunchConfigurationTemplateIDSchema,
    v.pipe(v.any(), v.description('ID of resource to be deleted.')),
  ]),
})

export type DeleteLaunchConfigurationTemplateRequestSchema = v.InferOutput<
  typeof DeleteLaunchConfigurationTemplateRequestSchema
>

export const DeleteReplicationConfigurationTemplateRequestSchema = v.object({
  replicationConfigurationTemplateID: v.intersect([
    ReplicationConfigurationTemplateIDSchema,
    v.pipe(
      v.any(),
      v.description(
        'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
      ),
    ),
  ]),
})

export type DeleteReplicationConfigurationTemplateRequestSchema = v.InferOutput<
  typeof DeleteReplicationConfigurationTemplateRequestSchema
>

export const DeleteSourceServerRequestSchema = v.object({
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Request to delete Source Server from service by Server ID.')),
  ]),
})

export type DeleteSourceServerRequestSchema = v.InferOutput<typeof DeleteSourceServerRequestSchema>

export const DeleteVcenterClientRequestSchema = v.object({
  vcenterClientID: v.intersect([
    VcenterClientIDSchema,
    v.pipe(v.any(), v.description('ID of resource to be deleted.')),
  ]),
})

export type DeleteVcenterClientRequestSchema = v.InferOutput<
  typeof DeleteVcenterClientRequestSchema
>

export const DeleteWaveRequestSchema = v.object({
  waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
})

export type DeleteWaveRequestSchema = v.InferOutput<typeof DeleteWaveRequestSchema>

export const MaxResultsTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxResultsTypeSchema = v.InferOutput<typeof MaxResultsTypeSchema>

export const DescribeJobLogItemsRequestSchema = v.object({
  jobID: v.intersect([
    JobIDSchema,
    v.pipe(v.any(), v.description('Request to describe Job log job ID.')),
  ]),
  maxResults: v.optional(
    v.intersect([
      MaxResultsTypeSchema,
      v.pipe(v.any(), v.description('Request to describe Job log item maximum results.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Request to describe Job log next token.')),
    ]),
  ),
})

export type DescribeJobLogItemsRequestSchema = v.InferOutput<
  typeof DescribeJobLogItemsRequestSchema
>

export const DescribeJobsRequestFiltersSchema = v.pipe(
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
)

export type DescribeJobsRequestFiltersSchema = v.InferOutput<
  typeof DescribeJobsRequestFiltersSchema
>

export const DescribeJobsRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      DescribeJobsRequestFiltersSchema,
      v.pipe(v.any(), v.description('Request to describe Job log filters.')),
    ]),
    maxResults: v.intersect([
      MaxResultsTypeSchema,
      v.pipe(v.any(), v.description('Request to describe job log items by max results.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Request to describe job log items by next token.')),
    ]),
  }),
)

export type DescribeJobsRequestSchema = v.InferOutput<typeof DescribeJobsRequestSchema>

export const LaunchConfigurationTemplateIDsSchema = v.pipe(
  v.array(LaunchConfigurationTemplateIDSchema),
  v.minLength(0),
  v.maxLength(200),
)

export type LaunchConfigurationTemplateIDsSchema = v.InferOutput<
  typeof LaunchConfigurationTemplateIDsSchema
>

export const DescribeLaunchConfigurationTemplatesRequestSchema = v.partial(
  v.object({
    launchConfigurationTemplateIDs: v.intersect([
      LaunchConfigurationTemplateIDsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsTypeSchema,
      v.pipe(
        v.any(),
        v.description('Maximum results to be returned in DescribeLaunchConfigurationTemplates.'),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('Next pagination token returned from DescribeLaunchConfigurationTemplates.'),
      ),
    ]),
  }),
)

export type DescribeLaunchConfigurationTemplatesRequestSchema = v.InferOutput<
  typeof DescribeLaunchConfigurationTemplatesRequestSchema
>

export const ReplicationConfigurationTemplateIDsSchema = v.pipe(
  v.array(ReplicationConfigurationTemplateIDSchema),
  v.minLength(0),
  v.maxLength(200),
)

export type ReplicationConfigurationTemplateIDsSchema = v.InferOutput<
  typeof ReplicationConfigurationTemplateIDsSchema
>

export const DescribeReplicationConfigurationTemplatesRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      MaxResultsTypeSchema,
      v.pipe(
        v.any(),
        v.description('Request to describe Replication Configuration template by max results.'),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('Request to describe Replication Configuration template by next token.'),
      ),
    ]),
    replicationConfigurationTemplateIDs: v.intersect([
      ReplicationConfigurationTemplateIDsSchema,
      v.pipe(
        v.any(),
        v.description('Request to describe Replication Configuration template by template IDs.'),
      ),
    ]),
  }),
)

export type DescribeReplicationConfigurationTemplatesRequestSchema = v.InferOutput<
  typeof DescribeReplicationConfigurationTemplatesRequestSchema
>

export const DescribeSourceServersRequestFiltersSchema = v.pipe(
  v.partial(
    v.object({
      applicationIDs: v.intersect([
        DescribeSourceServersRequestApplicationIDsSchema,
        v.pipe(v.any(), v.description('Request to filter Source Servers list by application IDs.')),
      ]),
      isArchived: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Request to filter Source Servers list by archived.')),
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
)

export type DescribeSourceServersRequestFiltersSchema = v.InferOutput<
  typeof DescribeSourceServersRequestFiltersSchema
>

export const DescribeSourceServersRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      DescribeSourceServersRequestFiltersSchema,
      v.pipe(v.any(), v.description('Request to filter Source Servers list.')),
    ]),
    maxResults: v.intersect([
      MaxResultsTypeSchema,
      v.pipe(v.any(), v.description('Request to filter Source Servers list by maximum results.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Request to filter Source Servers list by next token.')),
    ]),
  }),
)

export type DescribeSourceServersRequestSchema = v.InferOutput<
  typeof DescribeSourceServersRequestSchema
>

export const DescribeVcenterClientsRequestSchema = v.partial(v.object({}))

export type DescribeVcenterClientsRequestSchema = v.InferOutput<
  typeof DescribeVcenterClientsRequestSchema
>

export const DisassociateApplicationsRequestSchema = v.object({
  applicationIDs: v.intersect([
    ApplicationIDsSchema,
    v.pipe(v.any(), v.description('Application IDs list.')),
  ]),
  waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
})

export type DisassociateApplicationsRequestSchema = v.InferOutput<
  typeof DisassociateApplicationsRequestSchema
>

export const DisassociateSourceServersRequestSourceServerIDsSchema = v.pipe(
  v.array(SourceServerIDSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type DisassociateSourceServersRequestSourceServerIDsSchema = v.InferOutput<
  typeof DisassociateSourceServersRequestSourceServerIDsSchema
>

export const DisassociateSourceServersRequestSchema = v.object({
  applicationID: v.intersect([
    ApplicationIDSchema,
    v.pipe(v.any(), v.description('Application ID.')),
  ]),
  sourceServerIDs: v.intersect([
    DisassociateSourceServersRequestSourceServerIDsSchema,
    v.pipe(v.any(), v.description('Source server IDs list.')),
  ]),
})

export type DisassociateSourceServersRequestSchema = v.InferOutput<
  typeof DisassociateSourceServersRequestSchema
>

export const DisconnectFromServiceRequestSchema = v.object({
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(
      v.any(),
      v.description('Request to disconnect Source Server from service by Server ID.'),
    ),
  ]),
})

export type DisconnectFromServiceRequestSchema = v.InferOutput<
  typeof DisconnectFromServiceRequestSchema
>

export const FinalizeCutoverRequestSchema = v.object({
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Request to finalize Cutover by Source Server ID.')),
  ]),
})

export type FinalizeCutoverRequestSchema = v.InferOutput<typeof FinalizeCutoverRequestSchema>

export const GetLaunchConfigurationRequestSchema = v.object({
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(
      v.any(),
      v.description('Request to get Launch Configuration information by Source Server ID.'),
    ),
  ]),
})

export type GetLaunchConfigurationRequestSchema = v.InferOutput<
  typeof GetLaunchConfigurationRequestSchema
>

export const GetReplicationConfigurationRequestSchema = v.object({
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Request to get Replication Configuration by Source Server ID.')),
  ]),
})

export type GetReplicationConfigurationRequestSchema = v.InferOutput<
  typeof GetReplicationConfigurationRequestSchema
>

export const InitializeServiceRequestSchema = v.partial(v.object({}))

export type InitializeServiceRequestSchema = v.InferOutput<typeof InitializeServiceRequestSchema>

export const ListApplicationsRequestFiltersSchema = v.pipe(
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
)

export type ListApplicationsRequestFiltersSchema = v.InferOutput<
  typeof ListApplicationsRequestFiltersSchema
>

export const ListApplicationsRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      ListApplicationsRequestFiltersSchema,
      v.pipe(v.any(), v.description('Applications list filters.')),
    ]),
    maxResults: v.intersect([
      MaxResultsTypeSchema,
      v.pipe(v.any(), v.description('Maximum results to return when listing applications.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Request next token.')),
    ]),
  }),
)

export type ListApplicationsRequestSchema = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ListExportErrorsRequestSchema = v.pipe(
  v.object({
    exportID: v.intersect([
      ExportIDSchema,
      v.pipe(v.any(), v.description('List export errors request export id.')),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('List export errors request max results.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('List export errors request next token.')),
      ]),
    ),
  }),
  v.description('List export errors request.'),
)

export type ListExportErrorsRequestSchema = v.InferOutput<typeof ListExportErrorsRequestSchema>

export const ListExportsRequestFiltersSchema = v.pipe(
  v.partial(
    v.object({
      exportIDs: v.intersect([
        ListExportsRequestFiltersExportIDsSchema,
        v.pipe(v.any(), v.description('List exports request filters export ids.')),
      ]),
    }),
  ),
  v.description('List exports request filters.'),
)

export type ListExportsRequestFiltersSchema = v.InferOutput<typeof ListExportsRequestFiltersSchema>

export const ListExportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: ListExportsRequestFiltersSchema,
      maxResults: v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('List export request max results.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('List export request next token.')),
      ]),
    }),
  ),
  v.description('List export request.'),
)

export type ListExportsRequestSchema = v.InferOutput<typeof ListExportsRequestSchema>

export const ListImportErrorsRequestSchema = v.pipe(
  v.object({
    importID: v.intersect([
      ImportIDSchema,
      v.pipe(v.any(), v.description('List import errors request import id.')),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('List import errors request max results.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('List import errors request next token.')),
      ]),
    ),
  }),
  v.description('List import errors request.'),
)

export type ListImportErrorsRequestSchema = v.InferOutput<typeof ListImportErrorsRequestSchema>

export const ListImportsRequestFiltersSchema = v.pipe(
  v.partial(
    v.object({
      importIDs: v.intersect([
        ImportIDsFilterSchema,
        v.pipe(v.any(), v.description('List imports request filters import IDs.')),
      ]),
    }),
  ),
  v.description('List imports request filters.'),
)

export type ListImportsRequestFiltersSchema = v.InferOutput<typeof ListImportsRequestFiltersSchema>

export const ListImportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        ListImportsRequestFiltersSchema,
        v.pipe(v.any(), v.description('List imports request filters.')),
      ]),
      maxResults: v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('List imports request max results.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('List imports request next token.')),
      ]),
    }),
  ),
  v.description('List imports request.'),
)

export type ListImportsRequestSchema = v.InferOutput<typeof ListImportsRequestSchema>

export const SourceServerActionsRequestFiltersSchema = v.pipe(
  v.partial(
    v.object({
      actionIDs: v.intersect([
        ActionIDsSchema,
        v.pipe(
          v.any(),
          v.description('Action IDs to filter source server post migration custom actions by.'),
        ),
      ]),
    }),
  ),
  v.description('Source server post migration custom action filters.'),
)

export type SourceServerActionsRequestFiltersSchema = v.InferOutput<
  typeof SourceServerActionsRequestFiltersSchema
>

export const ListSourceServerActionsRequestSchema = v.object({
  filters: v.optional(
    v.intersect([
      SourceServerActionsRequestFiltersSchema,
      v.pipe(
        v.any(),
        v.description('Filters to apply when listing source server post migration custom actions.'),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum amount of items to return when listing source server post migration custom actions.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Next token to use when listing source server post migration custom actions.',
        ),
      ),
    ]),
  ),
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Source server ID.')),
  ]),
})

export type ListSourceServerActionsRequestSchema = v.InferOutput<
  typeof ListSourceServerActionsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const TemplateActionsRequestFiltersSchema = v.pipe(
  v.partial(
    v.object({
      actionIDs: v.intersect([
        ActionIDsSchema,
        v.pipe(
          v.any(),
          v.description('Action IDs to filter template post migration custom actions by.'),
        ),
      ]),
    }),
  ),
  v.description('Template post migration custom action filters.'),
)

export type TemplateActionsRequestFiltersSchema = v.InferOutput<
  typeof TemplateActionsRequestFiltersSchema
>

export const ListTemplateActionsRequestSchema = v.object({
  filters: v.optional(
    v.intersect([
      TemplateActionsRequestFiltersSchema,
      v.pipe(
        v.any(),
        v.description('Filters to apply when listing template post migration custom actions.'),
      ),
    ]),
  ),
  launchConfigurationTemplateID: v.intersect([
    LaunchConfigurationTemplateIDSchema,
    v.pipe(v.any(), v.description('Launch configuration template ID.')),
  ]),
  maxResults: v.optional(
    v.intersect([
      MaxResultsTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum amount of items to return when listing template post migration custom actions.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('Next token to use when listing template post migration custom actions.'),
      ),
    ]),
  ),
})

export type ListTemplateActionsRequestSchema = v.InferOutput<
  typeof ListTemplateActionsRequestSchema
>

export const ListWavesRequestFiltersSchema = v.pipe(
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
)

export type ListWavesRequestFiltersSchema = v.InferOutput<typeof ListWavesRequestFiltersSchema>

export const ListWavesRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      ListWavesRequestFiltersSchema,
      v.pipe(v.any(), v.description('Waves list filters.')),
    ]),
    maxResults: v.intersect([
      MaxResultsTypeSchema,
      v.pipe(v.any(), v.description('Maximum results to return when listing waves.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Request next token.')),
    ]),
  }),
)

export type ListWavesRequestSchema = v.InferOutput<typeof ListWavesRequestSchema>

export const MarkAsArchivedRequestSchema = v.object({
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Mark as archived by Source Server ID.')),
  ]),
})

export type MarkAsArchivedRequestSchema = v.InferOutput<typeof MarkAsArchivedRequestSchema>

export const PutSourceServerActionRequestSchema = v.object({
  actionID: v.intersect([
    ActionIDSchema,
    v.pipe(v.any(), v.description('Source server post migration custom action ID.')),
  ]),
  actionName: v.intersect([
    ActionNameSchema,
    v.pipe(v.any(), v.description('Source server post migration custom action name.')),
  ]),
  active: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action active status.')),
    ]),
  ),
  category: v.optional(
    v.intersect([
      ActionCategorySchema,
      v.pipe(v.any(), v.description('Source server post migration custom action category.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      ActionDescriptionSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action description.')),
    ]),
  ),
  documentIdentifier: v.intersect([
    BoundedStringSchema,
    v.pipe(
      v.any(),
      v.description('Source server post migration custom action document identifier.'),
    ),
  ]),
  documentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action document version.'),
      ),
    ]),
  ),
  externalParameters: v.optional(
    v.intersect([
      SsmDocumentExternalParametersSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action external parameters.'),
      ),
    ]),
  ),
  mustSucceedForCutover: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action must succeed for cutover.'),
      ),
    ]),
  ),
  order: v.intersect([
    OrderTypeSchema,
    v.pipe(v.any(), v.description('Source server post migration custom action order.')),
  ]),
  parameters: v.optional(
    v.intersect([
      SsmDocumentParametersSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action parameters.')),
    ]),
  ),
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Source server ID.')),
  ]),
  timeoutSeconds: v.optional(
    v.intersect([
      StrictlyPositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action timeout in seconds.'),
      ),
    ]),
  ),
})

export type PutSourceServerActionRequestSchema = v.InferOutput<
  typeof PutSourceServerActionRequestSchema
>

export const PutTemplateActionRequestSchema = v.object({
  actionID: v.intersect([
    ActionIDSchema,
    v.pipe(v.any(), v.description('Template post migration custom action ID.')),
  ]),
  actionName: v.intersect([
    BoundedStringSchema,
    v.pipe(v.any(), v.description('Template post migration custom action name.')),
  ]),
  active: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Template post migration custom action active status.')),
    ]),
  ),
  category: v.optional(
    v.intersect([
      ActionCategorySchema,
      v.pipe(v.any(), v.description('Template post migration custom action category.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      ActionDescriptionSchema,
      v.pipe(v.any(), v.description('Template post migration custom action description.')),
    ]),
  ),
  documentIdentifier: v.intersect([
    BoundedStringSchema,
    v.pipe(v.any(), v.description('Template post migration custom action document identifier.')),
  ]),
  documentVersion: v.optional(
    v.intersect([
      DocumentVersionSchema,
      v.pipe(v.any(), v.description('Template post migration custom action document version.')),
    ]),
  ),
  externalParameters: v.optional(
    v.intersect([
      SsmDocumentExternalParametersSchema,
      v.pipe(v.any(), v.description('Template post migration custom action external parameters.')),
    ]),
  ),
  launchConfigurationTemplateID: v.intersect([
    LaunchConfigurationTemplateIDSchema,
    v.pipe(v.any(), v.description('Launch configuration template ID.')),
  ]),
  mustSucceedForCutover: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Template post migration custom action must succeed for cutover.'),
      ),
    ]),
  ),
  operatingSystem: v.optional(
    v.intersect([
      OperatingSystemStringSchema,
      v.pipe(
        v.any(),
        v.description('Operating system eligible for this template post migration custom action.'),
      ),
    ]),
  ),
  order: v.intersect([
    OrderTypeSchema,
    v.pipe(v.any(), v.description('Template post migration custom action order.')),
  ]),
  parameters: v.optional(
    v.intersect([
      SsmDocumentParametersSchema,
      v.pipe(v.any(), v.description('Template post migration custom action parameters.')),
    ]),
  ),
  timeoutSeconds: v.optional(
    v.intersect([
      StrictlyPositiveIntegerSchema,
      v.pipe(v.any(), v.description('Template post migration custom action timeout in seconds.')),
    ]),
  ),
})

export type PutTemplateActionRequestSchema = v.InferOutput<typeof PutTemplateActionRequestSchema>

export const RemoveSourceServerActionRequestSchema = v.object({
  actionID: v.intersect([
    ActionIDSchema,
    v.pipe(v.any(), v.description('Source server post migration custom action ID to remove.')),
  ]),
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(
      v.any(),
      v.description('Source server ID of the post migration custom action to remove.'),
    ),
  ]),
})

export type RemoveSourceServerActionRequestSchema = v.InferOutput<
  typeof RemoveSourceServerActionRequestSchema
>

export const RemoveTemplateActionRequestSchema = v.object({
  actionID: v.intersect([
    ActionIDSchema,
    v.pipe(v.any(), v.description('Template post migration custom action ID to remove.')),
  ]),
  launchConfigurationTemplateID: v.intersect([
    LaunchConfigurationTemplateIDSchema,
    v.pipe(
      v.any(),
      v.description(
        'Launch configuration template ID of the post migration custom action to remove.',
      ),
    ),
  ]),
})

export type RemoveTemplateActionRequestSchema = v.InferOutput<
  typeof RemoveTemplateActionRequestSchema
>

export const RetryDataReplicationRequestSchema = v.object({
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Retry data replication for Source Server ID.')),
  ]),
})

export type RetryDataReplicationRequestSchema = v.InferOutput<
  typeof RetryDataReplicationRequestSchema
>

export const SsmDocumentParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z0-9])+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type SsmDocumentParameterNameSchema = v.InferOutput<typeof SsmDocumentParameterNameSchema>

export const StartCutoverRequestSourceServerIDsSchema = v.pipe(
  v.array(SourceServerIDSchema),
  v.minLength(1),
  v.maxLength(200),
)

export type StartCutoverRequestSourceServerIDsSchema = v.InferOutput<
  typeof StartCutoverRequestSourceServerIDsSchema
>

export const StartCutoverRequestSchema = v.object({
  sourceServerIDs: v.intersect([
    StartCutoverRequestSourceServerIDsSchema,
    v.pipe(v.any(), v.description('Start Cutover by Source Server IDs.')),
  ]),
  tags: v.optional(
    v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Start Cutover by Tags.'))]),
  ),
})

export type StartCutoverRequestSchema = v.InferOutput<typeof StartCutoverRequestSchema>

export const StartExportRequestSchema = v.pipe(
  v.object({
    s3Bucket: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description('Start export request s3 bucket.')),
    ]),
    s3BucketOwner: v.optional(
      v.intersect([
        AccountIDSchema,
        v.pipe(v.any(), v.description('Start export request s3 bucket owner.')),
      ]),
    ),
    s3Key: v.intersect([
      S3KeySchema,
      v.pipe(v.any(), v.description('Start export request s3key.')),
    ]),
  }),
  v.description('Start export request.'),
)

export type StartExportRequestSchema = v.InferOutput<typeof StartExportRequestSchema>

export const StartImportRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientIdempotencyTokenSchema,
        v.pipe(v.any(), v.description('Start import request client token.')),
      ]),
    ),
    s3BucketSource: v.intersect([
      S3BucketSourceSchema,
      v.pipe(v.any(), v.description('Start import request s3 bucket source.')),
    ]),
  }),
  v.description('Start import request.'),
)

export type StartImportRequestSchema = v.InferOutput<typeof StartImportRequestSchema>

export const StartReplicationRequestSchema = v.object({
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('ID of source server on which to start replication.')),
  ]),
})

export type StartReplicationRequestSchema = v.InferOutput<typeof StartReplicationRequestSchema>

export const StartTestRequestSourceServerIDsSchema = v.pipe(
  v.array(SourceServerIDSchema),
  v.minLength(1),
  v.maxLength(200),
)

export type StartTestRequestSourceServerIDsSchema = v.InferOutput<
  typeof StartTestRequestSourceServerIDsSchema
>

export const StartTestRequestSchema = v.object({
  sourceServerIDs: v.intersect([
    StartTestRequestSourceServerIDsSchema,
    v.pipe(v.any(), v.description('Start Test for Source Server IDs.')),
  ]),
  tags: v.optional(
    v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Start Test by Tags.'))]),
  ),
})

export type StartTestRequestSchema = v.InferOutput<typeof StartTestRequestSchema>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeysSchema = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Tag resource by Tags.'))]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const TerminateTargetInstancesRequestSourceServerIDsSchema = v.pipe(
  v.array(SourceServerIDSchema),
  v.minLength(1),
  v.maxLength(200),
)

export type TerminateTargetInstancesRequestSourceServerIDsSchema = v.InferOutput<
  typeof TerminateTargetInstancesRequestSourceServerIDsSchema
>

export const TerminateTargetInstancesRequestSchema = v.object({
  sourceServerIDs: v.intersect([
    TerminateTargetInstancesRequestSourceServerIDsSchema,
    v.pipe(v.any(), v.description('Terminate Target instance by Source Server IDs.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Terminate Target instance by Tags.')),
    ]),
  ),
})

export type TerminateTargetInstancesRequestSchema = v.InferOutput<
  typeof TerminateTargetInstancesRequestSchema
>

export const UnarchiveApplicationRequestSchema = v.object({
  applicationID: v.intersect([
    ApplicationIDSchema,
    v.pipe(v.any(), v.description('Application ID.')),
  ]),
})

export type UnarchiveApplicationRequestSchema = v.InferOutput<
  typeof UnarchiveApplicationRequestSchema
>

export const UnarchiveWaveRequestSchema = v.object({
  waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
})

export type UnarchiveWaveRequestSchema = v.InferOutput<typeof UnarchiveWaveRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = v.object({
  applicationID: v.intersect([
    ApplicationIDSchema,
    v.pipe(v.any(), v.description('Application ID.')),
  ]),
  description: v.optional(
    v.intersect([
      ApplicationDescriptionSchema,
      v.pipe(v.any(), v.description('Application description.')),
    ]),
  ),
  name: v.optional(
    v.intersect([ApplicationNameSchema, v.pipe(v.any(), v.description('Application name.'))]),
  ),
})

export type UpdateApplicationRequestSchema = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateLaunchConfigurationRequestSchema = v.object({
  bootMode: v.optional(
    v.intersect([
      BootModeSchema,
      v.pipe(v.any(), v.description('Update Launch configuration boot mode request.')),
    ]),
  ),
  copyPrivateIp: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Update Launch configuration copy Private IP request.')),
    ]),
  ),
  copyTags: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Update Launch configuration copy Tags request.')),
    ]),
  ),
  enableMapAutoTagging: v.optional(
    v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Enable map auto tagging.'))]),
  ),
  launchDisposition: v.optional(
    v.intersect([
      LaunchDispositionSchema,
      v.pipe(v.any(), v.description('Update Launch configuration launch disposition request.')),
    ]),
  ),
  licensing: v.optional(
    v.intersect([
      LicensingSchema,
      v.pipe(v.any(), v.description('Update Launch configuration licensing request.')),
    ]),
  ),
  mapAutoTaggingMpeID: v.optional(
    v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('Launch configuration map auto tagging MPE ID.')),
    ]),
  ),
  name: v.optional(
    v.intersect([
      SmallBoundedStringSchema,
      v.pipe(v.any(), v.description('Update Launch configuration name request.')),
    ]),
  ),
  postLaunchActions: v.optional(PostLaunchActionsSchema),
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Update Launch configuration by Source Server ID request.')),
  ]),
  targetInstanceTypeRightSizingMethod: v.optional(
    v.intersect([
      TargetInstanceTypeRightSizingMethodSchema,
      v.pipe(
        v.any(),
        v.description('Update Launch configuration Target instance right sizing request.'),
      ),
    ]),
  ),
})

export type UpdateLaunchConfigurationRequestSchema = v.InferOutput<
  typeof UpdateLaunchConfigurationRequestSchema
>

export const UpdateLaunchConfigurationTemplateRequestSchema = v.object({
  associatePublicIpAddress: v.optional(
    v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Associate public Ip address.'))]),
  ),
  bootMode: v.optional(
    v.intersect([
      BootModeSchema,
      v.pipe(v.any(), v.description('Launch configuration template boot mode.')),
    ]),
  ),
  copyPrivateIp: v.optional(
    v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy private Ip.'))]),
  ),
  copyTags: v.optional(v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy tags.'))])),
  enableMapAutoTagging: v.optional(
    v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Enable map auto tagging.'))]),
  ),
  largeVolumeConf: v.optional(
    v.intersect([
      LaunchTemplateDiskConfSchema,
      v.pipe(v.any(), v.description('Large volume config.')),
    ]),
  ),
  launchConfigurationTemplateID: v.intersect([
    LaunchConfigurationTemplateIDSchema,
    v.pipe(v.any(), v.description('Launch Configuration Template ID.')),
  ]),
  launchDisposition: v.optional(
    v.intersect([LaunchDispositionSchema, v.pipe(v.any(), v.description('Launch disposition.'))]),
  ),
  licensing: v.optional(LicensingSchema),
  mapAutoTaggingMpeID: v.optional(
    v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('Launch configuration template map auto tagging MPE ID.')),
    ]),
  ),
  postLaunchActions: v.optional(
    v.intersect([
      PostLaunchActionsSchema,
      v.pipe(
        v.any(),
        v.description('Post Launch Action to execute on the Test or Cutover instance.'),
      ),
    ]),
  ),
  smallVolumeConf: v.optional(
    v.intersect([
      LaunchTemplateDiskConfSchema,
      v.pipe(v.any(), v.description('Small volume config.')),
    ]),
  ),
  smallVolumeMaxSize: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description('Small volume maximum size.')),
    ]),
  ),
  targetInstanceTypeRightSizingMethod: v.optional(
    v.intersect([
      TargetInstanceTypeRightSizingMethodSchema,
      v.pipe(v.any(), v.description('Target instance type right-sizing method.')),
    ]),
  ),
})

export type UpdateLaunchConfigurationTemplateRequestSchema = v.InferOutput<
  typeof UpdateLaunchConfigurationTemplateRequestSchema
>

export const UpdateReplicationConfigurationRequestSchema = v.object({
  associateDefaultSecurityGroup: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update replication configuration associate default Application Migration Service Security group request.',
        ),
      ),
    ]),
  ),
  bandwidthThrottling: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration bandwidth throttling request.'),
      ),
    ]),
  ),
  createPublicIP: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Update replication configuration create Public IP request.')),
    ]),
  ),
  dataPlaneRouting: v.optional(
    v.intersect([
      ReplicationConfigurationDataPlaneRoutingSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration data plane routing request.'),
      ),
    ]),
  ),
  defaultLargeStagingDiskType: v.optional(
    v.intersect([
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update replication configuration use default large Staging Disk type request.',
        ),
      ),
    ]),
  ),
  ebsEncryption: v.optional(
    v.intersect([
      ReplicationConfigurationEbsEncryptionSchema,
      v.pipe(v.any(), v.description('Update replication configuration EBS encryption request.')),
    ]),
  ),
  ebsEncryptionKeyArn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration EBS encryption key ARN request.'),
      ),
    ]),
  ),
  name: v.optional(
    v.intersect([
      SmallBoundedStringSchema,
      v.pipe(v.any(), v.description('Update replication configuration name request.')),
    ]),
  ),
  replicatedDisks: v.optional(
    v.intersect([
      ReplicationConfigurationReplicatedDisksSchema,
      v.pipe(v.any(), v.description('Update replication configuration replicated disks request.')),
    ]),
  ),
  replicationServerInstanceType: v.optional(
    v.intersect([
      EC2InstanceTypeSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration Replication Server instance type request.'),
      ),
    ]),
  ),
  replicationServersSecurityGroupsIDs: v.optional(
    v.intersect([
      ReplicationServersSecurityGroupsIDsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update replication configuration Replication Server Security Groups IDs request.',
        ),
      ),
    ]),
  ),
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('Update replication configuration Source Server ID request.')),
  ]),
  stagingAreaSubnetId: v.optional(
    v.intersect([
      SubnetIDSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration Staging Area subnet request.'),
      ),
    ]),
  ),
  stagingAreaTags: v.optional(
    v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Update replication configuration Staging Area Tags request.')),
    ]),
  ),
  useDedicatedReplicationServer: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration use dedicated Replication Server request.'),
      ),
    ]),
  ),
})

export type UpdateReplicationConfigurationRequestSchema = v.InferOutput<
  typeof UpdateReplicationConfigurationRequestSchema
>

export const UpdateReplicationConfigurationTemplateRequestSchema = v.object({
  arn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(v.any(), v.description('Update replication configuration template ARN request.')),
    ]),
  ),
  associateDefaultSecurityGroup: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update replication configuration template associate default Application Migration Service Security group request.',
        ),
      ),
    ]),
  ),
  bandwidthThrottling: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration template bandwidth throttling request.'),
      ),
    ]),
  ),
  createPublicIP: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration template create Public IP request.'),
      ),
    ]),
  ),
  dataPlaneRouting: v.optional(
    v.intersect([
      ReplicationConfigurationDataPlaneRoutingSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration template data plane routing request.'),
      ),
    ]),
  ),
  defaultLargeStagingDiskType: v.optional(
    v.intersect([
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update replication configuration template use default large Staging Disk type request.',
        ),
      ),
    ]),
  ),
  ebsEncryption: v.optional(
    v.intersect([
      ReplicationConfigurationEbsEncryptionSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration template EBS encryption request.'),
      ),
    ]),
  ),
  ebsEncryptionKeyArn: v.optional(
    v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration template EBS encryption key ARN request.'),
      ),
    ]),
  ),
  replicationConfigurationTemplateID: v.intersect([
    ReplicationConfigurationTemplateIDSchema,
    v.pipe(
      v.any(),
      v.description('Update replication configuration template template ID request.'),
    ),
  ]),
  replicationServerInstanceType: v.optional(
    v.intersect([
      EC2InstanceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update replication configuration template Replication Server instance type request.',
        ),
      ),
    ]),
  ),
  replicationServersSecurityGroupsIDs: v.optional(
    v.intersect([
      ReplicationServersSecurityGroupsIDsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update replication configuration template Replication Server Security groups IDs request.',
        ),
      ),
    ]),
  ),
  stagingAreaSubnetId: v.optional(
    v.intersect([
      SubnetIDSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration template Staging Area subnet ID request.'),
      ),
    ]),
  ),
  stagingAreaTags: v.optional(
    v.intersect([
      TagsMapSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration template Staging Area Tags request.'),
      ),
    ]),
  ),
  useDedicatedReplicationServer: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Update replication configuration template use dedicated Replication Server request.',
        ),
      ),
    ]),
  ),
})

export type UpdateReplicationConfigurationTemplateRequestSchema = v.InferOutput<
  typeof UpdateReplicationConfigurationTemplateRequestSchema
>

export const UpdateSourceServerReplicationTypeRequestSchema = v.object({
  replicationType: v.intersect([
    ReplicationTypeSchema,
    v.pipe(v.any(), v.description('Replication type to which to update source server.')),
  ]),
  sourceServerID: v.intersect([
    SourceServerIDSchema,
    v.pipe(v.any(), v.description('ID of source server on which to update replication type.')),
  ]),
})

export type UpdateSourceServerReplicationTypeRequestSchema = v.InferOutput<
  typeof UpdateSourceServerReplicationTypeRequestSchema
>

export const UpdateWaveRequestSchema = v.object({
  description: v.optional(
    v.intersect([WaveDescriptionSchema, v.pipe(v.any(), v.description('Wave description.'))]),
  ),
  name: v.optional(v.intersect([WaveNameSchema, v.pipe(v.any(), v.description('Wave name.'))])),
  waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
})

export type UpdateWaveRequestSchema = v.InferOutput<typeof UpdateWaveRequestSchema>
