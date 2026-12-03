import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExecutorStateSchema, ListExecutorsResponseSchema, SessionIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListExecutorsRouter = t.router({
  postXAmzTargetAmazonAthenaListExecutors: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        SessionId: v.intersect([
          SessionIdSchema,
          v.pipe(v.any(), v.description('The session ID.')),
        ]),
        ExecutorStateFilter: v.optional(
          v.intersect([
            ExecutorStateSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A filter for a specific executor state. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListExecutorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
