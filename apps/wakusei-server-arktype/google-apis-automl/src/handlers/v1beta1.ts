import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchPredictInputConfigSchema,
  BatchPredictOutputConfigSchema,
  ColumnSpecSchema,
  CorrelatedColumnSchema,
  DataStatsSchema,
  DataTypeSchema,
  DatasetSchema,
  EmptySchema,
  ExamplePayloadSchema,
  ExportEvaluatedExamplesOutputConfigSchema,
  ImageClassificationDatasetMetadataSchema,
  ImageClassificationModelDeploymentMetadataSchema,
  ImageClassificationModelMetadataSchema,
  ImageObjectDetectionDatasetMetadataSchema,
  ImageObjectDetectionModelDeploymentMetadataSchema,
  ImageObjectDetectionModelMetadataSchema,
  InputConfigSchema,
  ListColumnSpecsResponseSchema,
  ListDatasetsResponseSchema,
  ListLocationsResponseSchema,
  ListModelEvaluationsResponseSchema,
  ListModelsResponseSchema,
  ListOperationsResponseSchema,
  ListTableSpecsResponseSchema,
  ModelExportOutputConfigSchema,
  OperationSchema,
  OutputConfigSchema,
  PolicySchema,
  PredictResponseSchema,
  TablesDatasetMetadataSchema,
  TablesModelMetadataSchema,
  TestIamPermissionsResponseSchema,
  TextClassificationDatasetMetadataSchema,
  TextClassificationModelMetadataSchema,
  TextExtractionDatasetMetadataSchema,
  TextExtractionModelMetadataSchema,
  TextSentimentDatasetMetadataSchema,
  TextSentimentModelMetadataSchema,
  TranslationDatasetMetadataSchema,
  TranslationModelMetadataSchema,
  VideoClassificationDatasetMetadataSchema,
  VideoClassificationModelMetadataSchema,
  VideoObjectTrackingDatasetMetadataSchema,
  VideoObjectTrackingModelMetadataSchema,
} from '../components'

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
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
      'fieldMask?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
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
    description: 'Updates a column spec.',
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
      'dataStats?': DataStatsSchema,
      'dataType?': DataTypeSchema,
      'displayName?': type('string').describe(
        'Output only. The name of the column to show in the interface. The name can be up to 100 characters long and can consist only of ASCII Latin letters A-Z and a-z, ASCII digits 0-9, underscores(_), and forward slashes(/), and must start with a letter or a digit.',
      ),
      'etag?': type('string').describe(
        'Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.',
      ),
      'topCorrelatedColumns?': type(CorrelatedColumnSchema).array().describe('Deprecated.'),
    }),
  )
  .output(ColumnSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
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
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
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
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameBatchPredict = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:batchPredict',
    tags: ['projects'],
    description:
      "Perform a batch prediction. Unlike the online Predict, batch prediction result won't be immediately available in the response. Instead, a long running operation object is returned. User can poll the operation result via GetOperation method. Once the operation is done, BatchPredictResult is returned in the response field. Available for following ML problems: * Image Classification * Image Object Detection * Video Classification * Video Object Tracking * Text Extraction * Tables",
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
      'inputConfig?': BatchPredictInputConfigSchema,
      'outputConfig?': BatchPredictOutputConfigSchema,
      'params?': type({ '[string]': 'string' }).describe(
        'Required. Additional domain-specific parameters for the predictions, any string must be up to 25000 characters long. * For Text Classification: `score_threshold` - (float) A value from 0.0 to 1.0. When the model makes predictions for a text snippet, it will only produce results that have at least this confidence score. The default is 0.5. * For Image Classification: `score_threshold` - (float) A value from 0.0 to 1.0. When the model makes predictions for an image, it will only produce results that have at least this confidence score. The default is 0.5. * For Image Object Detection: `score_threshold` - (float) When Model detects objects on the image, it will only produce bounding boxes which have at least this confidence score. Value in 0 to 1 range, default is 0.5. `max_bounding_box_count` - (int64) No more than this number of bounding boxes will be produced per image. Default is 100, the requested value may be limited by server. * For Video Classification : `score_threshold` - (float) A value from 0.0 to 1.0. When the model makes predictions for a video, it will only produce results that have at least this confidence score. The default is 0.5. `segment_classification` - (boolean) Set to true to request segment-level classification. AutoML Video Intelligence returns labels and their confidence scores for the entire segment of the video that user specified in the request configuration. The default is "true". `shot_classification` - (boolean) Set to true to request shot-level classification. AutoML Video Intelligence determines the boundaries for each camera shot in the entire segment of the video that user specified in the request configuration. AutoML Video Intelligence then returns labels and their confidence scores for each detected shot, along with the start and end time of the shot. WARNING: Model evaluation is not done for this classification type, the quality of it depends on training data, but there are no metrics provided to describe that quality. The default is "false". `1s_interval_classification` - (boolean) Set to true to request classification for a video at one-second intervals. AutoML Video Intelligence returns labels and their confidence scores for each second of the entire segment of the video that user specified in the request configuration. WARNING: Model evaluation is not done for this classification type, the quality of it depends on training data, but there are no metrics provided to describe that quality. The default is "false". * For Tables: feature_importance - (boolean) Whether feature importance should be populated in the returned TablesAnnotations. The default is false. * For Video Object Tracking: `score_threshold` - (float) When Model detects objects on video frames, it will only produce bounding boxes which have at least this confidence score. Value in 0 to 1 range, default is 0.5. `max_bounding_box_count` - (int64) No more than this number of bounding boxes will be returned per frame. Default is 100, the requested value may be limited by server. `min_bounding_box_size` - (float) Only bounding boxes with shortest edge at least that long as a relative value of video frame size will be returned. Value in 0 to 1 range. Default is 0.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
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

export const postV1beta1NameDeploy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:deploy',
    tags: ['projects'],
    description:
      "Deploys a model. If a model is already deployed, deploying it with the same parameters has no effect. Deploying with different parametrs (as e.g. changing node_number) will reset the deployment state without pausing the model's availability. Only applicable for Text Classification, Image Object Detection , Tables, and Image Segmentation; all other domains manage deployment automatically. Returns an empty response in the response field when it completes.",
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
      'imageClassificationModelDeploymentMetadata?':
        ImageClassificationModelDeploymentMetadataSchema,
      'imageObjectDetectionModelDeploymentMetadata?':
        ImageObjectDetectionModelDeploymentMetadataSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameExport = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:export',
    tags: ['projects'],
    description:
      'Exports a trained, "export-able", model to a user specified Google Cloud Storage location. A model is considered export-able if and only if it has an export format defined for it in ModelExportOutputConfig. Returns an empty response in the response field when it completes.',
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
      'outputConfig?': ModelExportOutputConfigSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameExportData = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:exportData',
    tags: ['projects'],
    description:
      "Exports dataset's data to the provided output location. Returns an empty response in the response field when it completes.",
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
      'outputConfig?': OutputConfigSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameExportEvaluatedExamples = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:exportEvaluatedExamples',
    tags: ['projects'],
    description:
      'Exports examples on which the model was evaluated (i.e. which were in the TEST set of the dataset the model was created from), together with their ground truth annotations and the annotations created (predicted) by the model. The examples, ground truth and predictions are exported in the state they were at the moment the model was evaluated. This export is available only for 30 days since the model evaluation is created. Currently only available for Tables. Returns an empty response in the response field when it completes.',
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
      'outputConfig?': ExportEvaluatedExamplesOutputConfigSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameImportData = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:importData',
    tags: ['projects'],
    description:
      'Imports data into a dataset. For Tables this method can only be called on an empty Dataset. For Tables: * A schema_inference_version parameter must be explicitly set. Returns an empty response in the response field when it completes.',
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
      'inputConfig?': InputConfigSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NamePredict = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:predict',
    tags: ['projects'],
    description:
      'Perform an online prediction. The prediction result will be directly returned in the response. Available for following ML problems, and their expected request payloads: * Image Classification - Image in .JPEG, .GIF or .PNG format, image_bytes up to 30MB. * Image Object Detection - Image in .JPEG, .GIF or .PNG format, image_bytes up to 30MB. * Text Classification - TextSnippet, content up to 60,000 characters, UTF-8 encoded. * Text Extraction - TextSnippet, content up to 30,000 characters, UTF-8 NFC encoded. * Translation - TextSnippet, content up to 25,000 characters, UTF-8 encoded. * Tables - Row, with column values matching the columns of the model, up to 5MB. Not available for FORECASTING prediction_type. * Text Sentiment - TextSnippet, content up 500 characters, UTF-8 encoded.',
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
      'params?': type({ '[string]': 'string' }).describe(
        'Additional domain-specific parameters, any string must be up to 25000 characters long. * For Image Classification: `score_threshold` - (float) A value from 0.0 to 1.0. When the model makes predictions for an image, it will only produce results that have at least this confidence score. The default is 0.5. * For Image Object Detection: `score_threshold` - (float) When Model detects objects on the image, it will only produce bounding boxes which have at least this confidence score. Value in 0 to 1 range, default is 0.5. `max_bounding_box_count` - (int64) No more than this number of bounding boxes will be returned in the response. Default is 100, the requested value may be limited by server. * For Tables: feature_importance - (boolean) Whether feature importance should be populated in the returned TablesAnnotation. The default is false.',
      ),
      'payload?': ExamplePayloadSchema,
    }),
  )
  .output(PredictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameUndeploy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:undeploy',
    tags: ['projects'],
    description:
      'Undeploys a model. If the model is not deployed this method has no effect. Only applicable for Text Classification, Image Object Detection and Tables; all other domains manage deployment automatically. Returns an empty response in the response field when it completes.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameWait = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:wait',
    tags: ['projects'],
    description:
      'Waits until the specified long-running operation is done or reaches at most a specified timeout, returning the latest state. If the operation is already done, the latest state is immediately returned. If the timeout specified is greater than the default HTTP/RPC timeout, the HTTP/RPC timeout is used. If the server does not support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Note that this method is on a best-effort basis. It may return the latest state before the specified timeout (including immediately), meaning even an immediate response is no guarantee that the operation is done.',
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
      'timeout?': type('string').describe(
        'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentColumnSpecs = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/columnSpecs',
    tags: ['projects'],
    description: 'Lists column specs in a table spec.',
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
      'fieldMask?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListColumnSpecsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentDatasets = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/datasets',
    tags: ['projects'],
    description: 'Lists datasets in a project.',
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
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentDatasets = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/datasets',
    tags: ['projects'],
    description: 'Creates a dataset.',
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
      'createTime?': type('string').describe(
        'Output only. Timestamp when this dataset was created.',
      ),
      'description?': type('string').describe(
        'User-provided description of the dataset. The description can be up to 25000 characters long.',
      ),
      'displayName?': type('string').describe(
        'Required. The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      ),
      'etag?': type('string').describe(
        'Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.',
      ),
      'exampleCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Output only. The number of examples in the dataset.'),
      'imageClassificationDatasetMetadata?': ImageClassificationDatasetMetadataSchema,
      'imageObjectDetectionDatasetMetadata?': ImageObjectDetectionDatasetMetadataSchema,
      'name?': type('string').describe(
        'Output only. The resource name of the dataset. Form: `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}`',
      ),
      'tablesDatasetMetadata?': TablesDatasetMetadataSchema,
      'textClassificationDatasetMetadata?': TextClassificationDatasetMetadataSchema,
      'textExtractionDatasetMetadata?': TextExtractionDatasetMetadataSchema,
      'textSentimentDatasetMetadata?': TextSentimentDatasetMetadataSchema,
      'translationDatasetMetadata?': TranslationDatasetMetadataSchema,
      'videoClassificationDatasetMetadata?': VideoClassificationDatasetMetadataSchema,
      'videoObjectTrackingDatasetMetadata?': VideoObjectTrackingDatasetMetadataSchema,
    }),
  )
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentModelEvaluations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/modelEvaluations',
    tags: ['projects'],
    description: 'Lists model evaluations.',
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
  .output(ListModelEvaluationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentModels = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/models',
    tags: ['projects'],
    description: 'Lists models.',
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
  .output(ListModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentModels = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/models',
    tags: ['projects'],
    description:
      'Creates a model. Returns a Model in the response field when it completes. When you create a model, several model evaluations are created for it: a global evaluation, and one evaluation for each annotation spec.',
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
      'createTime?': type('string').describe(
        'Output only. Timestamp when the model training finished and can be used for prediction.',
      ),
      'datasetId?': type('string').describe(
        'Required. The resource ID of the dataset used to create the model. The dataset must come from the same ancestor project and location.',
      ),
      'deploymentState?': type(
        "'DEPLOYMENT_STATE_UNSPECIFIED' | 'DEPLOYED' | 'UNDEPLOYED'",
      ).describe(
        'Output only. Deployment state of the model. A model can only serve prediction requests after it gets deployed.',
      ),
      'displayName?': type('string').describe(
        'Required. The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9. It must start with a letter.',
      ),
      'imageClassificationModelMetadata?': ImageClassificationModelMetadataSchema,
      'imageObjectDetectionModelMetadata?': ImageObjectDetectionModelMetadataSchema,
      'name?': type('string').describe(
        'Output only. Resource name of the model. Format: `projects/{project_id}/locations/{location_id}/models/{model_id}`',
      ),
      'tablesModelMetadata?': TablesModelMetadataSchema,
      'textClassificationModelMetadata?': TextClassificationModelMetadataSchema,
      'textExtractionModelMetadata?': TextExtractionModelMetadataSchema,
      'textSentimentModelMetadata?': TextSentimentModelMetadataSchema,
      'trainExampleCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Output only. The number of examples in the training set used for the model creation.',
      ),
      'translationModelMetadata?': TranslationModelMetadataSchema,
      'updateTime?': type('string').describe(
        'Output only. Timestamp when this model was last updated.',
      ),
      'validateExampleCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Output only. The number of examples in the validation set used for the model creation.',
      ),
      'videoClassificationModelMetadata?': VideoClassificationModelMetadataSchema,
      'videoObjectTrackingModelMetadata?': VideoObjectTrackingModelMetadataSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentTableSpecs = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/tableSpecs',
    tags: ['projects'],
    description: 'Lists table specs in a dataset.',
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
      'fieldMask?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListTableSpecsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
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
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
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
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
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
