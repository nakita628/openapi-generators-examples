import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ItemListSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .input(
      z.object({
        ids: z.array(z.string()),
        page_size: z.int32().min(1).max(100).default(12).exactOptional(),
        max_rating: z.string().exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        order_by: z.enum(['a-z', 'release-year', 'date-added']).exactOptional(),
        item_type: z
          .enum([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ])
          .exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.array(ItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).max(100).default(12).exactOptional(),
        max_rating: z.string().exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        order_by: z.enum(['a-z', 'release-year', 'date-added']).exactOptional(),
        param: z.string().exactOptional(),
        item_type: z
          .enum([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ])
          .exactOptional(),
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
})
