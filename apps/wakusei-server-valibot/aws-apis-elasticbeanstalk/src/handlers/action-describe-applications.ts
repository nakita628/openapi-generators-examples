import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApplicationNameSchema } from '../components'

export const getActionDescribeApplications = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeApplications',
    description: 'Returns the descriptions of existing applications.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ApplicationNameSchema),
        ),
      ),
      Action: v.literal('DescribeApplications'),
      Version: v.literal('2010-12-01'),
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
  .input(v.object({ Action: v.literal('DescribeApplications'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
