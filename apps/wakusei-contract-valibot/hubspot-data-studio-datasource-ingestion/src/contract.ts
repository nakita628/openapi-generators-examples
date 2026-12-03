import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        datasourceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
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
      v.object({
        datasourceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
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
      v.object({
        datasourceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
}
