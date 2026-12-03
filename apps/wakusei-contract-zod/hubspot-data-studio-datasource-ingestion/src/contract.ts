import { oc } from '@orpc/contract'
import * as z from 'zod'
import { DataSourceGetResponseSchema, DataSourceUpdateResponseSchema } from './components'

export const contract = {
  postDataStudioDataSource202609: oc.route({
    method: 'POST',
    path: '/data-studio/data-source/2026-09',
    tags: ['Advanced'],
    successStatus: 201,
  }),
  getDataStudioDataSource202609DatasourceId: oc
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
    .output(DataSourceGetResponseSchema),
  putDataStudioDataSource202609DatasourceId: oc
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
    .output(DataSourceUpdateResponseSchema),
  deleteDataStudioDataSource202609DatasourceId: oc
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
    ),
}
