import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilesSchema, FoldersSchema, MetadataSchema } from '../components'

export const getFiles = os
  .route({
    method: 'GET',
    path: '/files',
    tags: ['Files'],
    summary: 'List Files',
    description: 'List the files.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      aggregate: v.optional(
        v.partial(
          v.object({
            count: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            countDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sum: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sumDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avg: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avgDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            min: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            max: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
          }),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deep: v.optional(v.object({})),
      alias: v.optional(v.object({})),
      export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      meta: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['total_count', 'filter_count'])),
          ),
        ]),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(FilesSchema), meta: MetadataSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles = os
  .route({
    method: 'POST',
    path: '/files',
    tags: ['Files'],
    summary: 'Create a File',
    description: 'Create a new file',
    successDescription: 'Successful request',
  })
  .input(v.partial(v.object({ data: v.string() })))
  .output(v.partial(v.object({ data: FilesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFiles = os
  .route({
    method: 'DELETE',
    path: '/files',
    tags: ['Files'],
    summary: 'Delete Multiple Files',
    description: 'Delete multiple existing files.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFiles = os
  .route({
    method: 'PATCH',
    path: '/files',
    tags: ['Files'],
    summary: 'Update Multiple Files',
    description: 'Update multiple files at the same time.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      data: v.optional(v.partial(v.object({ data: v.string() }))),
      keys: v.optional(v.array(v.string())),
    }),
  )
  .output(v.partial(v.object({ data: v.array(FilesSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesId = os
  .route({
    method: 'GET',
    path: '/files/{id}',
    tags: ['Files'],
    summary: 'Retrieve a Files',
    description: 'Retrieve a single file by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: FilesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesId = os
  .route({
    method: 'DELETE',
    path: '/files/{id}',
    tags: ['Files'],
    summary: 'Delete a File',
    description: 'Delete an existing file.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFilesId = os
  .route({
    method: 'PATCH',
    path: '/files/{id}',
    tags: ['Files'],
    summary: 'Update a File',
    description: "Update an existing file, and/or replace it's file contents.",
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
          ),
          v.metadata({ examples: ['User Avatar'] }),
        ),
      ),
      filename_download: v.optional(
        v.pipe(v.string(), v.description('Preferred filename when file is downloaded.')),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Description for the file.')),
      ),
      folder: v.optional(
        v.pipe(
          v.nullable(v.union([v.string(), FoldersSchema])),
          v.description('Virtual folder where this file resides in.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Tags for the file. Is automatically populated based on Exif data for images.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: FilesSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
