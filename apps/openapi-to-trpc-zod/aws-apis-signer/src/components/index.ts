import * as z from 'zod'

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const AddProfilePermissionResponseSchema = z.object({
  revisionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for the current profile revision.' }),
    )
    .exactOptional(),
})

export type AddProfilePermissionResponseSchema = z.infer<typeof AddProfilePermissionResponseSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ServiceLimitExceededExceptionSchema = z.any()

export type ServiceLimitExceededExceptionSchema = z.infer<
  typeof ServiceLimitExceededExceptionSchema
>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsExceptionSchema = z.infer<typeof TooManyRequestsExceptionSchema>

export const InternalServiceErrorExceptionSchema = z.any()

export type InternalServiceErrorExceptionSchema = z.infer<
  typeof InternalServiceErrorExceptionSchema
>

export const JobIdSchema = z.string()

export type JobIdSchema = z.infer<typeof JobIdSchema>

export const BucketNameSchema = z.string()

export type BucketNameSchema = z.infer<typeof BucketNameSchema>

export const KeySchema = z.string()

export type KeySchema = z.infer<typeof KeySchema>

export const VersionSchema = z.string()

export type VersionSchema = z.infer<typeof VersionSchema>

export const S3SourceSchema = z
  .object({
    bucketName: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: 'Name of the S3 bucket.' }),
    ),
    key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({ description: 'Key name of the bucket object that contains your unsigned code.' }),
    ),
    version: z.intersection(
      VersionSchema,
      z
        .any()
        .meta({ description: 'Version of your source image in your version enabled S3 bucket.' }),
    ),
  })
  .meta({ description: 'Information about the S3 bucket where you saved your unsigned code.' })

export type S3SourceSchema = z.infer<typeof S3SourceSchema>

export const SourceSchema = z
  .object({
    s3: z
      .intersection(
        S3SourceSchema,
        z.any().meta({ description: 'The <code>S3Source</code> object.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
  })

export type SourceSchema = z.infer<typeof SourceSchema>

export const CertificateArnSchema = z.string()

export type CertificateArnSchema = z.infer<typeof CertificateArnSchema>

export const SigningMaterialSchema = z
  .object({
    certificateArn: z.intersection(
      CertificateArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
        }),
    ),
  })
  .meta({ description: 'The ACM certificate that is used to sign your code.' })

export type SigningMaterialSchema = z.infer<typeof SigningMaterialSchema>

export const PlatformIdSchema = z.string()

export type PlatformIdSchema = z.infer<typeof PlatformIdSchema>

export const DisplayNameSchema = z.string()

export type DisplayNameSchema = z.infer<typeof DisplayNameSchema>

export const ProfileNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]{2,}/)
  .min(2)
  .max(64)

export type ProfileNameSchema = z.infer<typeof ProfileNameSchema>

export const ProfileVersionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{10}$/)
  .length(10)

export type ProfileVersionSchema = z.infer<typeof ProfileVersionSchema>

export const EncryptionAlgorithmSchema = z.enum(['RSA', 'ECDSA'])

export type EncryptionAlgorithmSchema = z.infer<typeof EncryptionAlgorithmSchema>

export const HashAlgorithmSchema = z.enum(['SHA1', 'SHA256'])

export type HashAlgorithmSchema = z.infer<typeof HashAlgorithmSchema>

export const SigningConfigurationOverridesSchema = z
  .object({
    encryptionAlgorithm: z
      .intersection(
        EncryptionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'A specified override of the default encryption algorithm that is used in a code signing job.',
          }),
      )
      .exactOptional(),
    hashAlgorithm: z
      .intersection(
        HashAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'A specified override of the default hash algorithm that is used in a code signing job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
  })

export type SigningConfigurationOverridesSchema = z.infer<
  typeof SigningConfigurationOverridesSchema
>

export const ImageFormatSchema = z.enum(['JSON', 'JSONEmbedded', 'JSONDetached'])

export type ImageFormatSchema = z.infer<typeof ImageFormatSchema>

