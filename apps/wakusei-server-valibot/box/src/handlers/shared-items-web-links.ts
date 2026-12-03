import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(WebLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
