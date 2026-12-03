import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      SourceType: z.string().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('DescribeEventCategories'),
      Version: z.literal('2014-10-31'),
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
    z.object({ Action: z.literal('DescribeEventCategories'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
