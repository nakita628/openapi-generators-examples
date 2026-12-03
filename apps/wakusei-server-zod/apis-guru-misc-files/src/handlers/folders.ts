import { os } from '@orpc/server'
import * as z from 'zod'
import { FileEntitySchema } from '../components'

export const getFoldersPath = os
  .route({
    method: 'GET',
    path: '/folders/{path}',
    tags: ['folders'],
    summary: 'List Folders by path',
    description: 'List Folders by path',
    successDescription: 'A list of Folders objects.',
  })
  .input(
    z.object({
      path: z.string(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      preview_size: z.string().exactOptional(),
      search: z.string().exactOptional(),
      search_all: z.stringbool().exactOptional(),
      with_previews: z.stringbool().exactOptional(),
      with_priority_color: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(FileEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoldersPath = os
  .route({
    method: 'POST',
    path: '/folders/{path}',
    tags: ['folders'],
    summary: 'Create folder',
    description: 'Create folder',
    successStatus: 201,
    successDescription: 'The Folders object.',
  })
  .input(z.object({ path: z.string() }))
  .output(FileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
