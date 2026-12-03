import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          'external-connection': Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateExternalConnectionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryExternalConnectionDomainRepositoryExternalConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          'external-connection': Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-:]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateExternalConnectionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          'source-repository': Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          'destination-repository': Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          versions: Schema.optionalKey(
            Schema.Array(PackageVersionSchema)
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  '<p> The versions of the package to be copied. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
              }),
          ),
          versionRevisions: Schema.optionalKey(
            Schema.Record(Schema.String, PackageVersionRevisionSchema).annotate({
              description:
                '<p> A list of key-value pairs. The keys are package versions and the values are package version revisions. A <code>CopyPackageVersion</code> operation succeeds if the specified versions in the source repository match the specified package version revision. </p> <note> <p> You must specify <code>versions</code> or <code>versionRevisions</code>. You cannot specify both. </p> </note>',
            }),
          ),
          allowOverwrite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                ' Set to true to overwrite a package version that already exists in the destination repository. If set to false and the package version already exists in the destination repository, the package version is returned in the <code>failedVersions</code> field of the response with an <code>ALREADY_EXISTS</code> error code. ',
            }),
          ),
          includeFromUpstream: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                ' Set to true to copy packages from repositories that are upstream from the source repository to the destination repository. The default setting is false. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CopyPackageVersionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeDomainResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          encryptionKey: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1011, {
                expected: 'a string of at most 1011 characters',
              }),
            ).annotate({
              description:
                '<p> The encryption key for the domain. This is used to encrypt content stored in a domain. An encryption key can be a key ID, a key Amazon Resource Name (ARN), a key alias, or a key alias ARN. To specify an <code>encryptionKey</code>, your IAM role must have <code>kms:DescribeKey</code> and <code>kms:CreateGrant</code> permissions on the encryption key that is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestSyntax">DescribeKey</a> in the <i>Key Management Service API Reference</i> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">Key Management Service API Permissions Reference</a> in the <i>Key Management Service Developer Guide</i>. </p> <important> <p> CodeArtifact supports only symmetric CMKs. Do not associate an asymmetric CMK with your domain. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>. </p> </important>',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({ description: 'One or more tag key-value pairs for the domain.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDomainResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDomainResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryDomainRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeRepositoryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RepositoryDomainRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\P{C}*/u),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: ' An updated repository description. ' }),
          ),
          upstreams: Schema.optionalKey(
            Schema.Array(UpstreamRepositorySchema).annotate({
              description:
                ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateRepositoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RepositoryDomainRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\P{C}*/u),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: ' A description of the created repository. ' }),
          ),
          upstreams: Schema.optionalKey(
            Schema.Array(UpstreamRepositorySchema).annotate({
              description:
                ' A list of upstream repositories to associate with the repository. The order of the upstream repositories in the list determines their priority order when CodeArtifact looks for a requested package version. For more information, see <a href="https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html">Working with upstream repositories</a>. ',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({ description: 'One or more tag key-value pairs for the repository.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRepositoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryDomainRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteRepositoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainPermissionsPolicyDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDomainPermissionsPolicyResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainPermissionsPolicyDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          'policy-revision': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDomainPermissionsPolicyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribePackageResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          restrictions: Schema.Struct({
            publish: Schema.optionalKey(
              (() => {
                const M0 = AllowPublishSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The package origin configuration that determines if new versions of the package can be published directly to the repository.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            upstream: Schema.optionalKey(
              (() => {
                const M0 = AllowUpstreamSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The package origin configuration that determines if new versions of the package can be added to the repository from an external connection or upstream source.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'Details about the origin restrictions set on the package. The package origin restrictions determine how new versions of a package can be added to a specific repository.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutPackageOriginConfigurationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PackageDomainRepositoryFormatPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePackageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDeleteDomainRepositoryFormatPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          versions: Schema.Array(PackageVersionSchema)
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                ' An array of strings that specify the versions of the package to delete. ',
            }),
          expectedStatus: Schema.optionalKey(
            Schema.Literals([
              'Published',
              'Unfinished',
              'Unlisted',
              'Archived',
              'Disposed',
              'Deleted',
            ]).annotate({ description: ' The expected status of the package version to delete. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePackageVersionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RepositoryPermissionsPoliciesDomainRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          'policy-revision': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteRepositoryPermissionsPolicyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          version: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribePackageVersionResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDisposeDomainRepositoryFormatPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          versions: Schema.Array(PackageVersionSchema)
            .check(Schema.isMaxLength(100))
            .annotate({ description: ' The versions of the package you want to dispose. ' }),
          versionRevisions: Schema.optionalKey(
            Schema.Record(Schema.String, PackageVersionRevisionSchema).annotate({
              description: ' The revisions of the package versions you want to dispose. ',
            }),
          ),
          expectedStatus: Schema.optionalKey(
            Schema.Literals([
              'Published',
              'Unfinished',
              'Unlisted',
              'Archived',
              'Disposed',
              'Deleted',
            ]).annotate({
              description: ' The expected status of the package version to dispose. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisposePackageVersionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthorizationTokenDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(43200),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAuthorizationTokenResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAsset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          version: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          asset: Schema.String.check(
            Schema.isPattern(/\P{C}+/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          revision: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPackageVersionAssetResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackageVersionReadmeDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          version: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPackageVersionReadmeResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryEndpointDomainRepositoryFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRepositoryEndpointResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RepositoryPermissionsPolicyDomainRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRepositoryPermissionsPolicyResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RepositoryPermissionsPolicyDomainRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          policyRevision: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                " Sets the revision of the resource policy that specifies permissions to access the repository. This revision is used for optimistic locking, which prevents others from overwriting your changes to the repository's resource policy. ",
            }),
          ),
          policyDocument: Schema.String.check(
            Schema.isPattern(/[\P{C}\s]+/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 7168, {
              expected: 'a string of at most 7168 characters',
            }),
          ).annotate({
            description:
              ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided repository. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutRepositoryPermissionsPolicyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Domains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDomainsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionAssetsDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          version: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPackageVersionAssetsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionDependenciesDomainRepositoryFormatPackageVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          version: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPackageVersionDependenciesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsDomainRepositoryFormatPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'Published',
              'Unfinished',
              'Unlisted',
              'Archived',
              'Disposed',
              'Deleted',
            ]),
          ),
          sortBy: Schema.optionalKey(Schema.Literal('PUBLISHED_TIME')),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          originType: Schema.optionalKey(Schema.Literals(['INTERNAL', 'EXTERNAL', 'UNKNOWN'])),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPackageVersionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackagesDomainRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.optionalKey(Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic'])),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          'package-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          publish: Schema.optionalKey(Schema.Literals(['ALLOW', 'BLOCK'])),
          upstream: Schema.optionalKey(Schema.Literals(['ALLOW', 'BLOCK'])),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPackagesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Repositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'repository-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRepositoriesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainRepositoriesDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          'administrator-account': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          'repository-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRepositoriesInDomainResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(/\S+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1011, {
              expected: 'a string of at most 1011 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          version: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          asset: Schema.String.check(
            Schema.isPattern(/\P{C}+/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          unfinished: Schema.optionalKey(Schema.Boolean),
          assetContent: Schema.String.annotate({
            description: 'The content of the asset to publish.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublishPackageVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DomainPermissionsPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description: ' The name of the domain on which to set the resource policy. ',
          }),
          domainOwner: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ).annotate({
              description:
                ' The 12-digit account number of the Amazon Web Services account that owns the domain. It does not include dashes or spaces. ',
            }),
          ),
          policyRevision: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                " The current revision of the resource policy to be set. This revision is used for optimistic locking, which prevents others from overwriting your changes to the domain's resource policy. ",
            }),
          ),
          policyDocument: Schema.String.check(
            Schema.isPattern(/[\P{C}\s]+/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 7168, {
              expected: 'a string of at most 7168 characters',
            }),
          ).annotate({
            description:
              ' A valid displayable JSON Aspen policy string to be set as the access control resource policy on the provided domain. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutDomainPermissionsPolicyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(/\S+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1011, {
              expected: 'a string of at most 1011 characters',
            }),
          ),
          tags: Schema.Array(TagSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(200))
            .annotate({ description: 'The tags you want to modify or add to the resource.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UntagResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(/\S+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1011, {
              expected: 'a string of at most 1011 characters',
            }),
          ),
          tagKeys: Schema.Array(TagKeySchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(200))
            .annotate({
              description: 'The tag key for each tag that you want to remove from the resource.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PackageVersionsUpdateStatusDomainRepositoryFormatPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]{0,48}[a-z0-9]/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          'domain-owner': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
          repository: Schema.String.check(
            Schema.isPattern(/[A-Za-z0-9][A-Za-z0-9._\-]{1,99}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          format: Schema.Literals(['npm', 'pypi', 'maven', 'nuget', 'generic']),
          namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^#\/\s]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          package: Schema.String.check(
            Schema.isPattern(/[^#\/\s]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          versions: Schema.Array(PackageVersionSchema)
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                ' An array of strings that specify the versions of the package with the statuses to update. ',
            }),
          versionRevisions: Schema.optionalKey(
            Schema.Record(Schema.String, PackageVersionRevisionSchema).annotate({
              description:
                ' A map of package versions and package version revisions. The map <code>key</code> is the package version (for example, <code>3.5.2</code>), and the map <code>value</code> is the package version revision. ',
            }),
          ),
          expectedStatus: Schema.optionalKey(
            Schema.Literals([
              'Published',
              'Unfinished',
              'Unlisted',
              'Archived',
              'Disposed',
              'Deleted',
            ]).annotate({
              description:
                " The package version’s expected status before it is updated. If <code>expectedStatus</code> is provided, the package version's status is updated only if its status at the time <code>UpdatePackageVersionsStatus</code> is called matches <code>expectedStatus</code>. ",
            }),
          ),
          targetStatus: Schema.Literals([
            'Published',
            'Unfinished',
            'Unlisted',
            'Archived',
            'Disposed',
            'Deleted',
          ]).annotate({
            description: ' The status you want to change the package version status to. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePackageVersionsStatusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
