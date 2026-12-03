import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptySchema,
  ListWorkerPoolsResponseSchema,
  NetworkConfigSchema,
  WorkerConfigSchema,
  WorkerPoolSchema,
} from '../components'

export const getV1alpha2Name = os
  .route({
    method: 'GET',
    path: '/v1alpha2/{name}',
    tags: ['projects'],
    description: 'Returns details of a `WorkerPool`.',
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
  .output(WorkerPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1alpha2Name = os
  .route({
    method: 'DELETE',
    path: '/v1alpha2/{name}',
    tags: ['projects'],
    description: 'Deletes a `WorkerPool`.',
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alpha2Name = os
  .route({
    method: 'PATCH',
    path: '/v1alpha2/{name}',
    tags: ['projects'],
    description: 'Updates a `WorkerPool`.',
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
      createTime: z
        .string()
        .meta({
          description:
            'Output only. Time at which the request to create the `WorkerPool` was received.',
          readOnly: true,
        })
        .exactOptional(),
      deleteTime: z
        .string()
        .meta({
          description:
            'Output only. Time at which the request to delete the `WorkerPool` was received.',
          readOnly: true,
        })
        .exactOptional(),
      networkConfig: NetworkConfigSchema.exactOptional(),
      region: z
        .string()
        .meta({
          description:
            'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
        })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'DELETING', 'DELETED'])
        .meta({ description: 'Output only. WorkerPool state.', readOnly: true })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({
          description:
            'Output only. Time at which the request to update the `WorkerPool` was received.',
          readOnly: true,
        })
        .exactOptional(),
      workerConfig: WorkerConfigSchema.exactOptional(),
    }),
  )
  .output(WorkerPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha2NameCancel = os
  .route({
    method: 'POST',
    path: '/v1alpha2/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha2ParentWorkerPools = os
  .route({
    method: 'GET',
    path: '/v1alpha2/{parent}/workerPools',
    tags: ['projects'],
    description: 'Lists `WorkerPool`s by project.',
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
    }),
  )
  .output(ListWorkerPoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha2ParentWorkerPools = os
  .route({
    method: 'POST',
    path: '/v1alpha2/{parent}/workerPools',
    tags: ['projects'],
    description: 'Creates a `WorkerPool` to run the builds, and returns the new worker pool.',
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
      workerPoolId: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({
          description:
            'Output only. Time at which the request to create the `WorkerPool` was received.',
          readOnly: true,
        })
        .exactOptional(),
      deleteTime: z
        .string()
        .meta({
          description:
            'Output only. Time at which the request to delete the `WorkerPool` was received.',
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
          readOnly: true,
        })
        .exactOptional(),
      networkConfig: NetworkConfigSchema.exactOptional(),
      region: z
        .string()
        .meta({
          description:
            'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
        })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'DELETING', 'DELETED'])
        .meta({ description: 'Output only. WorkerPool state.', readOnly: true })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({
          description:
            'Output only. Time at which the request to update the `WorkerPool` was received.',
          readOnly: true,
        })
        .exactOptional(),
      workerConfig: WorkerConfigSchema.exactOptional(),
    }),
  )
  .output(WorkerPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
