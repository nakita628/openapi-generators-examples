import * as z from 'zod'

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const ArnSchema = z.string()

export type ArnSchema = z.infer<typeof ArnSchema>

export const AssetTypeSchema = z.enum([
  'S3_SNAPSHOT',
  'REDSHIFT_DATA_SHARE',
  'API_GATEWAY_API',
  'S3_DATA_ACCESS',
  'LAKE_FORMATION_DATA_PERMISSION',
])

export type AssetTypeSchema = z.infer<typeof AssetTypeSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const DescriptionSchema = z.string()

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const IdSchema = z.string()

export type IdSchema = z.infer<typeof IdSchema>

export const NameSchema = z.string()

export type NameSchema = z.infer<typeof NameSchema>

export const OriginSchema = z.enum(['OWNED', 'ENTITLED'])

export type OriginSchema = z.infer<typeof OriginSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const OriginDetailsSchema = z
  .object({
    ProductId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The product ID of the origin of the data set.' }),
    ),
  })
  .meta({ description: 'Details about the origin of the data set.' })

export type OriginDetailsSchema = z.infer<typeof OriginDetailsSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema)

export type MapOfStringSchema = z.infer<typeof MapOfStringSchema>

export const CreateDataSetResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the data set.' }))
    .exactOptional(),
  AssetType: z
    .intersection(
      AssetTypeSchema,
      z.any().meta({ description: 'The type of asset that is added to a data set.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the data set was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the data set.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the data set.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the data set.' }))
    .exactOptional(),
  Origin: z
    .intersection(
      OriginSchema,
      z
        .any()
        .meta({
          description:
            'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        }),
    )
    .exactOptional(),
  OriginDetails: z
    .intersection(
      OriginDetailsSchema,
      z
        .any()
        .meta({
          description:
            'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(MapOfStringSchema, z.any().meta({ description: 'The tags for the data set.' }))
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the data set was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type CreateDataSetResponseSchema = z.infer<typeof CreateDataSetResponseSchema>

export const ServiceLimitExceededExceptionSchema = z.any()

export type ServiceLimitExceededExceptionSchema = z.infer<
  typeof ServiceLimitExceededExceptionSchema
>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ServerSideEncryptionTypesSchema = z.enum(['aws:kms', 'AES256'])

export type ServerSideEncryptionTypesSchema = z.infer<typeof ServerSideEncryptionTypesSchema>

export const ExportServerSideEncryptionSchema = z
  .object({
    KmsKeyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the AWS KMS key you want to use to encrypt the Amazon S3 objects. This parameter is required if you choose aws:kms as an encryption type.',
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      ServerSideEncryptionTypesSchema,
      z
        .any()
        .meta({
          description:
            'The type of server side encryption used for encrypting the objects in Amazon S3.',
        }),
    ),
  })
  .meta({
    description:
      'Encryption configuration of the export job. Includes the encryption type in addition to the AWS KMS key. The KMS key is only necessary if you chose the KMS encryption type.',
  })

export type ExportServerSideEncryptionSchema = z.infer<typeof ExportServerSideEncryptionSchema>

export const AutoExportRevisionDestinationEntrySchema = z
  .object({
    Bucket: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon S3 bucket that is the destination for the event action.',
        }),
    ),
    KeyPattern: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A string representing the pattern for generated names of the individual assets in the revision. For more information about key patterns, see <a href="https://docs.aws.amazon.com/data-exchange/latest/userguide/jobs.html#revision-export-keypatterns">Key patterns when exporting revisions</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
  })

export type AutoExportRevisionDestinationEntrySchema = z.infer<
  typeof AutoExportRevisionDestinationEntrySchema
>

export const AutoExportRevisionToS3RequestDetailsSchema = z
  .object({
    Encryption: z
      .intersection(
        ExportServerSideEncryptionSchema,
        z.any().meta({ description: 'Encryption configuration for the auto export job.' }),
      )
      .exactOptional(),
    RevisionDestination: z.intersection(
      AutoExportRevisionDestinationEntrySchema,
      z
        .any()
        .meta({
          description:
            'A revision destination is the Amazon S3 bucket folder destination to where the export will be sent.',
        }),
    ),
  })
  .meta({ description: 'Details of the operation to be performed by the job.' })

export type AutoExportRevisionToS3RequestDetailsSchema = z.infer<
  typeof AutoExportRevisionToS3RequestDetailsSchema
>

export const ActionSchema = z
  .object({
    ExportRevisionToS3: z
      .intersection(
        AutoExportRevisionToS3RequestDetailsSchema,
        z.any().meta({ description: 'Details for the export revision to Amazon S3 action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'What occurs after a certain event.' })

export type ActionSchema = z.infer<typeof ActionSchema>

export const RevisionPublishedSchema = z
  .object({
    DataSetId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The data set ID of the published revision.' }),
    ),
  })
  .meta({ description: 'Information about the published revision.' })

export type RevisionPublishedSchema = z.infer<typeof RevisionPublishedSchema>

export const EventSchema = z
  .object({
    RevisionPublished: z
      .intersection(
        RevisionPublishedSchema,
        z.any().meta({ description: 'What occurs to start the revision publish action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'What occurs to start an action.' })

export type EventSchema = z.infer<typeof EventSchema>

export const CreateEventActionResponseSchema = z.object({
  Action: z
    .intersection(ActionSchema, z.any().meta({ description: 'What occurs after a certain event.' }))
    .exactOptional(),
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the event action.' }))
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the event action was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  Event: z
    .intersection(EventSchema, z.any().meta({ description: 'What occurs to start an action.' }))
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the event action.' }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the event action was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type CreateEventActionResponseSchema = z.infer<typeof CreateEventActionResponseSchema>

export const ExportAssetToSignedUrlResponseDetailsSchema = z
  .object({
    AssetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the asset associated with this export job.',
        }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this export job.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the revision associated with this export response.',
        }),
    ),
    SignedUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The signed URL for the export request.' }),
      )
      .exactOptional(),
    SignedUrlExpiresAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time that the signed URL expires, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the export to signed URL response.' })

export type ExportAssetToSignedUrlResponseDetailsSchema = z.infer<
  typeof ExportAssetToSignedUrlResponseDetailsSchema
>

export const AssetDestinationEntrySchema = z
  .object({
    AssetId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the asset.' }),
    ),
    Bucket: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon S3 bucket that is the destination for the asset.' }),
    ),
    Key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the object in Amazon S3 for the asset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The destination for the asset.' })

export type AssetDestinationEntrySchema = z.infer<typeof AssetDestinationEntrySchema>

export const ListOfAssetDestinationEntrySchema = z.array(AssetDestinationEntrySchema)

export type ListOfAssetDestinationEntrySchema = z.infer<typeof ListOfAssetDestinationEntrySchema>

export const ExportAssetsToS3ResponseDetailsSchema = z
  .object({
    AssetDestinations: z.intersection(
      ListOfAssetDestinationEntrySchema,
      z.any().meta({ description: 'The destination in Amazon S3 where the asset is exported.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this export job.',
        }),
    ),
    Encryption: z
      .intersection(
        ExportServerSideEncryptionSchema,
        z.any().meta({ description: 'Encryption configuration of the export job.' }),
      )
      .exactOptional(),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the revision associated with this export response.',
        }),
    ),
  })
  .meta({ description: 'Details about the export to Amazon S3 response.' })

export type ExportAssetsToS3ResponseDetailsSchema = z.infer<
  typeof ExportAssetsToS3ResponseDetailsSchema
>

export const RevisionDestinationEntrySchema = z
  .object({
    Bucket: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket that is the destination for the assets in the revision.',
        }),
    ),
    KeyPattern: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A string representing the pattern for generated names of the individual assets in the revision. For more information about key patterns, see <a href="https://docs.aws.amazon.com/data-exchange/latest/userguide/jobs.html#revision-export-keypatterns">Key patterns when exporting revisions</a>.',
          }),
      )
      .exactOptional(),
    RevisionId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the revision.' }),
    ),
  })
  .meta({ description: 'The destination where the assets in the revision will be exported.' })

export type RevisionDestinationEntrySchema = z.infer<typeof RevisionDestinationEntrySchema>

export const ListOfRevisionDestinationEntrySchema = z.array(RevisionDestinationEntrySchema)

export type ListOfRevisionDestinationEntrySchema = z.infer<
  typeof ListOfRevisionDestinationEntrySchema
>

export const ExportRevisionsToS3ResponseDetailsSchema = z
  .object({
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this export job.',
        }),
    ),
    Encryption: z
      .intersection(
        ExportServerSideEncryptionSchema,
        z.any().meta({ description: 'Encryption configuration of the export job.' }),
      )
      .exactOptional(),
    RevisionDestinations: z.intersection(
      ListOfRevisionDestinationEntrySchema,
      z.any().meta({ description: 'The destination in Amazon S3 where the revision is exported.' }),
    ),
    EventActionArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the event action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the export revisions to Amazon S3 response.' })

