import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RecordSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecordsRecordIdFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          record_id: Schema.Number.check(Schema.isInt()),
          format: Schema.Literals(['json', 'xml']),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordsRecordIdMoreLikeThisFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          record_id: Schema.Number.check(Schema.isInt()),
          format: Schema.Literals(['json', 'xml']),
          fields: Schema.optionalKey(Schema.String),
          mlt_fields: Schema.optionalKey(Schema.String),
          filtering: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Current page.',
              jsonSchemaExamples: [1],
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Requested amount of records shown per page of results.',
              jsonSchemaExamples: [5],
            }),
          ),
          records: Schema.optionalKey(Schema.Array(RecordSchema)),
          request_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of current page of results.',
              jsonSchemaExamples: [
                'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
              ],
            }),
          ),
          result_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of matching search results.',
              jsonSchemaExamples: [1907],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
