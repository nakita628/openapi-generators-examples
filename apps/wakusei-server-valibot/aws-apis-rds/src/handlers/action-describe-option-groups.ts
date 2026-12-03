import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionDescribeOptionGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeOptionGroups',
    description: 'Describes the available option groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OptionGroupName: v.optional(v.string()),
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
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      EngineName: v.optional(v.string()),
      MajorEngineVersion: v.optional(v.string()),
      Action: v.literal('DescribeOptionGroups'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeOptionGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeOptionGroups',
    description: 'Describes the available option groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeOptionGroups'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
