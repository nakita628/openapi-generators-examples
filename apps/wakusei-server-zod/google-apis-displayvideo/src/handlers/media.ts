import { os } from '@orpc/server'
import * as z from 'zod'
import { GoogleBytestreamMediaSchema } from '../components'

export const postMediaResourceName = os
  .route({
    method: 'POST',
    path: '/media/{resourceName}',
    tags: ['media'],
    description:
      'Uploads media. Upload is supported on the URI `/upload/media/{resource_name=**}?upload_type=media.` **Note**: Upload requests will not be successful without including `upload_type=media` query string.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resourceName: z.string(),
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
  .output(GoogleBytestreamMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
