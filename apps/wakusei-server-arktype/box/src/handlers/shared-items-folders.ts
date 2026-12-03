import { os } from '@orpc/server'
import { type } from 'arktype'
import { FolderFullSchema } from '../components'

export const getSharedItemsFolders = os
  .route({
    method: 'GET',
    path: '/shared_items#folders',
    tags: ['Shared links (Folders)'],
    summary: 'Find folder for shared link',
    description:
      'Return the folder represented by a shared link.\n\nA shared folder can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared folder when only given a shared link.',
    successDescription:
      'Returns a full folder resource if the shared link is valid and\nthe user has access to it.',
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
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
