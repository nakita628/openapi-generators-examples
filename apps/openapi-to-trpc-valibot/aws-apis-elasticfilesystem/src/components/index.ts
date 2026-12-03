import * as v from 'valibot'

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientTokenSchema = v.InferOutput<typeof ClientTokenSchema>

export const NameSchema = v.string()

export type NameSchema = v.InferOutput<typeof NameSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?![aA]{1}[wW]{1}[sS]{1}:)([\p{L}\p{Z}\p{N}_.:\/=+\-@]+)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.maxCodePoints(256),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description("The tag key (String). The key can't start with <code>aws:</code>."),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('The value of the tag key.')),
    ]),
  }),
  v.description(
    'A tag is a key-value pair. Allowed characters are letters, white space, and numbers that can be represented in UTF-8, and the following characters:<code> + - = . _ : /</code>.',
  ),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.array(TagSchema)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const AccessPointIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$/,
  ),
  v.maxCodePoints(128),
)

export type AccessPointIdSchema = v.InferOutput<typeof AccessPointIdSchema>

export const AccessPointArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}$/),
  v.maxCodePoints(128),
)

export type AccessPointArnSchema = v.InferOutput<typeof AccessPointArnSchema>

export const FileSystemIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
  ),
  v.maxCodePoints(128),
)

export type FileSystemIdSchema = v.InferOutput<typeof FileSystemIdSchema>

export const UidSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))

export type UidSchema = v.InferOutput<typeof UidSchema>

export const GidSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))

export type GidSchema = v.InferOutput<typeof GidSchema>

export const SecondaryGidsSchema = v.pipe(v.array(GidSchema), v.minLength(0), v.maxLength(16))

export type SecondaryGidsSchema = v.InferOutput<typeof SecondaryGidsSchema>

export const PosixUserSchema = v.pipe(
  v.object({
    Uid: v.intersect([
      UidSchema,
      v.pipe(
        v.any(),
        v.description(
          'The POSIX user ID used for all file system operations using this access point.',
        ),
      ),
    ]),
    Gid: v.intersect([
      GidSchema,
      v.pipe(
        v.any(),
        v.description(
          'The POSIX group ID used for all file system operations using this access point.',
        ),
      ),
    ]),
    SecondaryGids: v.optional(
      v.intersect([
        SecondaryGidsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Secondary POSIX group IDs used for all file system operations using this access point.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The full POSIX identity, including the user ID, group ID, and any secondary group IDs, on the access point that is used for all file system operations performed by NFS clients using the access point.',
  ),
)

export type PosixUserSchema = v.InferOutput<typeof PosixUserSchema>

export const PathSchema = v.pipe(
  v.string(),
  v.regex(/^(\/|(\/(?!\.)+[^$#<>;`|&?{}^*\/\n]+){1,4})$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type PathSchema = v.InferOutput<typeof PathSchema>

export const OwnerUidSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))

export type OwnerUidSchema = v.InferOutput<typeof OwnerUidSchema>

export const OwnerGidSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))

export type OwnerGidSchema = v.InferOutput<typeof OwnerGidSchema>

export const PermissionsSchema = v.pipe(
  v.string(),
  v.regex(/^[0-7]{3,4}$/),
  v.minCodePoints(3),
  v.maxCodePoints(4),
)

export type PermissionsSchema = v.InferOutput<typeof PermissionsSchema>

export const CreationInfoSchema = v.pipe(
  v.object({
    OwnerUid: v.intersect([
      OwnerUidSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the POSIX user ID to apply to the <code>RootDirectory</code>. Accepts values from 0 to 2^32 (4294967295).',
        ),
      ),
    ]),
    OwnerGid: v.intersect([
      OwnerGidSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the POSIX group ID to apply to the <code>RootDirectory</code>. Accepts values from 0 to 2^32 (4294967295).',
        ),
      ),
    ]),
    Permissions: v.intersect([
      PermissionsSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the POSIX permissions to apply to the <code>RootDirectory</code>, in the format of an octal number representing the file's mode bits.",
        ),
      ),
    ]),
  }),
  v.description(
    "<p>Required if the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist. Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code> &gt; <code>Path</code>. If the access point root directory does not exist, EFS creates it with these settings when a client connects to the access point. When specifying <code>CreationInfo</code>, you must include values for all properties. </p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
  ),
)

export type CreationInfoSchema = v.InferOutput<typeof CreationInfoSchema>

export const RootDirectorySchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the path on the EFS file system to expose as the root directory to NFS clients using the access point to access the EFS file system. A path can have up to four subdirectories. If the specified path does not exist, you are required to provide the <code>CreationInfo</code>.',
          ),
        ),
      ]),
      CreationInfo: v.intersect([
        CreationInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>(Optional) Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code>. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates the root directory using the <code>CreationInfo</code> settings when a client connects to an access point. When specifying the <code>CreationInfo</code>, you must provide values for all properties. </p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> &gt; <code>Path</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the directory on the Amazon EFS file system that the access point provides access to. The access point exposes the specified file system path as the root directory of your file system to applications using the access point. NFS clients using the access point can only access data in the access point's <code>RootDirectory</code> and it's subdirectories.",
  ),
)

export type RootDirectorySchema = v.InferOutput<typeof RootDirectorySchema>

export const AwsAccountIdSchema = v.pipe(
  v.string(),
  v.regex(/^(\d{12})|(\d{4}-\d{4}-\d{4})$/),
  v.maxCodePoints(14),
)

export type AwsAccountIdSchema = v.InferOutput<typeof AwsAccountIdSchema>

export const LifeCycleStateSchema = v.picklist([
  'creating',
  'available',
  'updating',
  'deleting',
  'deleted',
  'error',
])

export type LifeCycleStateSchema = v.InferOutput<typeof LifeCycleStateSchema>

export const AccessPointDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      ClientToken: v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The opaque string specified in the request to ensure idempotent creation.',
          ),
        ),
      ]),
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the access point. This is the value of the <code>Name</code> tag.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags associated with the access point, presented as an array of Tag objects.',
          ),
        ),
      ]),
      AccessPointId: v.intersect([
        AccessPointIdSchema,
        v.pipe(v.any(), v.description('The ID of the access point, assigned by Amazon EFS.')),
      ]),
      AccessPointArn: v.intersect([
        AccessPointArnSchema,
        v.pipe(
          v.any(),
          v.description('The unique Amazon Resource Name (ARN) associated with the access point.'),
        ),
      ]),
      FileSystemId: v.intersect([
        FileSystemIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the EFS file system that the access point applies to.'),
        ),
      ]),
      PosixUser: v.intersect([
        PosixUserSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full POSIX identity, including the user ID, group ID, and secondary group IDs on the access point that is used for all file operations by NFS clients using the access point.',
          ),
        ),
      ]),
      RootDirectory: v.intersect([
        RootDirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            'The directory on the Amazon EFS file system that the access point exposes as the root directory to NFS clients using the access point.',
          ),
        ),
      ]),
      OwnerId: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the Amazon Web Services account that owns the access point resource.',
          ),
        ),
      ]),
      LifeCycleState: v.intersect([
        LifeCycleStateSchema,
        v.pipe(v.any(), v.description('Identifies the lifecycle phase of the access point.')),
      ]),
    }),
  ),
  v.description('Provides a description of an EFS file system access point.'),
)

