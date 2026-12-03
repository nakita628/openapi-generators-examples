import { os } from '@orpc/server'
import { type } from 'arktype'
import { Example14Schema } from '../components'

export const getSupportedTimezones = os
  .route({
    method: 'GET',
    path: '/supported_timezones',
    tags: ['Device Info'],
    summary: 'Timezones',
    description: 'Simply returns a list of all supported timezones.',
  })
  .output(type(Example14Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
