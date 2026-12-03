import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      aggregate: z
        .object({
          count: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          countDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sum: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sumDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avg: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avgDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          min: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          max: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
        })
        .exactOptional(),
      groupBy: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      deep: z.object({}).exactOptional(),
      alias: z.object({}).exactOptional(),
      export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
      backlink: z.stringbool().default(true).exactOptional(),
      meta: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['total_count', 'filter_count'])),
          ),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(FilesSchema).exactOptional(), meta: MetadataSchema.exactOptional() }),
  )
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
  .input(z.object({ data: z.string().exactOptional() }))
  .output(z.object({ data: FilesSchema.exactOptional() }))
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      data: z.object({ data: z.string().exactOptional() }).exactOptional(),
      keys: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(FilesSchema).exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: FilesSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }))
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
    z.object({
      id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
          examples: ['User Avatar'],
        })
        .exactOptional(),
      filename_download: z
        .string()
        .meta({ description: 'Preferred filename when file is downloaded.' })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'Description for the file.' })
        .exactOptional(),
      folder: z
        .xor([z.string(), FoldersSchema])
        .nullable()
        .meta({ description: 'Virtual folder where this file resides in.', examples: [null] })
        .exactOptional(),
      tags: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            'Tags for the file. Is automatically populated based on Exif data for images.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: FilesSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
