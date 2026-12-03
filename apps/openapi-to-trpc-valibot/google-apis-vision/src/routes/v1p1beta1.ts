import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          labels: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
          parent: v.pipe(
            v.string(),
            v.description(
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
            ),
          ),
          requests: v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema),
            v.description(
              'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1FilesAsyncBatchAnnotate: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          labels: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
          parent: v.pipe(
            v.string(),
            v.description(
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
            ),
          ),
          requests: v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema),
            v.description('Required. Individual async file annotation requests for this batch.'),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ImagesAnnotate: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          labels: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
          parent: v.pipe(
            v.string(),
            v.description(
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
            ),
          ),
          requests: v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema),
            v.description('Required. Individual image annotation requests for this batch.'),
          ),
        }),
      ),
    )
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ImagesAsyncBatchAnnotate: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          labels: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
          outputConfig: v.pipe(
            GoogleCloudVisionV1p1beta1OutputConfigSchema,
            v.description('Required. The desired output location and metadata (e.g. format).'),
          ),
          parent: v.pipe(
            v.string(),
            v.description(
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
            ),
          ),
          requests: v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema),
            v.description('Required. Individual image annotation requests for this batch.'),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ParentFilesAnnotate: t.procedure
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        requests: v.optional(
          v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema),
            v.description(
              'Required. The list of file annotation requests. Right now we support only one AnnotateFileRequest in BatchAnnotateFilesRequest.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ParentFilesAsyncBatchAnnotate: t.procedure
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        requests: v.optional(
          v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema),
            v.description('Required. Individual async file annotation requests for this batch.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ParentImagesAnnotate: t.procedure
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        requests: v.optional(
          v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema),
            v.description('Required. Individual image annotation requests for this batch.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1p1beta1ParentImagesAsyncBatchAnnotate: t.procedure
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        outputConfig: v.optional(
          v.pipe(
            GoogleCloudVisionV1p1beta1OutputConfigSchema,
            v.description('Required. The desired output location and metadata (e.g. format).'),
          ),
        ),
        requests: v.optional(
          v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema),
            v.description('Required. Individual image annotation requests for this batch.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
