import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsGetInfoRouter = t.router({
  getRestMethodFlickrGroupsGetInfo: t.procedure
    .input(
      v.object({
        api_key: v.string(),
        group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
        group_path_alias: v.optional(v.string()),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ group: GroupSchema, stat: StatSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
