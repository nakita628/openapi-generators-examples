import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetWorkflowRunsResponseSchema,
  NameStringSchema,
  NullableBooleanSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRunsRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflowRuns: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Name: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description: 'Name of the workflow whose metadata of runs should be returned.',
            }),
        ),
        IncludeGraph: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies whether to include the workflow graph in response or not.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetWorkflowRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
