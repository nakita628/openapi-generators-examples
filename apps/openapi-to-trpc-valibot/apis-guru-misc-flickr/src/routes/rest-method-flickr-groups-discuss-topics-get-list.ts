import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TopicSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussTopicsGetListRouter = t.router({
  getRestMethodFlickrGroupsDiscussTopicsGetList: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
        page: v.optional(v.number()),
        per_page: v.optional(v.number()),
      }),
    )
    .output(
      v.partial(
        v.object({
          iconfarm: v.number(),
          iconserver: v.number(),
          ispoolmoderated: v.boolean(),
          lang: v.string(),
          members: v.number(),
          name: v.string(),
          page: v.number(),
          pages: v.number(),
          per_page: v.number(),
          privacy: v.number(),
          topics: v.array(TopicSchema),
          total: v.number(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