export type ExportRevisionsToS3ResponseDetailsSchema = z.infer<
  typeof ExportRevisionsToS3ResponseDetailsSchema
>

export const AssetNameSchema = z.string()

export type AssetNameSchema = z.infer<typeof AssetNameSchema>

export const StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema = z
  .string()
  .regex(/(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?/)
  .length(24)

export type StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema = z.infer<
  typeof StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema
>

export const ImportAssetFromSignedUrlResponseDetailsSchema = z
  .object({
    AssetName: z.intersection(
      AssetNameSchema,
      z.any().meta({ description: 'The name for the asset associated with this import job.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this import job.',
        }),
    ),
    Md5Hash: z
      .intersection(
        StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
        z
          .any()
          .meta({
            description:
              'The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that location.',
          }),
      )
      .exactOptional(),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the revision associated with this import response.',
        }),
    ),
    SignedUrl: z
      .intersection(StringSchema, z.any().meta({ description: 'The signed URL.' }))
      .exactOptional(),
    SignedUrlExpiresAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time and date at which the signed URL expires, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details in the response for an import request, including the signed URL and other information.',
  })

export type ImportAssetFromSignedUrlResponseDetailsSchema = z.infer<
  typeof ImportAssetFromSignedUrlResponseDetailsSchema
>

export const AssetSourceEntrySchema = z
  .object({
    Bucket: z.intersection(
      StringSchema,
      z.any().meta({ description: "The Amazon S3 bucket that's part of the source of the asset." }),
    ),
    Key: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the object in Amazon S3 for the asset.' }),
    ),
  })
  .meta({ description: 'The source of the assets.' })

export type AssetSourceEntrySchema = z.infer<typeof AssetSourceEntrySchema>

export const ListOfAssetSourceEntrySchema = z.array(AssetSourceEntrySchema)

export type ListOfAssetSourceEntrySchema = z.infer<typeof ListOfAssetSourceEntrySchema>

export const ImportAssetsFromS3ResponseDetailsSchema = z
  .object({
    AssetSources: z.intersection(
      ListOfAssetSourceEntrySchema,
      z.any().meta({ description: 'Is a list of Amazon S3 bucket and object key pairs.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this import job.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the revision associated with this import response.',
        }),
    ),
  })
  .meta({ description: 'Details from an import from Amazon S3 response.' })

export type ImportAssetsFromS3ResponseDetailsSchema = z.infer<
  typeof ImportAssetsFromS3ResponseDetailsSchema
>

export const RedshiftDataShareAssetSourceEntrySchema = z
  .object({
    DataShareArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the datashare asset.' }),
    ),
  })
  .meta({ description: 'The source of the Amazon Redshift datashare asset.' })

export type RedshiftDataShareAssetSourceEntrySchema = z.infer<
  typeof RedshiftDataShareAssetSourceEntrySchema
>

export const ListOfRedshiftDataShareAssetSourceEntrySchema = z.array(
  RedshiftDataShareAssetSourceEntrySchema,
)

export type ListOfRedshiftDataShareAssetSourceEntrySchema = z.infer<
  typeof ListOfRedshiftDataShareAssetSourceEntrySchema
>

export const ImportAssetsFromRedshiftDataSharesResponseDetailsSchema = z
  .object({
    AssetSources: z.intersection(
      ListOfRedshiftDataShareAssetSourceEntrySchema,
      z.any().meta({ description: 'A list of Amazon Redshift datashare asset sources.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this import job.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the revision associated with this import job.',
        }),
    ),
  })
  .meta({ description: 'Details from an import from Amazon Redshift datashare response.' })

export type ImportAssetsFromRedshiftDataSharesResponseDetailsSchema = z.infer<
  typeof ImportAssetsFromRedshiftDataSharesResponseDetailsSchema
>

export const ApiDescriptionSchema = z.string()

export type ApiDescriptionSchema = z.infer<typeof ApiDescriptionSchema>

export const ProtocolTypeSchema = z.literal('REST')

export type ProtocolTypeSchema = z.infer<typeof ProtocolTypeSchema>

export const ImportAssetFromApiGatewayApiResponseDetailsSchema = z
  .object({
    ApiDescription: z
      .intersection(ApiDescriptionSchema, z.any().meta({ description: 'The API description.' }))
      .exactOptional(),
    ApiId: z.intersection(StringSchema, z.any().meta({ description: 'The API ID.' })),
    ApiKey: z
      .intersection(StringSchema, z.any().meta({ description: 'The API key.' }))
      .exactOptional(),
    ApiName: z.intersection(StringSchema, z.any().meta({ description: 'The API name.' })),
    ApiSpecificationMd5Hash: z.intersection(
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      z
        .any()
        .meta({
          description:
            'The Base64-encoded Md5 hash for the API asset, used to ensure the integrity of the API at that location.',
        }),
    ),
    ApiSpecificationUploadUrl: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The upload URL of the API specification.' }),
    ),
    ApiSpecificationUploadUrlExpiresAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the upload URL expires, in ISO 8601 format.',
        }),
    ),
    DataSetId: z.intersection(IdSchema, z.any().meta({ description: 'The data set ID.' })),
    ProtocolType: z.intersection(
      ProtocolTypeSchema,
      z.any().meta({ description: 'The protocol type.' }),
    ),
    RevisionId: z.intersection(IdSchema, z.any().meta({ description: 'The revision ID.' })),
    Stage: z.intersection(StringSchema, z.any().meta({ description: 'The API stage.' })),
  })
  .meta({ description: 'The response details.' })

export type ImportAssetFromApiGatewayApiResponseDetailsSchema = z.infer<
  typeof ImportAssetFromApiGatewayApiResponseDetailsSchema
>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfStringSchema = z.infer<typeof ListOfStringSchema>

export const KmsKeyArnSchema = z.string().min(1).max(2048)

export type KmsKeyArnSchema = z.infer<typeof KmsKeyArnSchema>

export const KmsKeyToGrantSchema = z
  .object({
    KmsKeyArn: z.intersection(
      KmsKeyArnSchema,
      z
        .any()
        .meta({
          description:
            'The AWS KMS CMK (Key Management System Customer Managed Key) used to encrypt S3 objects in the shared S3 Bucket. AWS Data exchange will create a KMS grant for each subscriber to allow them to access and decrypt their entitled data that is encrypted using this KMS key specified.',
        }),
    ),
  })
  .meta({
    description:
      'The Amazon Resource Name (ARN) of the AWS KMS key used to encrypt the shared S3 objects.',
  })

export type KmsKeyToGrantSchema = z.infer<typeof KmsKeyToGrantSchema>

export const ListOfKmsKeysToGrantSchema = z.array(KmsKeyToGrantSchema).min(1).max(10)

export type ListOfKmsKeysToGrantSchema = z.infer<typeof ListOfKmsKeysToGrantSchema>

