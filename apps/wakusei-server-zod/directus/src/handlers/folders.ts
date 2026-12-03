import { os } from '@orpc/server'
import * as z from 'zod'
import { FoldersSchema, MetadataSchema } from '../components'

export const getFolders = os
  .route({
    method: 'GET',
    path: '/folders',
    tags: ['Folders'],
    summary: 'List Folders',
    description: 'List the folders.',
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
    z.object({
      data: z.array(FoldersSchema).exactOptional(),
      meta: MetadataSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFolders = os
  .route({
    method: 'POST',
    path: '/folders',
    tags: ['Folders'],
    summary: 'Create a Folder',
    description: 'Create a new folder.',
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
      name: z.string().meta({ description: 'Name of the folder.', examples: ['Amsterdam'] }),
      parent: z
        .int()
        .meta({
          description: 'Unique identifier of the parent folder. This allows for nested folders.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: FoldersSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFolders = os
  .route({
    method: 'DELETE',
    path: '/folders',
    tags: ['Folders'],
    summary: 'Delete Multiple Folders',
    description: 'Delete multiple existing folders.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFolders = os
  .route({
    method: 'PATCH',
    path: '/folders',
    tags: ['Folders'],
    summary: 'Update Multiple Folders',
    description: 'Update multiple folders at the same time.',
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
      data: z
        .object({
          name: z.string().meta({ description: 'Name of the folder.', examples: ['Amsterdam'] }),
          parent: z
            .int()
            .meta({
              description:
                'Unique identifier of the parent folder. This allows for nested folders.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      keys: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(FoldersSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersId = os
  .route({
    method: 'GET',
    path: '/folders/{id}',
    tags: ['Folders'],
    summary: 'Retrieve a Folder',
    description: 'Retrieve a single folder by unique identifier.',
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
  .output(z.object({ data: FoldersSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersId = os
  .route({
    method: 'DELETE',
    path: '/folders/{id}',
    tags: ['Folders'],
    summary: 'Delete a Folder',
    description: 'Delete an existing folder',
    successDescription: 'Successful request',
  })
  .input(z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFoldersId = os
  .route({
    method: 'PATCH',
    path: '/folders/{id}',
    tags: ['Folders'],
    summary: 'Update a Folder',
    description: 'Update an existing folder',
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
      name: z
        .string()
        .meta({ description: "Name of the folder. Can't be null or empty." })
        .exactOptional(),
      parent: z
        .int()
        .meta({
          description: 'Unique identifier of the parent folder. This allows for nested folders.',
          examples: [3],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: FoldersSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
