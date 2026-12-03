import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page_num: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TeamSchema))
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
    z.object({
      page_num: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(z.string()))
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
    z.object({
      page_num: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TeamSimpleSchema))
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page_num: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TeamSchema))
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page_num: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(z.string()).meta({ description: 'Array of Team Keys' }))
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page_num: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TeamSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