export type AccessPointDescriptionSchema = v.InferOutput<typeof AccessPointDescriptionSchema>

export const BadRequestSchema = v.any()

export type BadRequestSchema = v.InferOutput<typeof BadRequestSchema>

export const AccessPointAlreadyExistsSchema = v.any()

export type AccessPointAlreadyExistsSchema = v.InferOutput<typeof AccessPointAlreadyExistsSchema>

export const IncorrectFileSystemLifeCycleStateSchema = v.any()

export type IncorrectFileSystemLifeCycleStateSchema = v.InferOutput<
  typeof IncorrectFileSystemLifeCycleStateSchema
>

export const InternalServerErrorSchema = v.any()

export type InternalServerErrorSchema = v.InferOutput<typeof InternalServerErrorSchema>

export const FileSystemNotFoundSchema = v.any()

export type FileSystemNotFoundSchema = v.InferOutput<typeof FileSystemNotFoundSchema>

export const AccessPointLimitExceededSchema = v.any()

export type AccessPointLimitExceededSchema = v.InferOutput<typeof AccessPointLimitExceededSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const CreationTokenSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type CreationTokenSchema = v.InferOutput<typeof CreationTokenSchema>

export const FileSystemArnSchema = v.string()

export type FileSystemArnSchema = v.InferOutput<typeof FileSystemArnSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const MountTargetCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MountTargetCountSchema = v.InferOutput<typeof MountTargetCountSchema>

export const FileSystemSizeValueSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type FileSystemSizeValueSchema = v.InferOutput<typeof FileSystemSizeValueSchema>

export const FileSystemNullableSizeValueSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type FileSystemNullableSizeValueSchema = v.InferOutput<
  typeof FileSystemNullableSizeValueSchema
>

export const FileSystemSizeSchema = v.pipe(
  v.object({
    Value: v.intersect([
      FileSystemSizeValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The latest known metered size (in bytes) of data stored in the file system.',
        ),
      ),
    ]),
    Timestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the size of data, returned in the <code>Value</code> field, was determined. The value is the integer number of seconds since 1970-01-01T00:00:00Z.',
          ),
        ),
      ]),
    ),
    ValueInIA: v.optional(
      v.intersect([
        FileSystemNullableSizeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latest known metered size (in bytes) of data stored in the Infrequent Access storage class.',
          ),
        ),
      ]),
    ),
    ValueInStandard: v.optional(
      v.intersect([
        FileSystemNullableSizeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latest known metered size (in bytes) of data stored in the Standard storage class.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, the value represents the actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not necessarily the exact size the file system was at any instant in time.",
  ),
)

export type FileSystemSizeSchema = v.InferOutput<typeof FileSystemSizeSchema>

export const PerformanceModeSchema = v.picklist(['generalPurpose', 'maxIO'])

export type PerformanceModeSchema = v.InferOutput<typeof PerformanceModeSchema>

export const EncryptedSchema = v.boolean()

export type EncryptedSchema = v.InferOutput<typeof EncryptedSchema>

export const KmsKeyIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\/[a-zA-Z0-9\/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\d{12}:((key\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\/mrk-[0-9a-f]{32})|(alias\/[a-zA-Z0-9\/_-]+))))$/,
  ),
  v.maxCodePoints(2048),
)

export type KmsKeyIdSchema = v.InferOutput<typeof KmsKeyIdSchema>

export const ThroughputModeSchema = v.picklist(['bursting', 'provisioned', 'elastic'])

export type ThroughputModeSchema = v.InferOutput<typeof ThroughputModeSchema>

export const ProvisionedThroughputInMibpsSchema = v.pipe(v.number(), v.minValue(1))

export type ProvisionedThroughputInMibpsSchema = v.InferOutput<
  typeof ProvisionedThroughputInMibpsSchema
>

export const AvailabilityZoneNameSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type AvailabilityZoneNameSchema = v.InferOutput<typeof AvailabilityZoneNameSchema>

export const AvailabilityZoneIdSchema = v.string()

export type AvailabilityZoneIdSchema = v.InferOutput<typeof AvailabilityZoneIdSchema>

export const FileSystemDescriptionSchema = v.pipe(
  v.object({
    OwnerId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Web Services account that created the file system.'),
      ),
    ]),
    CreationToken: v.intersect([
      CreationTokenSchema,
      v.pipe(v.any(), v.description('The opaque string specified in the request.')),
    ]),
    FileSystemId: v.intersect([
      FileSystemIdSchema,
      v.pipe(v.any(), v.description('The ID of the file system, assigned by Amazon EFS.')),
    ]),
    FileSystemArn: v.optional(
      v.intersect([
        FileSystemArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the EFS file system, in the format <code>arn:aws:elasticfilesystem:<i>region</i>:<i>account-id</i>:file-system/<i>file-system-id</i> </code>. Example with sample data: <code>arn:aws:elasticfilesystem:us-west-2:1111333322228888:file-system/fs-01234567</code> ',
          ),
        ),
      ]),
    ),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z).',
        ),
      ),
    ]),
    LifeCycleState: v.intersect([
      LifeCycleStateSchema,
      v.pipe(v.any(), v.description('The lifecycle phase of the file system.')),
    ]),
    Name: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can add tags to a file system, including a <code>Name</code> tag. For more information, see <a>CreateFileSystem</a>. If the file system has a <code>Name</code> tag, Amazon EFS returns the value in this field. ',
          ),
        ),
      ]),
    ),
    NumberOfMountTargets: v.intersect([
      MountTargetCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current number of mount targets that the file system has. For more information, see <a>CreateMountTarget</a>.',
        ),
      ),
    ]),
    SizeInBytes: v.intersect([
      FileSystemSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The <code>Timestamp</code> value is the integer number of seconds since 1970-01-01T00:00:00Z. The <code>SizeInBytes</code> value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, <code>SizeInBytes</code> represents actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not the exact size that the file system was at any point in time. ",
        ),
      ),
    ]),
    PerformanceMode: v.intersect([
      PerformanceModeSchema,
      v.pipe(v.any(), v.description('The performance mode of the file system.')),
    ]),
    Encrypted: v.optional(
      v.intersect([
        EncryptedSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that, if true, indicates that the file system is encrypted.',
          ),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of an KMS key used to protect the encrypted file system.'),
        ),
      ]),
    ),
    ThroughputMode: v.optional(
      v.intersect([
        ThroughputModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Displays the file system\'s throughput mode. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#throughput-modes">Throughput modes</a> in the <i>Amazon EFS User Guide</i>. ',
          ),
        ),
      ]),
    ),
    ProvisionedThroughputInMibps: v.optional(
      v.intersect([
        ProvisionedThroughputInMibpsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of provisioned throughput, measured in MiB/s, for the file system. Valid for file systems using <code>ThroughputMode</code> set to <code>provisioned</code>.',
          ),
        ),
      ]),
    ),
    AvailabilityZoneName: v.optional(
      v.intersect([
        AvailabilityZoneNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the Amazon Web Services Availability Zone in which the file system is located, and is valid only for file systems using One Zone storage classes. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.',
          ),
        ),
      ]),
    ),
    AvailabilityZoneId: v.optional(
      v.intersect([
        AvailabilityZoneIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique and consistent identifier of the Availability Zone in which the file system's One Zone storage classes exist. For example, <code>use1-az1</code> is an Availability Zone ID for the us-east-1 Amazon Web Services Region, and it has the same location in every Amazon Web Services account.",
          ),
        ),
      ]),
    ),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags associated with the file system, presented as an array of <code>Tag</code> objects.',
        ),
      ),
    ]),
  }),
  v.description('A description of the file system.'),
  v.metadata({
    examples: [
      {
        CreationTime: '1481841524.0',
        CreationToken: 'tokenstring',
        Encrypted: true,
        FileSystemId: 'fs-01234567',
        LifeCycleState: 'creating',
        NumberOfMountTargets: 0,
        OwnerId: 12345678912,
        PerformanceMode: 'generalPurpose',
        SizeInBytes: { Value: 0 },
        Tags: [{ Key: 'Name', Value: 'MyFileSystem' }],
      },
    ],
  }),
)

