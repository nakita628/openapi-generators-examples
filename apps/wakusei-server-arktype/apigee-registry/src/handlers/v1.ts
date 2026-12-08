import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiDeploymentSchema,
  ApiSchema,
  ApiSpecSchema,
  ApiVersionSchema,
  ArtifactSchema,
  ListApiDeploymentRevisionsResponseSchema,
  ListApiDeploymentsResponseSchema,
  ListApiSpecRevisionsResponseSchema,
  ListApiSpecsResponseSchema,
  ListApiVersionsResponseSchema,
  ListApisResponseSchema,
  ListArtifactsResponseSchema,
} from '../components'

export const getV1ProjectsProjectLocationsLocationApis = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis',
    tags: ['Registry'],
    description: 'ListApis returns matching APIs.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
      'filter?': type('string'),
    }),
  )
  .output(ListApisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationApis = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/apis',
    tags: ['Registry'],
    description: 'CreateApi creates a specified API.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      'apiId?': type('string'),
      'name?': type('string').describe('Resource name.'),
      'displayName?': type('string').describe('Human-meaningful name.'),
      'description?': type('string').describe('A detailed description.'),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp.'),
      'updateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Last update timestamp.'),
      'availability?': type('string').describe(
        'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
      ),
      'recommendedVersion?': type('string').describe(
        'The recommended version of the API. Format: apis/{api}/versions/{version}',
      ),
      'recommendedDeployment?': type('string').describe(
        'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      ),
    }),
  )
  .output(ApiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApi = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}',
    tags: ['Registry'],
    description: 'GetApi returns a specified API.',
  })
  .input(type({ project: type('string'), location: type('string'), api: type('string') }))
  .output(ApiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectLocationsLocationApisApi = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}',
    tags: ['Registry'],
    description: 'DeleteApi removes a specified API and all of the resources that it\n owns.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsProjectLocationsLocationApisApi = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}',
    tags: ['Registry'],
    description: 'UpdateApi can be used to modify a specified API.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      'updateMask?': type('string'),
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string').describe('Resource name.'),
      'displayName?': type('string').describe('Human-meaningful name.'),
      'description?': type('string').describe('A detailed description.'),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp.'),
      'updateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Last update timestamp.'),
      'availability?': type('string').describe(
        'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
      ),
      'recommendedVersion?': type('string').describe(
        'The recommended version of the API. Format: apis/{api}/versions/{version}',
      ),
      'recommendedDeployment?': type('string').describe(
        'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      ),
    }),
  )
  .output(ApiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiDeployments = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments',
    tags: ['Registry'],
    description: 'ListApiDeployments returns matching deployments.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
      'filter?': type('string'),
    }),
  )
  .output(ListApiDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationApisApiDeployments = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments',
    tags: ['Registry'],
    description: 'CreateApiDeployment creates a specified deployment.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      'apiDeploymentId?': type('string'),
      'name?': type('string').describe('Resource name.'),
      'displayName?': type('string').describe('Human-meaningful name.'),
      'description?': type('string').describe('A detailed description.'),
      'revisionId?': type('string').describe(
        'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
      ),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp; when the deployment resource was created.'),
      'revisionCreateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Output only. Revision creation timestamp; when the represented revision was created.',
      ),
      'revisionUpdateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Output only. Last update timestamp: when the represented revision was last modified.',
      ),
      'apiSpecRevision?': type('string').describe(
        'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
      ),
      'endpointUri?': type('string').describe(
        'The address where the deployment is serving. Changes to this value will update the revision.',
      ),
      'externalChannelUri?': type('string').describe(
        'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
      ),
      'intendedAudience?': type('string').describe(
        'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
      ),
      'accessGuidance?': type('string').describe(
        'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      ),
    }),
  )
  .output(ApiDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    tags: ['Registry'],
    description: 'GetApiDeployment returns a specified deployment.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      deployment: type('string'),
    }),
  )
  .output(ApiDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    tags: ['Registry'],
    description:
      'DeleteApiDeployment removes a specified deployment, all revisions, and all\n child resources (e.g. artifacts).',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      deployment: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
    tags: ['Registry'],
    description: 'UpdateApiDeployment can be used to modify a specified deployment.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      deployment: type('string'),
      'updateMask?': type('string'),
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string').describe('Resource name.'),
      'displayName?': type('string').describe('Human-meaningful name.'),
      'description?': type('string').describe('A detailed description.'),
      'revisionId?': type('string').describe(
        'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
      ),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp; when the deployment resource was created.'),
      'revisionCreateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Output only. Revision creation timestamp; when the represented revision was created.',
      ),
      'revisionUpdateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Output only. Last update timestamp: when the represented revision was last modified.',
      ),
      'apiSpecRevision?': type('string').describe(
        'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
      ),
      'endpointUri?': type('string').describe(
        'The address where the deployment is serving. Changes to this value will update the revision.',
      ),
      'externalChannelUri?': type('string').describe(
        'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
      ),
      'intendedAudience?': type('string').describe(
        'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
      ),
      'accessGuidance?': type('string').describe(
        'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      ),
    }),
  )
  .output(ApiDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevision = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}:deleteRevision',
    tags: ['Registry'],
    description: 'DeleteApiDeploymentRevision deletes a revision of a deployment.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      deployment: type('string'),
    }),
  )
  .output(ApiDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisions = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}:listRevisions',
    tags: ['Registry'],
    description:
      'ListApiDeploymentRevisions lists all revisions of a deployment.\n Revisions are returned in descending order of revision creation time.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      deployment: type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
    }),
  )
  .output(ListApiDeploymentRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollback = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}:rollback',
    tags: ['Registry'],
    description:
      'RollbackApiDeployment sets the current revision to a specified prior\n revision. Note that this creates a new revision with a new revision ID.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      deployment: type('string'),
      name: type('string').describe('Required. The deployment being rolled back.'),
      revisionId: type('string').describe(
        'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
      ),
    }),
  )
  .output(ApiDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevision = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}:tagRevision',
    tags: ['Registry'],
    description: 'TagApiDeploymentRevision adds a tag to a specified revision of a\n deployment.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      deployment: type('string'),
      name: type('string').describe(
        'Required. The name of the deployment to be tagged, including the revision ID.',
      ),
      tag: type('string').describe(
        'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
      ),
    }),
  )
  .output(ApiDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiVersions = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions',
    tags: ['Registry'],
    description: 'ListApiVersions returns matching versions.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
      'filter?': type('string'),
    }),
  )
  .output(ListApiVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationApisApiVersions = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions',
    tags: ['Registry'],
    description: 'CreateApiVersion creates a specified version.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      'apiVersionId?': type('string'),
      'name?': type('string').describe('Resource name.'),
      'displayName?': type('string').describe('Human-meaningful name.'),
      'description?': type('string').describe('A detailed description.'),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp.'),
      'updateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Last update timestamp.'),
      'state?': type('string').describe(
        'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      ),
    }),
  )
  .output(ApiVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersion = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    tags: ['Registry'],
    description: 'GetApiVersion returns a specified version.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
    }),
  )
  .output(ApiVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersion = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    tags: ['Registry'],
    description:
      'DeleteApiVersion removes a specified version and all of the resources that\n it owns.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsProjectLocationsLocationApisApiVersionsVersion = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
    tags: ['Registry'],
    description: 'UpdateApiVersion can be used to modify a specified version.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      'updateMask?': type('string'),
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string').describe('Resource name.'),
      'displayName?': type('string').describe('Human-meaningful name.'),
      'description?': type('string').describe('A detailed description.'),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp.'),
      'updateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Last update timestamp.'),
      'state?': type('string').describe(
        'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      ),
    }),
  )
  .output(ApiVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs',
    tags: ['Registry'],
    description: 'ListApiSpecs returns matching specs.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
      'filter?': type('string'),
    }),
  )
  .output(ListApiSpecsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs',
    tags: ['Registry'],
    description: 'CreateApiSpec creates a specified spec.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      'apiSpecId?': type('string'),
      'name?': type('string').describe('Resource name.'),
      'filename?': type('string').describe(
        'A possibly-hierarchical name used to refer to the spec from other specs.',
      ),
      'description?': type('string').describe('A detailed description.'),
      'revisionId?': type('string').describe(
        'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
      ),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp; when the spec resource was created.'),
      'revisionCreateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Output only. Revision creation timestamp; when the represented revision was created.',
      ),
      'revisionUpdateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Output only. Last update timestamp: when the represented revision was last modified.',
      ),
      'mimeType?': type('string').describe(
        'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      ),
      'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
      ),
      'hash?': type('string').describe(
        "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
      ),
      'sourceUri?': type('string').describe(
        'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
      ),
      'contents?': type('string').describe(
        'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      ),
    }),
  )
  .output(ApiSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    tags: ['Registry'],
    description: 'GetApiSpec returns a specified spec.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      spec: type('string'),
    }),
  )
  .output(ApiSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    tags: ['Registry'],
    description:
      'DeleteApiSpec removes a specified spec, all revisions, and all child\n resources (e.g. artifacts).',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      spec: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
    tags: ['Registry'],
    description: 'UpdateApiSpec can be used to modify a specified spec.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      spec: type('string'),
      'updateMask?': type('string'),
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string').describe('Resource name.'),
      'filename?': type('string').describe(
        'A possibly-hierarchical name used to refer to the spec from other specs.',
      ),
      'description?': type('string').describe('A detailed description.'),
      'revisionId?': type('string').describe(
        'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
      ),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp; when the spec resource was created.'),
      'revisionCreateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Output only. Revision creation timestamp; when the represented revision was created.',
      ),
      'revisionUpdateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Output only. Last update timestamp: when the represented revision was last modified.',
      ),
      'mimeType?': type('string').describe(
        'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      ),
      'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
      ),
      'hash?': type('string').describe(
        "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
      ),
      'sourceUri?': type('string').describe(
        'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
      ),
      'contents?': type('string').describe(
        'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
      ),
    }),
  )
  .output(ApiSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevision =
  os
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:deleteRevision',
      tags: ['Registry'],
      description: 'DeleteApiSpecRevision deletes a revision of a spec.',
    })
    .input(
      type({
        project: type('string'),
        location: type('string'),
        api: type('string'),
        version: type('string'),
        spec: type('string'),
      }),
    )
    .output(ApiSpecSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContents = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:getContents',
    tags: ['Registry'],
    description:
      'GetApiSpecContents returns the contents of a specified spec.\n If specs are stored with GZip compression, the default behavior\n is to return the spec uncompressed (the mime_type response field\n indicates the exact format returned).',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      spec: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisions = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:listRevisions',
    tags: ['Registry'],
    description:
      'ListApiSpecRevisions lists all revisions of a spec.\n Revisions are returned in descending order of revision creation time.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      spec: type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
    }),
  )
  .output(ListApiSpecRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollback = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:rollback',
    tags: ['Registry'],
    description:
      'RollbackApiSpec sets the current revision to a specified prior revision.\n Note that this creates a new revision with a new revision ID.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      spec: type('string'),
      name: type('string').describe('Required. The spec being rolled back.'),
      revisionId: type('string').describe(
        'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
      ),
    }),
  )
  .output(ApiSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevision = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:tagRevision',
    tags: ['Registry'],
    description: 'TagApiSpecRevision adds a tag to a specified revision of a spec.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      api: type('string'),
      version: type('string'),
      spec: type('string'),
      name: type('string').describe(
        'Required. The name of the spec to be tagged, including the revision ID.',
      ),
      tag: type('string').describe(
        'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
      ),
    }),
  )
  .output(ApiSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationArtifacts = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/artifacts',
    tags: ['Registry'],
    description: 'ListArtifacts returns matching artifacts.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
      'filter?': type('string'),
    }),
  )
  .output(ListArtifactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectLocationsLocationArtifacts = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/locations/{location}/artifacts',
    tags: ['Registry'],
    description: 'CreateArtifact creates a specified artifact.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      'artifactId?': type('string'),
      'name?': type('string').describe('Resource name.'),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp.'),
      'updateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Last update timestamp.'),
      'mimeType?': type('string').describe(
        'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      ),
      'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
      ),
      'hash?': type('string').describe(
        "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
      ),
      'contents?': type('string').describe(
        'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
      ),
    }),
  )
  .output(ArtifactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationArtifactsArtifact = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
    tags: ['Registry'],
    description: 'GetArtifact returns a specified artifact.',
  })
  .input(type({ project: type('string'), location: type('string'), artifact: type('string') }))
  .output(ArtifactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsProjectLocationsLocationArtifactsArtifact = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
    tags: ['Registry'],
    description: 'ReplaceArtifact can be used to replace a specified artifact.',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      artifact: type('string'),
      'name?': type('string').describe('Resource name.'),
      'createTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Creation timestamp.'),
      'updateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Output only. Last update timestamp.'),
      'mimeType?': type('string').describe(
        'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
      ),
      'sizeBytes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
      ),
      'hash?': type('string').describe(
        "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
      ),
      'contents?': type('string').describe(
        'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
      ),
    }),
  )
  .output(ArtifactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectLocationsLocationArtifactsArtifact = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
    tags: ['Registry'],
    description: 'DeleteArtifact removes a specified artifact.',
  })
  .input(type({ project: type('string'), location: type('string'), artifact: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContents = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}:getContents',
    tags: ['Registry'],
    description:
      'GetArtifactContents returns the contents of a specified artifact.\n If artifacts are stored with GZip compression, the default behavior\n is to return the artifact uncompressed (the mime_type response field\n indicates the exact format returned).',
  })
  .input(type({ project: type('string'), location: type('string'), artifact: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
