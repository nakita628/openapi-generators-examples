import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