export type FileSystemDescriptionSchema = v.InferOutput<typeof FileSystemDescriptionSchema>

export const FileSystemAlreadyExistsSchema = v.any()

export type FileSystemAlreadyExistsSchema = v.InferOutput<typeof FileSystemAlreadyExistsSchema>

export const FileSystemLimitExceededSchema = v.any()

export type FileSystemLimitExceededSchema = v.InferOutput<typeof FileSystemLimitExceededSchema>

export const InsufficientThroughputCapacitySchema = v.any()

export type InsufficientThroughputCapacitySchema = v.InferOutput<
  typeof InsufficientThroughputCapacitySchema
>

export const ThroughputLimitExceededSchema = v.any()

export type ThroughputLimitExceededSchema = v.InferOutput<typeof ThroughputLimitExceededSchema>

export const UnsupportedAvailabilityZoneSchema = v.any()

export type UnsupportedAvailabilityZoneSchema = v.InferOutput<
  typeof UnsupportedAvailabilityZoneSchema
>

export const MountTargetIdSchema = v.pipe(
  v.string(),
  v.regex(/^fsmt-[0-9a-f]{8,40}$/),
  v.minCodePoints(13),
  v.maxCodePoints(45),
)

export type MountTargetIdSchema = v.InferOutput<typeof MountTargetIdSchema>

export const SubnetIdSchema = v.pipe(
  v.string(),
  v.regex(/^subnet-[0-9a-f]{8,40}$/),
  v.minCodePoints(15),
  v.maxCodePoints(47),
)

export type SubnetIdSchema = v.InferOutput<typeof SubnetIdSchema>

export const IpAddressSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$/),
  v.minCodePoints(7),
  v.maxCodePoints(15),
)

export type IpAddressSchema = v.InferOutput<typeof IpAddressSchema>

export const NetworkInterfaceIdSchema = v.string()

export type NetworkInterfaceIdSchema = v.InferOutput<typeof NetworkInterfaceIdSchema>

export const VpcIdSchema = v.string()

export type VpcIdSchema = v.InferOutput<typeof VpcIdSchema>

