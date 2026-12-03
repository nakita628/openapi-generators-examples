import { os } from '@orpc/server'
import * as v from 'valibot'
import { ServiceUpdateStatusSchema } from '../components'

export const getActionDescribeServiceUpdates = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeServiceUpdates',
    description: 'Returns details of the service updates',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ServiceUpdateName: v.optional(v.string()),
      ServiceUpdateStatus: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ServiceUpdateStatusSchema),
          v.maxLength(3),
        ),
      ),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeServiceUpdates'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeServiceUpdates = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeServiceUpdates',
    description: 'Returns details of the service updates',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeServiceUpdates'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
