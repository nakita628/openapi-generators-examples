import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'sort?': type("'Name' | 'Size' | 'CreatedDateUTC'") }))
  .output(type(FolderSchema).array())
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
  .input(type({ FolderId: type('string.uuid') }))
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
    type({
      FolderId: type('string.uuid'),
      'Name?': type('string').describe('The name of the folder'),
      'FileCount?': type('number.integer').describe('The number of files in the folder'),
      'Email?': type('string').describe(
        'The email address used to email files to the inbox. Only the inbox will have this element.',
      ),
      'IsInbox?': type('boolean').describe(
        'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
      ),
      'Id?': type('string.uuid').describe('Xero unique identifier for a folder  Files'),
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
  .input(type({ FolderId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
