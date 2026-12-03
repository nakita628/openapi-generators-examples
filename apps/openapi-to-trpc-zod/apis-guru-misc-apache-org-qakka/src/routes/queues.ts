import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueues: t.procedure.output(ApiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQueues: t.procedure.output(ApiResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQueuesQueueName: t.procedure
    .input(z.object({ queueName: z.string(), confirm: z.boolean().default(false).exactOptional() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameConfig: t.procedure
    .input(z.object({ queueName: z.string() }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesQueueNameConfig: t.procedure
    .input(z.object({ queueName: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameDataQueueMessageId: t.procedure
    .input(z.object({ queueName: z.string(), queueMessageId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameMessages: t.procedure
    .input(z.object({ queueName: z.string(), count: z.string().default('1').exactOptional() }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesQueueNameMessages: t.procedure
    .input(
      z.object({
        queueName: z.string(),
        regions: z.string().exactOptional(),
        delay: z.string().exactOptional(),
        expiration: z.string().exactOptional(),
        contentType: z.string(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueuesQueueNameMessagesQueueMessageId: t.procedure
    .input(z.object({ queueName: z.string(), queueMessageId: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
