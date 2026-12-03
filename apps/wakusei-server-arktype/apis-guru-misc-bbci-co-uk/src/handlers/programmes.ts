import { os } from '@orpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const getProgrammesPid = os
  .route({
    method: 'GET',
    path: '/programmes/{pid}',
    tags: ['Programmes (TLEOs)'],
    summary: 'Programme for a given pid.',
    description: 'Get the programme for a given programme identifier.',
    successDescription: 'Default response',
  })
  .input(
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProgrammesPidEpisodes = os
  .route({
    method: 'GET',
    path: '/programmes/{pid}/episodes',
    tags: ['Episodes'],
    summary: 'Child episodes for a given programme pid.',
    description: 'Get the child episodes belonging to a given programme identifier.',
    successDescription: 'Default response',
  })
  .input(
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
