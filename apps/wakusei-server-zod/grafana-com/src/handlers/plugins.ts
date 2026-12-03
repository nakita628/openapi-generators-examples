import { os } from '@orpc/server'
import * as z from 'zod'
import { FormattedApiPluginSchema } from '../components'

export const getPluginsSlug = os
  .route({
    method: 'GET',
    path: '/plugins/{slug}',
    tags: ['plugins'],
    summary: 'Fetches a plugin by slug or id',
  })
  .input(z.object({ slug: z.string(), version: z.string().exactOptional() }))
  .output(FormattedApiPluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
