import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DatasetSchema, DatasetsSchema, EmptySchema, PostDatasetsSchema } from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })))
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
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsDatasetId: t.procedure
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDatasetsDatasetId: t.procedure
    .input(v.object({ datasetId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatasetsDatasetId: t.procedure
    .input(
      v.object({
        datasetId: v.string(),
        containsPersonallyIdentifiableInformation: v.optional(v.boolean()),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
