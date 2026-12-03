import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListExclusionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListExclusionsRouter = t.router({
  postXAmzTargetInspectorServiceListExclusions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        assessmentRunArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the assessment run that generated the exclusions that you want to list.',
            ),
          ),
        ]),
      }),
    )
    .output(ListExclusionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
