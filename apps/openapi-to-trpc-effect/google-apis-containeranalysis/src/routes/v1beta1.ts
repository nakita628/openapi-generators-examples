import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthoritySchema,
  BasisSchema,
  BatchCreateNotesResponseSchema,
  BatchCreateOccurrencesResponseSchema,
  BuildSchema,
  DeployableSchema,
  DetailsSchema,
  DiscoverySchema,
  DocumentNoteSchema,
  DocumentOccurrenceSchema,
  EmptySchema,
  EnvelopeSchema,
  FileNoteSchema,
  FileOccurrenceSchema,
  GetPolicyOptionsSchema,
  GrafeasV1beta1BuildDetailsSchema,
  GrafeasV1beta1DeploymentDetailsSchema,
  GrafeasV1beta1DiscoveryDetailsSchema,
  GrafeasV1beta1ImageDetailsSchema,
  GrafeasV1beta1IntotoDetailsSchema,
  GrafeasV1beta1PackageDetailsSchema,
  GrafeasV1beta1VulnerabilityDetailsSchema,
  InTotoSchema,
  ListNoteOccurrencesResponseSchema,
  ListNotesResponseSchema,
  ListOccurrencesResponseSchema,
  NoteSchema,
  OccurrenceSchema,
  PackageInfoNoteSchema,
  PackageInfoOccurrenceSchema,
  PackageSchema,
  PolicySchema,
  RelatedUrlSchema,
  RelationshipNoteSchema,
  RelationshipOccurrenceSchema,
  ResourceSchema,
  SBOMReferenceNoteSchema,
  SBOMReferenceOccurrenceSchema,
  TestIamPermissionsResponseSchema,
  VulnerabilityAssessmentNoteSchema,
  VulnerabilityOccurrencesSummarySchema,
  VulnerabilitySchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OccurrenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          attestation: Schema.optionalKey(
            DetailsSchema.annotate({ description: 'Describes an attestation of an artifact.' }),
          ),
          build: Schema.optionalKey(
            GrafeasV1beta1BuildDetailsSchema.annotate({
              description: 'Describes a verifiable build.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time this occurrence was created.',
            }),
          ),
          deployment: Schema.optionalKey(
            GrafeasV1beta1DeploymentDetailsSchema.annotate({
              description: 'Describes the deployment of an artifact on a runtime.',
            }),
          ),
          derivedImage: Schema.optionalKey(
            GrafeasV1beta1ImageDetailsSchema.annotate({
              description:
                'Describes how this resource derives from the basis in the associated note.',
            }),
          ),
          discovered: Schema.optionalKey(
            GrafeasV1beta1DiscoveryDetailsSchema.annotate({
              description: 'Describes when a resource was discovered.',
            }),
          ),
          envelope: Schema.optionalKey(
            EnvelopeSchema.annotate({ description: 'https://github.com/secure-systems-lab/dsse' }),
          ),
          installation: Schema.optionalKey(
            GrafeasV1beta1PackageDetailsSchema.annotate({
              description: 'Describes the installation of a package on the linked resource.',
            }),
          ),
          intoto: Schema.optionalKey(
            GrafeasV1beta1IntotoDetailsSchema.annotate({
              description: 'Describes a specific in-toto link.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.Literals([
              'NOTE_KIND_UNSPECIFIED',
              'VULNERABILITY',
              'BUILD',
              'IMAGE',
              'PACKAGE',
              'DEPLOYMENT',
              'DISCOVERY',
              'ATTESTATION',
              'INTOTO',
              'SBOM',
              'SPDX_PACKAGE',
              'SPDX_FILE',
              'SPDX_RELATIONSHIP',
              'VULNERABILITY_ASSESSMENT',
              'SBOM_REFERENCE',
            ]).annotate({
              description:
                'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
            }),
          ),
          noteName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
            }),
          ),
          remediation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of actions that can be taken to remedy the note.',
            }),
          ),
          resource: Schema.optionalKey(
            ResourceSchema.annotate({
              description: 'Required. Immutable. The resource for which the occurrence applies.',
            }),
          ),
          sbom: Schema.optionalKey(
            DocumentOccurrenceSchema.annotate({
              description: 'Describes a specific software bill of materials document.',
            }),
          ),
          sbomReference: Schema.optionalKey(
            SBOMReferenceOccurrenceSchema.annotate({
              description: 'Describes a specific SBOM reference occurrences.',
            }),
          ),
          spdxFile: Schema.optionalKey(
            FileOccurrenceSchema.annotate({ description: 'Describes a specific SPDX File.' }),
          ),
          spdxPackage: Schema.optionalKey(
            PackageInfoOccurrenceSchema.annotate({
              description: 'Describes a specific SPDX Package.',
            }),
          ),
          spdxRelationship: Schema.optionalKey(
            RelationshipOccurrenceSchema.annotate({
              description: 'Describes a specific SPDX Relationship.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time this occurrence was last updated.',
            }),
          ),
          vulnerability: Schema.optionalKey(
            GrafeasV1beta1VulnerabilityDetailsSchema.annotate({
              description: 'Describes a security vulnerability.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OccurrenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOccurrences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNoteOccurrencesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          noteId: Schema.optionalKey(Schema.String),
          attestationAuthority: Schema.optionalKey(
            AuthoritySchema.annotate({ description: 'A note describing an attestation role.' }),
          ),
          baseImage: Schema.optionalKey(
            BasisSchema.annotate({ description: 'A note describing a base image.' }),
          ),
          build: Schema.optionalKey(
            BuildSchema.annotate({
              description: 'A note describing build provenance for a verifiable build.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time this note was created. This field can be used as a filter in list requests.',
            }),
          ),
          deployable: Schema.optionalKey(
            DeployableSchema.annotate({
              description: 'A note describing something that can be deployed.',
            }),
          ),
          discovery: Schema.optionalKey(
            DiscoverySchema.annotate({
              description: 'A note describing the initial analysis of a resource.',
            }),
          ),
          expirationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Time of expiration for this note. Empty if note does not expire.',
            }),
          ),
          intoto: Schema.optionalKey(
            InTotoSchema.annotate({ description: 'A note describing an in-toto link.' }),
          ),
          kind: Schema.optionalKey(
            Schema.Literals([
              'NOTE_KIND_UNSPECIFIED',
              'VULNERABILITY',
              'BUILD',
              'IMAGE',
              'PACKAGE',
              'DEPLOYMENT',
              'DISCOVERY',
              'ATTESTATION',
              'INTOTO',
              'SBOM',
              'SPDX_PACKAGE',
              'SPDX_FILE',
              'SPDX_RELATIONSHIP',
              'VULNERABILITY_ASSESSMENT',
              'SBOM_REFERENCE',
            ]).annotate({
              description:
                'Output only. The type of analysis. This field can be used as a filter in list requests.',
            }),
          ),
          longDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'A detailed description of this note.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
            }),
          ),
          package: Schema.optionalKey(
            PackageSchema.annotate({
              description: 'A note describing a package hosted by various package managers.',
            }),
          ),
          relatedNoteNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Other notes related to this note.',
            }),
          ),
          relatedUrl: Schema.optionalKey(
            Schema.Array(RelatedUrlSchema).annotate({
              description: 'URLs associated with this note.',
            }),
          ),
          sbom: Schema.optionalKey(
            DocumentNoteSchema.annotate({
              description: 'A note describing a software bill of materials.',
            }),
          ),
          sbomReference: Schema.optionalKey(
            SBOMReferenceNoteSchema.annotate({
              description: 'A note describing an SBOM reference.',
            }),
          ),
          shortDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'A one sentence description of this note.' }),
          ),
          spdxFile: Schema.optionalKey(
            FileNoteSchema.annotate({ description: 'A note describing an SPDX File.' }),
          ),
          spdxPackage: Schema.optionalKey(
            PackageInfoNoteSchema.annotate({ description: 'A note describing an SPDX Package.' }),
          ),
          spdxRelationship: Schema.optionalKey(
            RelationshipNoteSchema.annotate({ description: 'A note describing an SPDX File.' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
            }),
          ),
          vulnerability: Schema.optionalKey(
            VulnerabilitySchema.annotate({
              description: 'A note describing a package vulnerability.',
            }),
          ),
          vulnerabilityAssessment: Schema.optionalKey(
            VulnerabilityAssessmentNoteSchema.annotate({
              description: 'A note describing a vulnerability assessment.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNotesBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          notes: Schema.optionalKey(
            Schema.Record(Schema.String, NoteSchema).annotate({
              description:
                'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCreateNotesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOccurrences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOccurrencesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentOccurrences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          attestation: Schema.optionalKey(
            DetailsSchema.annotate({ description: 'Describes an attestation of an artifact.' }),
          ),
          build: Schema.optionalKey(
            GrafeasV1beta1BuildDetailsSchema.annotate({
              description: 'Describes a verifiable build.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time this occurrence was created.',
            }),
          ),
          deployment: Schema.optionalKey(
            GrafeasV1beta1DeploymentDetailsSchema.annotate({
              description: 'Describes the deployment of an artifact on a runtime.',
            }),
          ),
          derivedImage: Schema.optionalKey(
            GrafeasV1beta1ImageDetailsSchema.annotate({
              description:
                'Describes how this resource derives from the basis in the associated note.',
            }),
          ),
          discovered: Schema.optionalKey(
            GrafeasV1beta1DiscoveryDetailsSchema.annotate({
              description: 'Describes when a resource was discovered.',
            }),
          ),
          envelope: Schema.optionalKey(
            EnvelopeSchema.annotate({ description: 'https://github.com/secure-systems-lab/dsse' }),
          ),
          installation: Schema.optionalKey(
            GrafeasV1beta1PackageDetailsSchema.annotate({
              description: 'Describes the installation of a package on the linked resource.',
            }),
          ),
          intoto: Schema.optionalKey(
            GrafeasV1beta1IntotoDetailsSchema.annotate({
              description: 'Describes a specific in-toto link.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.Literals([
              'NOTE_KIND_UNSPECIFIED',
              'VULNERABILITY',
              'BUILD',
              'IMAGE',
              'PACKAGE',
              'DEPLOYMENT',
              'DISCOVERY',
              'ATTESTATION',
              'INTOTO',
              'SBOM',
              'SPDX_PACKAGE',
              'SPDX_FILE',
              'SPDX_RELATIONSHIP',
              'VULNERABILITY_ASSESSMENT',
              'SBOM_REFERENCE',
            ]).annotate({
              description:
                'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
            }),
          ),
          noteName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
            }),
          ),
          remediation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of actions that can be taken to remedy the note.',
            }),
          ),
          resource: Schema.optionalKey(
            ResourceSchema.annotate({
              description: 'Required. Immutable. The resource for which the occurrence applies.',
            }),
          ),
          sbom: Schema.optionalKey(
            DocumentOccurrenceSchema.annotate({
              description: 'Describes a specific software bill of materials document.',
            }),
          ),
          sbomReference: Schema.optionalKey(
            SBOMReferenceOccurrenceSchema.annotate({
              description: 'Describes a specific SBOM reference occurrences.',
            }),
          ),
          spdxFile: Schema.optionalKey(
            FileOccurrenceSchema.annotate({ description: 'Describes a specific SPDX File.' }),
          ),
          spdxPackage: Schema.optionalKey(
            PackageInfoOccurrenceSchema.annotate({
              description: 'Describes a specific SPDX Package.',
            }),
          ),
          spdxRelationship: Schema.optionalKey(
            RelationshipOccurrenceSchema.annotate({
              description: 'Describes a specific SPDX Relationship.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time this occurrence was last updated.',
            }),
          ),
          vulnerability: Schema.optionalKey(
            GrafeasV1beta1VulnerabilityDetailsSchema.annotate({
              description: 'Describes a security vulnerability.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OccurrenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentOccurrencesBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          occurrences: Schema.optionalKey(
            Schema.Array(OccurrenceSchema).annotate({
              description: 'Required. The occurrences to create. Max allowed length is 1000.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCreateOccurrencesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOccurrencesVulnerabilitySummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VulnerabilityOccurrencesSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          options: Schema.optionalKey(
            GetPolicyOptionsSchema.annotate({
              description:
                'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          policy: Schema.optionalKey(
            PolicySchema.annotate({
              description:
                'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
