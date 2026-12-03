import * as z from 'zod'

export const RepositoryNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
  .min(2)
  .max(100)

export type RepositoryNameSchema = z.infer<typeof RepositoryNameSchema>

export const AccountIdSchema = z
  .string()
  .regex(/[0-9]{12}/)
  .length(12)

export type AccountIdSchema = z.infer<typeof AccountIdSchema>

export const DomainNameSchema = z
  .string()
  .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
  .min(2)
  .max(50)

export type DomainNameSchema = z.infer<typeof DomainNameSchema>

export const ArnSchema = z.string().regex(/\S+/).min(1).max(1011)

export type ArnSchema = z.infer<typeof ArnSchema>

export const DescriptionSchema = z
  .string()
  .regex(/\P{C}*/u)
  .max(1000)

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const UpstreamRepositoryInfoSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: ' The name of an upstream repository. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about an upstream repository. ' })

export type UpstreamRepositoryInfoSchema = z.infer<typeof UpstreamRepositoryInfoSchema>

export const UpstreamRepositoryInfoListSchema = z.array(UpstreamRepositoryInfoSchema)

export type UpstreamRepositoryInfoListSchema = z.infer<typeof UpstreamRepositoryInfoListSchema>

export const ExternalConnectionNameSchema = z
  .string()
  .regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
  .min(2)
  .max(100)

export type ExternalConnectionNameSchema = z.infer<typeof ExternalConnectionNameSchema>

export const PackageFormatSchema = z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic'])

export type PackageFormatSchema = z.infer<typeof PackageFormatSchema>

export const ExternalConnectionStatusSchema = z.literal('Available')

export type ExternalConnectionStatusSchema = z.infer<typeof ExternalConnectionStatusSchema>

export const RepositoryExternalConnectionInfoSchema = z
  .object({
    externalConnectionName: z
      .intersection(
        ExternalConnectionNameSchema,
        z
          .any()
          .meta({
            description: ' The name of the external connection associated with a repository. ',
          }),
      )
      .exactOptional(),
    packageFormat: z
      .intersection(
        PackageFormatSchema,
        z
          .any()
          .meta({
            description:
              "<p> The package format associated with a repository's external connection. The valid package formats are: </p> <ul> <li> <p> <code>npm</code>: A Node Package Manager (npm) package. </p> </li> <li> <p> <code>pypi</code>: A Python Package Index (PyPI) package. </p> </li> <li> <p> <code>maven</code>: A Maven package that contains compiled code in a distributable format, such as a JAR file. </p> </li> <li> <p> <code>nuget</code>: A NuGet package. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ExternalConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              ' The status of the external connection of a repository. There is one valid value, <code>Available</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains information about the external connection of a repository. ' })

export type RepositoryExternalConnectionInfoSchema = z.infer<
  typeof RepositoryExternalConnectionInfoSchema
>

export const RepositoryExternalConnectionInfoListSchema = z.array(
  RepositoryExternalConnectionInfoSchema,
)

export type RepositoryExternalConnectionInfoListSchema = z.infer<
  typeof RepositoryExternalConnectionInfoListSchema
>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const RepositoryDescriptionSchema = z
  .object({
    name: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: ' The name of the repository. ' }),
      )
      .exactOptional(),
    administratorAccount: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that manages the repository. ',
          }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: ' The name of the domain that contains the repository. ' }),
      )
      .exactOptional(),
    domainOwner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain that contains the repository. It does not include dashes or spaces. ',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the repository. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' A text description of the repository. ' }),
      )
      .exactOptional(),
    upstreams: z
      .intersection(
        UpstreamRepositoryInfoListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          }),
      )
      .exactOptional(),
    externalConnections: z
      .intersection(
        RepositoryExternalConnectionInfoListSchema,
        z
          .any()
          .meta({
            description: ' An array of external connections associated with the repository. ',
          }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that represents the date and time the repository was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The details of a repository stored in CodeArtifact. A CodeArtifact repository contains a set of package versions, each of which maps to a set of assets. Repositories are polyglot—a single repository can contain packages of any supported type. Each repository exposes endpoints for fetching and publishing packages using tools like the <code>npm</code> CLI, the Maven CLI (<code>mvn</code>), and <code>pip</code>. You can create up to 100 repositories per Amazon Web Services account. ',
  })

export type RepositoryDescriptionSchema = z.infer<typeof RepositoryDescriptionSchema>

export const AssociateExternalConnectionResultSchema = z.object({
  repository: z
    .intersection(
      RepositoryDescriptionSchema,
      z
        .any()
        .meta({
          description: ' Information about the connected repository after processing the request. ',
        }),
    )
    .exactOptional(),
})

export type AssociateExternalConnectionResultSchema = z.infer<
  typeof AssociateExternalConnectionResultSchema
>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededExceptionSchema = z.infer<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const PackageVersionStatusSchema = z.enum([
  'Published',
  'Unfinished',
  'Unlisted',
  'Archived',
  'Disposed',
  'Deleted',
])

export type PackageVersionStatusSchema = z.infer<typeof PackageVersionStatusSchema>

