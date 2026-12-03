import { os } from '@orpc/server'
import * as z from 'zod'

export const getFolders = os
  .route({
    method: 'GET',
    path: '/folders/',
    tags: ['PDF'],
    summary: 'Get a list of all folders',
    successDescription: 'enumerate all folders',
  })
  .input(z.object({ parent_folder_id: z.string().exactOptional() }))
  .output(
    z.array(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        parent_folder_id: z.string().nullable().exactOptional(),
        path: z.string().exactOptional(),
      }),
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
    z
      .object({
        folder: z.object({ name: z.string(), parent_folder_id: z.string().exactOptional() }),
      })
      .meta({ examples: [{ folder: { name: 'Folder 3' } }] }),
  )
  .output(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      parent_folder_id: z.string().nullable().exactOptional(),
      path: z.string().exactOptional(),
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
  .input(z.object({ folder_id: z.string() }))
  .output(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      parent_folder_id: z.string().nullable().exactOptional(),
      path: z.string().exactOptional(),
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
  .input(z.object({ folder_id: z.string(), parent_folder_id: z.string().exactOptional() }))
  .output(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      parent_folder_id: z.string().nullable().exactOptional(),
      path: z.string().exactOptional(),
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
  .input(z.object({ folder_id: z.string(), name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