export const SigningPlatformOverridesSchema = z
  .object({
    signingConfiguration: z
      .intersection(
        SigningConfigurationOverridesSchema,
        z
          .any()
          .meta({
            description:
              'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
          }),
      )
      .exactOptional(),
    signingImageFormat: z
      .intersection(
        ImageFormatSchema,
        z
          .any()
          .meta({
            description:
              'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Any overrides that are applied to the signing configuration of a code signing platform.',
  })

export type SigningPlatformOverridesSchema = z.infer<typeof SigningPlatformOverridesSchema>

export const SigningParameterValueSchema = z.string()

export type SigningParameterValueSchema = z.infer<typeof SigningParameterValueSchema>

export const SigningParametersSchema = z.record(z.string(), SigningParameterValueSchema)

export type SigningParametersSchema = z.infer<typeof SigningParametersSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const RequestedBySchema = z.string()

export type RequestedBySchema = z.infer<typeof RequestedBySchema>

export const SigningStatusSchema = z.enum(['InProgress', 'Failed', 'Succeeded'])

export type SigningStatusSchema = z.infer<typeof SigningStatusSchema>

export const StatusReasonSchema = z.string()

export type StatusReasonSchema = z.infer<typeof StatusReasonSchema>

export const SigningJobRevocationRecordSchema = z
  .object({
    reason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A caller-supplied reason for revocation.' }),
      )
      .exactOptional(),
    revokedAt: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The time of revocation.' }))
      .exactOptional(),
    revokedBy: z
      .intersection(StringSchema, z.any().meta({ description: 'The identity of the revoker.' }))
      .exactOptional(),
  })
  .meta({ description: 'Revocation information for a signing job.' })

export type SigningJobRevocationRecordSchema = z.infer<typeof SigningJobRevocationRecordSchema>

export const S3SignedObjectSchema = z
  .object({
    bucketName: z
      .intersection(BucketNameSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
      .exactOptional(),
    key: z
      .intersection(
        KeySchema,
        z
          .any()
          .meta({
            description: 'Key name that uniquely identifies a signed code image in your bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The S3 bucket name and key where code signing saved your signed code image.',
  })

export type S3SignedObjectSchema = z.infer<typeof S3SignedObjectSchema>

export const SignedObjectSchema = z
  .object({
    s3: z
      .intersection(
        S3SignedObjectSchema,
        z.any().meta({ description: 'The <code>S3SignedObject</code>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Points to an <code>S3SignedObject</code> object that contains information about your signed code image.',
  })

export type SignedObjectSchema = z.infer<typeof SignedObjectSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^[0-9]{12}$/)
  .length(12)

export type AccountIdSchema = z.infer<typeof AccountIdSchema>

export const DescribeSigningJobResponseSchema = z.object({
  jobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The ID of the signing job on output.' }),
    )
    .exactOptional(),
  source: z
    .intersection(
      SourceSchema,
      z
        .any()
        .meta({
          description: 'The object that contains the name of your S3 bucket or your raw code.',
        }),
    )
    .exactOptional(),
  signingMaterial: z
    .intersection(
      SigningMaterialSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of your code signing certificate.' }),
    )
    .exactOptional(),
  platformId: z
    .intersection(
      PlatformIdSchema,
      z
        .any()
        .meta({
          description:
            'The microcontroller platform to which your signed code image will be distributed.',
        }),
    )
    .exactOptional(),
  platformDisplayName: z
    .intersection(
      DisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'A human-readable name for the signing platform associated with the signing job.',
        }),
    )
    .exactOptional(),
  profileName: z
    .intersection(
      ProfileNameSchema,
      z
        .any()
        .meta({ description: 'The name of the profile that initiated the signing operation.' }),
    )
    .exactOptional(),
  profileVersion: z
    .intersection(
      ProfileVersionSchema,
      z
        .any()
        .meta({
          description: 'The version of the signing profile used to initiate the signing job.',
        }),
    )
    .exactOptional(),
  overrides: z
    .intersection(
      SigningPlatformOverridesSchema,
      z
        .any()
        .meta({
          description: 'A list of any overrides that were applied to the signing operation.',
        }),
    )
    .exactOptional(),
  signingParameters: z
    .intersection(
      SigningParametersSchema,
      z
        .any()
        .meta({
          description:
            'Map of user-assigned key-value pairs used during signing. These values contain any information that you specified for use in your signing job. ',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Date and time that the signing job was created.' }),
    )
    .exactOptional(),
  completedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Date and time that the signing job was completed.' }),
    )
    .exactOptional(),
  signatureExpiresAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'Thr expiration timestamp for the signature generated by the signing job.',
        }),
    )
    .exactOptional(),
  requestedBy: z
    .intersection(
      RequestedBySchema,
      z.any().meta({ description: 'The IAM principal that requested the signing job.' }),
    )
    .exactOptional(),
  status: z
    .intersection(SigningStatusSchema, z.any().meta({ description: 'Status of the signing job.' }))
    .exactOptional(),
  statusReason: z
    .intersection(
      StatusReasonSchema,
      z.any().meta({ description: 'String value that contains the status reason.' }),
    )
    .exactOptional(),
  revocationRecord: z
    .intersection(
      SigningJobRevocationRecordSchema,
      z
        .any()
        .meta({
          description:
            'A revocation record if the signature generated by the signing job has been revoked. Contains a timestamp and the ID of the IAM entity that revoked the signature.',
        }),
    )
    .exactOptional(),
  signedObject: z
    .intersection(
      SignedObjectSchema,
      z
        .any()
        .meta({
          description:
            'Name of the S3 bucket where the signed code image is saved by code signing.',
        }),
    )
    .exactOptional(),
  jobOwner: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The AWS account ID of the job owner.' }),
    )
    .exactOptional(),
  jobInvoker: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The IAM entity that initiated the signing job.' }),
    )
    .exactOptional(),
})

export type DescribeSigningJobResponseSchema = z.infer<typeof DescribeSigningJobResponseSchema>

export const CategorySchema = z.literal('AWSIoT')

export type CategorySchema = z.infer<typeof CategorySchema>

export const EncryptionAlgorithmsSchema = z.array(EncryptionAlgorithmSchema)

export type EncryptionAlgorithmsSchema = z.infer<typeof EncryptionAlgorithmsSchema>

export const EncryptionAlgorithmOptionsSchema = z
  .object({
    allowedValues: z.intersection(
      EncryptionAlgorithmsSchema,
      z
        .any()
        .meta({
          description:
            'The set of accepted encryption algorithms that are allowed in a code signing job.',
        }),
    ),
    defaultValue: z.intersection(
      EncryptionAlgorithmSchema,
      z
        .any()
        .meta({
          description: 'The default encryption algorithm that is used by a code signing job.',
        }),
    ),
  })
  .meta({
    description: 'The encryption algorithm options that are available to a code signing job.',
  })

export type EncryptionAlgorithmOptionsSchema = z.infer<typeof EncryptionAlgorithmOptionsSchema>

export const HashAlgorithmsSchema = z.array(HashAlgorithmSchema)

export type HashAlgorithmsSchema = z.infer<typeof HashAlgorithmsSchema>

export const HashAlgorithmOptionsSchema = z
  .object({
    allowedValues: z.intersection(
      HashAlgorithmsSchema,
      z
        .any()
        .meta({
          description: 'The set of accepted hash algorithms allowed in a code signing job.',
        }),
    ),
    defaultValue: z.intersection(
      HashAlgorithmSchema,
      z
        .any()
        .meta({ description: 'The default hash algorithm that is used in a code signing job.' }),
    ),
  })
  .meta({ description: 'The hash algorithms that are available to a code signing job.' })

export type HashAlgorithmOptionsSchema = z.infer<typeof HashAlgorithmOptionsSchema>

export const SigningConfigurationSchema = z
  .object({
    encryptionAlgorithmOptions: z.intersection(
      EncryptionAlgorithmOptionsSchema,
      z
        .any()
        .meta({
          description:
            'The encryption algorithm options that are available for a code signing job.',
        }),
    ),
    hashAlgorithmOptions: z.intersection(
      HashAlgorithmOptionsSchema,
      z
        .any()
        .meta({
          description: 'The hash algorithm options that are available for a code signing job.',
        }),
    ),
  })
  .meta({ description: 'The configuration of a code signing operation.' })

export type SigningConfigurationSchema = z.infer<typeof SigningConfigurationSchema>

export const ImageFormatsSchema = z.array(ImageFormatSchema)

export type ImageFormatsSchema = z.infer<typeof ImageFormatsSchema>

export const SigningImageFormatSchema = z
  .object({
    supportedFormats: z.intersection(
      ImageFormatsSchema,
      z.any().meta({ description: 'The supported formats of a code signing image.' }),
    ),
    defaultFormat: z.intersection(
      ImageFormatSchema,
      z.any().meta({ description: 'The default format of a code signing image.' }),
    ),
  })
  .meta({ description: 'The image format of a code signing platform or profile.' })

export type SigningImageFormatSchema = z.infer<typeof SigningImageFormatSchema>

export const MaxSizeInMBSchema = z.int()

export type MaxSizeInMBSchema = z.infer<typeof MaxSizeInMBSchema>

export const BoolSchema = z.boolean()

export type BoolSchema = z.infer<typeof BoolSchema>

export const GetSigningPlatformResponseSchema = z.object({
  platformId: z
    .intersection(
      PlatformIdSchema,
      z.any().meta({ description: 'The ID of the target signing platform.' }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      DisplayNameSchema,
      z.any().meta({ description: 'The display name of the target signing platform.' }),
    )
    .exactOptional(),
  partner: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'A list of partner entities that use the target signing platform.' }),
    )
    .exactOptional(),
  target: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The validation template that is used by the target signing platform.',
        }),
    )
    .exactOptional(),
  category: z
    .intersection(
      CategorySchema,
      z.any().meta({ description: 'The category type of the target signing platform.' }),
    )
    .exactOptional(),
  signingConfiguration: z
    .intersection(
      SigningConfigurationSchema,
      z
        .any()
        .meta({
          description: 'A list of configurations applied to the target platform at signing.',
        }),
    )
    .exactOptional(),
  signingImageFormat: z
    .intersection(
      SigningImageFormatSchema,
      z.any().meta({ description: "The format of the target platform's signing image." }),
    )
    .exactOptional(),
  maxSizeInMB: z
    .intersection(
      MaxSizeInMBSchema,
      z
        .any()
        .meta({
          description:
            'The maximum size (in MB) of the payload that can be signed by the target platform.',
        }),
    )
    .exactOptional(),
  revocationSupported: z
    .intersection(
      BoolSchema,
      z
        .any()
        .meta({
          description:
            'A flag indicating whether signatures generated for the signing platform can be revoked.',
        }),
    )
    .exactOptional(),
})

