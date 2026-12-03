import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SsoStrategyEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