export const MountTargetDescriptionSchema = v.pipe(
  v.object({
    OwnerId: v.optional(
      v.intersect([
        AwsAccountIdSchema,
        v.pipe(v.any(), v.description('Amazon Web Services account ID that owns the resource.')),
      ]),
    ),
    MountTargetId: v.intersect([
      MountTargetIdSchema,
      v.pipe(v.any(), v.description('System-assigned mount target ID.')),
    ]),
    FileSystemId: v.intersect([
      FileSystemIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the file system for which the mount target is intended.'),
      ),
    ]),
    SubnetId: v.intersect([
      SubnetIdSchema,
      v.pipe(v.any(), v.description("The ID of the mount target's subnet.")),
    ]),
    LifeCycleState: v.intersect([
      LifeCycleStateSchema,
      v.pipe(v.any(), v.description('Lifecycle state of the mount target.')),
    ]),
    IpAddress: v.optional(
      v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'Address at which the file system can be mounted by using the mount target.',
          ),
        ),
      ]),
    ),
    NetworkInterfaceId: v.optional(
      v.intersect([
        NetworkInterfaceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the network interface that Amazon EFS created when it created the mount target.',
          ),
        ),
      ]),
    ),
    AvailabilityZoneId: v.optional(
      v.intersect([
        AvailabilityZoneIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique and consistent identifier of the Availability Zone that the mount target resides in. For example, <code>use1-az1</code> is an AZ ID for the us-east-1 Region and it has the same location in every Amazon Web Services account.',
          ),
        ),
      ]),
    ),
    AvailabilityZoneName: v.optional(
      v.intersect([
        AvailabilityZoneNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Availability Zone in which the mount target is located. Availability Zones are independently mapped to names for each Amazon Web Services account. For example, the Availability Zone <code>us-east-1a</code> for your Amazon Web Services account might not be the same location as <code>us-east-1a</code> for another Amazon Web Services account.',
          ),
        ),
      ]),
    ),
    VpcId: v.optional(
      v.intersect([
        VpcIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The virtual private cloud (VPC) ID that the mount target is configured in.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides a description of a mount target.'),
  v.metadata({
    examples: [
      {
        FileSystemId: 'fs-01234567',
        IpAddress: '192.0.0.2',
        LifeCycleState: 'creating',
        MountTargetId: 'fsmt-12340abc',
        NetworkInterfaceId: 'eni-cedf6789',
        OwnerId: 12345678912,
        SubnetId: 'subnet-1234abcd',
      },
    ],
  }),
)

export type MountTargetDescriptionSchema = v.InferOutput<typeof MountTargetDescriptionSchema>

export const SecurityGroupSchema = v.pipe(
  v.string(),
  v.regex(/^sg-[0-9a-f]{8,40}/),
  v.minCodePoints(11),
  v.maxCodePoints(43),
)

export type SecurityGroupSchema = v.InferOutput<typeof SecurityGroupSchema>

export const MountTargetConflictSchema = v.any()

export type MountTargetConflictSchema = v.InferOutput<typeof MountTargetConflictSchema>

export const SubnetNotFoundSchema = v.any()

export type SubnetNotFoundSchema = v.InferOutput<typeof SubnetNotFoundSchema>

export const NoFreeAddressesInSubnetSchema = v.any()

export type NoFreeAddressesInSubnetSchema = v.InferOutput<typeof NoFreeAddressesInSubnetSchema>

export const IpAddressInUseSchema = v.any()

export type IpAddressInUseSchema = v.InferOutput<typeof IpAddressInUseSchema>

export const NetworkInterfaceLimitExceededSchema = v.any()

export type NetworkInterfaceLimitExceededSchema = v.InferOutput<
  typeof NetworkInterfaceLimitExceededSchema
>

export const SecurityGroupLimitExceededSchema = v.any()

export type SecurityGroupLimitExceededSchema = v.InferOutput<
  typeof SecurityGroupLimitExceededSchema
>

export const SecurityGroupNotFoundSchema = v.any()

export type SecurityGroupNotFoundSchema = v.InferOutput<typeof SecurityGroupNotFoundSchema>

export const AvailabilityZonesMismatchSchema = v.any()

export type AvailabilityZonesMismatchSchema = v.InferOutput<typeof AvailabilityZonesMismatchSchema>

export const RegionNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type RegionNameSchema = v.InferOutput<typeof RegionNameSchema>

export const ReplicationStatusSchema = v.picklist(['ENABLED', 'ENABLING', 'DELETING', 'ERROR'])

export type ReplicationStatusSchema = v.InferOutput<typeof ReplicationStatusSchema>

export const DestinationSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ReplicationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the status of the destination Amazon EFS file system. If the status is <code>ERROR</code>, the destination file system in the replication configuration is in a failed state and is unrecoverable. To access the file system data, restore a backup of the failed file system to a new file system.',
        ),
      ),
    ]),
    FileSystemId: v.intersect([
      FileSystemIdSchema,
      v.pipe(v.any(), v.description('The ID of the destination Amazon EFS file system.')),
    ]),
    Region: v.intersect([
      RegionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services Region in which the destination file system is located.',
        ),
      ),
    ]),
    LastReplicatedTimestamp: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the most recent sync was successfully completed on the destination file system. Any changes to data on the source file system that occurred before this time have been successfully replicated to the destination file system. Any changes that occurred after this time might not be fully replicated.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes the destination file system in the replication configuration.'),
)

export type DestinationSchema = v.InferOutput<typeof DestinationSchema>

export const DestinationsSchema = v.array(DestinationSchema)

export type DestinationsSchema = v.InferOutput<typeof DestinationsSchema>

export const ReplicationConfigurationDescriptionSchema = v.object({
  SourceFileSystemId: v.intersect([
    FileSystemIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the source Amazon EFS file system that is being replicated.'),
    ),
  ]),
  SourceFileSystemRegion: v.intersect([
    RegionNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services Region in which the source Amazon EFS file system is located.',
      ),
    ),
  ]),
  SourceFileSystemArn: v.intersect([
    FileSystemArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the current source file system in the replication configuration.',
      ),
    ),
  ]),
  OriginalSourceFileSystemArn: v.intersect([
    FileSystemArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the original source Amazon EFS file system in the replication configuration.',
      ),
    ),
  ]),
  CreationTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('Describes when the replication configuration was created.')),
  ]),
  Destinations: v.intersect([
    DestinationsSchema,
    v.pipe(
      v.any(),
      v.description('An array of destination objects. Only one destination object is supported.'),
    ),
  ]),
})

export type ReplicationConfigurationDescriptionSchema = v.InferOutput<
  typeof ReplicationConfigurationDescriptionSchema
>

export const DestinationToCreateSchema = v.pipe(
  v.partial(
    v.object({
      Region: v.intersect([
        RegionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'To create a file system that uses Regional storage, specify the Amazon Web Services Region in which to create the destination file system.',
          ),
        ),
      ]),
      AvailabilityZoneName: v.intersect([
        AvailabilityZoneNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'To create a file system that uses EFS One Zone storage, specify the name of the Availability Zone in which to create the destination file system.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Key Management Service (KMS) key that you want to use to encrypt the destination file system. If you do not specify a KMS key, Amazon EFS uses your default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>. This ID can be in one of the following formats:</p> <ul> <li> <p>Key ID - The unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - The Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - The ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the destination file system to create in the replication configuration.',
  ),
)

export type DestinationToCreateSchema = v.InferOutput<typeof DestinationToCreateSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const ReplicationNotFoundSchema = v.any()

export type ReplicationNotFoundSchema = v.InferOutput<typeof ReplicationNotFoundSchema>

export const AccessPointNotFoundSchema = v.any()

export type AccessPointNotFoundSchema = v.InferOutput<typeof AccessPointNotFoundSchema>

export const FileSystemInUseSchema = v.any()

export type FileSystemInUseSchema = v.InferOutput<typeof FileSystemInUseSchema>

export const DependencyTimeoutSchema = v.any()

export type DependencyTimeoutSchema = v.InferOutput<typeof DependencyTimeoutSchema>

export const MountTargetNotFoundSchema = v.any()

export type MountTargetNotFoundSchema = v.InferOutput<typeof MountTargetNotFoundSchema>

export const AccessPointDescriptionsSchema = v.array(AccessPointDescriptionSchema)

export type AccessPointDescriptionsSchema = v.InferOutput<typeof AccessPointDescriptionsSchema>

export const TokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description('Token used for pagination.'),
)

export type TokenSchema = v.InferOutput<typeof TokenSchema>

export const DescribeAccessPointsResponseSchema = v.partial(
  v.object({
    AccessPoints: v.intersect([
      AccessPointDescriptionsSchema,
      v.pipe(v.any(), v.description('An array of access point descriptions.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Present if there are more access points than returned in the response. You can use the NextMarker in the subsequent request to fetch the additional descriptions.',
        ),
      ),
    ]),
  }),
)

export type DescribeAccessPointsResponseSchema = v.InferOutput<
  typeof DescribeAccessPointsResponseSchema
>

export const ResourceIdTypeSchema = v.pipe(
  v.picklist(['LONG_ID', 'SHORT_ID']),
  v.description(
    'A preference indicating a choice to use 63bit/32bit IDs for all applicable resources.',
  ),
)

export type ResourceIdTypeSchema = v.InferOutput<typeof ResourceIdTypeSchema>

export const ResourceSchema = v.pipe(
  v.picklist(['FILE_SYSTEM', 'MOUNT_TARGET']),
  v.description('An EFS resource, for example a file system or a mount target.'),
)

export type ResourceSchema = v.InferOutput<typeof ResourceSchema>

export const ResourcesSchema = v.pipe(
  v.array(ResourceSchema),
  v.description('EFS resources to which a preference applies to.'),
)

export type ResourcesSchema = v.InferOutput<typeof ResourcesSchema>

export const ResourceIdPreferenceSchema = v.pipe(
  v.partial(
    v.object({
      ResourceIdType: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the EFS resource ID preference, either <code>LONG_ID</code> (17 characters) or <code>SHORT_ID</code> (8 characters).',
          ),
        ),
      ]),
      Resources: v.intersect([
        ResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the Amazon EFS resources to which the ID preference setting applies, <code>FILE_SYSTEM</code> and <code>MOUNT_TARGET</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Describes the resource type and its ID preference for the user's Amazon Web Services account, in the current Amazon Web Services Region.",
  ),
)

export type ResourceIdPreferenceSchema = v.InferOutput<typeof ResourceIdPreferenceSchema>

export const DescribeAccountPreferencesResponseSchema = v.partial(
  v.object({
    ResourceIdPreference: v.intersect([
      ResourceIdPreferenceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the resource ID preference setting for the Amazon Web Services account associated with the user making the request, in the current Amazon Web Services Region.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Present if there are more records than returned in the response. You can use the <code>NextToken</code> in the subsequent request to fetch the additional descriptions.',
        ),
      ),
    ]),
  }),
)