export const S3DataAccessAssetSourceEntrySchema = z
  .object({
    Bucket: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access.',
        }),
    ),
    KeyPrefixes: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'Organizes Amazon S3 asset key prefixes stored in an Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    Keys: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'The keys used to create the Amazon S3 data access.' }),
      )
      .exactOptional(),
    KmsKeysToGrant: z
      .intersection(
        ListOfKmsKeysToGrantSchema,
        z
          .any()
          .meta({
            description:
              'List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3 objects being shared in this S3 Data Access asset.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Source details for an Amazon S3 data access asset.' })

export type S3DataAccessAssetSourceEntrySchema = z.infer<typeof S3DataAccessAssetSourceEntrySchema>

export const CreateS3DataAccessFromS3BucketResponseDetailsSchema = z
  .object({
    AssetSource: z.intersection(
      S3DataAccessAssetSourceEntrySchema,
      z.any().meta({ description: 'Details about the asset source from an Amazon S3 bucket.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for this data set.' }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the revision.' }),
    ),
  })
  .meta({
    description:
      'Details about the response of the operation to create an S3 data access from an S3 bucket.',
  })

export type CreateS3DataAccessFromS3BucketResponseDetailsSchema = z.infer<
  typeof CreateS3DataAccessFromS3BucketResponseDetailsSchema
>

export const AwsAccountIdSchema = z
  .string()
  .regex(/.*\/^[\d]{12}$\/.*/)
  .length(12)

export type AwsAccountIdSchema = z.infer<typeof AwsAccountIdSchema>

export const String2Schema = z.string()

export type String2Schema = z.infer<typeof String2Schema>

export const ListOfLFTagValuesSchema = z.array(String2Schema)

export type ListOfLFTagValuesSchema = z.infer<typeof ListOfLFTagValuesSchema>

export const LFTagSchema = z
  .object({
    TagKey: z.intersection(
      String2Schema,
      z.any().meta({ description: 'The key name for the LF-tag.' }),
    ),
    TagValues: z.intersection(
      ListOfLFTagValuesSchema,
      z.any().meta({ description: 'A list of LF-tag values.' }),
    ),
  })
  .meta({
    description: 'A structure that allows an LF-admin to grant permissions on certain conditions.',
  })

export type LFTagSchema = z.infer<typeof LFTagSchema>

export const ListOfLFTagsSchema = z.array(LFTagSchema)

export type ListOfLFTagsSchema = z.infer<typeof ListOfLFTagsSchema>

export const DatabaseLFTagPolicyPermissionSchema = z.literal('DESCRIBE')

export type DatabaseLFTagPolicyPermissionSchema = z.infer<
  typeof DatabaseLFTagPolicyPermissionSchema
>

export const ListOfDatabaseLFTagPolicyPermissionsSchema = z.array(
  DatabaseLFTagPolicyPermissionSchema,
)

export type ListOfDatabaseLFTagPolicyPermissionsSchema = z.infer<
  typeof ListOfDatabaseLFTagPolicyPermissionsSchema
>

export const DatabaseLFTagPolicyAndPermissionsSchema = z
  .object({
    Expression: z.intersection(
      ListOfLFTagsSchema,
      z
        .any()
        .meta({ description: 'A list of LF-tag conditions that apply to database resources.' }),
    ),
    Permissions: z.intersection(
      ListOfDatabaseLFTagPolicyPermissionsSchema,
      z
        .any()
        .meta({ description: 'The permissions granted to subscribers on database resources.' }),
    ),
  })
  .meta({ description: 'The LF-tag policy and permissions for database resources.' })

export type DatabaseLFTagPolicyAndPermissionsSchema = z.infer<
  typeof DatabaseLFTagPolicyAndPermissionsSchema
>

export const TableTagPolicyLFPermissionSchema = z.enum(['DESCRIBE', 'SELECT'])

export type TableTagPolicyLFPermissionSchema = z.infer<typeof TableTagPolicyLFPermissionSchema>

export const ListOfTableTagPolicyLFPermissionsSchema = z.array(TableTagPolicyLFPermissionSchema)

export type ListOfTableTagPolicyLFPermissionsSchema = z.infer<
  typeof ListOfTableTagPolicyLFPermissionsSchema
>

export const TableLFTagPolicyAndPermissionsSchema = z
  .object({
    Expression: z.intersection(
      ListOfLFTagsSchema,
      z.any().meta({ description: 'A list of LF-tag conditions that apply to table resources.' }),
    ),
    Permissions: z.intersection(
      ListOfTableTagPolicyLFPermissionsSchema,
      z.any().meta({ description: 'The permissions granted to subscribers on table resources.' }),
    ),
  })
  .meta({ description: 'The LF-tag policy and permissions that apply to table resources.' })

export type TableLFTagPolicyAndPermissionsSchema = z.infer<
  typeof TableLFTagPolicyAndPermissionsSchema
>

export const RoleArnSchema = z.string().regex(/arn:aws:iam::(\d{12}):role\/.+/)

export type RoleArnSchema = z.infer<typeof RoleArnSchema>

export const ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema = z
  .object({
    CatalogId: z.intersection(
      AwsAccountIdSchema,
      z.any().meta({ description: 'The identifier for the AWS Glue Data Catalog.' }),
    ),
    Database: z
      .intersection(
        DatabaseLFTagPolicyAndPermissionsSchema,
        z.any().meta({ description: 'A structure for the database object.' }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        TableLFTagPolicyAndPermissionsSchema,
        z.any().meta({ description: 'A structure for the table object.' }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions to AWS Lake Formation data permissions.",
        }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this import job.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the revision associated with this import job.',
        }),
    ),
  })
  .meta({ description: 'Details from an import AWS Lake Formation tag policy job response.' })

export type ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema = z.infer<
  typeof ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema
>

export const ResponseDetailsSchema = z
  .object({
    ExportAssetToSignedUrl: z
      .intersection(
        ExportAssetToSignedUrlResponseDetailsSchema,
        z.any().meta({ description: 'Details for the export to signed URL response.' }),
      )
      .exactOptional(),
    ExportAssetsToS3: z
      .intersection(
        ExportAssetsToS3ResponseDetailsSchema,
        z.any().meta({ description: 'Details for the export to Amazon S3 response.' }),
      )
      .exactOptional(),
    ExportRevisionsToS3: z
      .intersection(
        ExportRevisionsToS3ResponseDetailsSchema,
        z.any().meta({ description: 'Details for the export revisions to Amazon S3 response.' }),
      )
      .exactOptional(),
    ImportAssetFromSignedUrl: z
      .intersection(
        ImportAssetFromSignedUrlResponseDetailsSchema,
        z.any().meta({ description: 'Details for the import from signed URL response.' }),
      )
      .exactOptional(),
    ImportAssetsFromS3: z
      .intersection(
        ImportAssetsFromS3ResponseDetailsSchema,
        z.any().meta({ description: 'Details for the import from Amazon S3 response.' }),
      )
      .exactOptional(),
    ImportAssetsFromRedshiftDataShares: z
      .intersection(
        ImportAssetsFromRedshiftDataSharesResponseDetailsSchema,
        z
          .any()
          .meta({ description: 'Details from an import from Amazon Redshift datashare response.' }),
      )
      .exactOptional(),
    ImportAssetFromApiGatewayApi: z
      .intersection(
        ImportAssetFromApiGatewayApiResponseDetailsSchema,
        z.any().meta({ description: 'The response details.' }),
      )
      .exactOptional(),
    CreateS3DataAccessFromS3Bucket: z
      .intersection(
        CreateS3DataAccessFromS3BucketResponseDetailsSchema,
        z
          .any()
          .meta({ description: 'Response details from the CreateS3DataAccessFromS3Bucket job.' }),
      )
      .exactOptional(),
    ImportAssetsFromLakeFormationTagPolicy: z
      .intersection(
        ImportAssetsFromLakeFormationTagPolicyResponseDetailsSchema,
        z
          .any()
          .meta({
            description: 'Response details from the ImportAssetsFromLakeFormationTagPolicy job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for the response.' })

export type ResponseDetailsSchema = z.infer<typeof ResponseDetailsSchema>

export const CodeSchema = z.enum([
  'ACCESS_DENIED_EXCEPTION',
  'INTERNAL_SERVER_EXCEPTION',
  'MALWARE_DETECTED',
  'RESOURCE_NOT_FOUND_EXCEPTION',
  'SERVICE_QUOTA_EXCEEDED_EXCEPTION',
  'VALIDATION_EXCEPTION',
  'MALWARE_SCAN_ENCRYPTED_FILE',
])

export type CodeSchema = z.infer<typeof CodeSchema>

export const ImportAssetFromSignedUrlJobErrorDetailsSchema = z
  .object({
    AssetName: z.intersection(
      AssetNameSchema,
      z.any().meta({ description: 'Details about the job error.' }),
    ),
  })
  .meta({ description: 'Details about the job error.' })

export type ImportAssetFromSignedUrlJobErrorDetailsSchema = z.infer<
  typeof ImportAssetFromSignedUrlJobErrorDetailsSchema
>

export const DetailsSchema = z
  .object({
    ImportAssetFromSignedUrlJobErrorDetails: z
      .intersection(
        ImportAssetFromSignedUrlJobErrorDetailsSchema,
        z.any().meta({ description: 'Information about the job error.' }),
      )
      .exactOptional(),
    ImportAssetsFromS3JobErrorDetails: z
      .intersection(
        ListOfAssetSourceEntrySchema,
        z.any().meta({ description: 'Details about the job error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the job error.' })

export type DetailsSchema = z.infer<typeof DetailsSchema>

export const JobErrorLimitNameSchema = z.enum([
  'Assets per revision',
  'Asset size in GB',
  'Amazon Redshift datashare assets per revision',
  'AWS Lake Formation data permission assets per revision',
  'Amazon S3 data access assets per revision',
])

export type JobErrorLimitNameSchema = z.infer<typeof JobErrorLimitNameSchema>

export const DoubleSchema = z.number()

export type DoubleSchema = z.infer<typeof DoubleSchema>

export const JobErrorResourceTypesSchema = z.enum(['REVISION', 'ASSET', 'DATA_SET'])

export type JobErrorResourceTypesSchema = z.infer<typeof JobErrorResourceTypesSchema>

export const JobErrorSchema = z
  .object({
    Code: z.intersection(CodeSchema, z.any().meta({ description: 'The code for the job error.' })),
    Details: z
      .intersection(
        DetailsSchema,
        z.any().meta({ description: 'The details about the job error.' }),
      )
      .exactOptional(),
    LimitName: z
      .intersection(
        JobErrorLimitNameSchema,
        z.any().meta({ description: 'The name of the limit that was reached.' }),
      )
      .exactOptional(),
    LimitValue: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The value of the exceeded limit.' }))
      .exactOptional(),
    Message: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The message related to the job error.' }),
    ),
    ResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The unique identifier for the resource related to the error.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        JobErrorResourceTypesSchema,
        z.any().meta({ description: 'The type of resource related to the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An error that occurred with the job request.' })

export type JobErrorSchema = z.infer<typeof JobErrorSchema>

export const ListOfJobErrorSchema = z.array(JobErrorSchema)

export type ListOfJobErrorSchema = z.infer<typeof ListOfJobErrorSchema>

export const StateSchema = z.enum([
  'WAITING',
  'IN_PROGRESS',
  'ERROR',
  'COMPLETED',
  'CANCELLED',
  'TIMED_OUT',
])

export type StateSchema = z.infer<typeof StateSchema>

export const TypeSchema = z.enum([
  'IMPORT_ASSETS_FROM_S3',
  'IMPORT_ASSET_FROM_SIGNED_URL',
  'EXPORT_ASSETS_TO_S3',
  'EXPORT_ASSET_TO_SIGNED_URL',
  'EXPORT_REVISIONS_TO_S3',
  'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES',
  'IMPORT_ASSET_FROM_API_GATEWAY_API',
  'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET',
  'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY',
])

export type TypeSchema = z.infer<typeof TypeSchema>

export const CreateJobResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the job.' }))
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the job was created, in ISO 8601 format.' }),
    )
    .exactOptional(),
  Details: z
    .intersection(ResponseDetailsSchema, z.any().meta({ description: 'Details about the job.' }))
    .exactOptional(),
  Errors: z
    .intersection(
      ListOfJobErrorSchema,
      z.any().meta({ description: 'The errors associated with jobs.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(IdSchema, z.any().meta({ description: 'The unique identifier for the job.' }))
    .exactOptional(),
  State: z
    .intersection(StateSchema, z.any().meta({ description: 'The state of the job.' }))
    .exactOptional(),
  Type: z.intersection(TypeSchema, z.any().meta({ description: 'The job type.' })).exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the job was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type CreateJobResponseSchema = z.infer<typeof CreateJobResponseSchema>

export const ExportAssetToSignedUrlRequestDetailsSchema = z
  .object({
    AssetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the asset that is exported to a signed URL.',
        }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this export job.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the revision associated with this export request.',
        }),
    ),
  })
  .meta({ description: 'Details of the operation to be performed by the job.' })

export type ExportAssetToSignedUrlRequestDetailsSchema = z.infer<
  typeof ExportAssetToSignedUrlRequestDetailsSchema
>

export const ExportAssetsToS3RequestDetailsSchema = z
  .object({
    AssetDestinations: z.intersection(
      ListOfAssetDestinationEntrySchema,
      z.any().meta({ description: 'The destination for the asset.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this export job.',
        }),
    ),
    Encryption: z
      .intersection(
        ExportServerSideEncryptionSchema,
        z.any().meta({ description: 'Encryption configuration for the export job.' }),
      )
      .exactOptional(),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the revision associated with this export request.',
        }),
    ),
  })
  .meta({ description: 'Details of the operation to be performed by the job.' })

export type ExportAssetsToS3RequestDetailsSchema = z.infer<
  typeof ExportAssetsToS3RequestDetailsSchema
>

export const ExportRevisionsToS3RequestDetailsSchema = z
  .object({
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this export job.',
        }),
    ),
    Encryption: z
      .intersection(
        ExportServerSideEncryptionSchema,
        z.any().meta({ description: 'Encryption configuration for the export job.' }),
      )
      .exactOptional(),
    RevisionDestinations: z.intersection(
      ListOfRevisionDestinationEntrySchema,
      z.any().meta({ description: 'The destination for the revision.' }),
    ),
  })
  .meta({ description: 'Details of the operation to be performed by the job.' })

