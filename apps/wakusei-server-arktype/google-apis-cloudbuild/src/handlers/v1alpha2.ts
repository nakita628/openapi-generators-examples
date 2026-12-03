import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const patchV1alpha2Name = os
  .route({
    method: 'PATCH',
    path: '/v1alpha2/{name}',
    tags: ['projects'],
    description: 'Updates a `WorkerPool`.',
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
      'createTime?': type('string').describe(
        'Output only. Time at which the request to create the `WorkerPool` was received.',
      ),
      'deleteTime?': type('string').describe(
        'Output only. Time at which the request to delete the `WorkerPool` was received.',
      ),
      'networkConfig?': NetworkConfigSchema,
      'region?': type('string').describe(
        'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'DELETING' | 'DELETED'",
      ).describe('Output only. WorkerPool state.'),
      'updateTime?': type('string').describe(
        'Output only. Time at which the request to update the `WorkerPool` was received.',
      ),
      'workerConfig?': WorkerConfigSchema,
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

export const getV1alpha2ParentWorkerPools = os
  .route({
    method: 'GET',
    path: '/v1alpha2/{parent}/workerPools',
    tags: ['projects'],
    description: 'Lists `WorkerPool`s by project.',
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
      'workerPoolId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. Time at which the request to create the `WorkerPool` was received.',
      ),
      'deleteTime?': type('string').describe(
        'Output only. Time at which the request to delete the `WorkerPool` was received.',
      ),
      'name?': type('string').describe(
        'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
      ),
      'networkConfig?': NetworkConfigSchema,
      'region?': type('string').describe(
        'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'DELETING' | 'DELETED'",
      ).describe('Output only. WorkerPool state.'),
      'updateTime?': type('string').describe(
        'Output only. Time at which the request to update the `WorkerPool` was received.',
      ),
      'workerConfig?': WorkerConfigSchema,
    }),
  )
  .output(WorkerPoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