export const SuccessfulPackageVersionInfoSchema = z
  .object({
    revision: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The revision of a package version. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PackageVersionStatusSchema,
        z.any().meta({ description: ' The status of a package version. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains the revision and status of a package version. ' })

export type SuccessfulPackageVersionInfoSchema = z.infer<typeof SuccessfulPackageVersionInfoSchema>

export const SuccessfulPackageVersionInfoMapSchema = z.record(
  z.string(),
  SuccessfulPackageVersionInfoSchema,
)

export type SuccessfulPackageVersionInfoMapSchema = z.infer<
  typeof SuccessfulPackageVersionInfoMapSchema
>

export const PackageVersionErrorCodeSchema = z.enum([
  'ALREADY_EXISTS',
  'MISMATCHED_REVISION',
  'MISMATCHED_STATUS',
  'NOT_ALLOWED',
  'NOT_FOUND',
  'SKIPPED',
])

export type PackageVersionErrorCodeSchema = z.infer<typeof PackageVersionErrorCodeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessageSchema = z.infer<typeof ErrorMessageSchema>

export const PackageVersionErrorSchema = z
  .object({
    errorCode: z
      .intersection(
        PackageVersionErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The error code associated with the error. Valid error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: ' The error message associated with the error. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'l An error associated with package. ' })

export type PackageVersionErrorSchema = z.infer<typeof PackageVersionErrorSchema>

export const PackageVersionErrorMapSchema = z.record(z.string(), PackageVersionErrorSchema)

export type PackageVersionErrorMapSchema = z.infer<typeof PackageVersionErrorMapSchema>

export const CopyPackageVersionsResultSchema = z.object({
  successfulVersions: z
    .intersection(
      SuccessfulPackageVersionInfoMapSchema,
      z
        .any()
        .meta({
          description:
            ' A list of the package versions that were successfully copied to your repository. ',
        }),
    )
    .exactOptional(),
  failedVersions: z
    .intersection(
      PackageVersionErrorMapSchema,
      z
        .any()
        .meta({
          description:
            '<p> A map of package versions that failed to copy and their error codes. The possible error codes are in the <code>PackageVersionError</code> data type. They are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CopyPackageVersionsResultSchema = z.infer<typeof CopyPackageVersionsResultSchema>

export const PackageVersionSchema = z
  .string()
  .regex(/[^#\/\s]+/)
  .min(1)
  .max(255)

export type PackageVersionSchema = z.infer<typeof PackageVersionSchema>

export const PackageVersionRevisionSchema = z.string().regex(/\S+/).min(1).max(50)

export type PackageVersionRevisionSchema = z.infer<typeof PackageVersionRevisionSchema>

export const DomainStatusSchema = z.enum(['Active', 'Deleted'])

export type DomainStatusSchema = z.infer<typeof DomainStatusSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const LongSchema = z.int()

export type LongSchema = z.infer<typeof LongSchema>

export const DomainDescriptionSchema = z
  .object({
    name: z
      .intersection(DomainNameSchema, z.any().meta({ description: ' The name of the domain. ' }))
      .exactOptional(),
    owner: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: ' The Amazon Web Services account ID that owns the domain. ' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the domain. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DomainStatusSchema,
        z.any().meta({ description: ' The current status of a domain. ' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' A timestamp that represents the date and time the domain was created. ',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of an Key Management Service (KMS) key associated with a domain. ',
          }),
      )
      .exactOptional(),
    repositoryCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: ' The number of repositories in the domain. ' }),
      )
      .exactOptional(),
    assetSizeBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: ' The total size of all assets in the domain. ' }),
      )
      .exactOptional(),
    s3BucketArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon S3 bucket that is used to store package assets in the domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a domain. A domain is a container for repositories. When you create a domain, it is empty until you add one or more repositories. ',
  })

export type DomainDescriptionSchema = z.infer<typeof DomainDescriptionSchema>

export const CreateDomainResultSchema = z.object({
  domain: z
    .intersection(
      DomainDescriptionSchema,
      z
        .any()
        .meta({
          description:
            ' Contains information about the created domain after processing the request. ',
        }),
    )
    .exactOptional(),
})

export type CreateDomainResultSchema = z.infer<typeof CreateDomainResultSchema>

export const TagKeySchema = z
  .string()
  .regex(/\P{C}+/u)
  .min(1)
  .max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/\P{C}*/u)
  .min(0)
  .max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' })),
    value: z.intersection(TagValueSchema, z.any().meta({ description: 'The tag value.' })),
  })
  .meta({
    description:
      'A tag is a key-value pair that can be used to manage, search for, or filter resources in CodeArtifact.',
  })

export type TagSchema = z.infer<typeof TagSchema>

export const CreateRepositoryResultSchema = z.object({
  repository: z
    .intersection(
      RepositoryDescriptionSchema,
      z
        .any()
        .meta({
          description: ' Information about the created repository after processing the request. ',
        }),
    )
    .exactOptional(),
})

export type CreateRepositoryResultSchema = z.infer<typeof CreateRepositoryResultSchema>

export const UpstreamRepositorySchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: ' The name of an upstream repository. ' }),
    ),
  })
  .meta({
    description:
      ' Information about an upstream repository. A list of <code>UpstreamRepository</code> objects is an input parameter to <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_CreateRepository.html">CreateRepository</a> and <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_UpdateRepository.html">UpdateRepository</a>. ',
  })

export type UpstreamRepositorySchema = z.infer<typeof UpstreamRepositorySchema>

export const DeleteDomainResultSchema = z.object({
  domain: z
    .intersection(
      DomainDescriptionSchema,
      z
        .any()
        .meta({
          description:
            ' Contains information about the deleted domain after processing the request. ',
        }),
    )
    .exactOptional(),
})

export type DeleteDomainResultSchema = z.infer<typeof DeleteDomainResultSchema>

export const PolicyRevisionSchema = z.string().regex(/\S+/).min(1).max(100)

export type PolicyRevisionSchema = z.infer<typeof PolicyRevisionSchema>

export const PolicyDocumentSchema = z
  .string()
  .regex(/[\P{C}\s]+/u)
  .min(1)
  .max(7168)

export type PolicyDocumentSchema = z.infer<typeof PolicyDocumentSchema>

export const ResourcePolicySchema = z
  .object({
    resourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: ' The ARN of the resource associated with the resource policy ' }),
      )
      .exactOptional(),
    revision: z
      .intersection(
        PolicyRevisionSchema,
        z.any().meta({ description: ' The current revision of the resource policy. ' }),
      )
      .exactOptional(),
    document: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: ' The resource policy formatted in JSON. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An CodeArtifact resource policy that contains a resource ARN, document details, and a revision. ',
  })

export type ResourcePolicySchema = z.infer<typeof ResourcePolicySchema>

export const DeleteDomainPermissionsPolicyResultSchema = z.object({
  policy: z
    .intersection(
      ResourcePolicySchema,
      z
        .any()
        .meta({
          description:
            ' Information about the deleted resource policy after processing the request. ',
        }),
    )
    .exactOptional(),
})

export type DeleteDomainPermissionsPolicyResultSchema = z.infer<
  typeof DeleteDomainPermissionsPolicyResultSchema
>