export type DescribeAccountPreferencesResponseSchema = v.InferOutput<
  typeof DescribeAccountPreferencesResponseSchema
>

export const StatusSchema = v.picklist(['ENABLED', 'ENABLING', 'DISABLED', 'DISABLING'])

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const BackupPolicySchema = v.pipe(
  v.object({
    Status: v.intersect([
      StatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Describes the status of the file system's backup policy.</p> <ul> <li> <p> <b> <code>ENABLED</code> </b> - EFS is automatically backing up the file system.</p> </li> <li> <p> <b> <code>ENABLING</code> </b> - EFS is turning on automatic backups for the file system.</p> </li> <li> <p> <b> <code>DISABLED</code> </b> - Automatic back ups are turned off for the file system.</p> </li> <li> <p> <b> <code>DISABLING</code> </b> - EFS is turning off automatic backups for the file system.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description(
    'The backup policy for the file system used to create automatic daily backups. If status has a value of <code>ENABLED</code>, the file system is being automatically backed up. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a>.',
  ),
)

export type BackupPolicySchema = v.InferOutput<typeof BackupPolicySchema>

export const BackupPolicyDescriptionSchema = v.partial(
  v.object({
    BackupPolicy: v.intersect([
      BackupPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          "Describes the file system's backup policy, indicating whether automatic backups are turned on or off.",
        ),
      ),
    ]),
  }),
)

export type BackupPolicyDescriptionSchema = v.InferOutput<typeof BackupPolicyDescriptionSchema>

export const PolicyNotFoundSchema = v.any()

export type PolicyNotFoundSchema = v.InferOutput<typeof PolicyNotFoundSchema>

export const PolicySchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(20000),
)

export type PolicySchema = v.InferOutput<typeof PolicySchema>

export const FileSystemPolicyDescriptionSchema = v.partial(
  v.object({
    FileSystemId: v.intersect([
      FileSystemIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the EFS file system to which the <code>FileSystemPolicy</code> applies.',
        ),
      ),
    ]),
    Policy: v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description('The JSON formatted <code>FileSystemPolicy</code> for the EFS file system.'),
      ),
    ]),
  }),
)

export type FileSystemPolicyDescriptionSchema = v.InferOutput<
  typeof FileSystemPolicyDescriptionSchema
>

export const MarkerSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type MarkerSchema = v.InferOutput<typeof MarkerSchema>

export const FileSystemDescriptionsSchema = v.array(FileSystemDescriptionSchema)

export type FileSystemDescriptionsSchema = v.InferOutput<typeof FileSystemDescriptionsSchema>

export const DescribeFileSystemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(v.any(), v.description('Present if provided by caller in the request (String).')),
      ]),
      FileSystems: v.intersect([
        FileSystemDescriptionsSchema,
        v.pipe(v.any(), v.description('An array of file system descriptions.')),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Present if there are more file systems than returned in the response (String). You can use the <code>NextMarker</code> in the subsequent request to fetch the descriptions.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        FileSystems: [
          {
            CreationTime: '1481841524.0',
            CreationToken: 'tokenstring',
            FileSystemId: 'fs-01234567',
            LifeCycleState: 'available',
            Name: 'MyFileSystem',
            NumberOfMountTargets: 1,
            OwnerId: 12345678912,
            PerformanceMode: 'generalPurpose',
            SizeInBytes: { Value: 6144 },
            Tags: [{ Key: 'Name', Value: 'MyFileSystem' }],
          },
        ],
      },
    ],
  }),
)

export type DescribeFileSystemsResponseSchema = v.InferOutput<
  typeof DescribeFileSystemsResponseSchema
>

export const TransitionToIARulesSchema = v.picklist([
  'AFTER_7_DAYS',
  'AFTER_14_DAYS',
  'AFTER_30_DAYS',
  'AFTER_60_DAYS',
  'AFTER_90_DAYS',
  'AFTER_1_DAY',
])

export type TransitionToIARulesSchema = v.InferOutput<typeof TransitionToIARulesSchema>

export const TransitionToPrimaryStorageClassRulesSchema = v.literal('AFTER_1_ACCESS')

export type TransitionToPrimaryStorageClassRulesSchema = v.InferOutput<
  typeof TransitionToPrimaryStorageClassRulesSchema
>

