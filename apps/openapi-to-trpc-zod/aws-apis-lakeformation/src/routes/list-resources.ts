import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterConditionSchema, ListResourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListResourcesRouter = t.router({
  postListResources: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FilterConditionList: z
          .array(FilterConditionSchema)
          .min(1)
          .max(20)
          .meta({
            description:
              'Any applicable row-level and/or column-level filtering conditions for the resources.',
          })
          .exactOptional(),
      }),
    )
    .output(ListResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
