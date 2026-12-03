import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFolders = os
  .route({
    method: 'GET',
    path: '/folders/',
    tags: ['PDF'],
    summary: 'Get a list of all folders',
    successDescription: 'enumerate all folders',
  })
  .input(v.object({ parent_folder_id: v.optional(v.string()) }))
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          parent_folder_id: v.nullable(v.string()),
          path: v.string(),
        }),
      ),
    ),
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
  .input(
    v.pipe(
      v.object({
        folder: v.object({ name: v.string(), parent_folder_id: v.optional(v.string()) }),
      }),
      v.metadata({ examples: [{ folder: { name: 'Folder 3' } }] }),
    ),
  )
  .output(
    v.partial(
      v.object({
        id: v.string(),
        name: v.string(),
        parent_folder_id: v.nullable(v.string()),
        path: v.string(),
      }),
    ),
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
  .input(v.object({ folder_id: v.string() }))
  .output(
    v.partial(
      v.object({
        id: v.string(),
        name: v.string(),
        parent_folder_id: v.nullable(v.string()),
        path: v.string(),
      }),
    ),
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
  .input(v.object({ folder_id: v.string(), parent_folder_id: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        id: v.string(),
        name: v.string(),
        parent_folder_id: v.nullable(v.string()),
        path: v.string(),
      }),
    ),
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
  .input(v.object({ folder_id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