export type GetSigningPlatformResponseSchema = z.infer<typeof GetSigningPlatformResponseSchema>

export const ArnSchema = z.string().min(20).max(2048)

export type ArnSchema = z.infer<typeof ArnSchema>

export const SigningProfileRevocationRecordSchema = z
  .object({
    revocationEffectiveFrom: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when revocation becomes effective.' }),
      )
      .exactOptional(),
    revokedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the signing profile was revoked.' }),
      )
      .exactOptional(),
    revokedBy: z
      .intersection(StringSchema, z.any().meta({ description: 'The identity of the revoker.' }))
      .exactOptional(),
  })
  .meta({ description: 'Revocation information for a signing profile.' })

export type SigningProfileRevocationRecordSchema = z.infer<
  typeof SigningProfileRevocationRecordSchema
>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const ValidityTypeSchema = z.enum(['DAYS', 'MONTHS', 'YEARS'])

export type ValidityTypeSchema = z.infer<typeof ValidityTypeSchema>

export const SignatureValidityPeriodSchema = z
  .object({
    value: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The numerical value of the time unit for signature validity.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        ValidityTypeSchema,
        z.any().meta({ description: 'The time unit for signature validity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The validity period for a signing job.' })

export type SignatureValidityPeriodSchema = z.infer<typeof SignatureValidityPeriodSchema>

export const SigningProfileStatusSchema = z.enum(['Active', 'Canceled', 'Revoked'])

export type SigningProfileStatusSchema = z.infer<typeof SigningProfileStatusSchema>

export const String2Schema = z.string()

export type String2Schema = z.infer<typeof String2Schema>

export const TagValueSchema = z.string().max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const GetSigningProfileResponseSchema = z.object({
  profileName: z
    .intersection(
      ProfileNameSchema,
      z.any().meta({ description: 'The name of the target signing profile.' }),
    )
    .exactOptional(),
  profileVersion: z
    .intersection(
      ProfileVersionSchema,
      z.any().meta({ description: 'The current version of the signing profile.' }),
    )
    .exactOptional(),
  profileVersionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The signing profile ARN, including the profile version.' }),
    )
    .exactOptional(),
  revocationRecord: SigningProfileRevocationRecordSchema.exactOptional(),
  signingMaterial: z
    .intersection(
      SigningMaterialSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the certificate that the target profile uses for signing operations.',
        }),
    )
    .exactOptional(),
  platformId: z
    .intersection(
      PlatformIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the platform that is used by the target signing profile.',
        }),
    )
    .exactOptional(),
  platformDisplayName: z
    .intersection(
      DisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'A human-readable name for the signing platform associated with the signing profile.',
        }),
    )
    .exactOptional(),
  signatureValidityPeriod: SignatureValidityPeriodSchema.exactOptional(),
  overrides: z
    .intersection(
      SigningPlatformOverridesSchema,
      z
        .any()
        .meta({
          description:
            'A list of overrides applied by the target signing profile for signing operations.',
        }),
    )
    .exactOptional(),
  signingParameters: z
    .intersection(
      SigningParametersSchema,
      z
        .any()
        .meta({
          description:
            'A map of key-value pairs for signing operations that is attached to the target signing profile.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      SigningProfileStatusSchema,
      z.any().meta({ description: 'The status of the target signing profile.' }),
    )
    .exactOptional(),
  statusReason: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Reason for the status of the target signing profile.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      String2Schema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the signing profile.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'A list of tags associated with the signing profile.' }),
    )
    .exactOptional(),
})

