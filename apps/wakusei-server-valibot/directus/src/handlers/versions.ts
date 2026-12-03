import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: v.array(VersionsSchema), meta: MetadataSchema })))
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
    }),
  )
  .output(v.partial(v.object({ data: VersionsSchema })))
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
      data: v.optional(v.union([VersionsSchema])),
      keys: v.optional(v.array(v.string())),
    }),
  )
  .output(v.partial(v.object({ data: v.array(VersionsSchema) })))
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
  .output(v.partial(v.object({ data: VersionsSchema })))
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
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
    }),
  )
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
  .output(v.partial(v.object({ data: VersionsSchema })))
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
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
    }),
  )
  .output(v.partial(v.object({})))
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
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
    }),
  )
  .output(v.partial(v.object({ data: v.object({}) })))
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      mainHash: v.optional(
        v.pipe(v.string(), v.description('Hash of the main version of the item to be promoted.')),
      ),
      fields: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional array of field names of which the values are to be promoted.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
