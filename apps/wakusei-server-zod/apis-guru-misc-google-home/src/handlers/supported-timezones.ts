import { os } from '@orpc/server'
import * as z from 'zod'
import { Example14Schema } from '../components'

export const getSupportedTimezones = os
  .route({
    method: 'GET',
    path: '/supported_timezones',
    tags: ['Device Info'],
    summary: 'Timezones',
    description: 'Simply returns a list of all supported timezones.',
  })
  .output(z.array(Example14Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
