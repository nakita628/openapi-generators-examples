import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagsCollectionSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(TagsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
