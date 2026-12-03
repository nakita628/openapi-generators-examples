import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEventTypesFilterSchema, ListEventTypesResultSchema } from '../components'

const t = initTRPC.create()

export const listEventTypesRouter = t.router({
  postListEventTypes: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .array(ListEventTypesFilterSchema)
          .meta({
            description: 'The filters to use to return information by service or resource type.',
          })
          .exactOptional(),
      }),
    )
    .output(ListEventTypesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
