import { os } from '@orpc/server'
import { type } from 'arktype'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

export const getPlayStatTypes = os
  .route({
    method: 'GET',
    path: '/play/stat/types',
    tags: ['plays'],
    summary: 'Types of player play stats',
    description: 'Type of play stats',
    successDescription: 'successful operation',
  })
  .output(type(PlayStatTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayStats = os
  .route({
    method: 'GET',
    path: '/play/stats',
    tags: ['plays'],
    summary: 'Play stats by play',
    description: 'Gets player stats associated by play (limit 1000)',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2013'),
      'week?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 16'),
      'team?': type('string'),
      'gameId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'athleteId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'statTypeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'seasonType?': type('string'),
      'conference?': type('string'),
    }),
  )
  .output(type(PlayStatSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayTypes = os
  .route({
    method: 'GET',
    path: '/play/types',
    tags: ['plays'],
    summary: 'Play types',
    description: 'Types of plays',
    successDescription: 'successful operation',
  })
  .output(type(PlayTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
