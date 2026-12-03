import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIconsSetTimeOfDayFirst = os
  .route({
    method: 'GET',
    path: '/icons/{set}/{timeOfDay}/{first}',
    description: 'Returns a forecast icon. Icon services in API are deprecated.',
    deprecated: true,
    successDescription: 'success',
  })
  .input(
    type({
      set: type('string'),
      timeOfDay: type('string'),
      first: type('string'),
      'size?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'small' | 'medium' | 'large'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 10 & number.integer <= 500'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'fontsize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 24'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIconsSetTimeOfDayFirstSecond = os
  .route({
    method: 'GET',
    path: '/icons/{set}/{timeOfDay}/{first}/{second}',
    description: 'Returns a forecast icon. Icon services in API are deprecated.',
    deprecated: true,
    successDescription: 'success',
  })
  .input(
    type({
      set: type('string'),
      timeOfDay: type('string'),
      first: type('string'),
      second: type('string'),
      'size?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'small' | 'medium' | 'large'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 10 & number.integer <= 500'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'fontsize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 24'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIcons = os
  .route({
    method: 'GET',
    path: '/icons',
    description:
      'Returns a list of icon codes and textual descriptions. Icon services in API are deprecated.',
    deprecated: true,
    successDescription: 'success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