export type GetSigningProfileResponseSchema = z.infer<typeof GetSigningProfileResponseSchema>

export const PolicySizeBytesSchema = z.int()

export type PolicySizeBytesSchema = z.infer<typeof PolicySizeBytesSchema>

export const PermissionSchema = z
  .object({
    action: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'An AWS Signer action permitted as part of cross-account permissions.',
          }),
      )
      .exactOptional(),
    principal: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The AWS principal that has been granted a cross-account permission.',
          }),
      )
      .exactOptional(),
    statementId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for a cross-account permission statement.' }),
      )
      .exactOptional(),
    profileVersion: z
      .intersection(
        ProfileVersionSchema,
        z.any().meta({ description: 'The signing profile version that a permission applies to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A cross-account permission for a signing profile.' })

export type PermissionSchema = z.infer<typeof PermissionSchema>

export const PermissionsSchema = z.array(PermissionSchema)

export type PermissionsSchema = z.infer<typeof PermissionsSchema>

export const ListProfilePermissionsResponseSchema = z.object({
  revisionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The identifier for the current revision of profile permissions.' }),
    )
    .exactOptional(),
  policySizeBytes: z
    .intersection(
      PolicySizeBytesSchema,
      z
        .any()
        .meta({
          description: 'Total size of the policy associated with the Signing Profile in bytes.',
        }),
    )
    .exactOptional(),
  permissions: z
    .intersection(
      PermissionsSchema,
      z.any().meta({ description: 'List of permissions associated with the Signing Profile.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'String for specifying the next set of paginated results.' }),
    )
    .exactOptional(),
})

export type ListProfilePermissionsResponseSchema = z.infer<
  typeof ListProfilePermissionsResponseSchema
>

export const SigningJobSchema = z
  .object({
    jobId: z
      .intersection(JobIdSchema, z.any().meta({ description: 'The ID of the signing job.' }))
      .exactOptional(),
    source: z
      .intersection(
        SourceSchema,
        z
          .any()
          .meta({
            description:
              "A <code>Source</code> that contains information about a signing job's code image source.",
          }),
      )
      .exactOptional(),
    signedObject: z
      .intersection(
        SignedObjectSchema,
        z
          .any()
          .meta({
            description:
              "A <code>SignedObject</code> structure that contains information about a signing job's signed code image.",
          }),
      )
      .exactOptional(),
    signingMaterial: z
      .intersection(
        SigningMaterialSchema,
        z
          .any()
          .meta({
            description:
              'A <code>SigningMaterial</code> object that contains the Amazon Resource Name (ARN) of the certificate used for the signing job.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the signing job was created.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        SigningStatusSchema,
        z.any().meta({ description: 'The status of the signing job.' }),
      )
      .exactOptional(),
    isRevoked: z
      .intersection(
        BoolSchema,
        z.any().meta({ description: 'Indicates whether the signing job is revoked.' }),
      )
      .exactOptional(),
    profileName: z
      .intersection(
        ProfileNameSchema,
        z
          .any()
          .meta({ description: 'The name of the signing profile that created a signing job.' }),
      )
      .exactOptional(),
    profileVersion: z
      .intersection(
        ProfileVersionSchema,
        z
          .any()
          .meta({ description: 'The version of the signing profile that created a signing job.' }),
      )
      .exactOptional(),
    platformId: z
      .intersection(
        PlatformIdSchema,
        z.any().meta({ description: 'The unique identifier for a signing platform.' }),
      )
      .exactOptional(),
    platformDisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The name of a signing platform.' }),
      )
      .exactOptional(),
    signatureExpiresAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the signature of a signing job expires.' }),
      )
      .exactOptional(),
    jobOwner: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The AWS account ID of the job owner.' }),
      )
      .exactOptional(),
    jobInvoker: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The AWS account ID of the job invoker.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a signing job.' })

export type SigningJobSchema = z.infer<typeof SigningJobSchema>

export const SigningJobsSchema = z.array(SigningJobSchema)

export type SigningJobsSchema = z.infer<typeof SigningJobsSchema>

export const NextTokenSchema = z.string()

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const ListSigningJobsResponseSchema = z.object({
  jobs: z
    .intersection(SigningJobsSchema, z.any().meta({ description: 'A list of your signing jobs.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'String for specifying the next set of paginated results.' }),
    )
    .exactOptional(),
})

export type ListSigningJobsResponseSchema = z.infer<typeof ListSigningJobsResponseSchema>

export const SigningPlatformSchema = z
  .object({
    platformId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of a code signing; platform.' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The display name of a code signing platform.' }),
      )
      .exactOptional(),
    partner: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Any partner entities linked to a code signing platform.' }),
      )
      .exactOptional(),
    target: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The types of targets that can be signed by a code signing platform.',
          }),
      )
      .exactOptional(),
    category: z
      .intersection(
        CategorySchema,
        z.any().meta({ description: 'The category of a code signing platform.' }),
      )
      .exactOptional(),
    signingConfiguration: z
      .intersection(
        SigningConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of a code signing platform. This includes the designated hash algorithm and encryption algorithm of a signing platform.',
          }),
      )
      .exactOptional(),
    signingImageFormat: SigningImageFormatSchema.exactOptional(),
    maxSizeInMB: z
      .intersection(
        MaxSizeInMBSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size (in MB) of code that can be signed by a code signing platform.',
          }),
      )
      .exactOptional(),
    revocationSupported: z
      .intersection(
        BoolSchema,
        z
          .any()
          .meta({ description: 'Indicates whether revocation is supported for the platform.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the signing configurations and parameters that are used to perform a code signing job.',
  })

export type SigningPlatformSchema = z.infer<typeof SigningPlatformSchema>

export const SigningPlatformsSchema = z.array(SigningPlatformSchema)

export type SigningPlatformsSchema = z.infer<typeof SigningPlatformsSchema>

export const ListSigningPlatformsResponseSchema = z.object({
  platforms: z
    .intersection(
      SigningPlatformsSchema,
      z.any().meta({ description: 'A list of all platforms that match the request parameters.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Value for specifying the next set of paginated results to return.' }),
    )
    .exactOptional(),
})

export type ListSigningPlatformsResponseSchema = z.infer<typeof ListSigningPlatformsResponseSchema>

export const SigningProfileSchema = z
  .object({
    profileName: z
      .intersection(
        ProfileNameSchema,
        z.any().meta({ description: 'The name of the signing profile.' }),
      )
      .exactOptional(),
    profileVersion: z
      .intersection(
        ProfileVersionSchema,
        z.any().meta({ description: 'The version of a signing profile.' }),
      )
      .exactOptional(),
    profileVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of a signing profile, including the profile version.' }),
      )
      .exactOptional(),
    signingMaterial: z
      .intersection(
        SigningMaterialSchema,
        z
          .any()
          .meta({
            description: 'The ACM certificate that is available for use by a signing profile.',
          }),
      )
      .exactOptional(),
    signatureValidityPeriod: z
      .intersection(
        SignatureValidityPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The validity period for a signing job created using this signing profile.',
          }),
      )
      .exactOptional(),
    platformId: z
      .intersection(
        PlatformIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of a platform that is available for use by a signing profile.',
          }),
      )
      .exactOptional(),
    platformDisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The name of the signing platform.' }),
      )
      .exactOptional(),
    signingParameters: z
      .intersection(
        SigningParametersSchema,
        z
          .any()
          .meta({
            description: 'The parameters that are available for use by a code signing user.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        SigningProfileStatusSchema,
        z.any().meta({ description: 'The status of a code signing profile.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        String2Schema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the signing profile.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'A list of tags associated with the signing profile.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the ACM certificates and code signing configuration parameters that can be used by a given code signing user.',
  })

export type SigningProfileSchema = z.infer<typeof SigningProfileSchema>

export const SigningProfilesSchema = z.array(SigningProfileSchema)

export type SigningProfilesSchema = z.infer<typeof SigningProfilesSchema>

export const ListSigningProfilesResponseSchema = z.object({
  profiles: z
    .intersection(
      SigningProfilesSchema,
      z
        .any()
        .meta({
          description:
            'A list of profiles that are available in the AWS account. This includes profiles with the status of <code>CANCELED</code> if the <code>includeCanceled</code> parameter is set to <code>true</code>.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'Value for specifying the next set of paginated results to return.' }),
    )
    .exactOptional(),
})

export type ListSigningProfilesResponseSchema = z.infer<typeof ListSigningProfilesResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'A list of tags associated with the signing profile.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundExceptionSchema = z.infer<typeof NotFoundExceptionSchema>

export const PutSigningProfileResponseSchema = z.object({
  arn: z
    .intersection(
      String2Schema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the signing profile created.' }),
    )
    .exactOptional(),
  profileVersion: z
    .intersection(
      ProfileVersionSchema,
      z.any().meta({ description: 'The version of the signing profile being created.' }),
    )
    .exactOptional(),
  profileVersionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The signing profile ARN, including the profile version.' }),
    )
    .exactOptional(),
})

export type PutSigningProfileResponseSchema = z.infer<typeof PutSigningProfileResponseSchema>

export const RemoveProfilePermissionResponseSchema = z.object({
  revisionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'An identifier for the current revision of the profile permissions.',
        }),
    )
    .exactOptional(),
})

export type RemoveProfilePermissionResponseSchema = z.infer<
  typeof RemoveProfilePermissionResponseSchema
>

export const StartSigningJobResponseSchema = z.object({
  jobId: z
    .intersection(JobIdSchema, z.any().meta({ description: 'The ID of your signing job.' }))
    .exactOptional(),
  jobOwner: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The AWS account ID of the signing job owner.' }),
    )
    .exactOptional(),
})

