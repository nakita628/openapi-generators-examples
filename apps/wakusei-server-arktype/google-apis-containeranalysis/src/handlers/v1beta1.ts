import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Gets the specified occurrence.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(OccurrenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      'Deletes the specified occurrence. For example, use this method to delete an occurrence when the occurrence is no longer applicable for the given resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta1Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Updates the specified occurrence.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'attestation?': DetailsSchema,
      'build?': GrafeasV1beta1BuildDetailsSchema,
      'createTime?': type('string').describe('Output only. The time this occurrence was created.'),
      'deployment?': GrafeasV1beta1DeploymentDetailsSchema,
      'derivedImage?': GrafeasV1beta1ImageDetailsSchema,
      'discovered?': GrafeasV1beta1DiscoveryDetailsSchema,
      'envelope?': EnvelopeSchema,
      'installation?': GrafeasV1beta1PackageDetailsSchema,
      'intoto?': GrafeasV1beta1IntotoDetailsSchema,
      'kind?': type(
        "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
      ).describe(
        'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
      ),
      'noteName?': type('string').describe(
        'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
      ),
      'remediation?': type('string').describe(
        'A description of actions that can be taken to remedy the note.',
      ),
      'resource?': ResourceSchema,
      'sbom?': DocumentOccurrenceSchema,
      'sbomReference?': SBOMReferenceOccurrenceSchema,
      'spdxFile?': FileOccurrenceSchema,
      'spdxPackage?': PackageInfoOccurrenceSchema,
      'spdxRelationship?': RelationshipOccurrenceSchema,
      'updateTime?': type('string').describe(
        'Output only. The time this occurrence was last updated.',
      ),
      'vulnerability?': GrafeasV1beta1VulnerabilityDetailsSchema,
    }),
  )
  .output(OccurrenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameNotes = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/notes',
    tags: ['projects'],
    description:
      'Gets the note attached to the specified occurrence. Consumer projects can use this method to get a note that belongs to a provider project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameOccurrences = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/occurrences',
    tags: ['projects'],
    description:
      'Lists occurrences referencing the specified note. Provider projects can use this method to get all occurrences across consumer projects referencing the specified note.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListNoteOccurrencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentNotes = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/notes',
    tags: ['projects'],
    description: 'Lists notes for the specified project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListNotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentNotes = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/notes',
    tags: ['projects'],
    description: 'Creates a new note.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'noteId?': type('string'),
      'attestationAuthority?': AuthoritySchema,
      'baseImage?': BasisSchema,
      'build?': BuildSchema,
      'createTime?': type('string').describe(
        'Output only. The time this note was created. This field can be used as a filter in list requests.',
      ),
      'deployable?': DeployableSchema,
      'discovery?': DiscoverySchema,
      'expirationTime?': type('string').describe(
        'Time of expiration for this note. Empty if note does not expire.',
      ),
      'intoto?': InTotoSchema,
      'kind?': type(
        "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
      ).describe(
        'Output only. The type of analysis. This field can be used as a filter in list requests.',
      ),
      'longDescription?': type('string').describe('A detailed description of this note.'),
      'name?': type('string').describe(
        'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
      ),
      'package?': PackageSchema,
      'relatedNoteNames?': type('string[]').describe('Other notes related to this note.'),
      'relatedUrl?': type(RelatedUrlSchema).array().describe('URLs associated with this note.'),
      'sbom?': DocumentNoteSchema,
      'sbomReference?': SBOMReferenceNoteSchema,
      'shortDescription?': type('string').describe('A one sentence description of this note.'),
      'spdxFile?': FileNoteSchema,
      'spdxPackage?': PackageInfoNoteSchema,
      'spdxRelationship?': RelationshipNoteSchema,
      'updateTime?': type('string').describe(
        'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
      ),
      'vulnerability?': VulnerabilitySchema,
      'vulnerabilityAssessment?': VulnerabilityAssessmentNoteSchema,
    }),
  )
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentNotesBatchCreate = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/notes:batchCreate',
    tags: ['projects'],
    description: 'Creates new notes in batch.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'notes?': type({ '[string]': NoteSchema }).describe(
        'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
      ),
    }),
  )
  .output(BatchCreateNotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentOccurrences = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/occurrences',
    tags: ['projects'],
    description: 'Lists occurrences for the specified project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListOccurrencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentOccurrences = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/occurrences',
    tags: ['projects'],
    description: 'Creates a new occurrence.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'attestation?': DetailsSchema,
      'build?': GrafeasV1beta1BuildDetailsSchema,
      'createTime?': type('string').describe('Output only. The time this occurrence was created.'),
      'deployment?': GrafeasV1beta1DeploymentDetailsSchema,
      'derivedImage?': GrafeasV1beta1ImageDetailsSchema,
      'discovered?': GrafeasV1beta1DiscoveryDetailsSchema,
      'envelope?': EnvelopeSchema,
      'installation?': GrafeasV1beta1PackageDetailsSchema,
      'intoto?': GrafeasV1beta1IntotoDetailsSchema,
      'kind?': type(
        "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
      ).describe(
        'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
      ),
      'name?': type('string').describe(
        'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
      ),
      'noteName?': type('string').describe(
        'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
      ),
      'remediation?': type('string').describe(
        'A description of actions that can be taken to remedy the note.',
      ),
      'resource?': ResourceSchema,
      'sbom?': DocumentOccurrenceSchema,
      'sbomReference?': SBOMReferenceOccurrenceSchema,
      'spdxFile?': FileOccurrenceSchema,
      'spdxPackage?': PackageInfoOccurrenceSchema,
      'spdxRelationship?': RelationshipOccurrenceSchema,
      'updateTime?': type('string').describe(
        'Output only. The time this occurrence was last updated.',
      ),
      'vulnerability?': GrafeasV1beta1VulnerabilityDetailsSchema,
    }),
  )
  .output(OccurrenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentOccurrencesBatchCreate = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/occurrences:batchCreate',
    tags: ['projects'],
    description: 'Creates new occurrences in batch.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'occurrences?': type(OccurrenceSchema)
        .array()
        .describe('Required. The occurrences to create. Max allowed length is 1000.'),
    }),
  )
  .output(BatchCreateOccurrencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentOccurrencesVulnerabilitySummary = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/occurrences:vulnerabilitySummary',
    tags: ['projects'],
    description: 'Gets a summary of the number and severity of occurrences.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
    }),
  )
  .output(VulnerabilityOccurrencesSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceGetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a note or an occurrence resource. Requires `containeranalysis.notes.setIamPolicy` or `containeranalysis.occurrences.setIamPolicy` permission if the resource is a note or occurrence, respectively. The resource takes the format `projects/[PROJECT_ID]/notes/[NOTE_ID]` for notes and `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]` for occurrences.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'options?': GetPolicyOptionsSchema,
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on the specified note or occurrence. Requires `containeranalysis.notes.setIamPolicy` or `containeranalysis.occurrences.setIamPolicy` permission if the resource is a note or an occurrence, respectively. The resource takes the format `projects/[PROJECT_ID]/notes/[NOTE_ID]` for notes and `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]` for occurrences.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'policy?': PolicySchema,
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      'Returns the permissions that a caller has on the specified note or occurrence. Requires list permission on the project (for example, `containeranalysis.notes.list`). The resource takes the format `projects/[PROJECT_ID]/notes/[NOTE_ID]` for notes and `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]` for occurrences.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
