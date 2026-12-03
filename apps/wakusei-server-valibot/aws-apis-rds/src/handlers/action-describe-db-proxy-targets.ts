import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionDescribeDBProxyTargets = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBProxyTargets',
    description:
      'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBProxyName: v.string(),
      TargetGroupName: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      Marker: v.optional(v.string()),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20),
          v.maxValue(100),
        ),
      ),
      Action: v.literal('DescribeDBProxyTargets'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBProxyTargets = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBProxyTargets',
    description:
      'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeDBProxyTargets'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
