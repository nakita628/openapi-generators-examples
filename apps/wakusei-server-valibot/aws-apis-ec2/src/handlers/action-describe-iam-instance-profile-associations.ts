import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, IamInstanceProfileAssociationIdSchema } from '../components'

export const getActionDescribeIamInstanceProfileAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeIamInstanceProfileAssociations',
    description: 'Describes your IAM instance profile associations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AssociationId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([IamInstanceProfileAssociationIdSchema, v.any()])),
        ),
      ),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeIamInstanceProfileAssociations'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeIamInstanceProfileAssociations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
