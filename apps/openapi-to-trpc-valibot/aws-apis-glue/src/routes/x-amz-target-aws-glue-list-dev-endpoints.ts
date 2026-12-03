import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDevEndpointsResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDevEndpointsRouter = t.router({
  postXAmzTargetAWSGlueListDevEndpoints: t.procedure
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
    .output(ListDevEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
