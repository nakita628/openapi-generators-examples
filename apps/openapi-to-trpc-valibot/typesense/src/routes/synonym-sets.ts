import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SynonymItemDeleteSchemaSchema,
  SynonymItemSchemaSchema,
  SynonymSetDeleteSchemaSchema,
  SynonymSetSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const synonymSetsRouter = t.router({
  getSynonymSets: t.procedure.output(v.array(SynonymSetSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSynonymSetsSynonymSetName: t.procedure
    .input(v.object({ synonymSetName: v.string() }))
    .output(SynonymSetSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymSetsSynonymSetName: t.procedure
    .input(
      v.object({
        synonymSetName: v.string(),
        items: v.pipe(v.array(SynonymItemSchemaSchema), v.description('Array of synonym items')),
      }),
    )
    .output(SynonymSetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymSetsSynonymSetName: t.procedure
    .input(v.object({ synonymSetName: v.string() }))
    .output(SynonymSetDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetNameItems: t.procedure
    .input(v.object({ synonymSetName: v.string() }))
    .output(v.array(SynonymItemSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(v.object({ synonymSetName: v.string(), itemId: v.string() }))
    .output(SynonymItemSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(
      v.object({
        synonymSetName: v.string(),
        itemId: v.string(),
        synonyms: v.pipe(
          v.array(v.string()),
          v.description('Array of words that should be considered as synonyms'),
        ),
        root: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('Locale for the synonym, leave blank to use the standard tokenizer'),
          ),
        ),
        symbols_to_index: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
            ),
          ),
        ),
      }),
    )
    .output(SynonymItemSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(v.object({ synonymSetName: v.string(), itemId: v.string() }))
    .output(SynonymItemDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
