import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  QueueJobResponseDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueues: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(QueueResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: QueueNameSchema })))
    .output(Schema.toStandardSchemaV1(QueueResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: QueueNameSchema,
          isPaused: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to pause the queue' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueueResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesNameJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: QueueNameSchema,
          status: Schema.optionalKey(Schema.Array(QueueJobStatusSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(QueueJobResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueuesNameJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: QueueNameSchema,
          failed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, will also remove failed jobs from the queue.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
