import { os } from '@orpc/server'
import * as z from 'zod'
import { MetadataSchema, VersionsSchema } from '../components'

export const getVersions = os
  .route({
    method: 'GET',
    path: '/versions',
    tags: ['Versions'],
    summary: 'List Content Versions',
    description: 'Get all Content Versions.',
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
      data: z.array(VersionsSchema).exactOptional(),
      meta: MetadataSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersions = os
  .route({
    method: 'POST',
    path: '/versions',
    tags: ['Versions'],
    summary: 'Create Multiple Content Versions',
    description: 'Create multiple new Content Versions.',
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
    }),
  )
  .output(z.object({ data: VersionsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersions = os
  .route({
    method: 'DELETE',
    path: '/versions',
    tags: ['Versions'],
    summary: 'Delete Multiple Content Versions',
    description: 'Delete multiple existing Content Versions.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVersions = os
  .route({
    method: 'PATCH',
    path: '/versions',
    tags: ['Versions'],
    summary: 'Update Multiple Content Versions',
    description: 'Update multiple Content Versions at the same time.',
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
      data: z.union([VersionsSchema]).exactOptional(),
      keys: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(VersionsSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionsId = os
  .route({
    method: 'GET',
    path: '/versions/{id}',
    tags: ['Versions'],
    summary: 'Retrieve a Content Version',
    description: 'Retrieve a single Content Version by unique identifier.',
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
  .output(z.object({ data: VersionsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionsId = os
  .route({
    method: 'DELETE',
    path: '/versions/{id}',
    tags: ['Versions'],
    summary: 'Delete a Content Version',
    description: 'Delete an existing Content Version.',
    successDescription: 'Successful request',
  })
  .input(z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVersionsId = os
  .route({
    method: 'PATCH',
    path: '/versions/{id}',
    tags: ['Versions'],
    summary: 'Update a Content Version',
    description: 'Update an existing Content Version.',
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
  .output(z.object({ data: VersionsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionsIdSave = os
  .route({
    method: 'POST',
    path: '/versions/{id}/save',
    tags: ['Versions'],
    summary: 'Save to a Content Version',
    description: 'Save item changes to an existing Content Version.',
    successDescription: 'Successful request',
  })
  .input(z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionsIdCompare = os
  .route({
    method: 'GET',
    path: '/versions/{id}/compare',
    tags: ['Versions'],
    summary: 'Compare a Content Version',
    description: 'Compare an existing Content Version with the main version of the item.',
    successDescription: 'Successful request',
  })
  .input(z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }))
  .output(z.object({ data: z.object({}).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionsIdPromote = os
  .route({
    method: 'POST',
    path: '/versions/{id}/promote',
    tags: ['Versions'],
    summary: 'Promote a Content Version',
    description:
      'Pass the current hash of the main version of the item (obtained from the `compare` endpoint) along with an optional array of field names of which the values are to be promoted (by default, all fields are selected).',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
      mainHash: z
        .string()
        .meta({ description: 'Hash of the main version of the item to be promoted.' })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description: 'Optional array of field names of which the values are to be promoted.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
