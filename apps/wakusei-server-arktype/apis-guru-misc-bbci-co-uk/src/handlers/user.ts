import { os } from '@orpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const getUserPurchases = os
  .route({
    method: 'GET',
    path: '/user/purchases',
    tags: ['User'],
    summary: 'Get user store purchases',
    description: 'Get user store purchases',
    successDescription: 'Default response',
  })
  .input(
    type({
      identity_cookie: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserRecommendations = os
  .route({
    method: 'GET',
    path: '/user/recommendations',
    tags: ['User'],
    summary: 'Get user store recommendations',
    description: 'Get user store recommendations',
    successDescription: 'Default response',
  })
  .input(
    type({
      identity_cookie: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWatching = os
  .route({
    method: 'GET',
    path: '/user/watching',
    tags: ['User'],
    summary: 'Get user watching',
    description: 'Get user watching',
    successDescription: 'Default response',
  })
  .input(
    type({
      identity_cookie: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
