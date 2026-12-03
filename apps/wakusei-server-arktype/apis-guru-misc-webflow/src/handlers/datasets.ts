import { os } from '@orpc/server'
import { type } from 'arktype'
import { DatasetSchema, DatasetsSchema, PostDatasetsSchema } from '../components'

export const getDatasets = os
  .route({ method: 'GET', path: '/datasets', successDescription: '200 response' })
  .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
  .output(DatasetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasets = os
  .route({ method: 'POST', path: '/datasets', successDescription: '200 response' })
  .input(PostDatasetsSchema)
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetId = os
  .route({ method: 'GET', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(type({ datasetId: type('string') }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsDatasetId = os
  .route({ method: 'DELETE', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(type({ datasetId: type('string') }))
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDatasetsDatasetId = os
  .route({ method: 'PATCH', path: '/datasets/{datasetId}', successDescription: '200 response' })
  .input(
    type({
      datasetId: type('string'),
      'containsPersonallyIdentifiableInformation?': type('boolean'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'metadata?': type({}),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'retentionInDays?': type('number.integer >= 1'),
    }),
  )
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
