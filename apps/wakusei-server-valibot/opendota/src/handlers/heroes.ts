import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHeroes = os
  .route({
    method: 'GET',
    path: '/heroes',
    tags: ['heroes'],
    summary: 'GET /heroes',
    description: 'Get hero data',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHeroesHeroIdMatches = os
  .route({
    method: 'GET',
    path: '/heroes/{hero_id}/matches',
    tags: ['heroes'],
    summary: 'GET /heroes/{hero_id}/matches',
    description: 'Get recent matches with a hero',
    successDescription: 'Success',
  })
  .input(
    v.object({
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHeroesHeroIdMatchups = os
  .route({
    method: 'GET',
    path: '/heroes/{hero_id}/matchups',
    tags: ['heroes'],
    summary: 'GET /heroes/{hero_id}/matchups',
    description: 'Get results against other heroes for a hero',
    successDescription: 'Success',
  })
  .input(
    v.object({
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHeroesHeroIdDurations = os
  .route({
    method: 'GET',
    path: '/heroes/{hero_id}/durations',
    tags: ['heroes'],
    summary: 'GET /heroes/{hero_id}/durations',
    description: 'Get hero performance over a range of match durations',
    successDescription: 'Success',
  })
  .input(
    v.object({
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHeroesHeroIdPlayers = os
  .route({
    method: 'GET',
    path: '/heroes/{hero_id}/players',
    tags: ['heroes'],
    summary: 'GET /heroes/{hero_id}/players',
    description: 'Get players who have played this hero',
    successDescription: 'Success',
  })
  .input(
    v.object({
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHeroesHeroIdItemPopularity = os
  .route({
    method: 'GET',
    path: '/heroes/{hero_id}/itemPopularity',
    tags: ['heroes'],
    summary: 'GET /heroes/{hero_id}/itemPopularity',
    description:
      'Get item popularity of hero categoried by start, early, mid and late game, analyzed from professional games',
    successDescription: 'Success',
  })
  .input(
    v.object({
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
