import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tagsJsonRouter = t.router({
  getTagsJson: t.procedure
    .output(
      v.partial(
        v.object({
          tags: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                text: v.string(),
                name: v.string(),
                count: v.pipe(v.number(), v.integer()),
                pm_count: v.pipe(v.number(), v.integer()),
                target_tag: v.nullable(v.string()),
              }),
            ),
          ),
          extras: v.partial(v.object({ categories: v.array(v.any()) })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
