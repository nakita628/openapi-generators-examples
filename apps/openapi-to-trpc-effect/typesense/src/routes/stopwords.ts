import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopwordsSetRetrieveSchemaSchema,
  StopwordsSetSchemaSchema,
  StopwordsSetsRetrieveAllSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const stopwordsRouter = t.router({
  getStopwords: t.procedure
    .output(Schema.toStandardSchemaV1(StopwordsSetsRetrieveAllSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStopwordsSetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ setId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StopwordsSetRetrieveSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStopwordsSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setId: Schema.String,
          stopwords: Schema.Array(Schema.String),
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StopwordsSetSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStopwordsSetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ setId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String }).annotate({
          jsonSchemaExamples: ['{"id": "countries"}\n'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
