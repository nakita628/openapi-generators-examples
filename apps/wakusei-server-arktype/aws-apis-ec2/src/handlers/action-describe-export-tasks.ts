import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExportTaskIdSchema, FilterSchema } from '../components'

export const getActionDescribeExportTasks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeExportTasks',
    description:
      'Describes the specified export instance tasks or all of your export instance tasks.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ExportTaskId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ExportTaskIdSchema).and('unknown')).array(),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      Action: type("'DescribeExportTasks'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeExportTasks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeExportTasks',
    description:
      'Describes the specified export instance tasks or all of your export instance tasks.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeExportTasks'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
