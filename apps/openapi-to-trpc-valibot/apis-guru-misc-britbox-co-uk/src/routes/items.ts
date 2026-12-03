import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ItemDetailSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
} from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  getItemsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        max_rating: v.optional(v.string()),
        expand: v.optional(v.picklist(['all', 'children', 'ancestors', 'parent'])),
        select_season: v.optional(v.picklist(['first', 'latest'])),
        use_custom_id: v.optional(v.boolean()),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(ItemDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdChildren: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        page_size: v.optional(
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
        max_rating: v.optional(v.string()),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdRelated: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        page_size: v.optional(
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
        max_rating: v.optional(v.string()),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdVideos: t.procedure
    .input(
      v.object({
        id: v.string(),
        delivery: v.array(v.picklist(['stream', 'progressive', 'download'])),
        resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: v.optional(v.array(v.picklist(['mp4', 'mpd', 'hls', 'external']))),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.array(MediaFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdNext: t.procedure
    .input(
      v.object({
        itemId: v.string(),
        max_rating: v.optional(v.string()),
        expand: v.optional(v.picklist(['parent', 'ancestors'])),
        device: v.optional(v.string(), 'web_browser'),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(NextPlaybackItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