export const LifecyclePolicySchema = v.pipe(
  v.partial(
    v.object({
      TransitionToIA: v.intersect([
        TransitionToIARulesSchema,
        v.pipe(
          v.any(),
          v.description(
            " Describes the period of time that a file is not accessed, after which it transitions to IA storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
          ),
        ),
      ]),
      TransitionToPrimaryStorageClass: v.intersect([
        TransitionToPrimaryStorageClassRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            "Describes when to transition a file from IA storage to primary storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a policy used by EFS lifecycle management and EFS Intelligent-Tiering that specifies when to transition files into and out of the file system\'s Infrequent Access (IA) storage class. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html">EFS Intelligent‐Tiering and EFS Lifecycle Management</a>.</p> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. For more information, see the request examples in <a>PutLifecycleConfiguration</a>.</p> </note>',
  ),
)

export type LifecyclePolicySchema = v.InferOutput<typeof LifecyclePolicySchema>

export const LifecyclePoliciesSchema = v.pipe(v.array(LifecyclePolicySchema), v.maxLength(2))

export type LifecyclePoliciesSchema = v.InferOutput<typeof LifecyclePoliciesSchema>

export const LifecycleConfigurationDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      LifecyclePolicies: v.intersect([
        LifecyclePoliciesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of lifecycle management policies. EFS supports a maximum of one policy per file system.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ LifecyclePolicies: [{ TransitionToIA: 'AFTER_30_DAYS' }] }] }),
)

export type LifecycleConfigurationDescriptionSchema = v.InferOutput<
  typeof LifecycleConfigurationDescriptionSchema
>

export const SecurityGroupsSchema = v.pipe(v.array(SecurityGroupSchema), v.maxLength(100))

export type SecurityGroupsSchema = v.InferOutput<typeof SecurityGroupsSchema>

export const DescribeMountTargetSecurityGroupsResponseSchema = v.pipe(
  v.object({
    SecurityGroups: v.intersect([
      SecurityGroupsSchema,
      v.pipe(v.any(), v.description('An array of security groups.')),
    ]),
  }),
  v.metadata({ examples: [{ SecurityGroups: ['sg-4567abcd'] }] }),
)

export type DescribeMountTargetSecurityGroupsResponseSchema = v.InferOutput<
  typeof DescribeMountTargetSecurityGroupsResponseSchema
>

export const IncorrectMountTargetStateSchema = v.any()

export type IncorrectMountTargetStateSchema = v.InferOutput<typeof IncorrectMountTargetStateSchema>

export const MountTargetDescriptionsSchema = v.array(MountTargetDescriptionSchema)

export type MountTargetDescriptionsSchema = v.InferOutput<typeof MountTargetDescriptionsSchema>

export const DescribeMountTargetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the request included the <code>Marker</code>, the response returns that value in this field.',
          ),
        ),
      ]),
      MountTargets: v.intersect([
        MountTargetDescriptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Returns the file system's mount targets as an array of <code>MountTargetDescription</code> objects.",
          ),
        ),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a value is present, there are more mount targets to return. In a subsequent request, you can provide <code>Marker</code> in your request with this value to retrieve the next set of mount targets.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
  v.metadata({
    examples: [
      {
        MountTargets: [
          {
            FileSystemId: 'fs-01234567',
            IpAddress: '192.0.0.2',
            LifeCycleState: 'available',
            MountTargetId: 'fsmt-12340abc',
            NetworkInterfaceId: 'eni-cedf6789',
            OwnerId: 12345678912,
            SubnetId: 'subnet-1234abcd',
          },
        ],
      },
    ],
  }),
)

export type DescribeMountTargetsResponseSchema = v.InferOutput<
  typeof DescribeMountTargetsResponseSchema
>

export const ReplicationConfigurationDescriptionsSchema = v.array(
  ReplicationConfigurationDescriptionSchema,
)

export type ReplicationConfigurationDescriptionsSchema = v.InferOutput<
  typeof ReplicationConfigurationDescriptionsSchema
>

export const DescribeReplicationConfigurationsResponseSchema = v.partial(
  v.object({
    Replications: v.intersect([
      ReplicationConfigurationDescriptionsSchema,
      v.pipe(
        v.any(),
        v.description('The collection of replication configurations that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use the <code>NextToken</code> from the previous response in a subsequent request to fetch the additional descriptions.',
        ),
      ),
    ]),
  }),
)

export type DescribeReplicationConfigurationsResponseSchema = v.InferOutput<
  typeof DescribeReplicationConfigurationsResponseSchema
>

export const DescribeTagsResponseSchema = v.pipe(
  v.object({
    Marker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the request included a <code>Marker</code>, the response returns that value in this field.',
          ),
        ),
      ]),
    ),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns tags associated with the file system as an array of <code>Tag</code> objects. ',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a value is present, there are more tags to return. In a subsequent request, you can provide the value of <code>NextMarker</code> as the value of the <code>Marker</code> parameter in your next request to retrieve the next set of tags.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
  v.metadata({ examples: [{ Tags: [{ Key: 'Name', Value: 'MyFileSystem' }] }] }),
)

export type DescribeTagsResponseSchema = v.InferOutput<typeof DescribeTagsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('An array of the tags for the specified EFS resource.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>NextToken</code> is present if the response payload is paginated. You can use <code>NextToken</code> in a subsequent request to fetch the next page of access point descriptions.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const PutAccountPreferencesResponseSchema = v.partial(
  v.object({ ResourceIdPreference: ResourceIdPreferenceSchema }),
)

export type PutAccountPreferencesResponseSchema = v.InferOutput<
  typeof PutAccountPreferencesResponseSchema
>

export const InvalidPolicyExceptionSchema = v.any()

export type InvalidPolicyExceptionSchema = v.InferOutput<typeof InvalidPolicyExceptionSchema>

export const TooManyRequestsSchema = v.any()

export type TooManyRequestsSchema = v.InferOutput<typeof TooManyRequestsSchema>

export const BackupSchema = v.boolean()

export type BackupSchema = v.InferOutput<typeof BackupSchema>

export const BypassPolicyLockoutSafetyCheckSchema = v.boolean()

export type BypassPolicyLockoutSafetyCheckSchema = v.InferOutput<
  typeof BypassPolicyLockoutSafetyCheckSchema
>

