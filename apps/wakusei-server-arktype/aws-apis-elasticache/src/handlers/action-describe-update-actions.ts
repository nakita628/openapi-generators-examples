import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ServiceUpdateStatusSchema,
  StringSchema,
  TStampSchema,
  UpdateActionStatusSchema,
} from '../components'

export const getActionDescribeUpdateActions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeUpdateActions',
    description: 'Returns details of the update actions ',
    successDescription: 'Success',
  })
  .input(
    type({
      'ServiceUpdateName?': type('string'),
      'ReplicationGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      'CacheClusterIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      'Engine?': type('string'),
      'ServiceUpdateStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ServiceUpdateStatusSchema).array()).and(type('unknown[] <= 3')),
      ),
      'ServiceUpdateTimeRange?': type({
        'StartTime?': type(TStampSchema).and(
          type('unknown').describe('The start time of the time range filter'),
        ),
        'EndTime?': type(TStampSchema).and(
          type('unknown').describe('The end time of the time range filter'),
        ),
      }).describe(
        'Filters update actions from the service updates that are in available status during the time range.',
      ),
      'UpdateActionStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UpdateActionStatusSchema).array()).and(type('unknown[] <= 9')),
      ),
      'ShowNodeLevelUpdateStatus?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeUpdateActions'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeUpdateActions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeUpdateActions',
    description: 'Returns details of the update actions ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeUpdateActions'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
