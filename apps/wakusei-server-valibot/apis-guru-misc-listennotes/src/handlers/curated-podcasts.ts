import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['SDFKduyJ47r'] })) }))
  .output(CuratedListFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
