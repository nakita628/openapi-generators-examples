import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDevEndpointsResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDevEndpointsRouter = t.router({
  postXAmzTargetAWSGlueListDevEndpoints: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDevEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
