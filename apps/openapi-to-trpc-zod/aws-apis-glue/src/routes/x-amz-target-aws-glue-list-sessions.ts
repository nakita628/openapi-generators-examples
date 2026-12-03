import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListSessionsResponseSchema,
  OrchestrationNameStringSchema,
  TagsMapSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListSessionsRouter = t.router({
  postXAmzTargetAWSGlueListSessions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Tags belonging to the session. ' }),
          )
          .exactOptional(),
        RequestOrigin: z
          .intersection(
            OrchestrationNameStringSchema,
            z.any().meta({ description: 'The origin of the request. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