export type ExportRevisionsToS3RequestDetailsSchema = z.infer<
  typeof ExportRevisionsToS3RequestDetailsSchema
>

export const ImportAssetFromSignedUrlRequestDetailsSchema = z
  .object({
    AssetName: z.intersection(
      AssetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name.',
        }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this import job.',
        }),
    ),
    Md5Hash: z.intersection(
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      z
        .any()
        .meta({
          description:
            'The Base64-encoded Md5 hash for the asset, used to ensure the integrity of the file at that location.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the revision associated with this import request.',
        }),
    ),
  })
  .meta({ description: 'Details of the operation to be performed by the job.' })

export type ImportAssetFromSignedUrlRequestDetailsSchema = z.infer<
  typeof ImportAssetFromSignedUrlRequestDetailsSchema
>

export const ImportAssetsFromS3RequestDetailsSchema = z
  .object({
    AssetSources: z.intersection(
      ListOfAssetSourceEntrySchema,
      z.any().meta({ description: 'Is a list of Amazon S3 bucket and object key pairs.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this import job.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the revision associated with this import request.',
        }),
    ),
  })
  .meta({ description: 'Details of the operation to be performed by the job.' })

export type ImportAssetsFromS3RequestDetailsSchema = z.infer<
  typeof ImportAssetsFromS3RequestDetailsSchema
>

export const ImportAssetsFromRedshiftDataSharesRequestDetailsSchema = z
  .object({
    AssetSources: z.intersection(
      ListOfRedshiftDataShareAssetSourceEntrySchema,
      z.any().meta({ description: 'A list of Amazon Redshift datashare assets.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this import job.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the revision associated with this import job.',
        }),
    ),
  })
  .meta({ description: 'Details from an import from Amazon Redshift datashare request.' })

export type ImportAssetsFromRedshiftDataSharesRequestDetailsSchema = z.infer<
  typeof ImportAssetsFromRedshiftDataSharesRequestDetailsSchema
>

export const ImportAssetFromApiGatewayApiRequestDetailsSchema = z
  .object({
    ApiDescription: z
      .intersection(
        ApiDescriptionSchema,
        z.any().meta({ description: 'The API description. Markdown supported.' }),
      )
      .exactOptional(),
    ApiId: z.intersection(StringSchema, z.any().meta({ description: 'The API Gateway API ID.' })),
    ApiKey: z
      .intersection(StringSchema, z.any().meta({ description: 'The API Gateway API key.' }))
      .exactOptional(),
    ApiName: z.intersection(StringSchema, z.any().meta({ description: 'The API name.' })),
    ApiSpecificationMd5Hash: z.intersection(
      StringMin24Max24PatternAZaZ094AZaZ092AZaZ093Schema,
      z
        .any()
        .meta({
          description:
            'The Base64-encoded MD5 hash of the OpenAPI 3.0 JSON API specification file. It is used to ensure the integrity of the file.',
        }),
    ),
    DataSetId: z.intersection(IdSchema, z.any().meta({ description: 'The data set ID.' })),
    ProtocolType: z.intersection(
      ProtocolTypeSchema,
      z.any().meta({ description: 'The protocol type.' }),
    ),
    RevisionId: z.intersection(IdSchema, z.any().meta({ description: 'The revision ID.' })),
    Stage: z.intersection(StringSchema, z.any().meta({ description: 'The API stage.' })),
  })
  .meta({ description: 'The request details.' })

export type ImportAssetFromApiGatewayApiRequestDetailsSchema = z.infer<
  typeof ImportAssetFromApiGatewayApiRequestDetailsSchema
>

export const CreateS3DataAccessFromS3BucketRequestDetailsSchema = z
  .object({
    AssetSource: z.intersection(
      S3DataAccessAssetSourceEntrySchema,
      z.any().meta({ description: 'Details about the S3 data access source asset.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the data set associated with the creation of this Amazon S3 data access.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for a revision.' }),
    ),
  })
  .meta({
    description: 'Details of the operation to create an Amazon S3 data access from an S3 bucket.',
  })

export type CreateS3DataAccessFromS3BucketRequestDetailsSchema = z.infer<
  typeof CreateS3DataAccessFromS3BucketRequestDetailsSchema
>

export const ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema = z
  .object({
    CatalogId: z.intersection(
      AwsAccountIdSchema,
      z.any().meta({ description: 'The identifier for the AWS Glue Data Catalog.' }),
    ),
    Database: z
      .intersection(
        DatabaseLFTagPolicyAndPermissionsSchema,
        z.any().meta({ description: 'A structure for the database object.' }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        TableLFTagPolicyAndPermissionsSchema,
        z.any().meta({ description: 'A structure for the table object.' }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions of subscribers to AWS Lake Formation data permissions.",
        }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this import job.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the revision associated with this import job.',
        }),
    ),
  })
  .meta({
    description: 'Details about the assets imported from an AWS Lake Formation tag policy request.',
  })

