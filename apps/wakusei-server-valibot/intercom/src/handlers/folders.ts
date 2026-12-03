import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeletedFolderObjectSchema, FolderSchema, PagesLinkSchema } from '../components'

export const getFolders = os
  .route({
    method: 'GET',
    path: '/folders',
    tags: ['Folders'],
    summary: 'List all folders',
    description:
      'You can fetch a list of all folders for organizing content by making a GET request to `https://api.intercom.io/folders`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
    successDescription:
      'successful. `pages.page` and `pages.per_page` are returned as strings when you send `page` and `per_page` in the request, and as integers otherwise.',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [50] }),
        ),
      ),
      parent_folder_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        type: v.pipe(v.literal('list'), v.metadata({ examples: ['list'] })),
        data: v.pipe(
          v.array(FolderSchema),
          v.description(
            'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
          ),
        ),
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of folders'),
          v.metadata({ examples: [2] }),
        ),
        pages: PagesLinkSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFolders = os
  .route({
    method: 'POST',
    path: '/folders',
    tags: ['Folders'],
    summary: 'Create a folder',
    description:
      'You can create a new folder for organizing content by making a POST request to `https://api.intercom.io/folders`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'folder created',
  })
  .input(
    v.object({
      folder: v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the folder'),
          v.metadata({ examples: ['Product Documentation'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the folder'),
            v.metadata({ examples: ['Internal product documentation'] }),
          ),
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.description('An emoji for the folder'),
            v.metadata({ examples: ['📚'] }),
          ),
        ),
        parent_folder_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The ID of the parent folder'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    }),
  )
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersId = os
  .route({
    method: 'GET',
    path: '/folders/{id}',
    tags: ['Folders'],
    summary: 'Retrieve a folder',
    description:
      'You can fetch the details of a single folder by making a GET request to `https://api.intercom.io/folders/<id>`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'folder found',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersId = os
  .route({
    method: 'PUT',
    path: '/folders/{id}',
    tags: ['Folders'],
    summary: 'Update a folder',
    description:
      'You can update a folder by making a PUT request to `https://api.intercom.io/folders/<id>`.\n\nFields you leave out keep their current values. Send `parent_folder_id` as `null` to move the folder to the top level. Folder names longer than 191 characters are truncated.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'folder updated',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      folder: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the folder'),
            v.metadata({ examples: ['Updated Product Documentation'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('The description of the folder'),
            v.metadata({ examples: ['Updated internal product documentation'] }),
          ),
          emoji: v.pipe(
            v.string(),
            v.description('An emoji for the folder'),
            v.metadata({ examples: ['📖'] }),
          ),
          parent_folder_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    }),
  )
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersId = os
  .route({
    method: 'DELETE',
    path: '/folders/{id}',
    tags: ['Folders'],
    summary: 'Delete a folder',
    description:
      'You can delete a folder (if it contains no content) by making a DELETE request to `https://api.intercom.io/folders/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'folder deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeletedFolderObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
