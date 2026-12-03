import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatSchema, TopicSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussTopicsGetInfoRouter = t.router({
  getRestMethodFlickrGroupsDiscussTopicsGetInfo: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
        topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(v.partial(v.object({ stat: StatSchema, topic: TopicSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
