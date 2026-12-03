import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExportImageTaskIdSchema, FilterSchema } from '../components'

export const getActionDescribeExportImageTasks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeExportImageTasks',
    description: 'Describes the specified export image tasks or all of your export image tasks.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'ExportImageTaskId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ExportImageTaskIdSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'NextToken?': type('string'),
      Action: type("'DescribeExportImageTasks'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeExportImageTasks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeExportImageTasks',
    description: 'Describes the specified export image tasks or all of your export image tasks.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeExportImageTasks'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
