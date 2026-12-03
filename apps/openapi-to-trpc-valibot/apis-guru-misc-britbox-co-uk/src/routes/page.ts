import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PageSchema } from '../components'

const t = initTRPC.create()

export const pageRouter = t.router({
  getPage: t.procedure
    .input(
      v.object({
        path: v.string(),
        list_page_size: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          12,
        ),
        list_page_size_large: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          50,
        ),
        max_list_prefetch: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(15),
          ),
          2,
        ),
        item_detail_expand: v.optional(v.picklist(['all', 'children', 'ancestors'])),
        item_detail_select_season: v.optional(v.picklist(['first', 'latest'])),
        text_entry_format: v.optional(v.picklist(['markdown', 'html']), 'markdown'),
        max_rating: v.optional(v.string()),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
