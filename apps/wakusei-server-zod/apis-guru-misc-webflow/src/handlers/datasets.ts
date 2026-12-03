import { os } from '@orpc/server'
import * as z from 'zod'
import { DatasetSchema, DatasetsSchema, PostDatasetsSchema } from '../components'

export const getDatasets = os
  .route({ method: 'GET', path: '/datasets', successDescription: '200 response' })
  .input(
    z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
  )
  .output(DatasetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasets = os
  .route({ method: 'POST', path: '/datasets', successDescription: '200 response' })
  .input(PostDatasetsSchema)
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetId = os
  .route({ method: 'GET', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(z.object({ datasetId: z.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsDatasetId = os
  .route({ method: 'DELETE', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(z.object({ datasetId: z.string() }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatasetsDatasetId = os
  .route({ method: 'PATCH', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(
    z.object({
      datasetId: z.string(),
      containsPersonallyIdentifiableInformation: z.boolean().exactOptional(),
      description: z.string().max(4096).nullable().exactOptional(),
      metadata: z.object({}).exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
      retentionInDays: z.int().min(1).exactOptional(),
    }),
  )
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
