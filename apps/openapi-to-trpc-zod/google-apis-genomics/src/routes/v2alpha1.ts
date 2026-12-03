import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v2alpha1Router = t.router({
  postV2alpha1PipelinesRun: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
        pipeline: PipelineSchema.meta({
          description: 'Required. The description of the pipeline to run.',
        }).exactOptional(),
        pubSubTopic: z
          .string()
          .meta({
            description:
              'The name of an existing Pub/Sub topic. The server will publish messages to this topic whenever the status of the operation changes. The Genomics Service Agent account must have publisher permissions to the specified topic or notifications will not be sent.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1WorkersIdCheckIn: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        deadlineExpired: EmptySchema.meta({
          description: 'The deadline has expired and the worker needs more time.',
        }).exactOptional(),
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
        result: StatusSchema.meta({
          description: 'The operation has finished with the given result.',
        }).exactOptional(),
        sosReport: z
          .string()
          .meta({ description: 'An SOS report for an unexpected VM failure.' })
          .exactOptional(),
        workerStatus: WorkerStatusSchema.meta({
          description: 'Data about the status of the worker VM.',
        }).exactOptional(),
      }),
    )
    .output(CheckInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1IdCheckIn: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        deadlineExpired: EmptySchema.meta({
          description: 'The deadline has expired and the worker needs more time.',
        }).exactOptional(),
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
        result: StatusSchema.meta({
          description: 'The operation has finished with the given result.',
        }).exactOptional(),
        sosReport: z
          .string()
          .meta({ description: 'An SOS report for an unexpected VM failure.' })
          .exactOptional(),
        workerStatus: WorkerStatusSchema.meta({
          description: 'Data about the status of the worker VM.',
        }).exactOptional(),
      }),
    )
    .output(CheckInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2alpha1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