export type StartSigningJobResponseSchema = z.infer<typeof StartSigningJobResponseSchema>

export const PrefixSchema = z.string()

export type PrefixSchema = z.infer<typeof PrefixSchema>

export const S3DestinationSchema = z
  .object({
    bucketName: z
      .intersection(BucketNameSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
      .exactOptional(),
    prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon S3 prefix that you can use to limit responses to those that begin with the specified prefix.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The name and prefix of the S3 bucket where code signing saves your signed objects.',
  })

export type S3DestinationSchema = z.infer<typeof S3DestinationSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const AddProfilePermissionRequestSchema = z.object({
  profileVersion: z
    .intersection(
      ProfileVersionSchema,
      z.any().meta({ description: 'The version of the signing profile.' }),
    )
    .exactOptional(),
  action: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The AWS Signer action permitted as part of cross-account permissions.',
      }),
  ),
  principal: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
      }),
  ),
  revisionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for the current profile revision.' }),
    )
    .exactOptional(),
  statementId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'A unique identifier for the cross-account permission statement.' }),
  ),
})

export type AddProfilePermissionRequestSchema = z.infer<typeof AddProfilePermissionRequestSchema>

export const CancelSigningProfileRequestSchema = z.object({})

export type CancelSigningProfileRequestSchema = z.infer<typeof CancelSigningProfileRequestSchema>

