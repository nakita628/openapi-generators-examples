import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationNameSchema } from '../components'

export const getActionDescribeApplications = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeApplications',
    description: 'Returns the descriptions of existing applications.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ApplicationNameSchema),
        )
        .exactOptional(),
      Action: z.literal('DescribeApplications'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeApplications = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeApplications',
    description: 'Returns the descriptions of existing applications.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribeApplications'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
