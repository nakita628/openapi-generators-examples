import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  QueueJobResponseDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueues: t.procedure.output(z.array(QueueResponseDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueuesName: t.procedure
    .input(z.object({ name: QueueNameSchema }))
    .output(QueueResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesName: t.procedure
    .input(
      z.object({
        name: QueueNameSchema,
        isPaused: z.boolean().meta({ description: 'Whether to pause the queue' }).exactOptional(),
      }),
    )
    .output(QueueResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesNameJobs: t.procedure
    .input(
      z.object({ name: QueueNameSchema, status: z.array(QueueJobStatusSchema).exactOptional() }),
    )
    .output(z.array(QueueJobResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueuesNameJobs: t.procedure
    .input(
      z.object({
        name: QueueNameSchema,
        failed: z
          .boolean()
          .meta({ description: 'If true, will also remove failed jobs from the queue.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