export type ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema = z.infer<
  typeof ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema
>

export const StringMin0Max16384Schema = z.string().min(0).max(16384)

export type StringMin0Max16384Schema = z.infer<typeof StringMin0Max16384Schema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const StringMin10Max512Schema = z.string().min(10).max(512)

export type StringMin10Max512Schema = z.infer<typeof StringMin10Max512Schema>

export const CreateRevisionResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the revision.' }))
    .exactOptional(),
  Comment: z
    .intersection(
      StringMin0Max16384Schema,
      z.any().meta({ description: 'An optional comment about the revision.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
    )
    .exactOptional(),
  Finalized: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the revision.' }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(MapOfStringSchema, z.any().meta({ description: 'The tags for the revision.' }))
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  RevocationComment: z
    .intersection(
      StringMin10Max512Schema,
      z
        .any()
        .meta({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
    )
    .exactOptional(),
  Revoked: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
    )
    .exactOptional(),
  RevokedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type CreateRevisionResponseSchema = z.infer<typeof CreateRevisionResponseSchema>

export const DoubleMin0Schema = z.number()

export type DoubleMin0Schema = z.infer<typeof DoubleMin0Schema>

export const S3SnapshotAssetSchema = z
  .object({
    Size: z.intersection(
      DoubleMin0Schema,
      z.any().meta({ description: 'The size of the Amazon S3 object that is the object.' }),
    ),
  })
  .meta({ description: 'The Amazon S3 object that is the asset.' })

export type S3SnapshotAssetSchema = z.infer<typeof S3SnapshotAssetSchema>

export const RedshiftDataShareAssetSchema = z
  .object({
    Arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the datashare asset.' }),
    ),
  })
  .meta({ description: 'The Amazon Redshift datashare asset.' })

export type RedshiftDataShareAssetSchema = z.infer<typeof RedshiftDataShareAssetSchema>

export const ApiGatewayApiAssetSchema = z
  .object({
    ApiDescription: z
      .intersection(
        ApiDescriptionSchema,
        z.any().meta({ description: 'The API description of the API asset.' }),
      )
      .exactOptional(),
    ApiEndpoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The API endpoint of the API asset.' }),
      )
      .exactOptional(),
    ApiId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier of the API asset.' }),
      )
      .exactOptional(),
    ApiKey: z
      .intersection(StringSchema, z.any().meta({ description: 'The API key of the API asset.' }))
      .exactOptional(),
    ApiName: z
      .intersection(StringSchema, z.any().meta({ description: 'The API name of the API asset.' }))
      .exactOptional(),
    ApiSpecificationDownloadUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The download URL of the API specification of the API asset.' }),
      )
      .exactOptional(),
    ApiSpecificationDownloadUrlExpiresAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time that the upload URL expires, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    ProtocolType: z
      .intersection(
        ProtocolTypeSchema,
        z.any().meta({ description: 'The protocol type of the API asset.' }),
      )
      .exactOptional(),
    Stage: z
      .intersection(StringSchema, z.any().meta({ description: 'The stage of the API asset.' }))
      .exactOptional(),
  })
  .meta({ description: 'The API Gateway API that is the asset.' })

export type ApiGatewayApiAssetSchema = z.infer<typeof ApiGatewayApiAssetSchema>

