import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const v2alpha1Router = t.router({
  postV2alpha1PipelinesRun: t.procedure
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
              'User-defined labels to associate with the returned operation. These labels are not propagated to any Google Cloud Platform resources used by the operation, and can be modified at any time. To associate labels with resources created while executing the operation, see the appropriate resource message (for example, `VirtualMachine`).',
            ),
          ),
          pipeline: v.pipe(
            PipelineSchema,
            v.description('Required. The description of the pipeline to run.'),
          ),
          pubSubTopic: v.pipe(
            v.string(),
            v.description(
              'The name of an existing Pub/Sub topic. The server will publish messages to this topic whenever the status of the operation changes. The Genomics Service Agent account must have publisher permissions to the specified topic or notifications will not be sent.',
            ),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1WorkersIdCheckIn: t.procedure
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
        id: v.string(),
        deadlineExpired: v.optional(
          v.pipe(
            EmptySchema,
            v.description('The deadline has expired and the worker needs more time.'),
          ),
        ),
        event: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
            v.description('A workflow specific event occurred.'),
          ),
        ),
        events: v.optional(
          v.pipe(v.array(TimestampedEventSchema), v.description('A list of timestamped events.')),
        ),
        result: v.optional(
          v.pipe(StatusSchema, v.description('The operation has finished with the given result.')),
        ),
        sosReport: v.optional(
          v.pipe(v.string(), v.description('An SOS report for an unexpected VM failure.')),
        ),
        workerStatus: v.optional(
          v.pipe(WorkerStatusSchema, v.description('Data about the status of the worker VM.')),
        ),
      }),
    )
    .output(CheckInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1IdCheckIn: t.procedure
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
        id: v.string(),
        deadlineExpired: v.optional(
          v.pipe(
            EmptySchema,
            v.description('The deadline has expired and the worker needs more time.'),
          ),
        ),
        event: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
            v.description('A workflow specific event occurred.'),
          ),
        ),
        events: v.optional(
          v.pipe(v.array(TimestampedEventSchema), v.description('A list of timestamped events.')),
        ),
        result: v.optional(
          v.pipe(StatusSchema, v.description('The operation has finished with the given result.')),
        ),
        sosReport: v.optional(
          v.pipe(v.string(), v.description('An SOS report for an unexpected VM failure.')),
        ),
        workerStatus: v.optional(
          v.pipe(WorkerStatusSchema, v.description('Data about the status of the worker VM.')),
        ),
      }),
    )
    .output(CheckInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2alpha1Name: t.procedure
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
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1NameCancel: t.procedure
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
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
