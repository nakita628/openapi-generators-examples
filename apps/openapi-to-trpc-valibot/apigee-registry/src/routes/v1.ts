import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ProjectsProjectLocationsLocationApis: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApis: t.procedure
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
    .output(ApiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(v.object({ project: v.string(), location: v.string(), api: v.string() }))
    .output(ApiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        force: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(v.boolean()),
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
    .output(ApiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeployments: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListApiDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeployments: t.procedure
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
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
      }),
    )
    .output(ApiDeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
        force: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(v.boolean()),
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
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevision: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
      }),
    )
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisions: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        deployment: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListApiDeploymentRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollback: t.procedure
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
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevision: t.procedure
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
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersions: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListApiVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersions: t.procedure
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
    .output(ApiVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      v.object({ project: v.string(), location: v.string(), api: v.string(), version: v.string() }),
    )
    .output(ApiVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        force: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(v.boolean()),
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
    .output(ApiVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListApiSpecsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: t.procedure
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
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
      }),
    )
    .output(ApiSpecSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
        force: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
        updateMask: v.optional(v.string()),
        allowMissing: v.optional(v.boolean()),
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
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevision: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
      }),
    )
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContents: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisions: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        api: v.string(),
        version: v.string(),
        spec: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListApiSpecRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollback: t.procedure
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
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevision: t.procedure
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
    .output(ApiSpecSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifacts: t.procedure
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        pageSize: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pageToken: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationArtifacts: t.procedure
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
    .output(ArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(v.object({ project: v.string(), location: v.string(), artifact: v.string() }))
    .output(ArtifactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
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
    .output(ArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(v.object({ project: v.string(), location: v.string(), artifact: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContents: t.procedure
    .input(v.object({ project: v.string(), location: v.string(), artifact: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
