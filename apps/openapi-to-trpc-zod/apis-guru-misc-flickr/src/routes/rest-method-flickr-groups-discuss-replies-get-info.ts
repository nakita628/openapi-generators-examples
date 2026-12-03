import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatSchema, TopicReplySchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussRepliesGetInfoRouter = t.router({
  getRestMethodFlickrGroupsDiscussRepliesGetInfo: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
        topic_id: z.string().regex(/^[0-9]+$/),
        reply_id: z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(z.object({ reply: TopicReplySchema.exactOptional(), stat: StatSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
