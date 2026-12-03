import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListJobsResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListJobsRouter = t.router({
  postXAmzTargetAWSGlueListJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Tags: v.intersect([
            TagsMapSchema,
            v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
          ]),
        }),
      ),
    )
    .output(ListJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
