import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListBlueprintsResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListBlueprintsRouter = t.router({
  postXAmzTargetAWSGlueListBlueprints: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z
              .any()
              .meta({ description: 'Filters the list by an Amazon Web Services resource tag.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBlueprintsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
