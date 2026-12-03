import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IndexId: z.intersection(
          IndexIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
            }),
        ),
        DataSourceId: z
          .intersection(
            DataSourceIdSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
              }),
          )
          .exactOptional(),
        OrderingId: z.intersection(
          PrincipalOrderingIdSchema,
          z
            .any()
            .meta({
              description:
                'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
            }),
        ),
      }),
    )
    .output(ListGroupsOlderThanOrderingIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
