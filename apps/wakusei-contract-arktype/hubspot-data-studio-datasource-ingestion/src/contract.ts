import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .output(DataSourceGetResponseSchema),
  putDataStudioDataSource202609DatasourceId: oc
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
    .output(DataSourceUpdateResponseSchema),
  deleteDataStudioDataSource202609DatasourceId: oc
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
    ),
}
