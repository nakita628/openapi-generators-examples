import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetBlueprintRunsResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetBlueprintRunsRouter = t.router({
  postXAmzTargetAWSGlueGetBlueprintRuns: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        BlueprintName: z.intersection(
          NameStringSchema,
          z.any().meta({ description: 'The name of the blueprint.' }),
        ),
      }),
    )
    .output(GetBlueprintRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
