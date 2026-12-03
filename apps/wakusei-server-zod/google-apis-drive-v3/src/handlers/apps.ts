import { os } from '@orpc/server'
import * as z from 'zod'
import { AppListSchema, AppSchema } from '../components'

export const getApps = os
  .route({
    method: 'GET',
    path: '/apps',
    tags: ['apps'],
    description: "Lists a user's installed apps.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      appFilterExtensions: z.string().exactOptional(),
      appFilterMimeTypes: z.string().exactOptional(),
      languageCode: z.string().exactOptional(),
    }),
  )
  .output(AppListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppId = os
  .route({
    method: 'GET',
    path: '/apps/{appId}',
    tags: ['apps'],
    description: 'Gets a specific app.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      appId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
