import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeSessionsResponseSchema,
  SessionFilterListSchema,
  SessionStateSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeSessionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeSessions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        State: z.intersection(
          SessionStateSchema,
          z
            .any()
            .meta({
              description:
                'The session status to retrieve a list of sessions for. For example, "Active".',
            }),
        ),
        Filters: z
          .intersection(
            SessionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters to limit the type of sessions returned by the request.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
