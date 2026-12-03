import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Gets the specified occurrence.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OccurrenceSchema),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description:
        'Deletes the specified occurrence. For example, use this method to delete an occurrence when the occurrence is no longer applicable for the given resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Updates the specified occurrence.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        attestation: DetailsSchema.exactOptional(),
        build: GrafeasV1beta1BuildDetailsSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time this occurrence was created.' })
          .exactOptional(),
        deployment: GrafeasV1beta1DeploymentDetailsSchema.exactOptional(),
        derivedImage: GrafeasV1beta1ImageDetailsSchema.exactOptional(),
        discovered: GrafeasV1beta1DiscoveryDetailsSchema.exactOptional(),
        envelope: EnvelopeSchema.exactOptional(),
        installation: GrafeasV1beta1PackageDetailsSchema.exactOptional(),
        intoto: GrafeasV1beta1IntotoDetailsSchema.exactOptional(),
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
        resource: ResourceSchema.exactOptional(),
        sbom: DocumentOccurrenceSchema.exactOptional(),
        sbomReference: SBOMReferenceOccurrenceSchema.exactOptional(),
        spdxFile: FileOccurrenceSchema.exactOptional(),
        spdxPackage: PackageInfoOccurrenceSchema.exactOptional(),
        spdxRelationship: RelationshipOccurrenceSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time this occurrence was last updated.' })
          .exactOptional(),
        vulnerability: GrafeasV1beta1VulnerabilityDetailsSchema.exactOptional(),
      }),
    )
    .output(OccurrenceSchema),
  getV1beta1NameNotes: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/notes',
      tags: ['projects'],
      description:
        'Gets the note attached to the specified occurrence. Consumer projects can use this method to get a note that belongs to a provider project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(NoteSchema),
  getV1beta1NameOccurrences: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/occurrences',
      tags: ['projects'],
      description:
        'Lists occurrences referencing the specified note. Provider projects can use this method to get all occurrences across consumer projects referencing the specified note.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNoteOccurrencesResponseSchema),
  getV1beta1ParentNotes: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/notes',
      tags: ['projects'],
      description: 'Lists notes for the specified project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNotesResponseSchema),
  postV1beta1ParentNotes: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/notes',
      tags: ['projects'],
      description: 'Creates a new note.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        noteId: z.string().exactOptional(),
        attestationAuthority: AuthoritySchema.exactOptional(),
        baseImage: BasisSchema.exactOptional(),
        build: BuildSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time this note was created. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        deployable: DeployableSchema.exactOptional(),
        discovery: DiscoverySchema.exactOptional(),
        expirationTime: z
          .string()
          .meta({ description: 'Time of expiration for this note. Empty if note does not expire.' })
          .exactOptional(),
        intoto: InTotoSchema.exactOptional(),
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
        package: PackageSchema.exactOptional(),
        relatedNoteNames: z
          .array(z.string())
          .meta({ description: 'Other notes related to this note.' })
          .exactOptional(),
        relatedUrl: z
          .array(RelatedUrlSchema)
          .meta({ description: 'URLs associated with this note.' })
          .exactOptional(),
        sbom: DocumentNoteSchema.exactOptional(),
        sbomReference: SBOMReferenceNoteSchema.exactOptional(),
        shortDescription: z
          .string()
          .meta({ description: 'A one sentence description of this note.' })
          .exactOptional(),
        spdxFile: FileNoteSchema.exactOptional(),
        spdxPackage: PackageInfoNoteSchema.exactOptional(),
        spdxRelationship: RelationshipNoteSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
          })
          .exactOptional(),
        vulnerability: VulnerabilitySchema.exactOptional(),
        vulnerabilityAssessment: VulnerabilityAssessmentNoteSchema.exactOptional(),
      }),
    )
    .output(NoteSchema),
  postV1beta1ParentNotesBatchCreate: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/notes:batchCreate',
      tags: ['projects'],
      description: 'Creates new notes in batch.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        notes: z
          .record(z.string(), NoteSchema)
          .meta({
            description:
              'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
          })
          .exactOptional(),
      }),
    )
    .output(BatchCreateNotesResponseSchema),
  getV1beta1ParentOccurrences: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/occurrences',
      tags: ['projects'],
      description: 'Lists occurrences for the specified project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOccurrencesResponseSchema),
  postV1beta1ParentOccurrences: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/occurrences',
      tags: ['projects'],
      description: 'Creates a new occurrence.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        attestation: DetailsSchema.exactOptional(),
        build: GrafeasV1beta1BuildDetailsSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time this occurrence was created.' })
          .exactOptional(),
        deployment: GrafeasV1beta1DeploymentDetailsSchema.exactOptional(),
        derivedImage: GrafeasV1beta1ImageDetailsSchema.exactOptional(),
        discovered: GrafeasV1beta1DiscoveryDetailsSchema.exactOptional(),
        envelope: EnvelopeSchema.exactOptional(),
        installation: GrafeasV1beta1PackageDetailsSchema.exactOptional(),
        intoto: GrafeasV1beta1IntotoDetailsSchema.exactOptional(),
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
        resource: ResourceSchema.exactOptional(),
        sbom: DocumentOccurrenceSchema.exactOptional(),
        sbomReference: SBOMReferenceOccurrenceSchema.exactOptional(),
        spdxFile: FileOccurrenceSchema.exactOptional(),
        spdxPackage: PackageInfoOccurrenceSchema.exactOptional(),
        spdxRelationship: RelationshipOccurrenceSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time this occurrence was last updated.' })
          .exactOptional(),
        vulnerability: GrafeasV1beta1VulnerabilityDetailsSchema.exactOptional(),
      }),
    )
    .output(OccurrenceSchema),
  postV1beta1ParentOccurrencesBatchCreate: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/occurrences:batchCreate',
      tags: ['projects'],
      description: 'Creates new occurrences in batch.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        occurrences: z
          .array(OccurrenceSchema)
          .meta({ description: 'Required. The occurrences to create. Max allowed length is 1000.' })
          .exactOptional(),
      }),
    )
    .output(BatchCreateOccurrencesResponseSchema),
  getV1beta1ParentOccurrencesVulnerabilitySummary: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/occurrences:vulnerabilitySummary',
      tags: ['projects'],
      description: 'Gets a summary of the number and severity of occurrences.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(VulnerabilityOccurrencesSummarySchema),
  postV1beta1ResourceGetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a note or an occurrence resource. Requires `containeranalysis.notes.setIamPolicy` or `containeranalysis.occurrences.setIamPolicy` permission if the resource is a note or occurrence, respectively. The resource takes the format `projects/[PROJECT_ID]/notes/[NOTE_ID]` for notes and `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]` for occurrences.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        options: GetPolicyOptionsSchema.exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1beta1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified note or occurrence. Requires `containeranalysis.notes.setIamPolicy` or `containeranalysis.occurrences.setIamPolicy` permission if the resource is a note or an occurrence, respectively. The resource takes the format `projects/[PROJECT_ID]/notes/[NOTE_ID]` for notes and `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]` for occurrences.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        policy: PolicySchema.exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1beta1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns the permissions that a caller has on the specified note or occurrence. Requires list permission on the project (for example, `containeranalysis.notes.list`). The resource takes the format `projects/[PROJECT_ID]/notes/[NOTE_ID]` for notes and `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]` for occurrences.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
