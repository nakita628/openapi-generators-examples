import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatSchema, TopicReplySchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussRepliesGetInfoRouter = t.router({
  getRestMethodFlickrGroupsDiscussRepliesGetInfo: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
        topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        reply_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(v.partial(v.object({ reply: TopicReplySchema, stat: StatSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
