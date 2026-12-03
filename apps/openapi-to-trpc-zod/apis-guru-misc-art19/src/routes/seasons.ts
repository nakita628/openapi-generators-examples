import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinksSchema, ResourceLinkSchema, SeasonSchema } from '../components'

const t = initTRPC.create()

export const seasonsRouter = t.router({
  getSeasons: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'page[number]': z.int().min(1).exactOptional(),
        'page[size]': z.int().min(1).max(100).exactOptional(),
        series_id: z.uuid().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.array(z.enum(['created_at', 'sort_title', 'title', 'updated_at'])).exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(SeasonSchema).exactOptional(), links: LinksSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeasonsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({ data: SeasonSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
