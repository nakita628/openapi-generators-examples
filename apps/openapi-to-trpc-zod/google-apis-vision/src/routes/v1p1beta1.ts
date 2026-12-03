import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema,
  GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema,
  GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema,
  GoogleCloudVisionV1p1beta1OutputConfigSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const v1p1beta1Router = t.router({
  postV1p1beta1FilesAnnotate: t.procedure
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
          })
          .exactOptional(),
        requests: z
          .array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema)
          .meta({
            description:
              'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1FilesAsyncBatchAnnotate: t.procedure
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
          })
          .exactOptional(),
        requests: z
          .array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema)
          .meta({
            description: 'Required. Individual async file annotation requests for this batch.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ImagesAnnotate: t.procedure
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
          })
          .exactOptional(),
        requests: z
          .array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema)
          .meta({ description: 'Required. Individual image annotation requests for this batch.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ImagesAsyncBatchAnnotate: t.procedure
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          })
          .exactOptional(),
        outputConfig: GoogleCloudVisionV1p1beta1OutputConfigSchema.meta({
          description: 'Required. The desired output location and metadata (e.g. format).',
        }).exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
          })
          .exactOptional(),
        requests: z
          .array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema)
          .meta({ description: 'Required. Individual image annotation requests for this batch.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ParentFilesAnnotate: t.procedure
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          })
          .exactOptional(),
        requests: z
          .array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema)
          .meta({
            description:
              'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ParentFilesAsyncBatchAnnotate: t.procedure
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          })
          .exactOptional(),
        requests: z
          .array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema)
          .meta({
            description: 'Required. Individual async file annotation requests for this batch.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ParentImagesAnnotate: t.procedure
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          })
          .exactOptional(),
        requests: z
          .array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema)
          .meta({ description: 'Required. Individual image annotation requests for this batch.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ParentImagesAsyncBatchAnnotate: t.procedure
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
          })
          .exactOptional(),
        outputConfig: GoogleCloudVisionV1p1beta1OutputConfigSchema.meta({
          description: 'Required. The desired output location and metadata (e.g. format).',
        }).exactOptional(),
        requests: z
          .array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema)
          .meta({ description: 'Required. Individual image annotation requests for this batch.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
