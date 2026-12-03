import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ queueName: v.string(), confirm: v.optional(v.boolean(), false) }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameConfig: t.procedure
    .input(v.object({ queueName: v.string() }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesQueueNameConfig: t.procedure
    .input(v.object({ queueName: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameDataQueueMessageId: t.procedure
    .input(v.object({ queueName: v.string(), queueMessageId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameMessages: t.procedure
    .input(v.object({ queueName: v.string(), count: v.optional(v.string(), '1') }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesQueueNameMessages: t.procedure
    .input(
      v.object({
        queueName: v.string(),
        regions: v.optional(v.string()),
        delay: v.optional(v.string()),
        expiration: v.optional(v.string()),
        contentType: v.string(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueuesQueueNameMessagesQueueMessageId: t.procedure
    .input(v.object({ queueName: v.string(), queueMessageId: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
