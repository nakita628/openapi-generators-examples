import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
