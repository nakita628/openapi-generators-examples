import { os } from '@orpc/server'
import * as z from 'zod'
import { AssetResponseDtoSchema } from '../components'

export const getViewFolder = os
  .route({
    method: 'GET',
    path: '/view/folder',
    tags: ['Views'],
    summary: 'Retrieve assets by original path',
    description: 'Retrieve assets that are children of a specific folder.',
  })
  .input(z.object({ path: z.string() }))
  .output(z.array(AssetResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getViewFolderUniquePaths = os
  .route({
    method: 'GET',
    path: '/view/folder/unique-paths',
    tags: ['Views'],
    summary: 'Retrieve unique paths',
    description: 'Retrieve a list of unique folder paths from asset original paths.',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
