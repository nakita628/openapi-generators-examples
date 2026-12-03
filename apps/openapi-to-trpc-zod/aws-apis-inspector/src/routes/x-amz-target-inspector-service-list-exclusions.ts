import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListExclusionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListExclusionsRouter = t.router({
  postXAmzTargetInspectorServiceListExclusions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        assessmentRunArn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The ARN of the assessment run that generated the exclusions that you want to list.',
            }),
        ),
      }),
    )
    .output(ListExclusionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
