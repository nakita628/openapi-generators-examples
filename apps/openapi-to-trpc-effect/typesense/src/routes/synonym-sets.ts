import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SynonymItemDeleteSchemaSchema,
  SynonymItemSchemaSchema,
  SynonymSetDeleteSchemaSchema,
  SynonymSetSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const synonymSetsRouter = t.router({
  getSynonymSets: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SynonymSetSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(SynonymSetSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymSetsSynonymSetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          synonymSetName: Schema.String,
          items: Schema.Array(SynonymItemSchemaSchema).annotate({
            description: 'Array of synonym items',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynonymSetSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymSetsSynonymSetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(SynonymSetDeleteSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetNameItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SynonymItemSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ synonymSetName: Schema.String, itemId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynonymItemSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          synonymSetName: Schema.String,
          itemId: Schema.String,
          synonyms: Schema.Array(Schema.String).annotate({
            description: 'Array of words that should be considered as synonyms',
          }),
          root: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Locale for the synonym, leave blank to use the standard tokenizer',
            }),
          ),
          symbols_to_index: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynonymItemSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ synonymSetName: Schema.String, itemId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynonymItemDeleteSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
