import { os } from '@orpc/server'
import { type } from 'arktype'
import { Example15Schema } from '../components'

export const getSupportedLocales = os
  .route({
    method: 'GET',
    path: '/supported_locales',
    tags: ['Device Info'],
    summary: 'Locales',
    description: 'Simply returns a list of all supported locales.',
  })
  .output(type(Example15Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
