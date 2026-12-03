import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsForResourceResultSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListTagsForResourceRouter = t.router({
  postXAmzTargetDirectoryService20150416ListTagsForResource: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description: 'Identifier (ID) of the directory for which you want to retrieve tags.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
