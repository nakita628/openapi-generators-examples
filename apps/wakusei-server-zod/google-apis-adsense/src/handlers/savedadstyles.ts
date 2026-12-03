import { os } from '@orpc/server'
import * as z from 'zod'
import { SavedAdStyleSchema, SavedAdStylesSchema } from '../components'

export const getSavedadstyles = os
  .route({
    method: 'GET',
    path: '/savedadstyles',
    tags: ['savedadstyles'],
    description: "List all saved ad styles in the user's account.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(SavedAdStylesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedadstylesSavedAdStyleId = os
  .route({
    method: 'GET',
    path: '/savedadstyles/{savedAdStyleId}',
    tags: ['savedadstyles'],
    description: "Get a specific saved ad style from the user's account.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      savedAdStyleId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(SavedAdStyleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
