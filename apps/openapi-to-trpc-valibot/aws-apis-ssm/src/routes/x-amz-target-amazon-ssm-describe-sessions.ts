import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeSessionsResponseSchema,
  SessionFilterListSchema,
  SessionStateSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeSessionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeSessions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        State: v.intersect([
          SessionStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The session status to retrieve a list of sessions for. For example, "Active".',
            ),
          ),
        ]),
        Filters: v.optional(
          v.intersect([
            SessionFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more filters to limit the type of sessions returned by the request.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
