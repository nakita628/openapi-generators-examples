import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetBlueprintRunsResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetBlueprintRunsRouter = t.router({
  postXAmzTargetAWSGlueGetBlueprintRuns: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        BlueprintName: v.intersect([
          NameStringSchema,
          v.pipe(v.any(), v.description('The name of the blueprint.')),
        ]),
      }),
    )
    .output(GetBlueprintRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
