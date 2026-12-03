import { os } from '@orpc/server'
import * as v from 'valibot'
import { SsoStrategyEntitySchema } from '../components'

export const getSsoStrategies = os
  .route({
    method: 'GET',
    path: '/sso_strategies',
    tags: ['sso_strategies'],
    summary: 'List Sso Strategies',
    description: 'List Sso Strategies',
    successDescription: 'A list of SsoStrategies objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(SsoStrategyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSsoStrategiesId = os
  .route({
    method: 'GET',
    path: '/sso_strategies/{id}',
    tags: ['sso_strategies'],
    summary: 'Show Sso Strategy',
    description: 'Show Sso Strategy',
    successDescription: 'The SsoStrategies object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(SsoStrategyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSsoStrategiesIdSync = os
  .route({
    method: 'POST',
    path: '/sso_strategies/{id}/sync',
    tags: ['sso_strategies'],
    summary: 'Synchronize provisioning data with the SSO remote server.',
    description: 'Synchronize provisioning data with the SSO remote server.',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