export const S3DataAccessAssetSchema = z
  .object({
    Bucket: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon S3 bucket hosting data to be shared in the S3 data access.',
        }),
    ),
    KeyPrefixes: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 bucket used for hosting shared data in the Amazon S3 data access.',
          }),
      )
      .exactOptional(),
    Keys: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'S3 keys made available using this asset.' }),
      )
      .exactOptional(),
    S3AccessPointAlias: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The automatically-generated bucket-style alias for your Amazon S3 Access Point. Customers can access their entitled data using the S3 Access Point alias.',
          }),
      )
      .exactOptional(),
    S3AccessPointArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN for your Amazon S3 Access Point. Customers can also access their entitled data using the S3 Access Point ARN.',
          }),
      )
      .exactOptional(),
    KmsKeysToGrant: z
      .intersection(
        ListOfKmsKeysToGrantSchema,
        z
          .any()
          .meta({
            description:
              ' List of AWS KMS CMKs (Key Management System Customer Managed Keys) and ARNs used to encrypt S3 objects being shared in this S3 Data Access asset. Providers must include all AWS KMS keys used to encrypt these shared S3 objects.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Amazon S3 data access that is the asset.' })

export type S3DataAccessAssetSchema = z.infer<typeof S3DataAccessAssetSchema>

export const LFResourceTypeSchema = z.enum(['TABLE', 'DATABASE'])

export type LFResourceTypeSchema = z.infer<typeof LFResourceTypeSchema>

export const DatabaseLFTagPolicySchema = z
  .object({
    Expression: z.intersection(
      ListOfLFTagsSchema,
      z
        .any()
        .meta({ description: 'A list of LF-tag conditions that apply to database resources.' }),
    ),
  })
  .meta({ description: 'The LF-tag policy for database resources.' })

export type DatabaseLFTagPolicySchema = z.infer<typeof DatabaseLFTagPolicySchema>

export const TableLFTagPolicySchema = z
  .object({
    Expression: z.intersection(
      ListOfLFTagsSchema,
      z.any().meta({ description: 'A list of LF-tag conditions that apply to table resources.' }),
    ),
  })
  .meta({ description: 'The LF-tag policy for a table resource.' })

export type TableLFTagPolicySchema = z.infer<typeof TableLFTagPolicySchema>

export const LFResourceDetailsSchema = z
  .object({
    Database: z
      .intersection(
        DatabaseLFTagPolicySchema,
        z
          .any()
          .meta({
            description:
              'Details about the database resource included in the AWS Lake Formation data permission.',
          }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        TableLFTagPolicySchema,
        z
          .any()
          .meta({
            description:
              'Details about the table resource included in the AWS Lake Formation data permission.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the AWS Lake Formation resource (Table or Database) included in the AWS Lake Formation data permission.',
  })

export type LFResourceDetailsSchema = z.infer<typeof LFResourceDetailsSchema>

export const LFTagPolicyDetailsSchema = z
  .object({
    CatalogId: z.intersection(
      AwsAccountIdSchema,
      z.any().meta({ description: 'The identifier for the AWS Glue Data Catalog.' }),
    ),
    ResourceType: z.intersection(
      LFResourceTypeSchema,
      z.any().meta({ description: 'The resource type for which the LF-tag policy applies.' }),
    ),
    ResourceDetails: z.intersection(
      LFResourceDetailsSchema,
      z
        .any()
        .meta({
          description: 'Details for the Lake Formation Resources included in the LF-tag policy.',
        }),
    ),
  })
  .meta({ description: 'Details about the LF-tag policy.' })

export type LFTagPolicyDetailsSchema = z.infer<typeof LFTagPolicyDetailsSchema>

export const LakeFormationDataPermissionDetailsSchema = z
  .object({
    LFTagPolicy: z
      .intersection(
        LFTagPolicyDetailsSchema,
        z.any().meta({ description: 'Details about the LF-tag policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the AWS Lake Formation data permission.' })

export type LakeFormationDataPermissionDetailsSchema = z.infer<
  typeof LakeFormationDataPermissionDetailsSchema
>

export const LakeFormationDataPermissionTypeSchema = z.literal('LFTagPolicy')

export type LakeFormationDataPermissionTypeSchema = z.infer<
  typeof LakeFormationDataPermissionTypeSchema
>

export const LFPermissionSchema = z.enum(['DESCRIBE', 'SELECT'])

export type LFPermissionSchema = z.infer<typeof LFPermissionSchema>

export const ListOfLFPermissionsSchema = z.array(LFPermissionSchema)

export type ListOfLFPermissionsSchema = z.infer<typeof ListOfLFPermissionsSchema>

export const LakeFormationDataPermissionAssetSchema = z
  .object({
    LakeFormationDataPermissionDetails: z.intersection(
      LakeFormationDataPermissionDetailsSchema,
      z.any().meta({ description: 'Details about the AWS Lake Formation data permission.' }),
    ),
    LakeFormationDataPermissionType: z.intersection(
      LakeFormationDataPermissionTypeSchema,
      z.any().meta({ description: 'The data permission type.' }),
    ),
    Permissions: z.intersection(
      ListOfLFPermissionsSchema,
      z.any().meta({ description: 'The permissions granted to the subscribers on the resource.' }),
    ),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              "The IAM role's ARN that allows AWS Data Exchange to assume the role and grant and revoke permissions to AWS Lake Formation data permissions.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The AWS Lake Formation data permission asset.' })

export type LakeFormationDataPermissionAssetSchema = z.infer<
  typeof LakeFormationDataPermissionAssetSchema
>

export const AssetDetailsSchema = z
  .object({
    S3SnapshotAsset: z
      .intersection(
        S3SnapshotAssetSchema,
        z.any().meta({ description: 'The Amazon S3 object that is the asset.' }),
      )
      .exactOptional(),
    RedshiftDataShareAsset: z
      .intersection(
        RedshiftDataShareAssetSchema,
        z.any().meta({ description: 'The Amazon Redshift datashare that is the asset.' }),
      )
      .exactOptional(),
    ApiGatewayApiAsset: z
      .intersection(
        ApiGatewayApiAssetSchema,
        z.any().meta({ description: 'Information about the API Gateway API asset.' }),
      )
      .exactOptional(),
    S3DataAccessAsset: z
      .intersection(
        S3DataAccessAssetSchema,
        z.any().meta({ description: 'The Amazon S3 data access that is the asset.' }),
      )
      .exactOptional(),
    LakeFormationDataPermissionAsset: z
      .intersection(
        LakeFormationDataPermissionAssetSchema,
        z.any().meta({ description: 'The AWS Lake Formation data permission that is the asset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the asset.' })

export type AssetDetailsSchema = z.infer<typeof AssetDetailsSchema>

export const GetAssetResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the asset.' }))
    .exactOptional(),
  AssetDetails: z
    .intersection(AssetDetailsSchema, z.any().meta({ description: 'Details about the asset.' }))
    .exactOptional(),
  AssetType: z
    .intersection(
      AssetTypeSchema,
      z.any().meta({ description: 'The type of asset that is added to a data set.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the asset was created, in ISO 8601 format.' }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this asset.',
        }),
    )
    .exactOptional(),
  Id: z
    .intersection(IdSchema, z.any().meta({ description: 'The unique identifier for the asset.' }))
    .exactOptional(),
  Name: z
    .intersection(
      AssetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in the LF-tag policy" are used as the asset name.',
        }),
    )
    .exactOptional(),
  RevisionId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the revision associated with this asset.',
        }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
        }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the asset was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type GetAssetResponseSchema = z.infer<typeof GetAssetResponseSchema>

export const GetDataSetResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the data set.' }))
    .exactOptional(),
  AssetType: z
    .intersection(
      AssetTypeSchema,
      z.any().meta({ description: 'The type of asset that is added to a data set.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the data set was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the data set.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the data set.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the data set.' }))
    .exactOptional(),
  Origin: z
    .intersection(
      OriginSchema,
      z
        .any()
        .meta({
          description:
            'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        }),
    )
    .exactOptional(),
  OriginDetails: z
    .intersection(
      OriginDetailsSchema,
      z
        .any()
        .meta({
          description:
            'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(MapOfStringSchema, z.any().meta({ description: 'The tags for the data set.' }))
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the data set was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type GetDataSetResponseSchema = z.infer<typeof GetDataSetResponseSchema>

export const GetEventActionResponseSchema = z.object({
  Action: z
    .intersection(ActionSchema, z.any().meta({ description: 'What occurs after a certain event.' }))
    .exactOptional(),
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the event action.' }))
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the event action was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  Event: z
    .intersection(EventSchema, z.any().meta({ description: 'What occurs to start an action.' }))
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the event action.' }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the event action was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type GetEventActionResponseSchema = z.infer<typeof GetEventActionResponseSchema>

export const GetJobResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the job.' }))
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the job was created, in ISO 8601 format.' }),
    )
    .exactOptional(),
  Details: z
    .intersection(ResponseDetailsSchema, z.any().meta({ description: 'Details about the job.' }))
    .exactOptional(),
  Errors: z
    .intersection(
      ListOfJobErrorSchema,
      z.any().meta({ description: 'The errors associated with jobs.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(IdSchema, z.any().meta({ description: 'The unique identifier for the job.' }))
    .exactOptional(),
  State: z
    .intersection(StateSchema, z.any().meta({ description: 'The state of the job.' }))
    .exactOptional(),
  Type: z.intersection(TypeSchema, z.any().meta({ description: 'The job type.' })).exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the job was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type GetJobResponseSchema = z.infer<typeof GetJobResponseSchema>

export const GetRevisionResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the revision.' }))
    .exactOptional(),
  Comment: z
    .intersection(
      StringMin0Max16384Schema,
      z.any().meta({ description: 'An optional comment about the revision.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
    )
    .exactOptional(),
  Finalized: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the revision.' }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(MapOfStringSchema, z.any().meta({ description: 'The tags for the revision.' }))
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  RevocationComment: z
    .intersection(
      StringMin10Max512Schema,
      z
        .any()
        .meta({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
    )
    .exactOptional(),
  Revoked: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
    )
    .exactOptional(),
  RevokedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type GetRevisionResponseSchema = z.infer<typeof GetRevisionResponseSchema>

export const NextTokenSchema = z.string()

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const RevisionEntrySchema = z
  .object({
    Arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN for the revision.' })),
    Comment: z
      .intersection(
        StringMin0Max16384Schema,
        z.any().meta({ description: 'An optional comment about the revision.' }),
      )
      .exactOptional(),
    CreatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
    ),
    Finalized: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the revision.' }),
    ),
    SourceId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
          }),
      )
      .exactOptional(),
    UpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
    ),
    RevocationComment: z
      .intersection(
        StringMin10Max512Schema,
        z
          .any()
          .meta({
            description:
              'A required comment to inform subscribers of the reason their access to the revision was revoked.',
          }),
      )
      .exactOptional(),
    Revoked: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "A status indicating that subscribers' access to the revision was revoked.",
          }),
      )
      .exactOptional(),
    RevokedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time that the revision was revoked, in ISO 8601 format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A revision is a container for one or more assets.' })

export type RevisionEntrySchema = z.infer<typeof RevisionEntrySchema>

export const ListOfRevisionEntrySchema = z.array(RevisionEntrySchema)

export type ListOfRevisionEntrySchema = z.infer<typeof ListOfRevisionEntrySchema>

export const ListDataSetRevisionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
    )
    .exactOptional(),
  Revisions: z
    .intersection(
      ListOfRevisionEntrySchema,
      z.any().meta({ description: 'The asset objects listed by the request.' }),
    )
    .exactOptional(),
})

export type ListDataSetRevisionsResponseSchema = z.infer<typeof ListDataSetRevisionsResponseSchema>

export const DataSetEntrySchema = z
  .object({
    Arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN for the data set.' })),
    AssetType: z.intersection(
      AssetTypeSchema,
      z.any().meta({ description: 'The type of asset that is added to a data set.' }),
    ),
    CreatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the data set was created, in ISO 8601 format.',
        }),
    ),
    Description: z.intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the data set.' }),
    ),
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the data set.' }),
    ),
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the data set.' })),
    Origin: z.intersection(
      OriginSchema,
      z
        .any()
        .meta({
          description:
            'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        }),
    ),
    OriginDetails: z
      .intersection(
        OriginDetailsSchema,
        z
          .any()
          .meta({
            description:
              'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
          }),
      )
      .exactOptional(),
    SourceId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
          }),
      )
      .exactOptional(),
    UpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the data set was last updated, in ISO 8601 format.',
        }),
    ),
  })
  .meta({ description: 'A data set is an AWS resource with one or more revisions.' })

export type DataSetEntrySchema = z.infer<typeof DataSetEntrySchema>

export const ListOfDataSetEntrySchema = z.array(DataSetEntrySchema)

export type ListOfDataSetEntrySchema = z.infer<typeof ListOfDataSetEntrySchema>

export const ListDataSetsResponseSchema = z.object({
  DataSets: z
    .intersection(
      ListOfDataSetEntrySchema,
      z.any().meta({ description: 'The data set objects listed by the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListDataSetsResponseSchema = z.infer<typeof ListDataSetsResponseSchema>

export const EventActionEntrySchema = z
  .object({
    Action: z.intersection(
      ActionSchema,
      z.any().meta({ description: 'What occurs after a certain event.' }),
    ),
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the event action.' }),
    ),
    CreatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the event action was created, in ISO 8601 format.',
        }),
    ),
    Event: z.intersection(
      EventSchema,
      z.any().meta({ description: 'What occurs to start an action.' }),
    ),
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the event action.' }),
    ),
    UpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the event action was last updated, in ISO 8601 format.',
        }),
    ),
  })
  .meta({
    description:
      'An event action is an object that defines the relationship between a specific event and an automated action that will be taken on behalf of the customer.',
  })

