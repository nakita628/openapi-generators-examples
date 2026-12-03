import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EpisodeSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const episodesRouter = t.router({
  getEpisodes: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'page[number]': z.int().min(1),
        'page[size]': z.int().min(1).max(100),
        included_in_inventory_calendar: z.uuid().exactOptional(),
        month: z.string().exactOptional(),
        published: z.boolean().exactOptional(),
        q: z.string().exactOptional(),
        released_after: z.iso.datetime({ offset: true }).exactOptional(),
        released_before: z.iso.datetime({ offset: true }).exactOptional(),
        rss: z.boolean().exactOptional(),
        season_id: z.uuid().exactOptional(),
        series_id: z.uuid().exactOptional(),
        sort: z
          .array(
            z.enum([
              'created_at',
              'earliest_released_at',
              'released_at',
              'released_or_created_at',
              'sort_title',
              'title',
              'updated_at',
            ]),
          )
          .exactOptional(),
        year: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(EpisodeSchema).exactOptional(),
        links: LinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({ data: EpisodeSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdNextSibling: t.procedure
    .input(z.object({ id: z.uuid(), rss: z.boolean().exactOptional() }))
    .output(
      z.object({ data: EpisodeSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdPreviousSibling: t.procedure
    .input(z.object({ id: z.uuid(), rss: z.boolean().exactOptional() }))
    .output(
      z.object({ data: EpisodeSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