export const PackageNamespaceSchema = z
  .string()
  .regex(/[^#\/\s]+/)
  .min(1)
  .max(255)

export type PackageNamespaceSchema = z.infer<typeof PackageNamespaceSchema>

export const PackageNameSchema = z
  .string()
  .regex(/[^#\/\s]+/)
  .min(1)
  .max(255)

export type PackageNameSchema = z.infer<typeof PackageNameSchema>

export const AllowPublishSchema = z.enum(['ALLOW', 'BLOCK'])

export type AllowPublishSchema = z.infer<typeof AllowPublishSchema>

export const AllowUpstreamSchema = z.enum(['ALLOW', 'BLOCK'])

export type AllowUpstreamSchema = z.infer<typeof AllowUpstreamSchema>

export const PackageOriginRestrictionsSchema = z
  .object({
    publish: z.intersection(
      AllowPublishSchema,
      z
        .any()
        .meta({
          description:
            'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
        }),
    ),
    upstream: z.intersection(
      AllowUpstreamSchema,
      z
        .any()
        .meta({
          description:
            'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
        }),
    ),
  })
  .meta({
    description:
      'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
  })

export type PackageOriginRestrictionsSchema = z.infer<typeof PackageOriginRestrictionsSchema>

export const PackageOriginConfigurationSchema = z
  .object({
    restrictions: z
      .intersection(
        PackageOriginRestrictionsSchema,
        z
          .any()
          .meta({
            description:
              'A <code>PackageOriginRestrictions</code> object that contains information about the upstream and publish package origin configuration for the package.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the package origin configuration of a package.' })

export type PackageOriginConfigurationSchema = z.infer<typeof PackageOriginConfigurationSchema>

export const PackageSummarySchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z.any().meta({ description: ' The format of the package. ' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    package: z
      .intersection(PackageNameSchema, z.any().meta({ description: ' The name of the package. ' }))
      .exactOptional(),
    originConfiguration: z
      .intersection(
        PackageOriginConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the upstream and publish package origin restrictions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Details about a package, including its format, namespace, and name. ' })

export type PackageSummarySchema = z.infer<typeof PackageSummarySchema>

export const DeletePackageResultSchema = z.object({
  deletedPackage: PackageSummarySchema.exactOptional(),
})

export type DeletePackageResultSchema = z.infer<typeof DeletePackageResultSchema>

export const DeletePackageVersionsResultSchema = z.object({
  successfulVersions: z
    .intersection(
      SuccessfulPackageVersionInfoMapSchema,
      z
        .any()
        .meta({
          description:
            ' A list of the package versions that were successfully deleted. The status of every successful version will be <code>Deleted</code>. ',
        }),
    )
    .exactOptional(),
  failedVersions: z
    .intersection(
      PackageVersionErrorMapSchema,
      z
        .any()
        .meta({
          description:
            '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the deleted package that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeletePackageVersionsResultSchema = z.infer<typeof DeletePackageVersionsResultSchema>

export const DeleteRepositoryResultSchema = z.object({
  repository: z
    .intersection(
      RepositoryDescriptionSchema,
      z
        .any()
        .meta({
          description: ' Information about the deleted repository after processing the request. ',
        }),
    )
    .exactOptional(),
})

export type DeleteRepositoryResultSchema = z.infer<typeof DeleteRepositoryResultSchema>

export const DeleteRepositoryPermissionsPolicyResultSchema = z.object({
  policy: z
    .intersection(
      ResourcePolicySchema,
      z
        .any()
        .meta({
          description: ' Information about the deleted policy after processing the request. ',
        }),
    )
    .exactOptional(),
})

export type DeleteRepositoryPermissionsPolicyResultSchema = z.infer<
  typeof DeleteRepositoryPermissionsPolicyResultSchema
>

export const DescribeDomainResultSchema = z.object({
  domain: DomainDescriptionSchema.exactOptional(),
})

export type DescribeDomainResultSchema = z.infer<typeof DescribeDomainResultSchema>

export const PackageDescriptionSchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z.any().meta({ description: 'A format that specifies the type of the package.' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(PackageNameSchema, z.any().meta({ description: 'The name of the package.' }))
      .exactOptional(),
    originConfiguration: z
      .intersection(
        PackageOriginConfigurationSchema,
        z.any().meta({ description: 'The package origin configuration for the package.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a package.' })

export type PackageDescriptionSchema = z.infer<typeof PackageDescriptionSchema>

export const DescribePackageResultSchema = z.object({
  package: z.intersection(
    PackageDescriptionSchema,
    z
      .any()
      .meta({
        description:
          'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDescription.html">PackageDescription</a> object that contains information about the requested package.',
      }),
  ),
})

export type DescribePackageResultSchema = z.infer<typeof DescribePackageResultSchema>

export const String255Schema = z.string().min(1).max(255)

export type String255Schema = z.infer<typeof String255Schema>

export const LicenseInfoSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: ' Name of the license. ' }))
      .exactOptional(),
    url: z
      .intersection(StringSchema, z.any().meta({ description: ' The URL for license data. ' }))
      .exactOptional(),
  })
  .meta({ description: ' Details of the license data. ' })

export type LicenseInfoSchema = z.infer<typeof LicenseInfoSchema>

export const LicenseInfoListSchema = z.array(LicenseInfoSchema)

export type LicenseInfoListSchema = z.infer<typeof LicenseInfoListSchema>

export const DomainEntryPointSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the repository that a package was originally published to.',
          }),
      )
      .exactOptional(),
    externalConnectionName: z
      .intersection(
        ExternalConnectionNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the external connection that a package was ingested from.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about how a package originally entered the CodeArtifact domain. For packages published directly to CodeArtifact, the entry point is the repository it was published to. For packages ingested from an external repository, the entry point is the external connection that it was ingested from. An external connection is a CodeArtifact repository that is connected to an external repository such as the npm registry or NuGet gallery.',
  })

export type DomainEntryPointSchema = z.infer<typeof DomainEntryPointSchema>

export const PackageVersionOriginTypeSchema = z.enum(['INTERNAL', 'EXTERNAL', 'UNKNOWN'])

export type PackageVersionOriginTypeSchema = z.infer<typeof PackageVersionOriginTypeSchema>

export const PackageVersionOriginSchema = z
  .object({
    domainEntryPoint: z
      .intersection(
        DomainEntryPointSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainEntryPoint.html">DomainEntryPoint</a> object that contains information about from which repository or external connection the package version was added to the domain.',
          }),
      )
      .exactOptional(),
    originType: z
      .intersection(
        PackageVersionOriginTypeSchema,
        z
          .any()
          .meta({
            description:
              'Describes how the package version was originally added to the domain. An <code>INTERNAL</code> origin type means the package version was published directly to a repository in the domain. An <code>EXTERNAL</code> origin type means the package version was ingested from an external connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about how a package version was added to a repository.' })

export type PackageVersionOriginSchema = z.infer<typeof PackageVersionOriginSchema>

export const PackageVersionDescriptionSchema = z
  .object({
    format: z
      .intersection(
        PackageFormatSchema,
        z.any().meta({ description: ' The format of the package version. ' }),
      )
      .exactOptional(),
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package version. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> <li> <p> The namespace of a generic package is its <code>namespace</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    packageName: z
      .intersection(
        PackageNameSchema,
        z.any().meta({ description: ' The name of the requested package. ' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        String255Schema,
        z
          .any()
          .meta({
            description:
              " The name of the package that is displayed. The <code>displayName</code> varies depending on the package version's format. For example, if an npm package is named <code>ui</code>, is in the namespace <code>vue</code>, and has the format <code>npm</code>, then the <code>displayName</code> is <code>@vue/ui</code>. ",
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        PackageVersionSchema,
        z.any().meta({ description: ' The version of the package. ' }),
      )
      .exactOptional(),
    summary: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              " A summary of the package version. The summary is extracted from the package. The information in and detail level of the summary depends on the package version's format. ",
          }),
      )
      .exactOptional(),
    homePage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The homepage associated with the package. ' }),
      )
      .exactOptional(),
    sourceCodeRepository: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The repository for the source code in the package version, or the source code used to build it. ',
          }),
      )
      .exactOptional(),
    publishedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' A timestamp that contains the date and time the package version was published. ',
          }),
      )
      .exactOptional(),
    licenses: z
      .intersection(
        LicenseInfoListSchema,
        z
          .any()
          .meta({
            description: ' Information about licenses associated with the package version. ',
          }),
      )
      .exactOptional(),
    revision: z
      .intersection(
        PackageVersionRevisionSchema,
        z.any().meta({ description: ' The revision of the package version. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PackageVersionStatusSchema,
        z
          .any()
          .meta({ description: ' A string that contains the status of the package version. ' }),
      )
      .exactOptional(),
    origin: z
      .intersection(
        PackageVersionOriginSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Details about a package version. ' })

export type PackageVersionDescriptionSchema = z.infer<typeof PackageVersionDescriptionSchema>

export const DescribePackageVersionResultSchema = z.object({
  packageVersion: z.intersection(
    PackageVersionDescriptionSchema,
    z
      .any()
      .meta({
        description:
          ' A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionDescription.html">PackageVersionDescription</a> object that contains information about the requested package version. ',
      }),
  ),
})

export type DescribePackageVersionResultSchema = z.infer<typeof DescribePackageVersionResultSchema>

export const DescribeRepositoryResultSchema = z.object({
  repository: z
    .intersection(
      RepositoryDescriptionSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>RepositoryDescription</code> object that contains the requested repository information. ',
        }),
    )
    .exactOptional(),
})

export type DescribeRepositoryResultSchema = z.infer<typeof DescribeRepositoryResultSchema>

export const DisassociateExternalConnectionResultSchema = z.object({
  repository: z
    .intersection(
      RepositoryDescriptionSchema,
      z
        .any()
        .meta({ description: ' The repository associated with the removed external connection. ' }),
    )
    .exactOptional(),
})

export type DisassociateExternalConnectionResultSchema = z.infer<
  typeof DisassociateExternalConnectionResultSchema
>

export const DisposePackageVersionsResultSchema = z.object({
  successfulVersions: z
    .intersection(
      SuccessfulPackageVersionInfoMapSchema,
      z
        .any()
        .meta({ description: ' A list of the package versions that were successfully disposed. ' }),
    )
    .exactOptional(),
  failedVersions: z
    .intersection(
      PackageVersionErrorMapSchema,
      z
        .any()
        .meta({
          description:
            '<p> A <code>PackageVersionError</code> object that contains a map of errors codes for the disposed package versions that failed. The possible error codes are: </p> <ul> <li> <p> <code>ALREADY_EXISTS</code> </p> </li> <li> <p> <code>MISMATCHED_REVISION</code> </p> </li> <li> <p> <code>MISMATCHED_STATUS</code> </p> </li> <li> <p> <code>NOT_ALLOWED</code> </p> </li> <li> <p> <code>NOT_FOUND</code> </p> </li> <li> <p> <code>SKIPPED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DisposePackageVersionsResultSchema = z.infer<typeof DisposePackageVersionsResultSchema>

export const GetAuthorizationTokenResultSchema = z.object({
  authorizationToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' The returned authentication token. ' }),
    )
    .exactOptional(),
  expiration: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' A timestamp that specifies the date and time the authorization token expires. ',
        }),
    )
    .exactOptional(),
})

export type GetAuthorizationTokenResultSchema = z.infer<typeof GetAuthorizationTokenResultSchema>

export const GetDomainPermissionsPolicyResultSchema = z.object({
  policy: z
    .intersection(
      ResourcePolicySchema,
      z.any().meta({ description: ' The returned resource policy. ' }),
    )
    .exactOptional(),
})

export type GetDomainPermissionsPolicyResultSchema = z.infer<
  typeof GetDomainPermissionsPolicyResultSchema
>

export const AssetSchema = z.string()

export type AssetSchema = z.infer<typeof AssetSchema>

export const GetPackageVersionAssetResultSchema = z.object({
  asset: z
    .intersection(
      AssetSchema,
      z.any().meta({ description: ' The binary file, or asset, that is downloaded.' }),
    )
    .exactOptional(),
})

export type GetPackageVersionAssetResultSchema = z.infer<typeof GetPackageVersionAssetResultSchema>

export const GetPackageVersionReadmeResultSchema = z.object({
  format: z
    .intersection(
      PackageFormatSchema,
      z.any().meta({ description: ' The format of the package with the requested readme file. ' }),
    )
    .exactOptional(),
  namespace: z
    .intersection(
      PackageNamespaceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace of the package version with the requested readme file. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  package: z
    .intersection(
      PackageNameSchema,
      z
        .any()
        .meta({ description: ' The name of the package that contains the returned readme file. ' }),
    )
    .exactOptional(),
  version: z
    .intersection(
      PackageVersionSchema,
      z.any().meta({ description: ' The version of the package with the requested readme file. ' }),
    )
    .exactOptional(),
  versionRevision: z
    .intersection(
      PackageVersionRevisionSchema,
      z.any().meta({ description: ' The current revision associated with the package version. ' }),
    )
    .exactOptional(),
  readme: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' The text of the returned readme file. ' }),
    )
    .exactOptional(),
})

export type GetPackageVersionReadmeResultSchema = z.infer<
  typeof GetPackageVersionReadmeResultSchema
>

export const GetRepositoryEndpointResultSchema = z.object({
  repositoryEndpoint: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' A string that specifies the URL of the returned endpoint. ' }),
    )
    .exactOptional(),
})

export type GetRepositoryEndpointResultSchema = z.infer<typeof GetRepositoryEndpointResultSchema>

export const GetRepositoryPermissionsPolicyResultSchema = z.object({
  policy: z
    .intersection(
      ResourcePolicySchema,
      z.any().meta({ description: ' The returned resource policy. ' }),
    )
    .exactOptional(),
})

export type GetRepositoryPermissionsPolicyResultSchema = z.infer<
  typeof GetRepositoryPermissionsPolicyResultSchema
>

export const DomainSummarySchema = z
  .object({
    name: z
      .intersection(DomainNameSchema, z.any().meta({ description: ' The name of the domain. ' }))
      .exactOptional(),
    owner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: ' The ARN of the domain. ' }))
      .exactOptional(),
    status: z
      .intersection(
        DomainStatusSchema,
        z.any().meta({ description: ' A string that contains the status of the domain. ' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' A timestamp that contains the date and time the domain was created. ',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: ' The key used to encrypt the domain. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about a domain, including its name, Amazon Resource Name (ARN), and status. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListDomains.html">ListDomains</a> operation returns a list of <code>DomainSummary</code> objects. ',
  })

export type DomainSummarySchema = z.infer<typeof DomainSummarySchema>

export const DomainSummaryListSchema = z.array(DomainSummarySchema)

export type DomainSummaryListSchema = z.infer<typeof DomainSummaryListSchema>

export const PaginationTokenSchema = z.string().regex(/\S+/).min(1).max(2000)

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const ListDomainsResultSchema = z.object({
  domains: z
    .intersection(
      DomainSummaryListSchema,
      z
        .any()
        .meta({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_DomainSummary.html">DomainSummary</a> objects. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListDomainsResultSchema = z.infer<typeof ListDomainsResultSchema>

export const AssetNameSchema = z
  .string()
  .regex(/\P{C}+/u)
  .min(1)
  .max(255)

export type AssetNameSchema = z.infer<typeof AssetNameSchema>

export const LongOptionalSchema = z.int()

export type LongOptionalSchema = z.infer<typeof LongOptionalSchema>

export const HashValueSchema = z
  .string()
  .regex(/[0-9a-f]+/)
  .min(32)
  .max(512)

export type HashValueSchema = z.infer<typeof HashValueSchema>

export const AssetHashesSchema = z.record(z.string(), HashValueSchema)

export type AssetHashesSchema = z.infer<typeof AssetHashesSchema>

export const AssetSummarySchema = z
  .object({
    name: z.intersection(
      AssetNameSchema,
      z.any().meta({ description: ' The name of the asset. ' }),
    ),
    size: z
      .intersection(LongOptionalSchema, z.any().meta({ description: ' The size of the asset. ' }))
      .exactOptional(),
    hashes: z
      .intersection(AssetHashesSchema, z.any().meta({ description: ' The hashes of the asset. ' }))
      .exactOptional(),
  })
  .meta({ description: ' Contains details about a package version asset. ' })

export type AssetSummarySchema = z.infer<typeof AssetSummarySchema>

export const AssetSummaryListSchema = z.array(AssetSummarySchema)

export type AssetSummaryListSchema = z.infer<typeof AssetSummaryListSchema>

export const ListPackageVersionAssetsResultSchema = z.object({
  format: z
    .intersection(
      PackageFormatSchema,
      z
        .any()
        .meta({
          description:
            ' The format of the package that contains the requested package version assets. ',
        }),
    )
    .exactOptional(),
  namespace: z
    .intersection(
      PackageNamespaceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace of the package version that contains the requested package version assets. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  package: z
    .intersection(
      PackageNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the package that contains the requested package version assets. ',
        }),
    )
    .exactOptional(),
  version: z
    .intersection(
      PackageVersionSchema,
      z
        .any()
        .meta({
          description: ' The version of the package associated with the requested assets. ',
        }),
    )
    .exactOptional(),
  versionRevision: z
    .intersection(
      PackageVersionRevisionSchema,
      z.any().meta({ description: ' The current revision associated with the package version. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
    )
    .exactOptional(),
  assets: z
    .intersection(
      AssetSummaryListSchema,
      z
        .any()
        .meta({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> objects. ',
        }),
    )
    .exactOptional(),
})

export type ListPackageVersionAssetsResultSchema = z.infer<
  typeof ListPackageVersionAssetsResultSchema
>

export const PackageDependencySchema = z
  .object({
    namespace: z
      .intersection(
        PackageNamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace of the package that this package depends on. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    package: z
      .intersection(
        PackageNameSchema,
        z.any().meta({ description: ' The name of the package that this package depends on. ' }),
      )
      .exactOptional(),
    dependencyType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p> The type of a package dependency. The possible values depend on the package type.</p> <ul> <li> <p>npm: <code>regular</code>, <code>dev</code>, <code>peer</code>, <code>optional</code> </p> </li> <li> <p>maven: <code>optional</code>, <code>parent</code>, <code>compile</code>, <code>runtime</code>, <code>test</code>, <code>system</code>, <code>provided</code>.</p> <note> <p>Note that <code>parent</code> is not a regular Maven dependency type; instead this is extracted from the <code>&lt;parent&gt;</code> element if one is defined in the package version's POM file.</p> </note> </li> <li> <p>nuget: The <code>dependencyType</code> field is never set for NuGet packages.</p> </li> <li> <p>pypi: <code>Requires-Dist</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    versionRequirement: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The required version, or version range, of the package that this package depends on. The version format is specific to the package type. For example, the following are possible valid required versions: <code>1.2.3</code>, <code>^2.3.4</code>, or <code>4.x</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Details about a package dependency. ' })

export type PackageDependencySchema = z.infer<typeof PackageDependencySchema>

export const PackageDependencyListSchema = z.array(PackageDependencySchema)

export type PackageDependencyListSchema = z.infer<typeof PackageDependencyListSchema>

export const ListPackageVersionDependenciesResultSchema = z.object({
  format: z
    .intersection(
      PackageFormatSchema,
      z
        .any()
        .meta({
          description:
            ' A format that specifies the type of the package that contains the returned dependencies. ',
        }),
    )
    .exactOptional(),
  namespace: z
    .intersection(
      PackageNamespaceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace of the package version that contains the returned dependencies. The package version component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package version is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package version is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet package versions do not contain a corresponding component, package versions of those formats do not have a namespace. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  package: z
    .intersection(
      PackageNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the package that contains the returned package versions dependencies. ',
        }),
    )
    .exactOptional(),
  version: z
    .intersection(
      PackageVersionSchema,
      z
        .any()
        .meta({ description: ' The version of the package that is specified in the request. ' }),
    )
    .exactOptional(),
  versionRevision: z
    .intersection(
      PackageVersionRevisionSchema,
      z.any().meta({ description: ' The current revision associated with the package version. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
  dependencies: z
    .intersection(
      PackageDependencyListSchema,
      z
        .any()
        .meta({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageDependency.html">PackageDependency</a> objects. ',
        }),
    )
    .exactOptional(),
})

export type ListPackageVersionDependenciesResultSchema = z.infer<
  typeof ListPackageVersionDependenciesResultSchema
>

export const PackageVersionSummarySchema = z
  .object({
    version: z.intersection(
      PackageVersionSchema,
      z.any().meta({ description: ' Information about a package version. ' }),
    ),
    revision: z
      .intersection(
        PackageVersionRevisionSchema,
        z.any().meta({ description: ' The revision associated with a package version. ' }),
      )
      .exactOptional(),
    status: z.intersection(
      PackageVersionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' A string that contains the status of the package version. It can be one of the following: ',
        }),
    ),
    origin: z
      .intersection(
        PackageVersionOriginSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionOrigin.html">PackageVersionOrigin</a> object that contains information about how the package version was added to the repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Details about a package version, including its status, version, and revision. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListPackageVersions.html">ListPackageVersions</a> operation returns a list of <code>PackageVersionSummary</code> objects. ',
  })

export type PackageVersionSummarySchema = z.infer<typeof PackageVersionSummarySchema>

export const PackageVersionSummaryListSchema = z.array(PackageVersionSummarySchema)

export type PackageVersionSummaryListSchema = z.infer<typeof PackageVersionSummaryListSchema>

export const ListPackageVersionsResultSchema = z.object({
  defaultDisplayVersion: z
    .intersection(
      PackageVersionSchema,
      z
        .any()
        .meta({
          description:
            "<p> The default package version to display. This depends on the package format: </p> <ul> <li> <p> For Maven and PyPI packages, it's the most recently published package version. </p> </li> <li> <p> For npm packages, it's the version referenced by the <code>latest</code> tag. If the <code>latest</code> tag is not set, it's the most recently published package version. </p> </li> </ul>",
        }),
    )
    .exactOptional(),
  format: z
    .intersection(PackageFormatSchema, z.any().meta({ description: ' A format of the package. ' }))
    .exactOptional(),
  namespace: z
    .intersection(
      PackageNamespaceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace of the package that contains the requested package versions. The package component that specifies its namespace depends on its type. For example:</p> <ul> <li> <p> The namespace of a Maven package is its <code>groupId</code>. </p> </li> <li> <p> The namespace of an npm package is its <code>scope</code>. </p> </li> <li> <p> Python and NuGet packages do not contain a corresponding component, packages of those formats do not have a namespace. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  package: z
    .intersection(PackageNameSchema, z.any().meta({ description: ' The name of the package. ' }))
    .exactOptional(),
  versions: z
    .intersection(
      PackageVersionSummaryListSchema,
      z
        .any()
        .meta({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageVersionSummary.html">PackageVersionSummary</a> objects. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListPackageVersionsResultSchema = z.infer<typeof ListPackageVersionsResultSchema>

export const PackageSummaryListSchema = z.array(PackageSummarySchema)

export type PackageSummaryListSchema = z.infer<typeof PackageSummaryListSchema>

export const ListPackagesResultSchema = z.object({
  packages: z
    .intersection(
      PackageSummaryListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of returned <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageSummary.html">PackageSummary</a> objects. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListPackagesResultSchema = z.infer<typeof ListPackagesResultSchema>

export const RepositorySummarySchema = z
  .object({
    name: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: ' The name of the repository. ' }),
      )
      .exactOptional(),
    administratorAccount: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Web Services account ID that manages the repository. ',
          }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: ' The name of the domain that contains the repository. ' }),
      )
      .exactOptional(),
    domainOwner: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: ' The ARN of the repository. ' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description of the repository. ' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp that represents the date and time the repository was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Details about a repository, including its Amazon Resource Name (ARN), description, and domain information. The <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_ListRepositories.html">ListRepositories</a> operation returns a list of <code>RepositorySummary</code> objects. ',
  })

export type RepositorySummarySchema = z.infer<typeof RepositorySummarySchema>

export const RepositorySummaryListSchema = z.array(RepositorySummarySchema)

export type RepositorySummaryListSchema = z.infer<typeof RepositorySummaryListSchema>

export const ListRepositoriesResultSchema = z.object({
  repositories: z
    .intersection(
      RepositorySummaryListSchema,
      z
        .any()
        .meta({
          description:
            ' The returned list of <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_RepositorySummary.html">RepositorySummary</a> objects. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListRepositoriesResultSchema = z.infer<typeof ListRepositoriesResultSchema>

export const ListRepositoriesInDomainResultSchema = z.object({
  repositories: z
    .intersection(
      RepositorySummaryListSchema,
      z.any().meta({ description: ' The returned list of repositories. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If there are additional results, this is the token for the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListRepositoriesInDomainResultSchema = z.infer<
  typeof ListRepositoriesInDomainResultSchema
>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagListSchema = z.infer<typeof TagListSchema>

export const ListTagsForResourceResultSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'A list of tag key and value pairs associated with the specified resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResultSchema = z.infer<typeof ListTagsForResourceResultSchema>

export const PublishPackageVersionResultSchema = z.object({
  format: z
    .intersection(
      PackageFormatSchema,
      z.any().meta({ description: 'The format of the package version.' }),
    )
    .exactOptional(),
  namespace: z
    .intersection(
      PackageNamespaceSchema,
      z.any().meta({ description: 'The namespace of the package version.' }),
    )
    .exactOptional(),
  package: z
    .intersection(PackageNameSchema, z.any().meta({ description: 'The name of the package.' }))
    .exactOptional(),
  version: z
    .intersection(
      PackageVersionSchema,
      z.any().meta({ description: 'The version of the package.' }),
    )
    .exactOptional(),
  versionRevision: z
    .intersection(
      PackageVersionRevisionSchema,
      z.any().meta({ description: 'The revision of the package version.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      PackageVersionStatusSchema,
      z
        .any()
        .meta({
          description:
            'A string that contains the status of the package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/packages-overview.html#package-version-status.html#package-version-status">Package version status</a> in the <i>CodeArtifact User Guide</i>.',
        }),
    )
    .exactOptional(),
  asset: z
    .intersection(
      AssetSummarySchema,
      z
        .any()
        .meta({
          description:
            'An <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_AssetSummary.html">AssetSummary</a> for the published asset.',
        }),
    )
    .exactOptional(),
})

export type PublishPackageVersionResultSchema = z.infer<typeof PublishPackageVersionResultSchema>

export const PutDomainPermissionsPolicyResultSchema = z.object({
  policy: z
    .intersection(
      ResourcePolicySchema,
      z
        .any()
        .meta({ description: ' The resource policy that was set after processing the request. ' }),
    )
    .exactOptional(),
})

export type PutDomainPermissionsPolicyResultSchema = z.infer<
  typeof PutDomainPermissionsPolicyResultSchema
>

export const PutPackageOriginConfigurationResultSchema = z.object({
  originConfiguration: z
    .intersection(
      PackageOriginConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginConfiguration.html">PackageOriginConfiguration</a> object that describes the origin configuration set for the package. It contains a <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that describes how new versions of the package can be introduced to the repository.',
        }),
    )
    .exactOptional(),
})

export type PutPackageOriginConfigurationResultSchema = z.infer<
  typeof PutPackageOriginConfigurationResultSchema
>

export const PutRepositoryPermissionsPolicyResultSchema = z.object({
  policy: z
    .intersection(
      ResourcePolicySchema,
      z
        .any()
        .meta({ description: ' The resource policy that was set after processing the request. ' }),
    )
    .exactOptional(),
})

export type PutRepositoryPermissionsPolicyResultSchema = z.infer<
  typeof PutRepositoryPermissionsPolicyResultSchema
>

export const TagResourceResultSchema = z.object({})

export type TagResourceResultSchema = z.infer<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = z.object({})

export type UntagResourceResultSchema = z.infer<typeof UntagResourceResultSchema>

export const UpdatePackageVersionsStatusResultSchema = z.object({
  successfulVersions: z
    .intersection(
      SuccessfulPackageVersionInfoMapSchema,
      z
        .any()
        .meta({
          description:
            ' A list of <code>PackageVersionError</code> objects, one for each package version with a status that failed to update. ',
        }),
    )
    .exactOptional(),
  failedVersions: z
    .intersection(
      PackageVersionErrorMapSchema,
      z
        .any()
        .meta({
          description:
            ' A list of <code>SuccessfulPackageVersionInfo</code> objects, one for each package version with a status that successfully updated. ',
        }),
    )
    .exactOptional(),
})

export type UpdatePackageVersionsStatusResultSchema = z.infer<
  typeof UpdatePackageVersionsStatusResultSchema
>

export const UpdateRepositoryResultSchema = z.object({
  repository: z
    .intersection(
      RepositoryDescriptionSchema,
      z.any().meta({ description: ' The updated repository. ' }),
    )
    .exactOptional(),
})

export type UpdateRepositoryResultSchema = z.infer<typeof UpdateRepositoryResultSchema>

export const AssociateExternalConnectionRequestSchema = z.object({})

export type AssociateExternalConnectionRequestSchema = z.infer<
  typeof AssociateExternalConnectionRequestSchema
>

export const AuthorizationTokenDurationSecondsSchema = z.int().min(0).max(43200)

export type AuthorizationTokenDurationSecondsSchema = z.infer<
  typeof AuthorizationTokenDurationSecondsSchema
>

export const BooleanOptionalSchema = z.boolean()

export type BooleanOptionalSchema = z.infer<typeof BooleanOptionalSchema>

export const PackageVersionListSchema = z.array(PackageVersionSchema).max(100)

export type PackageVersionListSchema = z.infer<typeof PackageVersionListSchema>

export const PackageVersionRevisionMapSchema = z.record(z.string(), PackageVersionRevisionSchema)

export type PackageVersionRevisionMapSchema = z.infer<typeof PackageVersionRevisionMapSchema>

export const CopyPackageVersionsRequestSchema = z.object({
  versions: z
    .intersection(
      PackageVersionListSchema,
      z
        .any()
        .meta({
          description:
            '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
        }),
    )
    .exactOptional(),
  versionRevisions: z
    .intersection(
      PackageVersionRevisionMapSchema,
      z
        .any()
        .meta({
          description:
            '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
        }),
    )
    .exactOptional(),
  allowOverwrite: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
        }),
    )
    .exactOptional(),
  includeFromUpstream: z
    .intersection(
      BooleanOptionalSchema,
      z
        .any()
        .meta({
          description:
            ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        }),
    )
    .exactOptional(),
})

export type CopyPackageVersionsRequestSchema = z.infer<typeof CopyPackageVersionsRequestSchema>

export const CreateDomainRequestSchema = z.object({
  encryptionKey: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'One or more tag key-value pairs for the domain.' }),
    )
    .exactOptional(),
})

export type CreateDomainRequestSchema = z.infer<typeof CreateDomainRequestSchema>

export const UpstreamRepositoryListSchema = z.array(UpstreamRepositorySchema)

export type UpstreamRepositoryListSchema = z.infer<typeof UpstreamRepositoryListSchema>

export const CreateRepositoryRequestSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: ' A description of the created repository. ' }),
    )
    .exactOptional(),
  upstreams: z
    .intersection(
      UpstreamRepositoryListSchema,
      z
        .any()
        .meta({
          description:
            ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'One or more tag key-value pairs for the repository.' }),
    )
    .exactOptional(),
})

export type CreateRepositoryRequestSchema = z.infer<typeof CreateRepositoryRequestSchema>

export const DeleteDomainPermissionsPolicyRequestSchema = z.object({})

export type DeleteDomainPermissionsPolicyRequestSchema = z.infer<
  typeof DeleteDomainPermissionsPolicyRequestSchema
>

export const DeleteDomainRequestSchema = z.object({})

export type DeleteDomainRequestSchema = z.infer<typeof DeleteDomainRequestSchema>

export const DeletePackageRequestSchema = z.object({})

export type DeletePackageRequestSchema = z.infer<typeof DeletePackageRequestSchema>

export const DeletePackageVersionsRequestSchema = z.object({
  versions: z.intersection(
    PackageVersionListSchema,
    z
      .any()
      .meta({
        description: ' An array of strings that specify the versions of the package to delete. ',
      }),
  ),
  expectedStatus: z
    .intersection(
      PackageVersionStatusSchema,
      z.any().meta({ description: ' The expected status of the package version to delete. ' }),
    )
    .exactOptional(),
})

export type DeletePackageVersionsRequestSchema = z.infer<typeof DeletePackageVersionsRequestSchema>

export const DeleteRepositoryPermissionsPolicyRequestSchema = z.object({})

export type DeleteRepositoryPermissionsPolicyRequestSchema = z.infer<
  typeof DeleteRepositoryPermissionsPolicyRequestSchema
>

export const DeleteRepositoryRequestSchema = z.object({})

export type DeleteRepositoryRequestSchema = z.infer<typeof DeleteRepositoryRequestSchema>

export const DescribeDomainRequestSchema = z.object({})

export type DescribeDomainRequestSchema = z.infer<typeof DescribeDomainRequestSchema>

export const DescribePackageRequestSchema = z.object({})

export type DescribePackageRequestSchema = z.infer<typeof DescribePackageRequestSchema>

export const DescribePackageVersionRequestSchema = z.object({})

export type DescribePackageVersionRequestSchema = z.infer<
  typeof DescribePackageVersionRequestSchema
>

export const DescribeRepositoryRequestSchema = z.object({})

export type DescribeRepositoryRequestSchema = z.infer<typeof DescribeRepositoryRequestSchema>

export const DisassociateExternalConnectionRequestSchema = z.object({})

export type DisassociateExternalConnectionRequestSchema = z.infer<
  typeof DisassociateExternalConnectionRequestSchema
>

export const DisposePackageVersionsRequestSchema = z.object({
  versions: z.intersection(
    PackageVersionListSchema,
    z.any().meta({ description: ' The versions of the package you want to dispose. ' }),
  ),
  versionRevisions: z
    .intersection(
      PackageVersionRevisionMapSchema,
      z.any().meta({ description: ' The revisions of the package versions you want to dispose. ' }),
    )
    .exactOptional(),
  expectedStatus: z
    .intersection(
      PackageVersionStatusSchema,
      z.any().meta({ description: ' The expected status of the package version to dispose. ' }),
    )
    .exactOptional(),
})

export type DisposePackageVersionsRequestSchema = z.infer<
  typeof DisposePackageVersionsRequestSchema
>

export const GetAuthorizationTokenRequestSchema = z.object({})

export type GetAuthorizationTokenRequestSchema = z.infer<typeof GetAuthorizationTokenRequestSchema>

export const GetDomainPermissionsPolicyRequestSchema = z.object({})

export type GetDomainPermissionsPolicyRequestSchema = z.infer<
  typeof GetDomainPermissionsPolicyRequestSchema
>

export const GetPackageVersionAssetRequestSchema = z.object({})

export type GetPackageVersionAssetRequestSchema = z.infer<
  typeof GetPackageVersionAssetRequestSchema
>

export const GetPackageVersionReadmeRequestSchema = z.object({})

export type GetPackageVersionReadmeRequestSchema = z.infer<
  typeof GetPackageVersionReadmeRequestSchema
>

export const GetRepositoryEndpointRequestSchema = z.object({})

export type GetRepositoryEndpointRequestSchema = z.infer<typeof GetRepositoryEndpointRequestSchema>

export const GetRepositoryPermissionsPolicyRequestSchema = z.object({})

export type GetRepositoryPermissionsPolicyRequestSchema = z.infer<
  typeof GetRepositoryPermissionsPolicyRequestSchema
>

export const HashAlgorithmSchema = z.enum(['MD5', 'SHA-1', 'SHA-256', 'SHA-512'])

export type HashAlgorithmSchema = z.infer<typeof HashAlgorithmSchema>

export const ListDomainsMaxResultsSchema = z.int().min(1).max(1000)

export type ListDomainsMaxResultsSchema = z.infer<typeof ListDomainsMaxResultsSchema>

export const ListDomainsRequestSchema = z.object({
  maxResults: z
    .intersection(
      ListDomainsMaxResultsSchema,
      z.any().meta({ description: ' The maximum number of results to return per page. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type ListDomainsRequestSchema = z.infer<typeof ListDomainsRequestSchema>

export const ListPackageVersionAssetsMaxResultsSchema = z.int().min(1).max(1000)

export type ListPackageVersionAssetsMaxResultsSchema = z.infer<
  typeof ListPackageVersionAssetsMaxResultsSchema
>

export const ListPackageVersionAssetsRequestSchema = z.object({})

export type ListPackageVersionAssetsRequestSchema = z.infer<
  typeof ListPackageVersionAssetsRequestSchema
>

export const ListPackageVersionDependenciesRequestSchema = z.object({})

export type ListPackageVersionDependenciesRequestSchema = z.infer<
  typeof ListPackageVersionDependenciesRequestSchema
>

export const ListPackageVersionsMaxResultsSchema = z.int().min(1).max(1000)

export type ListPackageVersionsMaxResultsSchema = z.infer<
  typeof ListPackageVersionsMaxResultsSchema
>

export const PackageVersionSortTypeSchema = z.literal('PUBLISHED_TIME')

export type PackageVersionSortTypeSchema = z.infer<typeof PackageVersionSortTypeSchema>

export const ListPackageVersionsRequestSchema = z.object({})

export type ListPackageVersionsRequestSchema = z.infer<typeof ListPackageVersionsRequestSchema>

export const ListPackagesMaxResultsSchema = z.int().min(1).max(1000)

export type ListPackagesMaxResultsSchema = z.infer<typeof ListPackagesMaxResultsSchema>

export const ListPackagesRequestSchema = z.object({})

export type ListPackagesRequestSchema = z.infer<typeof ListPackagesRequestSchema>

export const ListRepositoriesInDomainMaxResultsSchema = z.int().min(1).max(1000)

export type ListRepositoriesInDomainMaxResultsSchema = z.infer<
  typeof ListRepositoriesInDomainMaxResultsSchema
>

export const ListRepositoriesInDomainRequestSchema = z.object({})

export type ListRepositoriesInDomainRequestSchema = z.infer<
  typeof ListRepositoriesInDomainRequestSchema
>

export const ListRepositoriesMaxResultsSchema = z.int().min(1).max(1000)

export type ListRepositoriesMaxResultsSchema = z.infer<typeof ListRepositoriesMaxResultsSchema>

export const ListRepositoriesRequestSchema = z.object({})

export type ListRepositoriesRequestSchema = z.infer<typeof ListRepositoriesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const SHA256Schema = z
  .string()
  .regex(/[0-9a-f]+/)
  .length(64)

export type SHA256Schema = z.infer<typeof SHA256Schema>

export const PublishPackageVersionRequestSchema = z.object({
  assetContent: z.intersection(
    AssetSchema,
    z.any().meta({ description: 'The content of the asset to publish.' }),
  ),
})

export type PublishPackageVersionRequestSchema = z.infer<typeof PublishPackageVersionRequestSchema>

export const PutDomainPermissionsPolicyRequestSchema = z.object({
  domain: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: ' The name of the domain on which to set the resource policy. ' }),
  ),
  domainOwner: z
    .intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
        }),
    )
    .exactOptional(),
  policyRevision: z
    .intersection(
      PolicyRevisionSchema,
      z
        .any()
        .meta({
          description:
            " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
        }),
    )
    .exactOptional(),
  policyDocument: z.intersection(
    PolicyDocumentSchema,
    z
      .any()
      .meta({
        description:
          ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
      }),
  ),
})

export type PutDomainPermissionsPolicyRequestSchema = z.infer<
  typeof PutDomainPermissionsPolicyRequestSchema
>

export const PutPackageOriginConfigurationRequestSchema = z.object({
  restrictions: z.intersection(
    PackageOriginRestrictionsSchema,
    z
      .any()
      .meta({
        description:
          '<p>A <a href="https://docs.aws.amazon.com/codeartifact/latest/APIReference/API_PackageOriginRestrictions.html">PackageOriginRestrictions</a> object that contains information about the <code>upstream</code> and <code>publish</code> package origin restrictions. The <code>upstream</code> restriction determines if new package versions can be ingested or retained from external connections or upstream repositories. The <code>publish</code> restriction determines if new package versions can be published directly to the repository.</p> <p>You must include both the desired <code>upstream</code> and <code>publish</code> restrictions.</p>',
      }),
  ),
})

export type PutPackageOriginConfigurationRequestSchema = z.infer<
  typeof PutPackageOriginConfigurationRequestSchema
>

export const PutRepositoryPermissionsPolicyRequestSchema = z.object({
  policyRevision: z
    .intersection(
      PolicyRevisionSchema,
      z
        .any()
        .meta({
          description:
            " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
        }),
    )
    .exactOptional(),
  policyDocument: z.intersection(
    PolicyDocumentSchema,
    z
      .any()
      .meta({
        description:
          ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
      }),
  ),
})

export type PutRepositoryPermissionsPolicyRequestSchema = z.infer<
  typeof PutRepositoryPermissionsPolicyRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags you want to modify or add to the resource.' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({
  tagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({ description: 'The tag key for each tag that you want to remove from the resource.' }),
  ),
})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdatePackageVersionsStatusRequestSchema = z.object({
  versions: z.intersection(
    PackageVersionListSchema,
    z
      .any()
      .meta({
        description:
          ' An array of strings that specify the versions of the package with the statuses to update. ',
      }),
  ),
  versionRevisions: z
    .intersection(
      PackageVersionRevisionMapSchema,
      z
        .any()
        .meta({
          description:
            ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
        }),
    )
    .exactOptional(),
  expectedStatus: z
    .intersection(
      PackageVersionStatusSchema,
      z
        .any()
        .meta({
          description:
            " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
        }),
    )
    .exactOptional(),
  targetStatus: z.intersection(
    PackageVersionStatusSchema,
    z.any().meta({ description: ' The status you want to change the package version status to. ' }),
  ),
})

export type UpdatePackageVersionsStatusRequestSchema = z.infer<
  typeof UpdatePackageVersionsStatusRequestSchema
>

export const UpdateRepositoryRequestSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: ' An updated repository description. ' }),
    )
    .exactOptional(),
  upstreams: z
    .intersection(
      UpstreamRepositoryListSchema,
      z
        .any()
        .meta({
          description:
            ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
        }),
    )
    .exactOptional(),
})

export type UpdateRepositoryRequestSchema = z.infer<typeof UpdateRepositoryRequestSchema>
