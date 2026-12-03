import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, IamInstanceProfileAssociationIdSchema } from '../components'

export const getActionDescribeIamInstanceProfileAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeIamInstanceProfileAssociations',
    description: 'Describes your IAM instance profile associations.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AssociationId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(IamInstanceProfileAssociationIdSchema, z.any())),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeIamInstanceProfileAssociations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeIamInstanceProfileAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeIamInstanceProfileAssociations',
    description: 'Describes your IAM instance profile associations.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeIamInstanceProfileAssociations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
