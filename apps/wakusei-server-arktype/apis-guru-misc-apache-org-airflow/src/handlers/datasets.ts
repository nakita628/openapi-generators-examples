import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
      'uri_pattern?': type('string'),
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
      'dataset_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source_dag_id?': type('string'),
      'source_task_id?': type('string'),
      'source_run_id?': type('string'),
      'source_map_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ uri: type('string') }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
