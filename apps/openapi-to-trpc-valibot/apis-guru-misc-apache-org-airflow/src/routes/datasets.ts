import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DatasetCollectionSchema, DatasetEventCollectionSchema, DatasetSchema } from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
        uri_pattern: v.optional(v.string()),
      }),
    )
    .output(DatasetCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsEvents: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
        dataset_id: v.optional(v.pipe(v.number(), v.integer())),
        source_dag_id: v.optional(v.string()),
        source_task_id: v.optional(v.string()),
        source_run_id: v.optional(v.string()),
        source_map_index: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DatasetEventCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsUri: t.procedure
    .input(v.object({ uri: v.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
