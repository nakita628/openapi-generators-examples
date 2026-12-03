import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      sort: v.optional(
        v.pipe(
          v.picklist(['Name', 'Size', 'CreatedDateUTC']),
          v.metadata({ examples: ['CreatedDateUTC DESC'] }),
        ),
      ),
    }),
  )
  .output(v.array(FolderSchema))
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
    v.object({
      FolderId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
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
    v.object({
      FolderId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
      Name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the folder'),
          v.metadata({ examples: ['assets'] }),
        ),
      ),
      FileCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of files in the folder'),
          v.metadata({ examples: [5] }),
        ),
      ),
      Email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The email address used to email files to the inbox. Only the inbox will have this element.',
          ),
          v.metadata({ examples: ['foo@bar.com'] }),
        ),
      ),
      IsInbox: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      Id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Xero unique identifier for a folder  Files'),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      ),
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
    v.object({
      FolderId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
