import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CheckInResponseSchema,
  EmptySchema,
  ListOperationsResponseSchema,
  OperationSchema,
  PipelineSchema,
  StatusSchema,
  TimestampedEventSchema,
  WorkerStatusSchema,
} from '../components'

export const postV2alpha1PipelinesRun = os
  .route({
    method: 'POST',
    path: '/v2alpha1/pipelines:run',
    tags: ['pipelines'],
    description:
      "Runs a pipeline. The returned Operation's metadata field will contain a google.genomics.v2alpha1.Metadata object describing the status of the pipeline execution. The [response] field will contain a google.genomics.v2alpha1.RunPipelineResponse object if the pipeline completes successfully. **Note:** Before you can use this method, the Genomics Service Agent must have access to your project. This is done automatically when the Cloud Genomics API is first enabled, but if you delete this permission, or if you enabled the Cloud Genomics API before the v2alpha1 API launch, you must disable and re-enable the API to grant the Genomics Service Agent the required permissions. Authorization requires the following [Google IAM](https://cloud.google.com/iam/) permission: * `genomics.operations.create` [1]: /genomics/gsa",
    successDescription: 'Successful response',
  })
  .input(
    type({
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
      'labels?': type({ '[string]': 'string' }).describe(
        'User-defined labels to associate with the returned operation. These labels are not propagated to any Google Cloud Platform resources used by the operation, and can be modified at any time. To associate labels with resources created while executing the operation, see the appropriate resource message (for example, `VirtualMachine`).',
      ),
      'pipeline?': PipelineSchema,
      'pubSubTopic?': type('string').describe(
        'The name of an existing Pub/Sub topic. The server will publish messages to this topic whenever the status of the operation changes. The Genomics Service Agent account must have publisher permissions to the specified topic or notifications will not be sent.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2alpha1WorkersIdCheckIn = os
  .route({
    method: 'POST',
    path: '/v2alpha1/workers/{id}:checkIn',
    tags: ['workers'],
    description:
      'The worker uses this method to retrieve the assigned operation and provide periodic status updates.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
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
      'deadlineExpired?': EmptySchema,
      'event?': type({
        '[string]': type('unknown').describe(
          'Properties of the object. Contains field @type with type URL.',
        ),
      }).describe('A workflow specific event occurred.'),
      'events?': type(TimestampedEventSchema).array().describe('A list of timestamped events.'),
      'result?': StatusSchema,
      'sosReport?': type('string').describe('An SOS report for an unexpected VM failure.'),
      'workerStatus?': WorkerStatusSchema,
    }),
  )
  .output(CheckInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2alpha1IdCheckIn = os
  .route({
    method: 'POST',
    path: '/v2alpha1/{id}:checkIn',
    tags: ['projects'],
    description:
      'The worker uses this method to retrieve the assigned operation and provide periodic status updates.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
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
      'deadlineExpired?': EmptySchema,
      'event?': type({
        '[string]': type('unknown').describe(
          'Properties of the object. Contains field @type with type URL.',
        ),
      }).describe('A workflow specific event occurred.'),
      'events?': type(TimestampedEventSchema).array().describe('A list of timestamped events.'),
      'result?': StatusSchema,
      'sosReport?': type('string').describe('An SOS report for an unexpected VM failure.'),
      'workerStatus?': WorkerStatusSchema,
    }),
  )
  .output(CheckInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2alpha1Name = os
  .route({
    method: 'GET',
    path: '/v2alpha1/{name}',
    tags: ['projects'],
    description:
      'Lists operations that match the specified filter in the request. Authorization requires the following [Google IAM](https://cloud.google.com/iam) permission: * `genomics.operations.list`',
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

export const postV2alpha1NameCancel = os
  .route({
    method: 'POST',
    path: '/v2alpha1/{name}:cancel',
    tags: ['projects'],
    description:
      'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients may use Operations.GetOperation or Operations.ListOperations to check whether the cancellation succeeded or the operation completed despite cancellation. Authorization requires the following [Google IAM](https://cloud.google.com/iam) permission: * `genomics.operations.cancel`',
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
