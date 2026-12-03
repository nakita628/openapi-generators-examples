import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeExportTasks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeExportTasks',
    description:
      'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ExportTaskIdentifier?': type('string'),
      'SourceArn?': type('string'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'Marker?': type('string'),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 20 & number.integer <= 100'),
      'SourceType?': type("'SNAPSHOT' | 'CLUSTER'"),
      Action: type("'DescribeExportTasks'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeExportTasks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeExportTasks',
    description:
      'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeExportTasks'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
