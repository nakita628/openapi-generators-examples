import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'User-defined labels to associate with the returned operation. These labels are not propagated to any Google Cloud Platform resources used by the operation, and can be modified at any time. To associate labels with resources created while executing the operation, see the appropriate resource message (for example, `VirtualMachine`).',
            }),
          ),
          pipeline: Schema.optionalKey(
            PipelineSchema.annotate({
              description: 'Required. The description of the pipeline to run.',
            }),
          ),
          pubSubTopic: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of an existing Pub/Sub topic. The server will publish messages to this topic whenever the status of the operation changes. The Genomics Service Agent account must have publisher permissions to the specified topic or notifications will not be sent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1WorkersIdCheckIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
          deadlineExpired: Schema.optionalKey(
            EmptySchema.annotate({
              description: 'The deadline has expired and the worker needs more time.',
            }),
          ),
          event: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
            ).annotate({ description: 'A workflow specific event occurred.' }),
          ),
          events: Schema.optionalKey(
            Schema.Array(TimestampedEventSchema).annotate({
              description: 'A list of timestamped events.',
            }),
          ),
          result: Schema.optionalKey(
            StatusSchema.annotate({
              description: 'The operation has finished with the given result.',
            }),
          ),
          sosReport: Schema.optionalKey(
            Schema.String.annotate({ description: 'An SOS report for an unexpected VM failure.' }),
          ),
          workerStatus: Schema.optionalKey(
            WorkerStatusSchema.annotate({ description: 'Data about the status of the worker VM.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckInResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1IdCheckIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
          deadlineExpired: Schema.optionalKey(
            EmptySchema.annotate({
              description: 'The deadline has expired and the worker needs more time.',
            }),
          ),
          event: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
            ).annotate({ description: 'A workflow specific event occurred.' }),
          ),
          events: Schema.optionalKey(
            Schema.Array(TimestampedEventSchema).annotate({
              description: 'A list of timestamped events.',
            }),
          ),
          result: Schema.optionalKey(
            StatusSchema.annotate({
              description: 'The operation has finished with the given result.',
            }),
          ),
          sosReport: Schema.optionalKey(
            Schema.String.annotate({ description: 'An SOS report for an unexpected VM failure.' }),
          ),
          workerStatus: Schema.optionalKey(
            WorkerStatusSchema.annotate({ description: 'Data about the status of the worker VM.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckInResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2alpha1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2alpha1NameCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
