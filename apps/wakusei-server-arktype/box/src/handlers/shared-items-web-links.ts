import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(WebLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
