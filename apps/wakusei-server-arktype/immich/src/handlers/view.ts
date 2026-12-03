import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssetResponseDtoSchema } from '../components'

export const getViewFolder = os
  .route({
    method: 'GET',
    path: '/view/folder',
    tags: ['Views'],
    summary: 'Retrieve assets by original path',
    description: 'Retrieve assets that are children of a specific folder.',
  })
  .input(type({ path: type('string') }))
  .output(type(AssetResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getViewFolderUniquePaths = os
  .route({
    method: 'GET',
    path: '/view/folder/unique-paths',
    tags: ['Views'],
    summary: 'Retrieve unique paths',
    description: 'Retrieve a list of unique folder paths from asset original paths.',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
