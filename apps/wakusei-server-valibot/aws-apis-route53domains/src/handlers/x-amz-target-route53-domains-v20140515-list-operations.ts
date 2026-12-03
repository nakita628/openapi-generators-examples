import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxItems: v.optional(v.string()),
      Marker: v.optional(v.string()),
      SubmittedSince: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
            ),
          ),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          OperationStatusListSchema,
          v.pipe(v.any(), v.description(' The status of the operations. ')),
        ]),
      ),
      Type: v.optional(
        v.intersect([
          OperationTypeListSchema,
          v.pipe(v.any(), v.description(' An arrays of the domains operation types. ')),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ListOperationsSortAttributeNameSchema,
          v.pipe(v.any(), v.description(' The sort type for returned values. ')),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(' The sort order ofr returned values, either ascending or descending. '),
          ),
        ]),
      ),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
