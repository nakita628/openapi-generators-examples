import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'parent_folder_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'type?': "'list'",
      'data?': type(FolderSchema)
        .array()
        .describe(
          'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
        ),
      'total_count?': type('number.integer').describe('Total number of folders'),
      'pages?': PagesLinkSchema,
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
    type({
      folder: type({
        name: type('string').describe('The name of the folder'),
        'description?': type('string').describe('The description of the folder'),
        'emoji?': type('string').describe('An emoji for the folder'),
        'parent_folder_id?': type('number.integer | null').describe('The ID of the parent folder'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      folder: type({
        'name?': type('string').describe('The name of the folder'),
        'description?': type('string').describe('The description of the folder'),
        'emoji?': type('string').describe('An emoji for the folder'),
        'parent_folder_id?': type('number.integer | null').describe(
          'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
        ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeletedFolderObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
