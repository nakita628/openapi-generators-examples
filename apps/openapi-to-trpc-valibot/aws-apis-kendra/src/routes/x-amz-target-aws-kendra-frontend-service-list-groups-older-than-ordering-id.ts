import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DataSourceIdSchema,
  IndexIdSchema,
  ListGroupsOlderThanOrderingIdResponseSchema,
  PrincipalOrderingIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingId: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        IndexId: v.intersect([
          IndexIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
            ),
          ),
        ]),
        DataSourceId: v.optional(
          v.intersect([
            DataSourceIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
              ),
            ),
          ]),
        ),
        OrderingId: v.intersect([
          PrincipalOrderingIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
            ),
          ),
        ]),
      }),
    )
    .output(ListGroupsOlderThanOrderingIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
