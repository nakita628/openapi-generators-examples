import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DownloadModelResponseSchema,
  EmptySchema,
  ListModelsResponseSchema,
  ModelStateSchema,
  OperationSchema,
  TfLiteModelSchema,
} from './components'

export const contract = {
  getV1beta2Name: oc
    .route({
      method: 'GET',
      path: '/v1beta2/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1beta2Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta2/{name}',
      tags: ['projects'],
      description: 'Deletes a model',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1beta2Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta2/{name}',
      tags: ['projects'],
      description: 'Updates a model. The longrunning operation will eventually return a Model.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        activeOperations: z
          .array(OperationSchema)
          .meta({
            description:
              'Output only. Lists operation ids associated with this model whose status is NOT done.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp when this model was created in Firebase ML.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description: 'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
            readOnly: true,
          })
          .exactOptional(),
        modelHash: z
          .string()
          .meta({
            description:
              'Output only. The model_hash will change if a new file is available for download.',
            readOnly: true,
          })
          .exactOptional(),
        state: ModelStateSchema.exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'User defined tags which can be used to group/filter models during listing',
          })
          .exactOptional(),
        tfliteModel: TfLiteModelSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp when this model was updated in Firebase ML.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta2NameDownload: oc
    .route({
      method: 'GET',
      path: '/v1beta2/{name}:download',
      tags: ['projects'],
      description:
        'Gets Download information for a model. This is meant for downloading model resources onto devices. It gives very limited information about the model.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DownloadModelResponseSchema),
  getV1beta2ParentModels: oc
    .route({
      method: 'GET',
      path: '/v1beta2/{parent}/models',
      tags: ['projects'],
      description: 'Lists the models',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListModelsResponseSchema),
  postV1beta2ParentModels: oc
    .route({
      method: 'POST',
      path: '/v1beta2/{parent}/models',
      tags: ['projects'],
      description:
        'Creates a model in Firebase ML. The longrunning operation will eventually return a Model',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activeOperations: z
          .array(OperationSchema)
          .meta({
            description:
              'Output only. Lists operation ids associated with this model whose status is NOT done.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp when this model was created in Firebase ML.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The name of the model to create. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_) and ASCII digits 0-9. It must start with a letter.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description: 'Output only. See RFC7232 https://tools.ietf.org/html/rfc7232#section-2.3',
            readOnly: true,
          })
          .exactOptional(),
        modelHash: z
          .string()
          .meta({
            description:
              'Output only. The model_hash will change if a new file is available for download.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the Model. Model names have the form `projects/{project_id}/models/{model_id}` The name is ignored when creating a model.',
          })
          .exactOptional(),
        state: ModelStateSchema.exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'User defined tags which can be used to group/filter models during listing',
          })
          .exactOptional(),
        tfliteModel: TfLiteModelSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Timestamp when this model was updated in Firebase ML.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
