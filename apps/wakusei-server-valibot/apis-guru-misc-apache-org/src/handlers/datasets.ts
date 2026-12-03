import { os } from '@orpc/server'
import * as v from 'valibot'
import { DatasetCollectionSchema, DatasetEventCollectionSchema, DatasetSchema } from '../components'

export const getDatasets = os
  .route({
    method: 'GET',
    path: '/datasets',
    tags: ['Dataset'],
    summary: 'List datasets',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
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
      order_by: v.optional(v.string()),
      uri_pattern: v.optional(v.string()),
    }),
  )
  .output(DatasetCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsEvents = os
  .route({
    method: 'GET',
    path: '/datasets/events',
    tags: ['Dataset'],
    summary: 'Get dataset events',
    description: 'Get dataset events',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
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
      order_by: v.optional(v.string()),
      dataset_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      source_dag_id: v.optional(v.string()),
      source_task_id: v.optional(v.string()),
      source_run_id: v.optional(v.string()),
      source_map_index: v.optional(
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
  .output(DatasetEventCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsUri = os
  .route({
    method: 'GET',
    path: '/datasets/{uri}',
    tags: ['Dataset'],
    summary: 'Get a dataset',
    description: 'Get a dataset by uri.',
    successDescription: 'Success.',
  })
  .input(v.object({ uri: v.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
