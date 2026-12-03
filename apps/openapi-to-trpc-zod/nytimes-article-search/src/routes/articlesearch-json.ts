import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const articlesearchJsonRouter = t.router({
  getArticlesearchJson: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        fq: z.string().exactOptional(),
        begin_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        sort: z.enum(['newest', 'oldest']).exactOptional(),
        fl: z.string().exactOptional(),
        hl: z.boolean().default(false).exactOptional(),
        page: z.int().min(0).max(10).default(0).exactOptional(),
        facet_field: z.string().exactOptional(),
        facet_filter: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        response: z
          .object({
            docs: z.array(DocSchema).exactOptional(),
            meta: z
              .object({
                hits: z.int().exactOptional(),
                offset: z.int().exactOptional(),
                time: z.int().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
