import { os } from '@orpc/server'
import * as v from 'valibot'
import { TeamSchema, TeamSimpleSchema } from '../components'

export const getTeamsPageNum = os
  .route({
    method: 'GET',
    path: '/teams/{page_num}',
    tags: ['team', 'list'],
    description: 'Gets a list of `Team` objects, paginated in groups of 500.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      page_num: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsPageNumKeys = os
  .route({
    method: 'GET',
    path: '/teams/{page_num}/keys',
    tags: ['team', 'list'],
    description:
      'Gets a list of Team keys, paginated in groups of 500. (Note, each page will not have 500 teams, but will include the teams within that range of 500.)',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      page_num: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsPageNumSimple = os
  .route({
    method: 'GET',
    path: '/teams/{page_num}/simple',
    tags: ['team', 'list'],
    description: 'Gets a list of short form `Team_Simple` objects, paginated in groups of 500.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      page_num: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(TeamSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsYearPageNum = os
  .route({
    method: 'GET',
    path: '/teams/{year}/{page_num}',
    tags: ['team', 'list'],
    description:
      'Gets a list of `Team` objects that competed in the given year, paginated in groups of 500.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_num: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsYearPageNumKeys = os
  .route({
    method: 'GET',
    path: '/teams/{year}/{page_num}/keys',
    tags: ['team', 'list'],
    description:
      'Gets a list Team Keys that competed in the given year, paginated in groups of 500.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_num: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.array(v.string()), v.description('Array of Team Keys')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsYearPageNumSimple = os
  .route({
    method: 'GET',
    path: '/teams/{year}/{page_num}/simple',
    tags: ['team', 'list'],
    description:
      'Gets a list of short form `Team_Simple` objects that competed in the given year, paginated in groups of 500.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page_num: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(TeamSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
