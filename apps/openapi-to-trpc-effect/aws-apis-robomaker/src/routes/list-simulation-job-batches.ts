import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListSimulationJobBatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const listSimulationJobBatchesRouter = t.router({
  postListSimulationJobBatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({ description: 'Optional filters to limit results.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSimulationJobBatchesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
