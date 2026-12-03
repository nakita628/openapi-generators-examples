import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DatasetSchema, DatasetsSchema, EmptySchema, PostDatasetsSchema } from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
    .output(DatasetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasets: t.procedure
    .input(PostDatasetsSchema)
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDatasets: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetId: t.procedure
    .input(z.object({ datasetId: z.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsDatasetId: t.procedure
    .input(z.object({ datasetId: z.string() }))
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDatasetsDatasetId: t.procedure
    .input(z.object({ datasetId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatasetsDatasetId: t.procedure
    .input(
      z.object({
        datasetId: z.string(),
        containsPersonallyIdentifiableInformation: z.boolean().exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
        retentionInDays: z.int().min(1).exactOptional(),
      }),
    )
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
