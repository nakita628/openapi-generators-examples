import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      identity_cookie: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
    v.object({
      identity_cookie: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
    v.object({
      identity_cookie: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
