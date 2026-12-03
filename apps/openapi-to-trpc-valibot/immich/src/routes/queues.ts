import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  QueueJobResponseDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueues: t.procedure.output(v.array(QueueResponseDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueuesName: t.procedure
    .input(v.object({ name: QueueNameSchema }))
    .output(QueueResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesName: t.procedure
    .input(
      v.object({
        name: QueueNameSchema,
        isPaused: v.optional(v.pipe(v.boolean(), v.description('Whether to pause the queue'))),
      }),
    )
    .output(QueueResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesNameJobs: t.procedure
    .input(v.object({ name: QueueNameSchema, status: v.optional(v.array(QueueJobStatusSchema)) }))
    .output(v.array(QueueJobResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueuesNameJobs: t.procedure
    .input(
      v.object({
        name: QueueNameSchema,
        failed: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, will also remove failed jobs from the queue.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
