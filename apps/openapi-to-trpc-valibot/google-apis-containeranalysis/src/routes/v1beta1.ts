import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(OccurrenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        attestation: v.optional(
          v.pipe(DetailsSchema, v.description('Describes an attestation of an artifact.')),
        ),
        build: v.optional(
          v.pipe(GrafeasV1beta1BuildDetailsSchema, v.description('Describes a verifiable build.')),
        ),
        createTime: v.optional(
          v.pipe(v.string(), v.description('Output only. The time this occurrence was created.')),
        ),
        deployment: v.optional(
          v.pipe(
            GrafeasV1beta1DeploymentDetailsSchema,
            v.description('Describes the deployment of an artifact on a runtime.'),
          ),
        ),
        derivedImage: v.optional(
          v.pipe(
            GrafeasV1beta1ImageDetailsSchema,
            v.description(
              'Describes how this resource derives from the basis in the associated note.',
            ),
          ),
        ),
        discovered: v.optional(
          v.pipe(
            GrafeasV1beta1DiscoveryDetailsSchema,
            v.description('Describes when a resource was discovered.'),
          ),
        ),
        envelope: v.optional(
          v.pipe(EnvelopeSchema, v.description('https://github.com/secure-systems-lab/dsse')),
        ),
        installation: v.optional(
          v.pipe(
            GrafeasV1beta1PackageDetailsSchema,
            v.description('Describes the installation of a package on the linked resource.'),
          ),
        ),
        intoto: v.optional(
          v.pipe(
            GrafeasV1beta1IntotoDetailsSchema,
            v.description('Describes a specific in-toto link.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        noteName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        remediation: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of actions that can be taken to remedy the note.'),
          ),
        ),
        resource: v.optional(
          v.pipe(
            ResourceSchema,
            v.description('Required. Immutable. The resource for which the occurrence applies.'),
          ),
        ),
        sbom: v.optional(
          v.pipe(
            DocumentOccurrenceSchema,
            v.description('Describes a specific software bill of materials document.'),
          ),
        ),
        sbomReference: v.optional(
          v.pipe(
            SBOMReferenceOccurrenceSchema,
            v.description('Describes a specific SBOM reference occurrences.'),
          ),
        ),
        spdxFile: v.optional(
          v.pipe(FileOccurrenceSchema, v.description('Describes a specific SPDX File.')),
        ),
        spdxPackage: v.optional(
          v.pipe(PackageInfoOccurrenceSchema, v.description('Describes a specific SPDX Package.')),
        ),
        spdxRelationship: v.optional(
          v.pipe(
            RelationshipOccurrenceSchema,
            v.description('Describes a specific SPDX Relationship.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this occurrence was last updated.'),
          ),
        ),
        vulnerability: v.optional(
          v.pipe(
            GrafeasV1beta1VulnerabilityDetailsSchema,
            v.description('Describes a security vulnerability.'),
          ),
        ),
      }),
    )
    .output(OccurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameNotes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOccurrences: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNoteOccurrencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentNotes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNotes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        noteId: v.optional(v.string()),
        attestationAuthority: v.optional(
          v.pipe(AuthoritySchema, v.description('A note describing an attestation role.')),
        ),
        baseImage: v.optional(
          v.pipe(BasisSchema, v.description('A note describing a base image.')),
        ),
        build: v.optional(
          v.pipe(
            BuildSchema,
            v.description('A note describing build provenance for a verifiable build.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this note was created. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        deployable: v.optional(
          v.pipe(
            DeployableSchema,
            v.description('A note describing something that can be deployed.'),
          ),
        ),
        discovery: v.optional(
          v.pipe(
            DiscoverySchema,
            v.description('A note describing the initial analysis of a resource.'),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Time of expiration for this note. Empty if note does not expire.'),
          ),
        ),
        intoto: v.optional(
          v.pipe(InTotoSchema, v.description('A note describing an in-toto link.')),
        ),
        kind: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Output only. The type of analysis. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        longDescription: v.optional(
          v.pipe(v.string(), v.description('A detailed description of this note.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
            ),
          ),
        ),
        package: v.optional(
          v.pipe(
            PackageSchema,
            v.description('A note describing a package hosted by various package managers.'),
          ),
        ),
        relatedNoteNames: v.optional(
          v.pipe(v.array(v.string()), v.description('Other notes related to this note.')),
        ),
        relatedUrl: v.optional(
          v.pipe(v.array(RelatedUrlSchema), v.description('URLs associated with this note.')),
        ),
        sbom: v.optional(
          v.pipe(
            DocumentNoteSchema,
            v.description('A note describing a software bill of materials.'),
          ),
        ),
        sbomReference: v.optional(
          v.pipe(SBOMReferenceNoteSchema, v.description('A note describing an SBOM reference.')),
        ),
        shortDescription: v.optional(
          v.pipe(v.string(), v.description('A one sentence description of this note.')),
        ),
        spdxFile: v.optional(
          v.pipe(FileNoteSchema, v.description('A note describing an SPDX File.')),
        ),
        spdxPackage: v.optional(
          v.pipe(PackageInfoNoteSchema, v.description('A note describing an SPDX Package.')),
        ),
        spdxRelationship: v.optional(
          v.pipe(RelationshipNoteSchema, v.description('A note describing an SPDX File.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        vulnerability: v.optional(
          v.pipe(VulnerabilitySchema, v.description('A note describing a package vulnerability.')),
        ),
        vulnerabilityAssessment: v.optional(
          v.pipe(
            VulnerabilityAssessmentNoteSchema,
            v.description('A note describing a vulnerability assessment.'),
          ),
        ),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNotesBatchCreate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        notes: v.optional(
          v.pipe(
            v.record(v.string(), NoteSchema),
            v.description(
              'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
            ),
          ),
        ),
      }),
    )
    .output(BatchCreateNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOccurrences: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOccurrencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentOccurrences: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        attestation: v.optional(
          v.pipe(DetailsSchema, v.description('Describes an attestation of an artifact.')),
        ),
        build: v.optional(
          v.pipe(GrafeasV1beta1BuildDetailsSchema, v.description('Describes a verifiable build.')),
        ),
        createTime: v.optional(
          v.pipe(v.string(), v.description('Output only. The time this occurrence was created.')),
        ),
        deployment: v.optional(
          v.pipe(
            GrafeasV1beta1DeploymentDetailsSchema,
            v.description('Describes the deployment of an artifact on a runtime.'),
          ),
        ),
        derivedImage: v.optional(
          v.pipe(
            GrafeasV1beta1ImageDetailsSchema,
            v.description(
              'Describes how this resource derives from the basis in the associated note.',
            ),
          ),
        ),
        discovered: v.optional(
          v.pipe(
            GrafeasV1beta1DiscoveryDetailsSchema,
            v.description('Describes when a resource was discovered.'),
          ),
        ),
        envelope: v.optional(
          v.pipe(EnvelopeSchema, v.description('https://github.com/secure-systems-lab/dsse')),
        ),
        installation: v.optional(
          v.pipe(
            GrafeasV1beta1PackageDetailsSchema,
            v.description('Describes the installation of a package on the linked resource.'),
          ),
        ),
        intoto: v.optional(
          v.pipe(
            GrafeasV1beta1IntotoDetailsSchema,
            v.description('Describes a specific in-toto link.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
            ),
          ),
        ),
        noteName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        remediation: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of actions that can be taken to remedy the note.'),
          ),
        ),
        resource: v.optional(
          v.pipe(
            ResourceSchema,
            v.description('Required. Immutable. The resource for which the occurrence applies.'),
          ),
        ),
        sbom: v.optional(
          v.pipe(
            DocumentOccurrenceSchema,
            v.description('Describes a specific software bill of materials document.'),
          ),
        ),
        sbomReference: v.optional(
          v.pipe(
            SBOMReferenceOccurrenceSchema,
            v.description('Describes a specific SBOM reference occurrences.'),
          ),
        ),
        spdxFile: v.optional(
          v.pipe(FileOccurrenceSchema, v.description('Describes a specific SPDX File.')),
        ),
        spdxPackage: v.optional(
          v.pipe(PackageInfoOccurrenceSchema, v.description('Describes a specific SPDX Package.')),
        ),
        spdxRelationship: v.optional(
          v.pipe(
            RelationshipOccurrenceSchema,
            v.description('Describes a specific SPDX Relationship.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this occurrence was last updated.'),
          ),
        ),
        vulnerability: v.optional(
          v.pipe(
            GrafeasV1beta1VulnerabilityDetailsSchema,
            v.description('Describes a security vulnerability.'),
          ),
        ),
      }),
    )
    .output(OccurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentOccurrencesBatchCreate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        occurrences: v.optional(
          v.pipe(
            v.array(OccurrenceSchema),
            v.description('Required. The occurrences to create. Max allowed length is 1000.'),
          ),
        ),
      }),
    )
    .output(BatchCreateOccurrencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOccurrencesVulnerabilitySummary: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
      }),
    )
    .output(VulnerabilityOccurrencesSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        options: v.optional(
          v.pipe(
            GetPolicyOptionsSchema,
            v.description(
              'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
