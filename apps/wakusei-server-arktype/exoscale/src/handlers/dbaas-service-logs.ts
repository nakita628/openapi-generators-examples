import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

export const postDbaasServiceLogsServiceName = os
  .route({
    method: 'POST',
    path: '/dbaas-service-logs/{service-name}',
    tags: ['dbaas'],
    summary: 'Get logs of DBaaS service',
    description: 'Get logs of DBaaS service',
    successDescription: '200',
  })
  .input(
    type({
      'service-name': type('string'),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500'))
        .describe('How many log entries to receive at most, up to 500 (default: 100)'),
      'sort-order?': EnumSortOrderSchema,
      'offset?': type('string').describe('Opaque offset identifier'),
    }),
  )
  .output(DbaasServiceLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
