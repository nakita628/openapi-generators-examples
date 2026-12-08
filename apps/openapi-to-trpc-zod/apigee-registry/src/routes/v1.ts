import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ProjectsProjectLocationsLocationApis: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(ListApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApis: t.procedure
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
            description:
              'The recommended version of the API. Format: apis/{api}/versions/{version}',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(z.object({ project: z.string(), location: z.string(), api: z.string() }))
    .output(ApiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        force: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApi: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        updateMask: z.string().exactOptional(),
        allowMissing: z.boolean().exactOptional(),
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
            description:
              'The recommended version of the API. Format: apis/{api}/versions/{version}',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeployments: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(ListApiDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeployments: t.procedure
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
            description:
              'Output only. Creation timestamp; when the deployment resource was created.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    )
    .output(ApiDeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
        force: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiDeploymentsDeployment: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
        updateMask: z.string().exactOptional(),
        allowMissing: z.boolean().exactOptional(),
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
            description:
              'Output only. Creation timestamp; when the deployment resource was created.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentDeleteRevision: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    )
    .output(ApiDeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentListRevisions: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListApiDeploymentRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentRollback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiDeploymentsDeploymentTagRevision: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersions: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(ListApiVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      z.object({ project: z.string(), location: z.string(), api: z.string(), version: z.string() }),
    )
    .output(ApiVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        force: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersion: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        updateMask: z.string().exactOptional(),
        allowMissing: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(ListApiSpecsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
        force: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpec: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
        updateMask: z.string().exactOptional(),
        allowMissing: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecDeleteRevision: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecGetContents: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecListRevisions: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListApiSpecRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecRollback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationApisApiVersionsVersionSpecsSpecTagRevision: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifacts: t.procedure
    .input(
      z.object({
        project: z.string(),
        location: z.string(),
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(ListArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectLocationsLocationArtifacts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(z.object({ project: z.string(), location: z.string(), artifact: z.string() }))
    .output(ArtifactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectLocationsLocationArtifactsArtifact: t.procedure
    .input(z.object({ project: z.string(), location: z.string(), artifact: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectLocationsLocationArtifactsArtifactGetContents: t.procedure
    .input(z.object({ project: z.string(), location: z.string(), artifact: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
