import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const articlesearchJsonRouter = t.router({
  getArticlesearchJson: t.procedure
    .input(
      v.object({
        q: v.optional(v.string()),
        fq: v.optional(v.string()),
        begin_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        sort: v.optional(v.picklist(['newest', 'oldest'])),
        fl: v.optional(v.string()),
        hl: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)), 0),
        facet_field: v.optional(v.string()),
        facet_filter: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.partial(
        v.object({
          response: v.partial(
            v.object({
              docs: v.array(DocSchema),
              meta: v.partial(
                v.object({
                  hits: v.pipe(v.number(), v.integer()),
                  offset: v.pipe(v.number(), v.integer()),
                  time: v.pipe(v.number(), v.integer()),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
