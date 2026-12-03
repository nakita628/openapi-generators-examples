import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllowPublishSchema,
  AllowUpstreamSchema,
  AssociateExternalConnectionResultSchema,
  CopyPackageVersionsResultSchema,
  CreateDomainResultSchema,
  CreateRepositoryResultSchema,
  DeleteDomainPermissionsPolicyResultSchema,
  DeleteDomainResultSchema,
  DeletePackageResultSchema,
  DeletePackageVersionsResultSchema,
  DeleteRepositoryPermissionsPolicyResultSchema,
  DeleteRepositoryResultSchema,
  DescribeDomainResultSchema,
  DescribePackageResultSchema,
  DescribePackageVersionResultSchema,
  DescribeRepositoryResultSchema,
  DisassociateExternalConnectionResultSchema,
  DisposePackageVersionsResultSchema,
  GetAuthorizationTokenResultSchema,
  GetDomainPermissionsPolicyResultSchema,
  GetPackageVersionAssetResultSchema,
  GetPackageVersionReadmeResultSchema,
  GetRepositoryEndpointResultSchema,
  GetRepositoryPermissionsPolicyResultSchema,
  ListDomainsResultSchema,
  ListPackageVersionAssetsResultSchema,
  ListPackageVersionDependenciesResultSchema,
  ListPackageVersionsResultSchema,
  ListPackagesResultSchema,
  ListRepositoriesInDomainResultSchema,
  ListRepositoriesResultSchema,
  ListTagsForResourceResultSchema,
  PackageVersionRevisionSchema,
  PackageVersionSchema,
  PublishPackageVersionResultSchema,
  PutDomainPermissionsPolicyResultSchema,
  PutPackageOriginConfigurationResultSchema,
  PutRepositoryPermissionsPolicyResultSchema,
  TagKeySchema,
  TagResourceResultSchema,
  TagSchema,
  UntagResourceResultSchema,
  UpdatePackageVersionsStatusResultSchema,
  UpdateRepositoryResultSchema,
  UpstreamRepositorySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1RepositoryExternalConnectionDomainRepositoryExternalConnection: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        'external-connection': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
          .min(2)
          .max(100),
      }),
    )
    .output(AssociateExternalConnectionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryExternalConnectionDomainRepositoryExternalConnection: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        'external-connection': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/)
          .min(2)
          .max(100),
      }),
    )
    .output(DisassociateExternalConnectionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackage: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        'source-repository': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        'destination-repository': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        versions: z
          .array(PackageVersionSchema)
          .max(100)
          .meta({
            description:
              '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          })
          .exactOptional(),
        versionRevisions: z
          .record(z.string(), PackageVersionRevisionSchema)
          .meta({
            description:
              '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
          })
          .exactOptional(),
        allowOverwrite: z
          .boolean()
          .meta({
            description:
              ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
          })
          .exactOptional(),
        includeFromUpstream: z
          .boolean()
          .meta({
            description:
              ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          })
          .exactOptional(),
      }),
    )
    .output(CopyPackageVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainDomain: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
      }),
    )
    .output(DescribeDomainResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainDomain: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        encryptionKey: z
          .string()
          .regex(/\S+/)
          .min(1)
          .max(1011)
          .meta({
            description:
              '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({ description: 'One or more tag key-value pairs for the domain.' })
          .exactOptional(),
      }),
    )
    .output(CreateDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainDomain: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
      }),
    )
    .output(DeleteDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryDomainRepository: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    )
    .output(DescribeRepositoryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RepositoryDomainRepository: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        description: z
          .string()
          .regex(/\P{C}*/u)
          .max(1000)
          .meta({ description: ' An updated repository description. ' })
          .exactOptional(),
        upstreams: z
          .array(UpstreamRepositorySchema)
          .meta({
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateRepositoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RepositoryDomainRepository: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        description: z
          .string()
          .regex(/\P{C}*/u)
          .max(1000)
          .meta({ description: ' A description of the created repository. ' })
          .exactOptional(),
        upstreams: z
          .array(UpstreamRepositorySchema)
          .meta({
            description:
              ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({ description: 'One or more tag key-value pairs for the repository.' })
          .exactOptional(),
      }),
    )
    .output(CreateRepositoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryDomainRepository: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    )
    .output(DeleteRepositoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainPermissionsPolicyDomain: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
      }),
    )
    .output(GetDomainPermissionsPolicyResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainPermissionsPolicyDomain: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        'policy-revision': z.string().regex(/\S+/).min(1).max(100).exactOptional(),
      }),
    )
    .output(DeleteDomainPermissionsPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    )
    .output(DescribePackageResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        restrictions: z
          .object({
            publish: z
              .intersection(
                AllowPublishSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
                  }),
              )
              .exactOptional(),
            upstream: z
              .intersection(
                AllowUpstreamSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
          }),
      }),
    )
    .output(PutPackageOriginConfigurationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeletePackageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDeleteDomainRepositoryFormatPackage: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        versions: z
          .array(PackageVersionSchema)
          .max(100)
          .meta({
            description:
              ' An array of strings that specify the versions of the package to delete. ',
          }),
        expectedStatus: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .meta({ description: ' The expected status of the package version to delete. ' })
          .exactOptional(),
      }),
    )
    .output(DeletePackageVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryPermissionsPoliciesDomainRepository: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        'policy-revision': z.string().regex(/\S+/).min(1).max(100).exactOptional(),
      }),
    )
    .output(DeleteRepositoryPermissionsPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    )
    .output(DescribePackageVersionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDisposeDomainRepositoryFormatPackage: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        versions: z
          .array(PackageVersionSchema)
          .max(100)
          .meta({ description: ' The versions of the package you want to dispose. ' }),
        versionRevisions: z
          .record(z.string(), PackageVersionRevisionSchema)
          .meta({ description: ' The revisions of the package versions you want to dispose. ' })
          .exactOptional(),
        expectedStatus: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .meta({ description: ' The expected status of the package version to dispose. ' })
          .exactOptional(),
      }),
    )
    .output(DisposePackageVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthorizationTokenDomain: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        duration: z.int().min(0).max(43200).exactOptional(),
      }),
    )
    .output(GetAuthorizationTokenResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAsset: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        asset: z
          .string()
          .regex(/\P{C}+/u)
          .min(1)
          .max(255),
        revision: z.string().regex(/\S+/).min(1).max(50).exactOptional(),
      }),
    )
    .output(GetPackageVersionAssetResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionReadmeDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetPackageVersionReadmeResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryEndpointDomainRepositoryFormat: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
      }),
    )
    .output(GetRepositoryEndpointResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryPermissionsPolicyDomainRepository: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
      }),
    )
    .output(GetRepositoryPermissionsPolicyResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RepositoryPermissionsPolicyDomainRepository: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        policyRevision: z
          .string()
          .regex(/\S+/)
          .min(1)
          .max(100)
          .meta({
            description:
              " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
          })
          .exactOptional(),
        policyDocument: z
          .string()
          .regex(/[\P{C}\s]+/u)
          .min(1)
          .max(7168)
          .meta({
            description:
              ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
          }),
      }),
    )
    .output(PutRepositoryPermissionsPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Domains: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListDomainsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionAssetsDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        'max-results': z.int().min(1).max(1000).exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPackageVersionAssetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionDependenciesDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
      }),
    )
    .output(ListPackageVersionDependenciesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDomainRepositoryFormatPackage: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        status: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .exactOptional(),
        sortBy: z.literal('PUBLISHED_TIME').exactOptional(),
        'max-results': z.int().min(1).max(1000).exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        originType: z.enum(['INTERNAL', 'EXTERNAL', 'UNKNOWN']).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPackageVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackagesDomainRepository: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']).exactOptional(),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        'package-prefix': z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        'max-results': z.int().min(1).max(1000).exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        publish: z.enum(['ALLOW', 'BLOCK']).exactOptional(),
        upstream: z.enum(['ALLOW', 'BLOCK']).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPackagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Repositories: t.procedure
    .input(
      z.object({
        'repository-prefix': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100)
          .exactOptional(),
        'max-results': z.int().min(1).max(1000).exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRepositoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainRepositoriesDomain: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        'administrator-account': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        'repository-prefix': z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100)
          .exactOptional(),
        'max-results': z.int().min(1).max(1000).exactOptional(),
        'next-token': z.string().regex(/\S+/).min(1).max(2000).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRepositoriesInDomainResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsResourceArn: t.procedure
    .input(z.object({ resourceArn: z.string().regex(/\S+/).min(1).max(1011) }))
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        version: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        asset: z
          .string()
          .regex(/\P{C}+/u)
          .min(1)
          .max(255),
        unfinished: z.boolean().exactOptional(),
        assetContent: z.string().meta({ description: 'The content of the asset to publish.' }),
      }),
    )
    .output(PublishPackageVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DomainPermissionsPolicy: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50)
          .meta({ description: ' The name of the domain on which to set the resource policy. ' }),
        domainOwner: z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .meta({
            description:
              ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
          })
          .exactOptional(),
        policyRevision: z
          .string()
          .regex(/\S+/)
          .min(1)
          .max(100)
          .meta({
            description:
              " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
          })
          .exactOptional(),
        policyDocument: z
          .string()
          .regex(/[\P{C}\s]+/u)
          .min(1)
          .max(7168)
          .meta({
            description:
              ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
          }),
      }),
    )
    .output(PutDomainPermissionsPolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string().regex(/\S+/).min(1).max(1011),
        tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({ description: 'The tags you want to modify or add to the resource.' }),
      }),
    )
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UntagResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string().regex(/\S+/).min(1).max(1011),
        tagKeys: z
          .array(TagKeySchema)
          .min(0)
          .max(200)
          .meta({
            description: 'The tag key for each tag that you want to remove from the resource.',
          }),
      }),
    )
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsUpdateStatusDomainRepositoryFormatPackage: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .regex(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/)
          .min(2)
          .max(50),
        'domain-owner': z
          .string()
          .regex(/[0-9]{12}/)
          .length(12)
          .exactOptional(),
        repository: z
          .string()
          .regex(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/)
          .min(2)
          .max(100),
        format: z.enum(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        namespace: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255)
          .exactOptional(),
        package: z
          .string()
          .regex(/[^#\/\s]+/)
          .min(1)
          .max(255),
        versions: z
          .array(PackageVersionSchema)
          .max(100)
          .meta({
            description:
              ' An array of strings that specify the versions of the package with the statuses to update. ',
          }),
        versionRevisions: z
          .record(z.string(), PackageVersionRevisionSchema)
          .meta({
            description:
              ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
          })
          .exactOptional(),
        expectedStatus: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .meta({
            description:
              " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
          })
          .exactOptional(),
        targetStatus: z
          .enum(['Published', 'Unfinished', 'Unlisted', 'Archived', 'Disposed', 'Deleted'])
          .meta({ description: ' The status you want to change the package version status to. ' }),
      }),
    )
    .output(UpdatePackageVersionsStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
