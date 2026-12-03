import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DownloadModelResponseSchema,
  EmptySchema,
  ListModelsResponseSchema,
  ModelStateSchema,
  OperationSchema,
  TfLiteModelSchema,
} from '../components'

export const getV1beta2Name = os
  .route({
    method: 'GET',
    path: '/v1beta2/{name}',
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
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta2Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta2/{name}',
    tags: ['projects'],
    description: 'Deletes a model',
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

export const patchV1beta2Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta2/{name}',
    tags: ['projects'],
    description: 'Updates a model. The longrunning operation will eventually return a Model.',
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
      'activeOperations?': type(OperationSchema)
        .array()
        .describe(
          'Output only. Lists operation ids associated with this model whose status is NOT done.',
        ),
      'createTime?': type('string').describe(
        'Output only. Timestamp when this model was created in Firebase ML.',
      ),
      'displayName?': type('string').describe(
        'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
      ),
      'etag?': type('string').describe(
        'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
      ),
      'modelHash?': type('string').describe(
        'Output only. The model_hash will change if a new file is available for download.',
      ),
      'state?': ModelStateSchema,
      'tags?': type('string[]').describe(
        'User defined tags which can be used to group/filter models during listing',
      ),
      'tfliteModel?': TfLiteModelSchema,
      'updateTime?': type('string').describe(
        'Output only. Timestamp when this model was updated in Firebase ML.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta2NameDownload = os
  .route({
    method: 'GET',
    path: '/v1beta2/{name}:download',
    tags: ['projects'],
    description:
      'Gets Download information for a model. This is meant for downloading model resources onto devices. It gives very limited information about the model.',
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
  .output(DownloadModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta2ParentModels = os
  .route({
    method: 'GET',
    path: '/v1beta2/{parent}/models',
    tags: ['projects'],
    description: 'Lists the models',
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

export const postV1beta2ParentModels = os
  .route({
    method: 'POST',
    path: '/v1beta2/{parent}/models',
    tags: ['projects'],
    description:
      'Creates a model in Firebase ML. The longrunning operation will eventually return a Model',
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
      'activeOperations?': type(OperationSchema)
        .array()
        .describe(
          'Output only. Lists operation ids associated with this model whose status is NOT done.',
        ),
      'createTime?': type('string').describe(
        'Output only. Timestamp when this model was created in Firebase ML.',
      ),
      'displayName?': type('string').describe(
        'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
      ),
      'etag?': type('string').describe(
        'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
      ),
      'modelHash?': type('string').describe(
        'Output only. The model_hash will change if a new file is available for download.',
      ),
      'name?': type('string').describe(
        'The resource name of the Model. Model names have the form `projects/{project_id}/models/{model_id}` The name is ignored when creating a model.',
      ),
      'state?': ModelStateSchema,
      'tags?': type('string[]').describe(
        'User defined tags which can be used to group/filter models during listing',
      ),
      'tfliteModel?': TfLiteModelSchema,
      'updateTime?': type('string').describe(
        'Output only. Timestamp when this model was updated in Firebase ML.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
