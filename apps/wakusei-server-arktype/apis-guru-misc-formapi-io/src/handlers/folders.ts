import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFolders = os
  .route({
    method: 'GET',
    path: '/folders/',
    tags: ['PDF'],
    summary: 'Get a list of all folders',
    successDescription: 'enumerate all folders',
  })
  .input(type({ 'parent_folder_id?': type('string') }))
  .output(
    type(
      type({
        'id?': 'string',
        'name?': 'string',
        'parent_folder_id?': 'string | null',
        'path?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFolders = os
  .route({
    method: 'POST',
    path: '/folders/',
    tags: ['PDF'],
    summary: 'Create a folder',
    successDescription: 'folder created inside another folder',
  })
  .input(type({ folder: type({ name: 'string', 'parent_folder_id?': 'string' }) }))
  .output(
    type({
      'id?': 'string',
      'name?': 'string',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/folders/{folder_id}',
    tags: ['PDF'],
    summary: 'Delete a folder',
    successDescription: 'folder is empty',
  })
  .input(type({ folder_id: type('string') }))
  .output(
    type({
      'id?': 'string',
      'name?': 'string',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoldersFolderIdMove = os
  .route({
    method: 'POST',
    path: '/folders/{folder_id}/move',
    tags: ['PDF'],
    summary: 'Move a folder',
    successDescription: 'move to root folder',
  })
  .input(type({ folder_id: type('string'), 'parent_folder_id?': type('string') }))
  .output(
    type({
      'id?': 'string',
      'name?': 'string',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFoldersFolderIdRename = os
  .route({
    method: 'POST',
    path: '/folders/{folder_id}/rename',
    tags: ['PDF'],
    summary: 'Rename a folder',
    successDescription: 'successful rename',
  })
  .input(type({ folder_id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
