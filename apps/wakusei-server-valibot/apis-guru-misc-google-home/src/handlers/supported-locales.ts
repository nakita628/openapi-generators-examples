import { os } from '@orpc/server'
import * as v from 'valibot'
import { Example15Schema } from '../components'

export const getSupportedLocales = os
  .route({
    method: 'GET',
    path: '/supported_locales',
    tags: ['Device Info'],
    summary: 'Locales',
    description: 'Simply returns a list of all supported locales.',
  })
  .output(v.array(Example15Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
