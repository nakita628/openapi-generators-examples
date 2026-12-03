import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DatasetCollectionSchema, DatasetEventCollectionSchema, DatasetSchema } from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
        uri_pattern: z.string().exactOptional(),
      }),
    )
    .output(DatasetCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsEvents: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
        dataset_id: z.int().exactOptional(),
        source_dag_id: z.string().exactOptional(),
        source_task_id: z.string().exactOptional(),
        source_run_id: z.string().exactOptional(),
        source_map_index: z.int().exactOptional(),
      }),
    )
    .output(DatasetEventCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsUri: t.procedure
    .input(z.object({ uri: z.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
