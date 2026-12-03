import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      datasourceId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      datasourceId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      datasourceId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
