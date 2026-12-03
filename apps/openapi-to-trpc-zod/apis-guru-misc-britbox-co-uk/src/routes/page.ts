import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PageSchema } from '../components'

const t = initTRPC.create()

export const pageRouter = t.router({
  getPage: t.procedure
    .input(
      z.object({
        path: z.string(),
        list_page_size: z.int32().min(1).max(100).default(12).exactOptional(),
        list_page_size_large: z.int32().min(1).max(100).default(50).exactOptional(),
        max_list_prefetch: z.int32().min(0).max(15).default(2).exactOptional(),
        item_detail_expand: z.enum(['all', 'children', 'ancestors']).exactOptional(),
        item_detail_select_season: z.enum(['first', 'latest']).exactOptional(),
        text_entry_format: z.enum(['markdown', 'html']).default('markdown').exactOptional(),
        max_rating: z.string().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
