import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.string(),
        max_rating: z.string().exactOptional(),
        expand: z.enum(['all', 'children', 'ancestors', 'parent']).exactOptional(),
        select_season: z.enum(['first', 'latest']).exactOptional(),
        use_custom_id: z.boolean().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(ItemDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdChildren: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).max(100).default(12).exactOptional(),
        max_rating: z.string().exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdRelated: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).max(100).default(12).exactOptional(),
        max_rating: z.string().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsIdVideos: t.procedure
    .input(
      z.object({
        id: z.string(),
        delivery: z.array(z.enum(['stream', 'progressive', 'download'])),
        resolution: z.enum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
        formats: z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])).exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.array(MediaFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdNext: t.procedure
    .input(
      z.object({
        itemId: z.string(),
        max_rating: z.string().exactOptional(),
        expand: z.enum(['parent', 'ancestors']).exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(NextPlaybackItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
