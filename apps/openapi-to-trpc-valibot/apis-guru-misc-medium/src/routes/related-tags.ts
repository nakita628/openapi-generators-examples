import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const relatedTagsRouter = t.router({
  getRelatedTagsTag: t.procedure
    .input(v.object({ tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }))
    .output(
      v.partial(
        v.object({
          given_tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
          related_tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['cryptocurrency'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
