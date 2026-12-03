import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, IamInstanceProfileAssociationIdSchema } from '../components'

export const getActionDescribeIamInstanceProfileAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeIamInstanceProfileAssociations',
    description: 'Describes your IAM instance profile associations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'AssociationId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(IamInstanceProfileAssociationIdSchema).and('unknown')).array(),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 1000'),
      'NextToken?': type('string'),
      Action: type("'DescribeIamInstanceProfileAssociations'"),
      Version: type("'2016-11-15'"),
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeIamInstanceProfileAssociations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
