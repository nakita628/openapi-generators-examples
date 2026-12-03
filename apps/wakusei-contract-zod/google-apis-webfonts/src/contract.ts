import { oc } from '@orpc/contract'
import * as z from 'zod'
import { WebfontListSchema } from './components'

export const contract = {
  getV1Webfonts: oc
    .route({
      method: 'GET',
      path: '/v1/webfonts',
      tags: ['webfonts'],
      description:
        'Retrieves the list of fonts currently served by the Google Fonts Developer API.',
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
        capability: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['CAPABILITY_UNSPECIFIED', 'WOFF2', 'VF'])),
          )
          .exactOptional(),
        family: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .enum(['SORT_UNDEFINED', 'ALPHA', 'DATE', 'POPULARITY', 'STYLE', 'TRENDING'])
          .exactOptional(),
        subset: z.string().exactOptional(),
      }),
    )
    .output(WebfontListSchema),
}
