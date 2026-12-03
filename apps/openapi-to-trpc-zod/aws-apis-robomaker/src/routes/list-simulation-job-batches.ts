import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListSimulationJobBatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const listSimulationJobBatchesRouter = t.router({
  postListSimulationJobBatches: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({ description: 'Optional filters to limit results.' })
          .exactOptional(),
      }),
    )
    .output(ListSimulationJobBatchesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
