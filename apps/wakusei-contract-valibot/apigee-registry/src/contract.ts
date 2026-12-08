import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV1ProjectsProjectLocationsLocationApis: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis',
      tags: ['Registry'],
      description: 'ListApis returns matching APIs.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListApisResponseSchema),
  postV1ProjectsProjectLocationsLocationApis: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/apis',
      tags: ['Registry'],
      description: 'CreateApi creates a specified API.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        apiId: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        displayName: v.optional(v.pipe(v.string(), v.description('Human-meaningful name.'))),
        description: v.optional(v.pipe(v.string(), v.description('A detailed description.'))),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        availability: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
            ),
          ),
        ),
        recommendedVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The recommended version of the API. Format: apis/{api}/versions/{version}',
            ),
          ),
        ),
        recommendedDeployment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            ),
          ),
        ),
      }),
    )
    .output(ApiSchema),
  getV1ProjectsProjectLocationsLocationApisApi: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}',
      tags: ['Registry'],
      description: 'GetApi returns a specified API.',
    })
    .input(v.object({ project: v.string(), location: v.string(), api: v.string() }))
    .output(ApiSchema),
  deleteV1ProjectsProjectLocationsLocationApisApi: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}',
      tags: ['Registry'],
      description: 'DeleteApi removes a specified API and all of the resources that it\n owns.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
  patchV1ProjectsProjectLocationsLocationApisApi: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}',
      tags: ['Registry'],
      description: 'UpdateApi can be used to modify a specified API.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        displayName: v.optional(v.pipe(v.string(), v.description('Human-meaningful name.'))),
        description: v.optional(v.pipe(v.string(), v.description('A detailed description.'))),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        availability: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-definable description of the availability of this service. Format: free-form, but we expect single words that describe availability, e.g. "NONE", "TESTING", "PREVIEW", "GENERAL", "DEPRECATED", "SHUTDOWN".',
            ),
          ),
        ),
        recommendedVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The recommended version of the API. Format: apis/{api}/versions/{version}',
            ),
          ),
        ),
        recommendedDeployment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The recommended deployment of the API. Format: apis/{api}/deployments/{deployment}',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            ),
          ),
        ),
      }),
    )
    .output(ApiSchema),
  getV1ProjectsProjectLocationsLocationApisApiDeployments: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments',
      tags: ['Registry'],
      description: 'ListApiDeployments returns matching deployments.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListApiDeploymentsResponseSchema),
  postV1ProjectsProjectLocationsLocationApisApiDeployments: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments',
      tags: ['Registry'],
      description: 'CreateApiDeployment creates a specified deployment.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        apiDeploymentId: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        displayName: v.optional(v.pipe(v.string(), v.description('Human-meaningful name.'))),
        description: v.optional(v.pipe(v.string(), v.description('A detailed description.'))),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Creation timestamp; when the deployment resource was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionCreateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Revision creation timestamp; when the represented revision was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionUpdateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Last update timestamp: when the represented revision was last modified.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        apiSpecRevision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
            ),
          ),
        ),
        endpointUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The address where the deployment is serving. Changes to this value will update the revision.',
            ),
          ),
        ),
        externalChannelUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
            ),
          ),
        ),
        intendedAudience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
            ),
          ),
        ),
        accessGuidance: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            ),
          ),
        ),
      }),
    )
    .output(ApiDeploymentSchema),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
      tags: ['Registry'],
      description: 'GetApiDeployment returns a specified deployment.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
      }),
    )
    .output(ApiDeploymentSchema),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
      tags: ['Registry'],
      description:
        'DeleteApiDeployment removes a specified deployment, all revisions, and all\n child resources (e.g. artifacts).',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
  patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}',
      tags: ['Registry'],
      description: 'UpdateApiDeployment can be used to modify a specified deployment.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        displayName: v.optional(v.pipe(v.string(), v.description('Human-meaningful name.'))),
        description: v.optional(v.pipe(v.string(), v.description('A detailed description.'))),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The revision ID of the deployment. A new revision is committed whenever the deployment contents are changed. The format is an 8-character hexadecimal string.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Creation timestamp; when the deployment resource was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionCreateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Revision creation timestamp; when the represented revision was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionUpdateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Last update timestamp: when the represented revision was last modified.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        apiSpecRevision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full resource name (including revision id) of the spec of the API being served by the deployment. Changes to this value will update the revision. Format: apis/{api}/deployments/{deployment}',
            ),
          ),
        ),
        endpointUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The address where the deployment is serving. Changes to this value will update the revision.',
            ),
          ),
        ),
        externalChannelUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The address of the external channel of the API (e.g. the Developer Portal). Changes to this value will not affect the revision.',
            ),
          ),
        ),
        intendedAudience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text briefly identifying the intended audience of the API. Changes to this value will not affect the revision.',
            ),
          ),
        ),
        accessGuidance: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text briefly describing how to access the endpoint. Changes to this value will not affect the revision.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "registry.googleapis.com/" and cannot be changed.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            ),
          ),
        ),
      }),
    )
    .output(ApiDeploymentSchema),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevision: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}:deleteRevision',
      tags: ['Registry'],
      description: 'DeleteApiDeploymentRevision deletes a revision of a deployment.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
      }),
    )
    .output(ApiDeploymentSchema),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisions: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}:listRevisions',
      tags: ['Registry'],
      description:
        'ListApiDeploymentRevisions lists all revisions of a deployment.\n Revisions are returned in descending order of revision creation time.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListApiDeploymentRevisionsResponseSchema),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollback: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}:rollback',
      tags: ['Registry'],
      description:
        'RollbackApiDeployment sets the current revision to a specified prior\n revision. Note that this creates a new revision with a new revision ID.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
        name: v.pipe(v.string(), v.description('Required. The deployment being rolled back.')),
        revisionId: v.pipe(
          v.string(),
          v.description(
            'Required. The revision ID to roll back to. It must be a revision of the same deployment.   Example: c7cfa2a8',
          ),
        ),
      }),
    )
    .output(ApiDeploymentSchema),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevision: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/deployments/{deployment}:tagRevision',
      tags: ['Registry'],
      description: 'TagApiDeploymentRevision adds a tag to a specified revision of a\n deployment.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. The name of the deployment to be tagged, including the revision ID.',
          ),
        ),
        tag: v.pipe(
          v.string(),
          v.description(
            'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
          ),
        ),
      }),
    )
    .output(ApiDeploymentSchema),
  getV1ProjectsProjectLocationsLocationApisApiVersions: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions',
      tags: ['Registry'],
      description: 'ListApiVersions returns matching versions.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListApiVersionsResponseSchema),
  postV1ProjectsProjectLocationsLocationApisApiVersions: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions',
      tags: ['Registry'],
      description: 'CreateApiVersion creates a specified version.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        apiVersionId: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        displayName: v.optional(v.pipe(v.string(), v.description('Human-meaningful name.'))),
        description: v.optional(v.pipe(v.string(), v.description('A detailed description.'))),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            ),
          ),
        ),
      }),
    )
    .output(ApiVersionSchema),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersion: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
      tags: ['Registry'],
      description: 'GetApiVersion returns a specified version.',
    })
    .input(
      v.object({ project: v.string(), location: v.string(), api: v.string(), version: v.string() }),
    )
    .output(ApiVersionSchema),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersion: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
      tags: ['Registry'],
      description:
        'DeleteApiVersion removes a specified version and all of the resources that\n it owns.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersion: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}',
      tags: ['Registry'],
      description: 'UpdateApiVersion can be used to modify a specified version.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        displayName: v.optional(v.pipe(v.string(), v.description('Human-meaningful name.'))),
        description: v.optional(v.pipe(v.string(), v.description('A detailed description.'))),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-definable description of the lifecycle phase of this API version. Format: free-form, but we expect single words that describe API maturity, e.g. "CONCEPT", "DESIGN", "DEVELOPMENT", "STAGING", "PRODUCTION", "DEPRECATED", "RETIRED".',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            ),
          ),
        ),
      }),
    )
    .output(ApiVersionSchema),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs',
      tags: ['Registry'],
      description: 'ListApiSpecs returns matching specs.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListApiSpecsResponseSchema),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs',
      tags: ['Registry'],
      description: 'CreateApiSpec creates a specified spec.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        apiSpecId: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        filename: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A possibly-hierarchical name used to refer to the spec from other specs.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A detailed description.'))),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Creation timestamp; when the spec resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionCreateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Revision creation timestamp; when the represented revision was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionUpdateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Last update timestamp: when the represented revision was last modified.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
            ),
          ),
        ),
        sizeBytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        sourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
            ),
          ),
        ),
        contents: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            ),
          ),
        ),
      }),
    )
    .output(ApiSpecSchema),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
      tags: ['Registry'],
      description: 'GetApiSpec returns a specified spec.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
      }),
    )
    .output(ApiSpecSchema),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
      tags: ['Registry'],
      description:
        'DeleteApiSpec removes a specified spec, all revisions, and all child\n resources (e.g. artifacts).',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}',
      tags: ['Registry'],
      description: 'UpdateApiSpec can be used to modify a specified spec.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        filename: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A possibly-hierarchical name used to refer to the spec from other specs.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A detailed description.'))),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The revision ID of the spec. A new revision is committed whenever the spec contents are changed. The format is an 8-character hexadecimal string.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Creation timestamp; when the spec resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionCreateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Revision creation timestamp; when the represented revision was created.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionUpdateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Output only. Last update timestamp: when the represented revision was last modified.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A style (format) descriptor for this spec that is specified as a Media Type (https://en.wikipedia.org/wiki/Media_type). Possible values include "application/vnd.apigee.proto", "application/vnd.apigee.openapi", and "application/vnd.apigee.graphql", with possible suffixes representing compression types. These hypothetical names are defined in the vendor tree defined in RFC6838 (https://tools.ietf.org/html/rfc6838) and are not final. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
            ),
          ),
        ),
        sizeBytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The size of the spec file in bytes. If the spec is gzipped, this is the size of the uncompressed spec.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. A SHA-256 hash of the spec's contents. If the spec is gzipped, this is the hash of the uncompressed spec.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        sourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The original source URI of the spec (if one exists). This is an external location that can be used for reference purposes but which may not be authoritative since this external resource may change after the spec is retrieved.',
            ),
          ),
        ),
        contents: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The contents of the spec. Provided by API callers when specs are created or updated. To access the contents of a spec, use GetApiSpecContents.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels attach identifying metadata to resources. Identifying metadata can be used to filter list operations. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one resource (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "apigeeregistry.googleapis.com/" and cannot be changed.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Annotations attach non-identifying metadata to resources. Annotation keys and values are less restricted than those of labels, but should be generally used for small values of broad interest. Larger, topic- specific metadata should be stored in Artifacts.',
            ),
          ),
        ),
      }),
    )
    .output(ApiSpecSchema),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevision: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:deleteRevision',
      tags: ['Registry'],
      description: 'DeleteApiSpecRevision deletes a revision of a spec.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
      }),
    )
    .output(ApiSpecSchema),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContents: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:getContents',
      tags: ['Registry'],
      description:
        'GetApiSpecContents returns the contents of a specified spec.\n If specs are stored with GZip compression, the default behavior\n is to return the spec uncompressed (the mime_type response field\n indicates the exact format returned).',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
      }),
    ),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisions: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:listRevisions',
      tags: ['Registry'],
      description:
        'ListApiSpecRevisions lists all revisions of a spec.\n Revisions are returned in descending order of revision creation time.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListApiSpecRevisionsResponseSchema),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollback: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:rollback',
      tags: ['Registry'],
      description:
        'RollbackApiSpec sets the current revision to a specified prior revision.\n Note that this creates a new revision with a new revision ID.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
        name: v.pipe(v.string(), v.description('Required. The spec being rolled back.')),
        revisionId: v.pipe(
          v.string(),
          v.description(
            'Required. The revision ID to roll back to. It must be a revision of the same spec.   Example: c7cfa2a8',
          ),
        ),
      }),
    )
    .output(ApiSpecSchema),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevision: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}:tagRevision',
      tags: ['Registry'],
      description: 'TagApiSpecRevision adds a tag to a specified revision of a spec.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
        name: v.pipe(
          v.string(),
          v.description('Required. The name of the spec to be tagged, including the revision ID.'),
        ),
        tag: v.pipe(
          v.string(),
          v.description(
            'Required. The tag to apply. The tag should be at most 40 characters, and match `[a-z][a-z0-9-]{3,39}`.',
          ),
        ),
      }),
    )
    .output(ApiSpecSchema),
  getV1ProjectsProjectLocationsLocationArtifacts: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/artifacts',
      tags: ['Registry'],
      description: 'ListArtifacts returns matching artifacts.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListArtifactsResponseSchema),
  postV1ProjectsProjectLocationsLocationArtifacts: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/locations/{location}/artifacts',
      tags: ['Registry'],
      description: 'CreateArtifact creates a specified artifact.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        artifactId: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
            ),
          ),
        ),
        sizeBytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        contents: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(ArtifactSchema),
  getV1ProjectsProjectLocationsLocationArtifactsArtifact: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
      tags: ['Registry'],
      description: 'GetArtifact returns a specified artifact.',
    })
    .input(v.object({ project: v.string(), location: v.string(), artifact: v.string() }))
    .output(ArtifactSchema),
  putV1ProjectsProjectLocationsLocationArtifactsArtifact: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
      tags: ['Registry'],
      description: 'ReplaceArtifact can be used to replace a specified artifact.',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        artifact: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Resource name.'))),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Output only. Last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A content type specifier for the artifact. Content type specifiers are Media Types (https://en.wikipedia.org/wiki/Media_type) with a possible "schema" parameter that specifies a schema for the stored information. Content types can specify compression. Currently only GZip compression is supported (indicated with "+gzip").',
            ),
          ),
        ),
        sizeBytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The size of the artifact in bytes. If the artifact is gzipped, this is the size of the uncompressed artifact.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. A SHA-256 hash of the artifact's contents. If the artifact is gzipped, this is the hash of the uncompressed artifact.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        contents: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The contents of the artifact. Provided by API callers when artifacts are created or replaced. To access the contents of an artifact, use GetArtifactContents.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(ArtifactSchema),
  deleteV1ProjectsProjectLocationsLocationArtifactsArtifact: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}',
      tags: ['Registry'],
      description: 'DeleteArtifact removes a specified artifact.',
    })
    .input(v.object({ project: v.string(), location: v.string(), artifact: v.string() })),
  getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContents: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/locations/{location}/artifacts/{artifact}:getContents',
      tags: ['Registry'],
      description:
        'GetArtifactContents returns the contents of a specified artifact.\n If artifacts are stored with GZip compression, the default behavior\n is to return the artifact uncompressed (the mime_type response field\n indicates the exact format returned).',
    })
    .input(v.object({ project: v.string(), location: v.string(), artifact: v.string() })),
}
