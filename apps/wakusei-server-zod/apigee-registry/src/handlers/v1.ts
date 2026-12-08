import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      project: z.string(),
      location: z.string(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      filter: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      apiId: z.string().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
      description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
        .exactOptional(),
      updateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
        .exactOptional(),
      availability: z
        .string()
        .meta({
          description:
            'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
        })
        .exactOptional(),
      recommendedVersion: z
        .string()
        .meta({
          description: 'The recommended version of the API. Format: apis/{api}/versions/{version}',
        })
        .exactOptional(),
      recommendedDeployment: z
        .string()
        .meta({
          description:
            'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        })
        .exactOptional(),
      annotations: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), location: z.string(), api: z.string() }))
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      force: z.stringbool().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      updateMask: z.string().exactOptional(),
      allowMissing: z.stringbool().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
      description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
        .exactOptional(),
      updateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
        .exactOptional(),
      availability: z
        .string()
        .meta({
          description:
            'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
        })
        .exactOptional(),
      recommendedVersion: z
        .string()
        .meta({
          description: 'The recommended version of the API. Format: apis/{api}/versions/{version}',
        })
        .exactOptional(),
      recommendedDeployment: z
        .string()
        .meta({
          description:
            'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        })
        .exactOptional(),
      annotations: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      filter: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      apiDeploymentId: z.string().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
      description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
      revisionId: z
        .string()
        .meta({
          description:
            'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
          readOnly: true,
        })
        .exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Output only. Creation timestamp; when the deployment resource was created.',
          readOnly: true,
        })
        .exactOptional(),
      revisionCreateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Output only. Revision creation timestamp; when the represented revision was created.',
          readOnly: true,
        })
        .exactOptional(),
      revisionUpdateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Output only. Last update timestamp: when the represented revision was last modified.',
          readOnly: true,
        })
        .exactOptional(),
      apiSpecRevision: z
        .string()
        .meta({
          description:
            'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
        })
        .exactOptional(),
      endpointUri: z
        .string()
        .meta({
          description:
            'The address where the deployment is serving. Changes to this value will update the revision.',
        })
        .exactOptional(),
      externalChannelUri: z
        .string()
        .meta({
          description:
            'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
        })
        .exactOptional(),
      intendedAudience: z
        .string()
        .meta({
          description:
            'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
        })
        .exactOptional(),
      accessGuidance: z
        .string()
        .meta({
          description:
            'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
        })
        .exactOptional(),
      annotations: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
      force: z.stringbool().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
      updateMask: z.string().exactOptional(),
      allowMissing: z.stringbool().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
      description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
      revisionId: z
        .string()
        .meta({
          description:
            'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
          readOnly: true,
        })
        .exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Output only. Creation timestamp; when the deployment resource was created.',
          readOnly: true,
        })
        .exactOptional(),
      revisionCreateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Output only. Revision creation timestamp; when the represented revision was created.',
          readOnly: true,
        })
        .exactOptional(),
      revisionUpdateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Output only. Last update timestamp: when the represented revision was last modified.',
          readOnly: true,
        })
        .exactOptional(),
      apiSpecRevision: z
        .string()
        .meta({
          description:
            'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
        })
        .exactOptional(),
      endpointUri: z
        .string()
        .meta({
          description:
            'The address where the deployment is serving. Changes to this value will update the revision.',
        })
        .exactOptional(),
      externalChannelUri: z
        .string()
        .meta({
          description:
            'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
        })
        .exactOptional(),
      intendedAudience: z
        .string()
        .meta({
          description:
            'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
        })
        .exactOptional(),
      accessGuidance: z
        .string()
        .meta({
          description:
            'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
        })
        .exactOptional(),
      annotations: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
      name: z.string().meta({ description: 'Required. The deployment being rolled back.' }),
      revisionId: z
        .string()
        .meta({
          description:
            'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
        }),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      deployment: z.string(),
      name: z
        .string()
        .meta({
          description:
            'Required. The name of the deployment to be tagged, including the revision ID.',
        }),
      tag: z
        .string()
        .meta({
          description:
            'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
        }),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      filter: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      apiVersionId: z.string().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
      description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
        .exactOptional(),
      updateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
        .exactOptional(),
      state: z
        .string()
        .meta({
          description:
            'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        })
        .exactOptional(),
      annotations: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        })
        .exactOptional(),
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
    z.object({ project: z.string(), location: z.string(), api: z.string(), version: z.string() }),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      force: z.stringbool().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      updateMask: z.string().exactOptional(),
      allowMissing: z.stringbool().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      displayName: z.string().meta({ description: 'Human-meaningful name.' }).exactOptional(),
      description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
        .exactOptional(),
      updateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
        .exactOptional(),
      state: z
        .string()
        .meta({
          description:
            'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        })
        .exactOptional(),
      annotations: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      filter: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      apiSpecId: z.string().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      filename: z
        .string()
        .meta({
          description: 'A possibly-hierarchical name used to refer to the spec from other specs.',
        })
        .exactOptional(),
      description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
      revisionId: z
        .string()
        .meta({
          description:
            'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
          readOnly: true,
        })
        .exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Output only. Creation timestamp; when the spec resource was created.',
          readOnly: true,
        })
        .exactOptional(),
      revisionCreateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Output only. Revision creation timestamp; when the represented revision was created.',
          readOnly: true,
        })
        .exactOptional(),
      revisionUpdateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Output only. Last update timestamp: when the represented revision was last modified.',
          readOnly: true,
        })
        .exactOptional(),
      mimeType: z
        .string()
        .meta({
          description:
            'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        })
        .exactOptional(),
      sizeBytes: z
        .int32()
        .meta({
          description:
            'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
          readOnly: true,
        })
        .exactOptional(),
      hash: z
        .string()
        .meta({
          description:
            "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
          readOnly: true,
        })
        .exactOptional(),
      sourceUri: z
        .string()
        .meta({
          description:
            'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
        })
        .exactOptional(),
      contents: z
        .string()
        .meta({
          description:
            'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
          writeOnly: true,
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        })
        .exactOptional(),
      annotations: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
      force: z.stringbool().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
      updateMask: z.string().exactOptional(),
      allowMissing: z.stringbool().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      filename: z
        .string()
        .meta({
          description: 'A possibly-hierarchical name used to refer to the spec from other specs.',
        })
        .exactOptional(),
      description: z.string().meta({ description: 'A detailed description.' }).exactOptional(),
      revisionId: z
        .string()
        .meta({
          description:
            'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
          readOnly: true,
        })
        .exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Output only. Creation timestamp; when the spec resource was created.',
          readOnly: true,
        })
        .exactOptional(),
      revisionCreateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Output only. Revision creation timestamp; when the represented revision was created.',
          readOnly: true,
        })
        .exactOptional(),
      revisionUpdateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Output only. Last update timestamp: when the represented revision was last modified.',
          readOnly: true,
        })
        .exactOptional(),
      mimeType: z
        .string()
        .meta({
          description:
            'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        })
        .exactOptional(),
      sizeBytes: z
        .int32()
        .meta({
          description:
            'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
          readOnly: true,
        })
        .exactOptional(),
      hash: z
        .string()
        .meta({
          description:
            "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
          readOnly: true,
        })
        .exactOptional(),
      sourceUri: z
        .string()
        .meta({
          description:
            'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
        })
        .exactOptional(),
      contents: z
        .string()
        .meta({
          description:
            'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
          writeOnly: true,
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
        })
        .exactOptional(),
      annotations: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
        })
        .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
      name: z.string().meta({ description: 'Required. The spec being rolled back.' }),
      revisionId: z
        .string()
        .meta({
          description:
            'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
        }),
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
    z.object({
      project: z.string(),
      location: z.string(),
      api: z.string(),
      version: z.string(),
      spec: z.string(),
      name: z
        .string()
        .meta({
          description: 'Required. The name of the spec to be tagged, including the revision ID.',
        }),
      tag: z
        .string()
        .meta({
          description:
            'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
        }),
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
    z.object({
      project: z.string(),
      location: z.string(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      filter: z.string().exactOptional(),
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
    z.object({
      project: z.string(),
      location: z.string(),
      artifactId: z.string().exactOptional(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
        .exactOptional(),
      updateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
        .exactOptional(),
      mimeType: z
        .string()
        .meta({
          description:
            'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        })
        .exactOptional(),
      sizeBytes: z
        .int32()
        .meta({
          description:
            'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
          readOnly: true,
        })
        .exactOptional(),
      hash: z
        .string()
        .meta({
          description:
            "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
          readOnly: true,
        })
        .exactOptional(),
      contents: z
        .string()
        .meta({
          description:
            'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
          writeOnly: true,
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), location: z.string(), artifact: z.string() }))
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
    z.object({
      project: z.string(),
      location: z.string(),
      artifact: z.string(),
      name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
      createTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
        .exactOptional(),
      updateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
        .exactOptional(),
      mimeType: z
        .string()
        .meta({
          description:
            'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
        })
        .exactOptional(),
      sizeBytes: z
        .int32()
        .meta({
          description:
            'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
          readOnly: true,
        })
        .exactOptional(),
      hash: z
        .string()
        .meta({
          description:
            "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
          readOnly: true,
        })
        .exactOptional(),
      contents: z
        .string()
        .meta({
          description:
            'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
          writeOnly: true,
        })
        .exactOptional(),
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
  .input(z.object({ project: z.string(), location: z.string(), artifact: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContents = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}:getContents',
    tags: ['Registry'],
    description:
      'GetArtifactContents returns the contents of a specified artifact.\n If artifacts are stored with GZip compression, the default behavior\n is to return the artifact uncompressed (the mime_type response field\n indicates the exact format returned).',
  })
  .input(z.object({ project: z.string(), location: z.string(), artifact: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
