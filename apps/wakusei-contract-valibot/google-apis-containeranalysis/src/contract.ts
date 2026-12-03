import { oc } from '@orpc/contract'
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        attestation: v.optional(DetailsSchema),
        build: v.optional(GrafeasV1beta1BuildDetailsSchema),
        createTime: v.optional(
          v.pipe(v.string(), v.description('Output only. The time this occurrence was created.')),
        ),
        deployment: v.optional(GrafeasV1beta1DeploymentDetailsSchema),
        derivedImage: v.optional(GrafeasV1beta1ImageDetailsSchema),
        discovered: v.optional(GrafeasV1beta1DiscoveryDetailsSchema),
        envelope: v.optional(EnvelopeSchema),
        installation: v.optional(GrafeasV1beta1PackageDetailsSchema),
        intoto: v.optional(GrafeasV1beta1IntotoDetailsSchema),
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
        resource: v.optional(ResourceSchema),
        sbom: v.optional(DocumentOccurrenceSchema),
        sbomReference: v.optional(SBOMReferenceOccurrenceSchema),
        spdxFile: v.optional(FileOccurrenceSchema),
        spdxPackage: v.optional(PackageInfoOccurrenceSchema),
        spdxRelationship: v.optional(RelationshipOccurrenceSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this occurrence was last updated.'),
          ),
        ),
        vulnerability: v.optional(GrafeasV1beta1VulnerabilityDetailsSchema),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        noteId: v.optional(v.string()),
        attestationAuthority: v.optional(AuthoritySchema),
        baseImage: v.optional(BasisSchema),
        build: v.optional(BuildSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this note was created. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        deployable: v.optional(DeployableSchema),
        discovery: v.optional(DiscoverySchema),
        expirationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Time of expiration for this note. Empty if note does not expire.'),
          ),
        ),
        intoto: v.optional(InTotoSchema),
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
        package: v.optional(PackageSchema),
        relatedNoteNames: v.optional(
          v.pipe(v.array(v.string()), v.description('Other notes related to this note.')),
        ),
        relatedUrl: v.optional(
          v.pipe(v.array(RelatedUrlSchema), v.description('URLs associated with this note.')),
        ),
        sbom: v.optional(DocumentNoteSchema),
        sbomReference: v.optional(SBOMReferenceNoteSchema),
        shortDescription: v.optional(
          v.pipe(v.string(), v.description('A one sentence description of this note.')),
        ),
        spdxFile: v.optional(FileNoteSchema),
        spdxPackage: v.optional(PackageInfoNoteSchema),
        spdxRelationship: v.optional(RelationshipNoteSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
            ),
          ),
        ),
        vulnerability: v.optional(VulnerabilitySchema),
        vulnerabilityAssessment: v.optional(VulnerabilityAssessmentNoteSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        attestation: v.optional(DetailsSchema),
        build: v.optional(GrafeasV1beta1BuildDetailsSchema),
        createTime: v.optional(
          v.pipe(v.string(), v.description('Output only. The time this occurrence was created.')),
        ),
        deployment: v.optional(GrafeasV1beta1DeploymentDetailsSchema),
        derivedImage: v.optional(GrafeasV1beta1ImageDetailsSchema),
        discovered: v.optional(GrafeasV1beta1DiscoveryDetailsSchema),
        envelope: v.optional(EnvelopeSchema),
        installation: v.optional(GrafeasV1beta1PackageDetailsSchema),
        intoto: v.optional(GrafeasV1beta1IntotoDetailsSchema),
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
        resource: v.optional(ResourceSchema),
        sbom: v.optional(DocumentOccurrenceSchema),
        sbomReference: v.optional(SBOMReferenceOccurrenceSchema),
        spdxFile: v.optional(FileOccurrenceSchema),
        spdxPackage: v.optional(PackageInfoOccurrenceSchema),
        spdxRelationship: v.optional(RelationshipOccurrenceSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time this occurrence was last updated.'),
          ),
        ),
        vulnerability: v.optional(GrafeasV1beta1VulnerabilityDetailsSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        occurrences: v.optional(
          v.pipe(
            v.array(OccurrenceSchema),
            v.description('Required. The occurrences to create. Max allowed length is 1000.'),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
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
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        options: v.optional(GetPolicyOptionsSchema),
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
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        policy: v.optional(PolicySchema),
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
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
    .output(TestIamPermissionsResponseSchema),
}
