import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListSimulationJobBatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const listSimulationJobBatchesRouter = t.router({
  postListSimulationJobBatches: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.length(1)),
            v.description('Optional filters to limit results.'),
          ),
        }),
      ),
    )
    .output(ListSimulationJobBatchesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
