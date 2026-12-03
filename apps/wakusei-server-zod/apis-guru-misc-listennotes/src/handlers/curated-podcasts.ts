import { os } from '@orpc/server'
import * as z from 'zod'
import { CuratedListFullSchema, GetCuratedPodcastsResponseSchema } from '../components'

export const getCuratedPodcasts = os
  .route({
    method: 'GET',
    path: '/curated_podcasts',
    tags: ['Directory API'],
    summary: 'Fetch curated lists of podcasts',
    description:
      "A bunch of curated lists from online media. For each list, you'll get basic info of up to 5 podcasts. To get detailed meta data of all podcasts in a specific list, you need to use `GET /curated_podcasts/{id}`. We add new curated lists to the database on a daily basis.\n",
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(GetCuratedPodcastsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCuratedPodcastsId = os
  .route({
    method: 'GET',
    path: '/curated_podcasts/{id}',
    tags: ['Directory API'],
    summary: 'Fetch a curated list of podcasts by id',
    description:
      'Get detailed meta data of all podcasts in a specific curated list.\nThis endpoint returns same data as https://www.listennotes.com/curated-podcasts/\n',
  })
  .input(z.object({ id: z.string().meta({ examples: ['SDFKduyJ47r'] }) }))
  .output(CuratedListFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
