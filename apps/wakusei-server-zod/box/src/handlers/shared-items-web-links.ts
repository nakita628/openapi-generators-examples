import { os } from '@orpc/server'
import * as z from 'zod'
import { WebLinkSchema } from '../components'

export const getSharedItemsWebLinks = os
  .route({
    method: 'GET',
    path: '/shared_items#web_links',
    tags: ['Shared links (Web Links)'],
    summary: 'Find web link for shared link',
    description:
      'Returns the web link represented by a shared link.\n\nA shared web link can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared web link when only given a shared link.',
    successDescription:
      'Returns a full web link resource if the shared link is valid and\nthe user has access to it.',
  })
  .input(
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(WebLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
