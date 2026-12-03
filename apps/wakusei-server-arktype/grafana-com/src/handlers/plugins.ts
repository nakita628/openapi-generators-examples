import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormattedApiPluginSchema } from '../components'

export const getPluginsSlug = os
  .route({
    method: 'GET',
    path: '/plugins/{slug}',
    tags: ['plugins'],
    summary: 'Fetches a plugin by slug or id',
  })
  .input(type({ slug: type('string'), 'version?': type('string') }))
  .output(FormattedApiPluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