export const ClientRequestTokenSchema = z.string()

export type ClientRequestTokenSchema = z.infer<typeof ClientRequestTokenSchema>

export const DescribeSigningJobRequestSchema = z.object({})

export type DescribeSigningJobRequestSchema = z.infer<typeof DescribeSigningJobRequestSchema>

export const DestinationSchema = z
  .object({
    s3: z
      .intersection(
        S3DestinationSchema,
        z.any().meta({ description: 'The <code>S3Destination</code> object.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
  })

export type DestinationSchema = z.infer<typeof DestinationSchema>

export const GetSigningPlatformRequestSchema = z.object({})

export type GetSigningPlatformRequestSchema = z.infer<typeof GetSigningPlatformRequestSchema>

export const GetSigningProfileRequestSchema = z.object({})

export type GetSigningProfileRequestSchema = z.infer<typeof GetSigningProfileRequestSchema>

export const ListProfilePermissionsRequestSchema = z.object({})

export type ListProfilePermissionsRequestSchema = z.infer<
  typeof ListProfilePermissionsRequestSchema
>

export const MaxResultsSchema = z.int().min(1).max(25)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListSigningJobsRequestSchema = z.object({})

export type ListSigningJobsRequestSchema = z.infer<typeof ListSigningJobsRequestSchema>

export const ListSigningPlatformsRequestSchema = z.object({})

export type ListSigningPlatformsRequestSchema = z.infer<typeof ListSigningPlatformsRequestSchema>

export const StatusesSchema = z.array(SigningProfileStatusSchema)

export type StatusesSchema = z.infer<typeof StatusesSchema>

export const ListSigningProfilesRequestSchema = z.object({})

export type ListSigningProfilesRequestSchema = z.infer<typeof ListSigningProfilesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutSigningProfileRequestSchema = z.object({
  signingMaterial: z
    .intersection(
      SigningMaterialSchema,
      z
        .any()
        .meta({
          description:
            'The AWS Certificate Manager certificate that will be used to sign code with the new signing profile.',
        }),
    )
    .exactOptional(),
  signatureValidityPeriod: z
    .intersection(
      SignatureValidityPeriodSchema,
      z
        .any()
        .meta({
          description:
            'The default validity period override for any signature generated using this signing profile. If unspecified, the default is 135 months.',
        }),
    )
    .exactOptional(),
  platformId: z.intersection(
    PlatformIdSchema,
    z.any().meta({ description: 'The ID of the signing platform to be created.' }),
  ),
  overrides: z
    .intersection(
      SigningPlatformOverridesSchema,
      z
        .any()
        .meta({
          description:
            'A subfield of <code>platform</code>. This specifies any different configuration options that you want to apply to the chosen platform (such as a different <code>hash-algorithm</code> or <code>signing-algorithm</code>).',
        }),
    )
    .exactOptional(),
  signingParameters: z
    .intersection(
      SigningParametersSchema,
      z
        .any()
        .meta({
          description:
            'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'Tags to be associated with the signing profile that is being created.',
        }),
    )
    .exactOptional(),
})

export type PutSigningProfileRequestSchema = z.infer<typeof PutSigningProfileRequestSchema>

export const RemoveProfilePermissionRequestSchema = z.object({})

export type RemoveProfilePermissionRequestSchema = z.infer<
  typeof RemoveProfilePermissionRequestSchema
>

export const RevocationReasonStringSchema = z.string().min(1).max(500)

export type RevocationReasonStringSchema = z.infer<typeof RevocationReasonStringSchema>

export const RevokeSignatureRequestSchema = z.object({
  jobOwner: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: 'AWS account ID of the job owner.' }),
    )
    .exactOptional(),
  reason: z.intersection(
    RevocationReasonStringSchema,
    z.any().meta({ description: 'The reason for revoking the signing job.' }),
  ),
})

