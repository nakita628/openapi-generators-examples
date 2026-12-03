import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DatasetSchema, DatasetsSchema, EmptySchema, PostDatasetsSchema } from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasets: t.procedure
    .input(Schema.toStandardSchemaV1(PostDatasetsSchema))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDatasets: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsDatasetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDatasetsDatasetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String, body: EmptySchema })),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatasetsDatasetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String,
          containsPersonallyIdentifiableInformation: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          metadata: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          retentionInDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
