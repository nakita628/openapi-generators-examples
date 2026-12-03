import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SynonymItemDeleteSchemaSchema,
  SynonymItemSchemaSchema,
  SynonymSetDeleteSchemaSchema,
  SynonymSetSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const synonymSetsRouter = t.router({
  getSynonymSets: t.procedure.output(z.array(SynonymSetSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSynonymSetsSynonymSetName: t.procedure
    .input(z.object({ synonymSetName: z.string() }))
    .output(SynonymSetSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymSetsSynonymSetName: t.procedure
    .input(
      z.object({
        synonymSetName: z.string(),
        items: z.array(SynonymItemSchemaSchema).meta({ description: 'Array of synonym items' }),
      }),
    )
    .output(SynonymSetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymSetsSynonymSetName: t.procedure
    .input(z.object({ synonymSetName: z.string() }))
    .output(SynonymSetDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetNameItems: t.procedure
    .input(z.object({ synonymSetName: z.string() }))
    .output(z.array(SynonymItemSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(z.object({ synonymSetName: z.string(), itemId: z.string() }))
    .output(SynonymItemSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(
      z.object({
        synonymSetName: z.string(),
        itemId: z.string(),
        synonyms: z
          .array(z.string())
          .meta({ description: 'Array of words that should be considered as synonyms' }),
        root: z
          .string()
          .meta({
            description:
              'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description: 'Locale for the synonym, leave blank to use the standard tokenizer',
          })
          .exactOptional(),
        symbols_to_index: z
          .array(z.string())
          .meta({
            description:
              'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
          })
          .exactOptional(),
      }),
    )
    .output(SynonymItemSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymSetsSynonymSetNameItemsItemId: t.procedure
    .input(z.object({ synonymSetName: z.string(), itemId: z.string() }))
    .output(SynonymItemDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
