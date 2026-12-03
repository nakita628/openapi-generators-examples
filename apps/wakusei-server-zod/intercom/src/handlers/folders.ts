import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [50] })
        .exactOptional(),
      parent_folder_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      type: z
        .literal('list')
        .meta({ examples: ['list'] })
        .exactOptional(),
      data: z
        .array(FolderSchema)
        .meta({
          description:
            'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
        })
        .exactOptional(),
      total_count: z
        .int()
        .meta({ description: 'Total number of folders', examples: [2] })
        .exactOptional(),
      pages: PagesLinkSchema.exactOptional(),
    }),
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
    z.object({
      folder: z.object({
        name: z
          .string()
          .meta({ description: 'The name of the folder', examples: ['Product Documentation'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the folder',
            examples: ['Internal product documentation'],
          })
          .exactOptional(),
        emoji: z
          .string()
          .meta({ description: 'An emoji for the folder', examples: ['📚'] })
          .exactOptional(),
        parent_folder_id: z
          .int()
          .nullable()
          .meta({ description: 'The ID of the parent folder', examples: [null] })
          .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      folder: z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the folder',
            examples: ['Updated Product Documentation'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the folder',
            examples: ['Updated internal product documentation'],
          })
          .exactOptional(),
        emoji: z
          .string()
          .meta({ description: 'An emoji for the folder', examples: ['📖'] })
          .exactOptional(),
        parent_folder_id: z
          .int()
          .nullable()
          .meta({
            description:
              'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
            examples: [null],
          })
          .exactOptional(),
      }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeletedFolderObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