export type EventActionEntrySchema = z.infer<typeof EventActionEntrySchema>

export const ListOfEventActionEntrySchema = z.array(EventActionEntrySchema)

export type ListOfEventActionEntrySchema = z.infer<typeof ListOfEventActionEntrySchema>

export const ListEventActionsResponseSchema = z.object({
  EventActions: z
    .intersection(
      ListOfEventActionEntrySchema,
      z.any().meta({ description: 'The event action objects listed by the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListEventActionsResponseSchema = z.infer<typeof ListEventActionsResponseSchema>

export const JobEntrySchema = z
  .object({
    Arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN for the job.' })),
    CreatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the job was created, in ISO 8601 format.' }),
    ),
    Details: z.intersection(
      ResponseDetailsSchema,
      z
        .any()
        .meta({
          description:
            'Details of the operation to be performed by the job, such as export destination details or import source details.',
        }),
    ),
    Errors: z
      .intersection(ListOfJobErrorSchema, z.any().meta({ description: 'Errors for jobs.' }))
      .exactOptional(),
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the job.' }),
    ),
    State: z.intersection(StateSchema, z.any().meta({ description: 'The state of the job.' })),
    Type: z.intersection(TypeSchema, z.any().meta({ description: 'The job type.' })),
    UpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the job was last updated, in ISO 8601 format.',
        }),
    ),
  })
  .meta({
    description:
      'AWS Data Exchange Jobs are asynchronous import or export operations used to create or copy assets. A data set owner can both import and export as they see fit. Someone with an entitlement to a data set can only export. Jobs are deleted 90 days after they are created.',
  })

export type JobEntrySchema = z.infer<typeof JobEntrySchema>

export const ListOfJobEntrySchema = z.array(JobEntrySchema)

export type ListOfJobEntrySchema = z.infer<typeof ListOfJobEntrySchema>

export const ListJobsResponseSchema = z.object({
  Jobs: z
    .intersection(
      ListOfJobEntrySchema,
      z.any().meta({ description: 'The jobs listed by the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListJobsResponseSchema = z.infer<typeof ListJobsResponseSchema>

export const AssetEntrySchema = z
  .object({
    Arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN for the asset.' })),
    AssetDetails: z.intersection(
      AssetDetailsSchema,
      z.any().meta({ description: 'Details about the asset.' }),
    ),
    AssetType: z.intersection(
      AssetTypeSchema,
      z.any().meta({ description: 'The type of asset that is added to a data set.' }),
    ),
    CreatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the asset was created, in ISO 8601 format.' }),
    ),
    DataSetId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this asset.',
        }),
    ),
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the asset.' }),
    ),
    Name: z.intersection(
      AssetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in LF-tag policy" or "Table(s) included in LF-tag policy" are used as the asset name.',
        }),
    ),
    RevisionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the revision associated with this asset.',
        }),
    ),
    SourceId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
          }),
      )
      .exactOptional(),
    UpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the asset was last updated, in ISO 8601 format.',
        }),
    ),
  })
  .meta({
    description:
      'An asset in AWS Data Exchange is a piece of data (Amazon S3 object) or a means of fulfilling data (Amazon Redshift datashare or Amazon API Gateway API, AWS Lake Formation data permission, or Amazon S3 data access). The asset can be a structured data file, an image file, or some other data file that can be stored as an Amazon S3 object, an Amazon API Gateway API, or an Amazon Redshift datashare, an AWS Lake Formation data permission, or an Amazon S3 data access. When you create an import job for your files, API Gateway APIs, Amazon Redshift datashares, AWS Lake Formation data permission, or Amazon S3 data access, you create an asset in AWS Data Exchange.',
  })

export type AssetEntrySchema = z.infer<typeof AssetEntrySchema>

export const ListOfAssetEntrySchema = z.array(AssetEntrySchema)

export type ListOfAssetEntrySchema = z.infer<typeof ListOfAssetEntrySchema>

export const ListRevisionAssetsResponseSchema = z.object({
  Assets: z
    .intersection(
      ListOfAssetEntrySchema,
      z.any().meta({ description: 'The asset objects listed by the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token value retrieved from a previous call to access the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListRevisionAssetsResponseSchema = z.infer<typeof ListRevisionAssetsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description: 'A label that consists of a customer-defined key and an optional value.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const RevokeRevisionResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the revision.' }))
    .exactOptional(),
  Comment: z
    .intersection(
      StringMin0Max16384Schema,
      z.any().meta({ description: 'An optional comment about the revision.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
    )
    .exactOptional(),
  Finalized: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the revision.' }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  RevocationComment: z
    .intersection(
      StringMin10Max512Schema,
      z
        .any()
        .meta({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
    )
    .exactOptional(),
  Revoked: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
    )
    .exactOptional(),
  RevokedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type RevokeRevisionResponseSchema = z.infer<typeof RevokeRevisionResponseSchema>

export const SendApiAssetResponseSchema = z.object({
  Body: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The response body from the underlying API tracked by the API asset.',
        }),
    )
    .exactOptional(),
  ResponseHeaders: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description: 'The response headers from the underlying API tracked by the API asset.',
        }),
    )
    .exactOptional(),
})

export type SendApiAssetResponseSchema = z.infer<typeof SendApiAssetResponseSchema>

export const StartJobResponseSchema = z.object({})

export type StartJobResponseSchema = z.infer<typeof StartJobResponseSchema>

export const UpdateAssetResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the asset.' }))
    .exactOptional(),
  AssetDetails: z
    .intersection(AssetDetailsSchema, z.any().meta({ description: 'Details about the asset.' }))
    .exactOptional(),
  AssetType: z
    .intersection(
      AssetTypeSchema,
      z.any().meta({ description: 'The type of asset that is added to a data set.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the asset was created, in ISO 8601 format.' }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the data set associated with this asset.',
        }),
    )
    .exactOptional(),
  Id: z
    .intersection(IdSchema, z.any().meta({ description: 'The unique identifier for the asset.' }))
    .exactOptional(),
  Name: z
    .intersection(
      AssetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy"- or "Table(s) included in LF-tag policy" are used as the asset name.',
        }),
    )
    .exactOptional(),
  RevisionId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the revision associated with this asset.',
        }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The asset ID of the owned asset corresponding to the entitled asset being viewed. This parameter is returned when an asset owner is viewing the entitled copy of its owned asset.',
        }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the asset was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type UpdateAssetResponseSchema = z.infer<typeof UpdateAssetResponseSchema>

export const UpdateDataSetResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the data set.' }))
    .exactOptional(),
  AssetType: z
    .intersection(
      AssetTypeSchema,
      z.any().meta({ description: 'The type of asset that is added to a data set.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the data set was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the data set.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the data set.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the data set.' }))
    .exactOptional(),
  Origin: z
    .intersection(
      OriginSchema,
      z
        .any()
        .meta({
          description:
            'A property that defines the data set as OWNED by the account (for providers) or ENTITLED to the account (for subscribers).',
        }),
    )
    .exactOptional(),
  OriginDetails: z
    .intersection(
      OriginDetailsSchema,
      z
        .any()
        .meta({
          description:
            'If the origin of this data set is ENTITLED, includes the details for the product on AWS Marketplace.',
        }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The data set ID of the owned data set corresponding to the entitled data set being viewed. This parameter is returned when a data set owner is viewing the entitled copy of its owned data set.',
        }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the data set was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type UpdateDataSetResponseSchema = z.infer<typeof UpdateDataSetResponseSchema>

export const UpdateEventActionResponseSchema = z.object({
  Action: z
    .intersection(ActionSchema, z.any().meta({ description: 'What occurs after a certain event.' }))
    .exactOptional(),
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the event action.' }))
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the event action was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  Event: z
    .intersection(EventSchema, z.any().meta({ description: 'What occurs to start an action.' }))
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the event action.' }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the event action was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type UpdateEventActionResponseSchema = z.infer<typeof UpdateEventActionResponseSchema>

export const UpdateRevisionResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the revision.' }))
    .exactOptional(),
  Comment: z
    .intersection(
      StringMin0Max16384Schema,
      z.any().meta({ description: 'An optional comment about the revision.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was created, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the data set associated with the data set revision.',
        }),
    )
    .exactOptional(),
  Finalized: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "To publish a revision to a data set in a product, the revision must first be finalized. Finalizing a revision tells AWS Data Exchange that changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products. Finalized revisions can be published through the AWS Data Exchange console or the AWS Marketplace Catalog API, using the StartChangeSet AWS Marketplace Catalog API action. When using the API, revisions are uniquely identified by their ARN.",
        }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The unique identifier for the revision.' }),
    )
    .exactOptional(),
  SourceId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The revision ID of the owned revision corresponding to the entitled revision being viewed. This parameter is returned when a revision owner is viewing the entitled copy of its owned revision.',
        }),
    )
    .exactOptional(),
  UpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was last updated, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  RevocationComment: z
    .intersection(
      StringMin10Max512Schema,
      z
        .any()
        .meta({
          description:
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        }),
    )
    .exactOptional(),
  Revoked: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: "A status indicating that subscribers' access to the revision was revoked.",
        }),
    )
    .exactOptional(),
  RevokedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time that the revision was revoked, in ISO 8601 format.',
        }),
    )
    .exactOptional(),
})

