import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormattedApiPluginSchema } from '../components'

export const getPluginsSlug = os
  .route({
    method: 'GET',
    path: '/plugins/{slug}',
    tags: ['plugins'],
    summary: 'Fetches a plugin by slug or id',
  })
  .input(v.object({ slug: v.string(), version: v.optional(v.string()) }))
  .output(FormattedApiPluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
