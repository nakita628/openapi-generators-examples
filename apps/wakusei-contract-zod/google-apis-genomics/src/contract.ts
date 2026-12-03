import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CheckInResponseSchema,
  EmptySchema,
  ListOperationsResponseSchema,
  OperationSchema,
  PipelineSchema,
  StatusSchema,
  TimestampedEventSchema,
  WorkerStatusSchema,
} from './components'

export const contract = {
  postV2alpha1PipelinesRun: oc
    .route({
      method: 'POST',
      path: '/v2alpha1/pipelines:run',
      tags: ['pipelines'],
      description:
        "Runs a pipeline. The returned Operation's metadata field will contain a google.genomics.v2alpha1.Metadata object describing the status of the pipeline execution. The [response] field will contain a google.genomics.v2alpha1.RunPipelineResponse object if the pipeline completes successfully. **Note:** Before you can use this method, the Genomics Service Agent must have access to your project. This is done automatically when the Cloud Genomics API is first enabled, but if you delete this permission, or if you enabled the Cloud Genomics API before the v2alpha1 API launch, you must disable and re-enable the API to grant the Genomics Service Agent the required permissions. Authorization requires the following [Google IAM](https://cloud.google.com/iam/) permission: * `genomics.operations.create` [1]: /genomics/gsa",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User-defined labels to associate with the returned operation. These labels are not propagated to any Google Cloud Platform resources used by the operation, and can be modified at any time. To associate labels with resources created while executing the operation, see the appropriate resource message (for example, `VirtualMachine`).',
          })
          .exactOptional(),
        pipeline: PipelineSchema.exactOptional(),
        pubSubTopic: z
          .string()
          .meta({
            description:
              'The name of an existing Pub/Sub topic. The server will publish messages to this topic whenever the status of the operation changes. The Genomics Service Agent account must have publisher permissions to the specified topic or notifications will not be sent.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV2alpha1WorkersIdCheckIn: oc
    .route({
      method: 'POST',
      path: '/v2alpha1/workers/{id}:checkIn',
      tags: ['workers'],
      description:
        'The worker uses this method to retrieve the assigned operation and provide periodic status updates.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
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
        deadlineExpired: EmptySchema.exactOptional(),
        event: z
          .record(
            z.string(),
            z
              .any()
              .meta({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
          )
          .meta({ description: 'A workflow specific event occurred.' })
          .exactOptional(),
        events: z
          .array(TimestampedEventSchema)
          .meta({ description: 'A list of timestamped events.' })
          .exactOptional(),
        result: StatusSchema.exactOptional(),
        sosReport: z
          .string()
          .meta({ description: 'An SOS report for an unexpected VM failure.' })
          .exactOptional(),
        workerStatus: WorkerStatusSchema.exactOptional(),
      }),
    )
    .output(CheckInResponseSchema),
  postV2alpha1IdCheckIn: oc
    .route({
      method: 'POST',
      path: '/v2alpha1/{id}:checkIn',
      tags: ['projects'],
      description:
        'The worker uses this method to retrieve the assigned operation and provide periodic status updates.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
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
        deadlineExpired: EmptySchema.exactOptional(),
        event: z
          .record(
            z.string(),
            z
              .any()
              .meta({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
          )
          .meta({ description: 'A workflow specific event occurred.' })
          .exactOptional(),
        events: z
          .array(TimestampedEventSchema)
          .meta({ description: 'A list of timestamped events.' })
          .exactOptional(),
        result: StatusSchema.exactOptional(),
        sosReport: z
          .string()
          .meta({ description: 'An SOS report for an unexpected VM failure.' })
          .exactOptional(),
        workerStatus: WorkerStatusSchema.exactOptional(),
      }),
    )
    .output(CheckInResponseSchema),
  getV2alpha1Name: oc
    .route({
      method: 'GET',
      path: '/v2alpha1/{name}',
      tags: ['projects'],
      description:
        'Lists operations that match the specified filter in the request. Authorization requires the following [Google IAM](https://cloud.google.com/iam) permission: * `genomics.operations.list`',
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
    .output(ListOperationsResponseSchema),
  postV2alpha1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v2alpha1/{name}:cancel',
      tags: ['projects'],
      description:
        'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients may use Operations.GetOperation or Operations.ListOperations to check whether the cancellation succeeded or the operation completed despite cancellation. Authorization requires the following [Google IAM](https://cloud.google.com/iam) permission: * `genomics.operations.cancel`',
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
}
