import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListSessionsResponseSchema,
  OrchestrationNameStringSchema,
  TagsMapSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListSessionsRouter = t.router({
  postXAmzTargetAWSGlueListSessions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Tags: v.intersect([
            TagsMapSchema,
            v.pipe(v.any(), v.description('Tags belonging to the session. ')),
          ]),
          RequestOrigin: v.intersect([
            OrchestrationNameStringSchema,
            v.pipe(v.any(), v.description('The origin of the request. ')),
          ]),
        }),
      ),
    )
    .output(ListSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
