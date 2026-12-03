import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OccurrenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        attestation: DetailsSchema.meta({
          description: 'Describes an attestation of an artifact.',
        }).exactOptional(),
        build: GrafeasV1beta1BuildDetailsSchema.meta({
          description: 'Describes a verifiable build.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time this occurrence was created.' })
          .exactOptional(),
        deployment: GrafeasV1beta1DeploymentDetailsSchema.meta({
          description: 'Describes the deployment of an artifact on a runtime.',
        }).exactOptional(),
        derivedImage: GrafeasV1beta1ImageDetailsSchema.meta({
          description: 'Describes how this resource derives from the basis in the associated note.',
        }).exactOptional(),
        discovered: GrafeasV1beta1DiscoveryDetailsSchema.meta({
          description: 'Describes when a resource was discovered.',
        }).exactOptional(),
        envelope: EnvelopeSchema.meta({
          description: 'https://github.com/secure-systems-lab/dsse',
        }).exactOptional(),
        installation: GrafeasV1beta1PackageDetailsSchema.meta({
          description: 'Describes the installation of a package on the linked resource.',
        }).exactOptional(),
        intoto: GrafeasV1beta1IntotoDetailsSchema.meta({
          description: 'Describes a specific in-toto link.',
        }).exactOptional(),
        kind: z
          .enum([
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
          ])
          .meta({
            description:
              'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        noteName: z
          .string()
          .meta({
            description:
              'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        remediation: z
          .string()
          .meta({ description: 'A description of actions that can be taken to remedy the note.' })
          .exactOptional(),
        resource: ResourceSchema.meta({
          description: 'Required. Immutable. The resource for which the occurrence applies.',
        }).exactOptional(),
        sbom: DocumentOccurrenceSchema.meta({
          description: 'Describes a specific software bill of materials document.',
        }).exactOptional(),
        sbomReference: SBOMReferenceOccurrenceSchema.meta({
          description: 'Describes a specific SBOM reference occurrences.',
        }).exactOptional(),
        spdxFile: FileOccurrenceSchema.meta({
          description: 'Describes a specific SPDX File.',
        }).exactOptional(),
        spdxPackage: PackageInfoOccurrenceSchema.meta({
          description: 'Describes a specific SPDX Package.',
        }).exactOptional(),
        spdxRelationship: RelationshipOccurrenceSchema.meta({
          description: 'Describes a specific SPDX Relationship.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time this occurrence was last updated.' })
          .exactOptional(),
        vulnerability: GrafeasV1beta1VulnerabilityDetailsSchema.meta({
          description: 'Describes a security vulnerability.',
        }).exactOptional(),
      }),
    )
    .output(OccurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameNotes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOccurrences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNoteOccurrencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentNotes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNotes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        noteId: z.string().exactOptional(),
        attestationAuthority: AuthoritySchema.meta({
          description: 'A note describing an attestation role.',
        }).exactOptional(),
        baseImage: BasisSchema.meta({
          description: 'A note describing a base image.',
        }).exactOptional(),
        build: BuildSchema.meta({
          description: 'A note describing build provenance for a verifiable build.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time this note was created. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        deployable: DeployableSchema.meta({
          description: 'A note describing something that can be deployed.',
        }).exactOptional(),
        discovery: DiscoverySchema.meta({
          description: 'A note describing the initial analysis of a resource.',
        }).exactOptional(),
        expirationTime: z
          .string()
          .meta({ description: 'Time of expiration for this note. Empty if note does not expire.' })
          .exactOptional(),
        intoto: InTotoSchema.meta({
          description: 'A note describing an in-toto link.',
        }).exactOptional(),
        kind: z
          .enum([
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
          ])
          .meta({
            description:
              'Output only. The type of analysis. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        longDescription: z
          .string()
          .meta({ description: 'A detailed description of this note.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
          })
          .exactOptional(),
        package: PackageSchema.meta({
          description: 'A note describing a package hosted by various package managers.',
        }).exactOptional(),
        relatedNoteNames: z
          .array(z.string())
          .meta({ description: 'Other notes related to this note.' })
          .exactOptional(),
        relatedUrl: z
          .array(RelatedUrlSchema)
          .meta({ description: 'URLs associated with this note.' })
          .exactOptional(),
        sbom: DocumentNoteSchema.meta({
          description: 'A note describing a software bill of materials.',
        }).exactOptional(),
        sbomReference: SBOMReferenceNoteSchema.meta({
          description: 'A note describing an SBOM reference.',
        }).exactOptional(),
        shortDescription: z
          .string()
          .meta({ description: 'A one sentence description of this note.' })
          .exactOptional(),
        spdxFile: FileNoteSchema.meta({
          description: 'A note describing an SPDX File.',
        }).exactOptional(),
        spdxPackage: PackageInfoNoteSchema.meta({
          description: 'A note describing an SPDX Package.',
        }).exactOptional(),
        spdxRelationship: RelationshipNoteSchema.meta({
          description: 'A note describing an SPDX File.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        vulnerability: VulnerabilitySchema.meta({
          description: 'A note describing a package vulnerability.',
        }).exactOptional(),
        vulnerabilityAssessment: VulnerabilityAssessmentNoteSchema.meta({
          description: 'A note describing a vulnerability assessment.',
        }).exactOptional(),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNotesBatchCreate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        notes: z
          .record(z.string(), NoteSchema)
          .meta({
            description:
              'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
          })
          .exactOptional(),
      }),
    )
    .output(BatchCreateNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOccurrences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOccurrencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentOccurrences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        attestation: DetailsSchema.meta({
          description: 'Describes an attestation of an artifact.',
        }).exactOptional(),
        build: GrafeasV1beta1BuildDetailsSchema.meta({
          description: 'Describes a verifiable build.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time this occurrence was created.' })
          .exactOptional(),
        deployment: GrafeasV1beta1DeploymentDetailsSchema.meta({
          description: 'Describes the deployment of an artifact on a runtime.',
        }).exactOptional(),
        derivedImage: GrafeasV1beta1ImageDetailsSchema.meta({
          description: 'Describes how this resource derives from the basis in the associated note.',
        }).exactOptional(),
        discovered: GrafeasV1beta1DiscoveryDetailsSchema.meta({
          description: 'Describes when a resource was discovered.',
        }).exactOptional(),
        envelope: EnvelopeSchema.meta({
          description: 'https://github.com/secure-systems-lab/dsse',
        }).exactOptional(),
        installation: GrafeasV1beta1PackageDetailsSchema.meta({
          description: 'Describes the installation of a package on the linked resource.',
        }).exactOptional(),
        intoto: GrafeasV1beta1IntotoDetailsSchema.meta({
          description: 'Describes a specific in-toto link.',
        }).exactOptional(),
        kind: z
          .enum([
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
          ])
          .meta({
            description:
              'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
          })
          .exactOptional(),
        noteName: z
          .string()
          .meta({
            description:
              'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        remediation: z
          .string()
          .meta({ description: 'A description of actions that can be taken to remedy the note.' })
          .exactOptional(),
        resource: ResourceSchema.meta({
          description: 'Required. Immutable. The resource for which the occurrence applies.',
        }).exactOptional(),
        sbom: DocumentOccurrenceSchema.meta({
          description: 'Describes a specific software bill of materials document.',
        }).exactOptional(),
        sbomReference: SBOMReferenceOccurrenceSchema.meta({
          description: 'Describes a specific SBOM reference occurrences.',
        }).exactOptional(),
        spdxFile: FileOccurrenceSchema.meta({
          description: 'Describes a specific SPDX File.',
        }).exactOptional(),
        spdxPackage: PackageInfoOccurrenceSchema.meta({
          description: 'Describes a specific SPDX Package.',
        }).exactOptional(),
        spdxRelationship: RelationshipOccurrenceSchema.meta({
          description: 'Describes a specific SPDX Relationship.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time this occurrence was last updated.' })
          .exactOptional(),
        vulnerability: GrafeasV1beta1VulnerabilityDetailsSchema.meta({
          description: 'Describes a security vulnerability.',
        }).exactOptional(),
      }),
    )
    .output(OccurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentOccurrencesBatchCreate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        occurrences: z
          .array(OccurrenceSchema)
          .meta({ description: 'Required. The occurrences to create. Max allowed length is 1000.' })
          .exactOptional(),
      }),
    )
    .output(BatchCreateOccurrencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOccurrencesVulnerabilitySummary: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(VulnerabilityOccurrencesSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        options: GetPolicyOptionsSchema.meta({
          description:
            'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        policy: PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