export const CreateAccessPointRequestSchema = v.object({
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A string of up to 64 ASCII characters that Amazon EFS uses to ensure idempotent creation.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Creates tags associated with the access point. Each tag is a key-value pair, each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
        ),
      ),
    ]),
  ),
  FileSystemId: v.intersect([
    FileSystemIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the EFS file system that the access point provides access to.'),
    ),
  ]),
  PosixUser: v.optional(
    v.intersect([
      PosixUserSchema,
      v.pipe(
        v.any(),
        v.description(
          'The operating system user and group applied to all file system requests made using the access point.',
        ),
      ),
    ]),
  ),
  RootDirectory: v.optional(
    v.intersect([
      RootDirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the directory on the Amazon EFS file system that the access point exposes as the root directory of your file system to NFS clients using the access point. The clients using the access point can only access the root directory and below. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates it and applies the <code>CreationInfo</code> settings when a client connects to an access point. When specifying a <code>RootDirectory</code>, you must provide the <code>Path</code>, and the <code>CreationInfo</code>.</p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateAccessPointRequestSchema = v.InferOutput<typeof CreateAccessPointRequestSchema>

export const CreateFileSystemRequestSchema = v.object({
  CreationToken: v.intersect([
    CreationTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A string of up to 64 ASCII characters. Amazon EFS uses this to ensure idempotent creation.',
      ),
    ),
  ]),
  PerformanceMode: v.optional(
    v.intersect([
      PerformanceModeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The performance mode of the file system. We recommend <code>generalPurpose</code> performance mode for most file systems. File systems using the <code>maxIO</code> performance mode can scale to higher levels of aggregate throughput and operations per second with a tradeoff of slightly higher latencies for most file operations. The performance mode can't be changed after the file system has been created.</p> <note> <p>The <code>maxIO</code> mode is not supported on file systems using One Zone storage classes.</p> </note>",
        ),
      ),
    ]),
  ),
  Encrypted: v.optional(
    v.intersect([
      EncryptedSchema,
      v.pipe(
        v.any(),
        v.description(
          "A Boolean value that, if true, creates an encrypted file system. When creating an encrypted file system, you have the option of specifying an existing Key Management Service key (KMS key). If you don't specify a KMS key, then the default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>, is used to protect the encrypted file system. ",
        ),
      ),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      KmsKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the KMS key that you want to use to protect the encrypted file system. This parameter is required only if you want to use a non-default KMS key. If this parameter is not specified, the default KMS key for Amazon EFS is used. You can specify a KMS key ID using the following formats:</p> <ul> <li> <p>Key ID - A unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - An Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - An ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul> <p>If you use <code>KmsKeyId</code>, you must set the <a>CreateFileSystemRequest$Encrypted</a> parameter to true.</p> <important> <p>EFS accepts only symmetric KMS keys. You cannot use asymmetric KMS keys with Amazon EFS file systems.</p> </important>',
        ),
      ),
    ]),
  ),
  ThroughputMode: v.optional(
    v.intersect([
      ThroughputModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the throughput mode for the file system. The mode can be <code>bursting</code>, <code>provisioned</code>, or <code>elastic</code>. If you set <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>. After you create the file system, you can decrease your file system\'s throughput in Provisioned Throughput mode or change between the throughput modes, with certain time restrictions. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#provisioned-throughput">Specifying throughput with provisioned mode</a> in the <i>Amazon EFS User Guide</i>. </p> <p>Default is <code>bursting</code>.</p>',
        ),
      ),
    ]),
  ),
  ProvisionedThroughputInMibps: v.optional(
    v.intersect([
      ProvisionedThroughputInMibpsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The throughput, measured in MiB/s, that you want to provision for a file system that you\'re creating. Valid values are 1-1024. Required if <code>ThroughputMode</code> is set to <code>provisioned</code>. The upper limit for throughput is 1024 MiB/s. To increase this limit, contact Amazon Web Services Support. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/limits.html#soft-limits">Amazon EFS quotas that you can increase</a> in the <i>Amazon EFS User Guide</i>.',
        ),
      ),
    ]),
  ),
  AvailabilityZoneName: v.optional(
    v.intersect([
      AvailabilityZoneNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Used to create a file system that uses One Zone storage classes. It specifies the Amazon Web Services Availability Zone in which to create the file system. Use the format <code>us-east-1a</code> to specify the Availability Zone. For more information about One Zone storage classes, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.</p> <note> <p>One Zone storage classes are not available in all Availability Zones in Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
        ),
      ),
    ]),
  ),
  Backup: v.optional(
    v.intersect([
      BackupSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether automatic backups are enabled on the file system that you are creating. Set the value to <code>true</code> to enable automatic backups. If you are creating a file system that uses One Zone storage classes, automatic backups are enabled by default. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a> in the <i>Amazon EFS User Guide</i>.</p> <p>Default is <code>false</code>. However, if you specify an <code>AvailabilityZoneName</code>, the default is <code>true</code>.</p> <note> <p>Backup is not available in all Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use to create one or more tags associated with the file system. Each tag is a user-defined key-value pair. Name your file system on creation by including a <code>"Key":"Name","Value":"{value}"</code> key-value pair. Each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateFileSystemRequestSchema = v.InferOutput<typeof CreateFileSystemRequestSchema>

export const CreateMountTargetRequestSchema = v.pipe(
  v.object({
    FileSystemId: v.intersect([
      FileSystemIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the file system for which to create the mount target.'),
      ),
    ]),
    SubnetId: v.intersect([
      SubnetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the subnet to add the mount target in. For file systems that use One Zone storage classes, use the subnet that is associated with the file system's Availability Zone.",
        ),
      ),
    ]),
    IpAddress: v.optional(
      v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description('Valid IPv4 address within the address range of the specified subnet.'),
        ),
      ]),
    ),
    SecurityGroups: v.optional(
      v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Up to five VPC security group IDs, of the form <code>sg-xxxxxxxx</code>. These must be for the same VPC as subnet specified.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateMountTargetRequestSchema = v.InferOutput<typeof CreateMountTargetRequestSchema>

export const DestinationsToCreateSchema = v.array(DestinationToCreateSchema)

export type DestinationsToCreateSchema = v.InferOutput<typeof DestinationsToCreateSchema>

export const CreateReplicationConfigurationRequestSchema = v.object({
  Destinations: v.intersect([
    DestinationsToCreateSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of destination configuration objects. Only one destination configuration object is supported.',
      ),
    ),
  ]),
})

export type CreateReplicationConfigurationRequestSchema = v.InferOutput<
  typeof CreateReplicationConfigurationRequestSchema
>

export const CreateTagsRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair. ',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type CreateTagsRequestSchema = v.InferOutput<typeof CreateTagsRequestSchema>

export const DeleteAccessPointRequestSchema = v.partial(v.object({}))

export type DeleteAccessPointRequestSchema = v.InferOutput<typeof DeleteAccessPointRequestSchema>

export const DeleteFileSystemPolicyRequestSchema = v.partial(v.object({}))

export type DeleteFileSystemPolicyRequestSchema = v.InferOutput<
  typeof DeleteFileSystemPolicyRequestSchema
>

export const DeleteFileSystemRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type DeleteFileSystemRequestSchema = v.InferOutput<typeof DeleteFileSystemRequestSchema>

export const DeleteMountTargetRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type DeleteMountTargetRequestSchema = v.InferOutput<typeof DeleteMountTargetRequestSchema>

export const DeleteReplicationConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteReplicationConfigurationRequestSchema = v.InferOutput<
  typeof DeleteReplicationConfigurationRequestSchema
>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeysSchema = v.InferOutput<typeof TagKeysSchema>

