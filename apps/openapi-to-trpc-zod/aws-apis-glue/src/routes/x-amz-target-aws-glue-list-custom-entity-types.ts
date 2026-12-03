import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCustomEntityTypesResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListCustomEntityTypesRouter = t.router({
  postXAmzTargetAWSGlueListCustomEntityTypes: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'A list of key-value pair tags.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCustomEntityTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