export type UpdateRevisionResponseSchema = z.infer<typeof UpdateRevisionResponseSchema>

export const CancelJobRequestSchema = z.object({})

export type CancelJobRequestSchema = z.infer<typeof CancelJobRequestSchema>

export const CreateDataSetRequestSchema = z.object({
  AssetType: z.intersection(
    AssetTypeSchema,
    z.any().meta({ description: 'The type of asset that is added to a data set.' }),
  ),
  Description: z.intersection(
    DescriptionSchema,
    z
      .any()
      .meta({
        description:
          'A description for the data set. This value can be up to 16,348 characters long.',
      }),
  ),
  Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the data set.' })),
  Tags: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        }),
    )
    .exactOptional(),
})

export type CreateDataSetRequestSchema = z.infer<typeof CreateDataSetRequestSchema>

export const CreateEventActionRequestSchema = z.object({
  Action: z.intersection(
    ActionSchema,
    z.any().meta({ description: 'What occurs after a certain event.' }),
  ),
  Event: z.intersection(
    EventSchema,
    z.any().meta({ description: 'What occurs to start an action.' }),
  ),
})

export type CreateEventActionRequestSchema = z.infer<typeof CreateEventActionRequestSchema>

export const RequestDetailsSchema = z
  .object({
    ExportAssetToSignedUrl: z
      .intersection(
        ExportAssetToSignedUrlRequestDetailsSchema,
        z.any().meta({ description: 'Details about the export to signed URL request.' }),
      )
      .exactOptional(),
    ExportAssetsToS3: z
      .intersection(
        ExportAssetsToS3RequestDetailsSchema,
        z.any().meta({ description: 'Details about the export to Amazon S3 request.' }),
      )
      .exactOptional(),
    ExportRevisionsToS3: z
      .intersection(
        ExportRevisionsToS3RequestDetailsSchema,
        z.any().meta({ description: 'Details about the export to Amazon S3 request.' }),
      )
      .exactOptional(),
    ImportAssetFromSignedUrl: z
      .intersection(
        ImportAssetFromSignedUrlRequestDetailsSchema,
        z.any().meta({ description: 'Details about the import from Amazon S3 request.' }),
      )
      .exactOptional(),
    ImportAssetsFromS3: z
      .intersection(
        ImportAssetsFromS3RequestDetailsSchema,
        z
          .any()
          .meta({ description: 'Details about the import asset from API Gateway API request.' }),
      )
      .exactOptional(),
    ImportAssetsFromRedshiftDataShares: z
      .intersection(
        ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
        z
          .any()
          .meta({ description: 'Details from an import from Amazon Redshift datashare request.' }),
      )
      .exactOptional(),
    ImportAssetFromApiGatewayApi: z
      .intersection(
        ImportAssetFromApiGatewayApiRequestDetailsSchema,
        z.any().meta({ description: 'Details about the import from signed URL request.' }),
      )
      .exactOptional(),
    CreateS3DataAccessFromS3Bucket: z
      .intersection(
        CreateS3DataAccessFromS3BucketRequestDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Details of the request to create S3 data access from the Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    ImportAssetsFromLakeFormationTagPolicy: z
      .intersection(
        ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
        z
          .any()
          .meta({
            description: 'Request details for the ImportAssetsFromLakeFormationTagPolicy job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details for the request.' })

export type RequestDetailsSchema = z.infer<typeof RequestDetailsSchema>

export const CreateJobRequestSchema = z.object({
  Details: z.intersection(
    RequestDetailsSchema,
    z.any().meta({ description: 'The details for the CreateJob request.' }),
  ),
  Type: z.intersection(TypeSchema, z.any().meta({ description: 'The type of job to be created.' })),
})

export type CreateJobRequestSchema = z.infer<typeof CreateJobRequestSchema>

export const CreateRevisionRequestSchema = z.object({
  Comment: z
    .intersection(
      StringMin0Max16384Schema,
      z.any().meta({ description: 'An optional comment about the revision.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
        }),
    )
    .exactOptional(),
})

export type CreateRevisionRequestSchema = z.infer<typeof CreateRevisionRequestSchema>

export const DeleteAssetRequestSchema = z.object({})

export type DeleteAssetRequestSchema = z.infer<typeof DeleteAssetRequestSchema>

export const DeleteDataSetRequestSchema = z.object({})

export type DeleteDataSetRequestSchema = z.infer<typeof DeleteDataSetRequestSchema>

export const DeleteEventActionRequestSchema = z.object({})

export type DeleteEventActionRequestSchema = z.infer<typeof DeleteEventActionRequestSchema>

export const DeleteRevisionRequestSchema = z.object({})

export type DeleteRevisionRequestSchema = z.infer<typeof DeleteRevisionRequestSchema>

export const GetAssetRequestSchema = z.object({})

export type GetAssetRequestSchema = z.infer<typeof GetAssetRequestSchema>

export const GetDataSetRequestSchema = z.object({})

export type GetDataSetRequestSchema = z.infer<typeof GetDataSetRequestSchema>

export const GetEventActionRequestSchema = z.object({})

export type GetEventActionRequestSchema = z.infer<typeof GetEventActionRequestSchema>

export const GetJobRequestSchema = z.object({})

export type GetJobRequestSchema = z.infer<typeof GetJobRequestSchema>

export const GetRevisionRequestSchema = z.object({})

export type GetRevisionRequestSchema = z.infer<typeof GetRevisionRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(200)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListDataSetRevisionsRequestSchema = z.object({})

export type ListDataSetRevisionsRequestSchema = z.infer<typeof ListDataSetRevisionsRequestSchema>

export const ListDataSetsRequestSchema = z.object({})

export type ListDataSetsRequestSchema = z.infer<typeof ListDataSetsRequestSchema>

export const ListEventActionsRequestSchema = z.object({})

export type ListEventActionsRequestSchema = z.infer<typeof ListEventActionsRequestSchema>

export const ListJobsRequestSchema = z.object({})

export type ListJobsRequestSchema = z.infer<typeof ListJobsRequestSchema>

export const ListRevisionAssetsRequestSchema = z.object({})

export type ListRevisionAssetsRequestSchema = z.infer<typeof ListRevisionAssetsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const RevokeRevisionRequestSchema = z.object({
  RevocationComment: z.intersection(
    StringMin10Max512Schema,
    z
      .any()
      .meta({
        description:
          'A required comment to inform subscribers of the reason their access to the revision was revoked.',
      }),
  ),
})

export type RevokeRevisionRequestSchema = z.infer<typeof RevokeRevisionRequestSchema>

export const SendApiAssetRequestSchema = z.object({
  Body: z
    .intersection(StringSchema, z.any().meta({ description: 'The request body.' }))
    .exactOptional(),
  RequestHeaders: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
        }),
    )
    .exactOptional(),
})

export type SendApiAssetRequestSchema = z.infer<typeof SendApiAssetRequestSchema>

export const StartJobRequestSchema = z.object({})

export type StartJobRequestSchema = z.infer<typeof StartJobRequestSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    MapOfStringSchema,
    z
      .any()
      .meta({
        description: 'A label that consists of a customer-defined key and an optional value.',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAssetRequestSchema = z.object({
  Name: z.intersection(
    AssetNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
      }),
  ),
})

export type UpdateAssetRequestSchema = z.infer<typeof UpdateAssetRequestSchema>

export const UpdateDataSetRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description for the data set.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the data set.' }))
    .exactOptional(),
})

export type UpdateDataSetRequestSchema = z.infer<typeof UpdateDataSetRequestSchema>

export const UpdateEventActionRequestSchema = z.object({
  Action: z
    .intersection(ActionSchema, z.any().meta({ description: 'What occurs after a certain event.' }))
    .exactOptional(),
})

export type UpdateEventActionRequestSchema = z.infer<typeof UpdateEventActionRequestSchema>

export const UpdateRevisionRequestSchema = z.object({
  Comment: z
    .intersection(
      StringMin0Max16384Schema,
      z.any().meta({ description: 'An optional comment about the revision.' }),
    )
    .exactOptional(),
  Finalized: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
        }),
    )
    .exactOptional(),
})

export type UpdateRevisionRequestSchema = z.infer<typeof UpdateRevisionRequestSchema>
