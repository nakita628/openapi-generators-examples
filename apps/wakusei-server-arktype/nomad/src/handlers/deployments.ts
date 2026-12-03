import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeploymentSchema } from '../components'

export const getDeployments = os
  .route({ method: 'GET', path: '/deployments', tags: ['Deployments'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(type(DeploymentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
