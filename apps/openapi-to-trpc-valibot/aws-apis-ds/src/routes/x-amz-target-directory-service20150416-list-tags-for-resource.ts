import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResultSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListTagsForResourceRouter = t.router({
  postXAmzTargetDirectoryService20150416ListTagsForResource: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('Identifier (ID) of the directory for which you want to retrieve tags.'),
          ),
        ]),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
