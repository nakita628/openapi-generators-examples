import { os } from '@orpc/server'
import { type } from 'arktype'
import { CSIPluginListStubSchema } from '../components'

export const getPlugins = os
  .route({ method: 'GET', path: '/plugins', tags: ['Plugins'] })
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
  .output(type(CSIPluginListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
