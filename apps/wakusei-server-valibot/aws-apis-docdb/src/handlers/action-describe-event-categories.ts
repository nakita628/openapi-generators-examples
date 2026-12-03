import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionDescribeEventCategories = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEventCategories',
    description:
      'Displays a list of categories for all event source types, or, if specified, for a specified source type. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceType: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      Action: v.literal('DescribeEventCategories'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEventCategories = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEventCategories',
    description:
      'Displays a list of categories for all event source types, or, if specified, for a specified source type. ',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DescribeEventCategories'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
