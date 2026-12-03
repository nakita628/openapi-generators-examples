import { os } from '@orpc/server'
import * as z from 'zod'
import { FolderSchema } from '../components'

export const getFolders = os
  .route({
    method: 'GET',
    path: '/Folders',
    tags: ['Files'],
    summary: 'Retrieves folders',
    description: 'By passing in the appropriate options, you can search for available folders',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      sort: z
        .enum(['Name', 'Size', 'CreatedDateUTC'])
        .meta({ examples: ['CreatedDateUTC DESC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFolders = os
  .route({
    method: 'POST',
    path: '/Folders',
    tags: ['Files'],
    summary: 'Creates a new folder',
    description: 'By passing in the appropriate properties, you can create a new folder',
    successDescription: 'search results matching criteria',
  })
  .input(FolderSchema)
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersFolderId = os
  .route({
    method: 'GET',
    path: '/Folders/{FolderId}',
    tags: ['Files'],
    summary: 'Retrieves specific folder by using a unique folder ID',
    description: 'By passing in the appropriate ID, you can search for specific folder',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersFolderId = os
  .route({
    method: 'PUT',
    path: '/Folders/{FolderId}',
    tags: ['Files'],
    summary: 'Updates an existing folder',
    description: 'By passing in the appropriate ID and properties, you can update a folder',
    successDescription: 'return the updated object',
  })
  .input(
    z.object({
      FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      Name: z
        .string()
        .meta({ description: 'The name of the folder', examples: ['assets'] })
        .exactOptional(),
      FileCount: z
        .int()
        .meta({ description: 'The number of files in the folder', examples: [5] })
        .exactOptional(),
      Email: z
        .string()
        .meta({
          description:
            'The email address used to email files to the inbox. Only the inbox will have this element.',
          examples: ['foo@bar.com'],
        })
        .exactOptional(),
      IsInbox: z
        .boolean()
        .meta({
          description:
            'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
          examples: [true],
        })
        .exactOptional(),
      Id: z
        .uuid()
        .meta({
          description: 'Xero unique identifier for a folder  Files',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        })
        .exactOptional(),
    }),
  )
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/Folders/{FolderId}',
    tags: ['Files'],
    summary: 'Deletes a folder',
    description: 'By passing in the appropriate ID, you can delete a folder',
    successStatus: 204,
    successDescription: 'Successful deletion - return response 204 no content',
  })
  .input(
    z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
