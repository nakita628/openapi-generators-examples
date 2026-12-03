import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListOperationsResponseSchema,
  ListOperationsSortAttributeNameSchema,
  OperationStatusListSchema,
  OperationTypeListSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515ListOperations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
    description:
      '<p>Returns information about all of the operations that return an operation ID and that have ever been performed on domains that were registered by the current account. </p> <p>This command runs only in the us-east-1 Region.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxItems?': type('string'),
      'Marker?': type('string'),
      'SubmittedSince?': type(TimestampSchema).and(
        type('unknown').describe(
          'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
        ),
      ),
      'Status?': type(OperationStatusListSchema).and(
        type('unknown').describe(' The status of the operations. '),
      ),
      'Type?': type(OperationTypeListSchema).and(
        type('unknown').describe(' An arrays of the domains operation types. '),
      ),
      'SortBy?': type(ListOperationsSortAttributeNameSchema).and(
        type('unknown').describe(' The sort type for returned values. '),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          ' The sort order ofr returned values, either ascending or descending. ',
        ),
      ),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
