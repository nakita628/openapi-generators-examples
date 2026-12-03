import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinksSchema, ResourceLinkSchema, SeriesSchema } from '../components'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'page[number]': z.int().min(1).exactOptional(),
        'page[size]': z.int().min(1).max(100).exactOptional(),
        ad_rep_account_id: z.uuid().exactOptional(),
        network_id: z.uuid().exactOptional(),
        q: z.string().exactOptional(),
        sort: z
          .array(z.enum(['created_at', 'episode_released_at', 'sort_title', 'title', 'updated_at']))
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(SeriesSchema).exactOptional(), links: LinksSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({ data: SeriesSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
