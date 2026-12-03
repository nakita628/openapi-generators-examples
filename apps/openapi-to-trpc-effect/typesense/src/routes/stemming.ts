import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StemmingDictionarySchema } from '../components'

const t = initTRPC.create()

export const stemmingRouter = t.router({
  getStemmingDictionaries: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dictionaries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['irregular-plurals', 'company-terms']],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStemmingDictionariesDictionaryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dictionaryId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StemmingDictionarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStemmingDictionariesImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.String.annotate({
            jsonSchemaExamples: [
              '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
