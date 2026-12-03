import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListJobsResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListJobsRouter = t.router({
  postXAmzTargetAWSGlueListJobs: t.procedure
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
    .output(ListJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
