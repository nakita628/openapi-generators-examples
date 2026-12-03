import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      resourceName: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleBytestreamMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