export const DeleteTagsRequestSchema = v.pipe(
  v.object({
    TagKeys: v.intersect([
      TagKeysSchema,
      v.pipe(v.any(), v.description('A list of tag keys to delete.')),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteTagsRequestSchema = v.InferOutput<typeof DeleteTagsRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.description('Max results used for pagination.'),
)

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const DescribeAccessPointsRequestSchema = v.partial(v.object({}))

export type DescribeAccessPointsRequestSchema = v.InferOutput<
  typeof DescribeAccessPointsRequestSchema
>

export const DescribeAccountPreferencesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) You can use <code>NextToken</code> in a subsequent request to fetch the next page of Amazon Web Services account preferences if the response payload was paginated.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) When retrieving account preferences, you can optionally specify the <code>MaxItems</code> parameter to limit the number of objects returned in a response. The default value is 100. ',
        ),
      ),
    ]),
  }),
)

export type DescribeAccountPreferencesRequestSchema = v.InferOutput<
  typeof DescribeAccountPreferencesRequestSchema
>

export const DescribeBackupPolicyRequestSchema = v.partial(v.object({}))

export type DescribeBackupPolicyRequestSchema = v.InferOutput<
  typeof DescribeBackupPolicyRequestSchema
>

export const DescribeFileSystemPolicyRequestSchema = v.partial(v.object({}))

export type DescribeFileSystemPolicyRequestSchema = v.InferOutput<
  typeof DescribeFileSystemPolicyRequestSchema
>

export const MaxItemsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxItemsSchema = v.InferOutput<typeof MaxItemsSchema>

export const DescribeFileSystemsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type DescribeFileSystemsRequestSchema = v.InferOutput<
  typeof DescribeFileSystemsRequestSchema
>

export const DescribeLifecycleConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeLifecycleConfigurationRequestSchema = v.InferOutput<
  typeof DescribeLifecycleConfigurationRequestSchema
>

export const DescribeMountTargetSecurityGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type DescribeMountTargetSecurityGroupsRequestSchema = v.InferOutput<
  typeof DescribeMountTargetSecurityGroupsRequestSchema
>

export const DescribeMountTargetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type DescribeMountTargetsRequestSchema = v.InferOutput<
  typeof DescribeMountTargetsRequestSchema
>

export const DescribeReplicationConfigurationsRequestSchema = v.partial(v.object({}))

export type DescribeReplicationConfigurationsRequestSchema = v.InferOutput<
  typeof DescribeReplicationConfigurationsRequestSchema
>

export const DescribeTagsRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type DescribeTagsRequestSchema = v.InferOutput<typeof DescribeTagsRequestSchema>

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
  ),
  v.maxCodePoints(128),
)

export type ResourceIdSchema = v.InferOutput<typeof ResourceIdSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const ModifyMountTargetSecurityGroupsRequestSchema = v.pipe(
  v.partial(
    v.object({
      SecurityGroups: v.intersect([
        SecurityGroupsSchema,
        v.pipe(v.any(), v.description('An array of up to five VPC security group IDs.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ModifyMountTargetSecurityGroupsRequestSchema = v.InferOutput<
  typeof ModifyMountTargetSecurityGroupsRequestSchema
>

export const PutAccountPreferencesRequestSchema = v.object({
  ResourceIdType: v.intersect([
    ResourceIdTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Specifies the EFS resource ID preference to set for the user's Amazon Web Services account, in the current Amazon Web Services Region, either <code>LONG_ID</code> (17 characters), or <code>SHORT_ID</code> (8 characters).</p> <note> <p>Starting in October, 2021, you will receive an error when setting the account preference to <code>SHORT_ID</code>. Contact Amazon Web Services support if you receive an error and must use short IDs for file system and mount target resources.</p> </note>",
      ),
    ),
  ]),
})

export type PutAccountPreferencesRequestSchema = v.InferOutput<
  typeof PutAccountPreferencesRequestSchema
>

export const PutBackupPolicyRequestSchema = v.object({
  BackupPolicy: v.intersect([
    BackupPolicySchema,
    v.pipe(
      v.any(),
      v.description('The backup policy included in the <code>PutBackupPolicy</code> request.'),
    ),
  ]),
})

export type PutBackupPolicyRequestSchema = v.InferOutput<typeof PutBackupPolicyRequestSchema>

export const PutFileSystemPolicyRequestSchema = v.object({
  Policy: v.intersect([
    PolicySchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>FileSystemPolicy</code> that you\'re creating. Accepts a JSON formatted policy definition. EFS file system policies have a 20,000 character limit. To find out more about the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">EFS Resource-based Policies</a>. ',
      ),
    ),
  ]),
  BypassPolicyLockoutSafetyCheck: v.optional(
    v.intersect([
      BypassPolicyLockoutSafetyCheckSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) A boolean that specifies whether or not to bypass the <code>FileSystemPolicy</code> lockout safety check. The lockout safety check determines whether the policy in the request will lock out, or prevent, the IAM principal that is making the request from making future <code>PutFileSystemPolicy</code> requests on this file system. Set <code>BypassPolicyLockoutSafetyCheck</code> to <code>True</code> only when you intend to prevent the IAM principal that is making the request from making subsequent <code>PutFileSystemPolicy</code> requests on this file system. The default value is <code>False</code>. ',
        ),
      ),
    ]),
  ),
})

export type PutFileSystemPolicyRequestSchema = v.InferOutput<
  typeof PutFileSystemPolicyRequestSchema
>

export const PutLifecycleConfigurationRequestSchema = v.object({
  LifecyclePolicies: v.intersect([
    LifecyclePoliciesSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>An array of <code>LifecyclePolicy</code> objects that define the file system's <code>LifecycleConfiguration</code> object. A <code>LifecycleConfiguration</code> object informs EFS lifecycle management and EFS Intelligent-Tiering of the following:</p> <ul> <li> <p>When to move files in the file system from primary storage to the IA storage class.</p> </li> <li> <p>When to move files that are in IA storage to primary storage.</p> </li> </ul> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. See the example requests in the following section for more information.</p> </note>",
      ),
    ),
  ]),
})

export type PutLifecycleConfigurationRequestSchema = v.InferOutput<
  typeof PutLifecycleConfigurationRequestSchema
>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair.',
      ),
    ),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateFileSystemRequestSchema = v.partial(
  v.object({
    ThroughputMode: v.intersect([
      ThroughputModeSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Optional) Updates the file system's throughput mode. If you're not updating your throughput mode, you don't need to provide this value in your request. If you are changing the <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>.",
        ),
      ),
    ]),
    ProvisionedThroughputInMibps: v.intersect([
      ProvisionedThroughputInMibpsSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) Sets the amount of provisioned throughput, in MiB/s, for the file system. Valid values are 1-1024. If you are changing the throughput mode to provisioned, you must also provide the amount of provisioned throughput. Required if <code>ThroughputMode</code> is changed to <code>provisioned</code> on update.',
        ),
      ),
    ]),
  }),
)

export type UpdateFileSystemRequestSchema = v.InferOutput<typeof UpdateFileSystemRequestSchema>
