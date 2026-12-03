import { os } from '@orpc/server'
import * as v from 'valibot'
import { DatasetSchema, DatasetsSchema, PostDatasetsSchema } from '../components'

export const getDatasets = os
  .route({ method: 'GET', path: '/datasets', successDescription: '200 response' })
  .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
  .output(DatasetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasets = os
  .route({ method: 'POST', path: '/datasets', successDescription: '200 response' })
  .input(PostDatasetsSchema)
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetId = os
  .route({ method: 'GET', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(v.object({ datasetId: v.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsDatasetId = os
  .route({ method: 'DELETE', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(v.object({ datasetId: v.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatasetsDatasetId = os
  .route({ method: 'PATCH', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(
    v.object({
      datasetId: v.string(),
      containsPersonallyIdentifiableInformation: v.optional(v.boolean()),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      metadata: v.optional(v.object({})),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
    }),
  )
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