export type RevokeSignatureRequestSchema = z.infer<typeof RevokeSignatureRequestSchema>

export const RevokeSigningProfileRequestSchema = z.object({
  profileVersion: z.intersection(
    ProfileVersionSchema,
    z.any().meta({ description: 'The version of the signing profile to be revoked.' }),
  ),
  reason: z.intersection(
    RevocationReasonStringSchema,
    z.any().meta({ description: 'The reason for revoking a signing profile.' }),
  ),
  effectiveTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
      }),
  ),
})

export type RevokeSigningProfileRequestSchema = z.infer<typeof RevokeSigningProfileRequestSchema>

export const SigningParameterKeySchema = z.string()

export type SigningParameterKeySchema = z.infer<typeof SigningParameterKeySchema>

export const StartSigningJobRequestSchema = z.object({
  source: z.intersection(
    SourceSchema,
    z
      .any()
      .meta({
        description:
          'The S3 bucket that contains the object to sign or a BLOB that contains your raw code.',
      }),
  ),
  destination: z.intersection(
    DestinationSchema,
    z
      .any()
      .meta({
        description:
          'The S3 bucket in which to save your signed object. The destination contains the name of your bucket and an optional prefix.',
      }),
  ),
  profileName: z.intersection(
    ProfileNameSchema,
    z.any().meta({ description: 'The name of the signing profile.' }),
  ),
  clientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
      }),
  ),
  profileOwner: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The AWS account ID of the signing profile owner.' }),
    )
    .exactOptional(),
})

export type StartSigningJobRequestSchema = z.infer<typeof StartSigningJobRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'One or more tags to be associated with the signing profile.' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>
