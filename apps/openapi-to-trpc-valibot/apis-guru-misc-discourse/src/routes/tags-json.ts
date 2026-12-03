import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tagsJsonRouter = t.router({
  getTagsJson: t.procedure
    .output(
      v.partial(
        v.object({
          extras: v.partial(v.object({ categories: v.array(v.any()) })),
          tags: v.array(
            v.partial(
              v.object({
                count: v.pipe(v.number(), v.integer()),
                id: v.string(),
                pm_count: v.pipe(v.number(), v.integer()),
                target_tag: v.nullable(v.string()),
                text: v.string(),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
