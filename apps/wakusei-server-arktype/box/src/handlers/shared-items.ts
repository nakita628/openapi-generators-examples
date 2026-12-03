import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileFullSchema } from '../components'

export const getSharedItems = os
  .route({
    method: 'GET',
    path: '/shared_items',
    tags: ['Shared links (Files)'],
    summary: 'Find file for shared link',
    description:
      'Returns the file represented by a shared link.\n\nA shared file can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared file when only given a shared link.\n\nThe `shared_link_permission_options` array field can be returned\nby requesting it in the `fields` query parameter.',
    successDescription:
      'Returns a full file resource if the shared link is valid and\nthe user has access to it.',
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
  .output(FileFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
