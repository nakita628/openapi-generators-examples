import { os } from '@orpc/server'
import * as z from 'zod'
import { DataSourceGetResponseSchema, DataSourceUpdateResponseSchema } from '../components'

export const postDataStudioDataSource202609 = os
  .route({
    method: 'POST',
    path: '/data-studio/data-source/2026-09',
    tags: ['Advanced'],
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStudioDataSource202609DatasourceId = os
  .route({
    method: 'GET',
    path: '/data-studio/data-source/2026-09/{datasourceId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      datasourceId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .output(DataSourceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataStudioDataSource202609DatasourceId = os
  .route({
    method: 'PUT',
    path: '/data-studio/data-source/2026-09/{datasourceId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      datasourceId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .output(DataSourceUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataStudioDataSource202609DatasourceId = os
  .route({
    method: 'DELETE',
    path: '/data-studio/data-source/2026-09/{datasourceId}',
    tags: ['Basic'],
    successStatus: 204,
  })
  .input(
    z.object({
      datasourceId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
