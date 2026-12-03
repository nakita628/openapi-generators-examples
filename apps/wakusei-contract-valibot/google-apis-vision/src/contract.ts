import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema,
  GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema,
  GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema,
  GoogleCloudVisionV1p1beta1OutputConfigSchema,
  OperationSchema,
} from './components'

export const contract = {
  postV1p1beta1FilesAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p1beta1/files:annotate',
      tags: ['files'],
      description:
        'Service that performs image detection and annotation for a batch of files. Now only "application/pdf", "image/tiff" and "image/gif" are supported. This service will extract at most 5 (customers can specify which 5 in AnnotateFileRequest.pages) frames (gif) or pages (pdf or tiff) from each file provided and perform detection and annotation for each image extracted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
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
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema),
  postV1p1beta1FilesAsyncBatchAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p1beta1/files:asyncBatchAnnotate',
      tags: ['files'],
      description:
        'Run asynchronous image detection and annotation for a list of generic files, such as PDF files, which may contain multiple pages and multiple images per page. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `OperationMetadata` (metadata). `Operation.response` contains `AsyncBatchAnnotateFilesResponse` (results).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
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
    .output(OperationSchema),
  postV1p1beta1ImagesAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p1beta1/images:annotate',
      tags: ['images'],
      description: 'Run image detection and annotation for a batch of images.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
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
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema),
  postV1p1beta1ImagesAsyncBatchAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p1beta1/images:asyncBatchAnnotate',
      tags: ['images'],
      description:
        'Run asynchronous image detection and annotation for a list of images. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `OperationMetadata` (metadata). `Operation.response` contains `AsyncBatchAnnotateImagesResponse` (results). This service will write image annotation outputs to json files in customer GCS bucket, each json file containing BatchAnnotateImagesResponse proto.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        outputConfig: v.optional(GoogleCloudVisionV1p1beta1OutputConfigSchema),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Target project and location to make a call. Format: `projects/{project-id}/locations/{location-id}`. If no parent is specified, a region will be chosen automatically. Supported location-ids: `us`: USA country only, `asia`: East asia areas, like Japan, Taiwan, `eu`: The European Union. Example: `projects/project-A/locations/eu`.',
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
    .output(OperationSchema),
  postV1p1beta1ParentFilesAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p1beta1/{parent}/files:annotate',
      tags: ['projects'],
      description:
        'Service that performs image detection and annotation for a batch of files. Now only "application/pdf", "image/tiff" and "image/gif" are supported. This service will extract at most 5 (customers can specify which 5 in AnnotateFileRequest.pages) frames (gif) or pages (pdf or tiff) from each file provided and perform detection and annotation for each image extracted.',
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
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema),
  postV1p1beta1ParentFilesAsyncBatchAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p1beta1/{parent}/files:asyncBatchAnnotate',
      tags: ['projects'],
      description:
        'Run asynchronous image detection and annotation for a list of generic files, such as PDF files, which may contain multiple pages and multiple images per page. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `OperationMetadata` (metadata). `Operation.response` contains `AsyncBatchAnnotateFilesResponse` (results).',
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
    .output(OperationSchema),
  postV1p1beta1ParentImagesAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p1beta1/{parent}/images:annotate',
      tags: ['projects'],
      description: 'Run image detection and annotation for a batch of images.',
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
    .output(GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema),
  postV1p1beta1ParentImagesAsyncBatchAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p1beta1/{parent}/images:asyncBatchAnnotate',
      tags: ['projects'],
      description:
        'Run asynchronous image detection and annotation for a list of images. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `OperationMetadata` (metadata). `Operation.response` contains `AsyncBatchAnnotateImagesResponse` (results). This service will write image annotation outputs to json files in customer GCS bucket, each json file containing BatchAnnotateImagesResponse proto.',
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
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter.',
            ),
          ),
        ),
        outputConfig: v.optional(GoogleCloudVisionV1p1beta1OutputConfigSchema),
        requests: v.optional(
          v.pipe(
            v.array(GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema),
            v.description('Required. Individual image annotation requests for this batch.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
}
