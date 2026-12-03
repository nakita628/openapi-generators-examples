import { os } from '@orpc/server'
import * as z from 'zod'

export const getEpisodes = os
  .route({
    method: 'GET',
    path: '/episodes',
    tags: ['Episode'],
    summary: 'Get a list of episodes',
    description:
      'One initial filter must be provided (`ids`, `series_id`, or `season_id`), otherwise a `400 Bad Request` response\nwill be returned. Additional filters are allowed.\n\nThis API will only return episodes that your credential has permission to access, which may not be exclusive to\nyour account, depending on the filter(s) being used. Be careful to filter the results as needed.\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      'ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'page[number]': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      ),
      'page[size]': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      ),
      included_in_inventory_calendar: z.uuid().exactOptional(),
      month: z.string().exactOptional(),
      published: z.stringbool().exactOptional(),
      q: z.string().exactOptional(),
      released_after: z.iso.datetime({ offset: true }).exactOptional(),
      released_before: z.iso.datetime({ offset: true }).exactOptional(),
      rss: z.stringbool().exactOptional(),
      season_id: z.uuid().exactOptional(),
      series_id: z.uuid().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'created_at',
                'earliest_released_at',
                'released_at',
                'released_or_created_at',
                'sort_title',
                'title',
                'updated_at',
              ]),
            ),
          ),
        )
        .exactOptional(),
      year: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesId = os
  .route({
    method: 'GET',
    path: '/episodes/{id}',
    tags: ['Episode'],
    summary: 'Get a specific episode',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesIdNextSibling = os
  .route({
    method: 'GET',
    path: '/episodes/{id}/next_sibling',
    tags: ['Episode'],
    summary: 'Get the episode released right after the specified one',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.uuid(), rss: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesIdPreviousSibling = os
  .route({
    method: 'GET',
    path: '/episodes/{id}/previous_sibling',
    tags: ['Episode'],
    summary: 'Get the episode released right before the specified one',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.uuid(), rss: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
