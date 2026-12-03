import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
      uri_pattern: z.string().exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
      dataset_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      source_dag_id: z.string().exactOptional(),
      source_task_id: z.string().exactOptional(),
      source_run_id: z.string().exactOptional(),
      source_map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ uri: z.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
