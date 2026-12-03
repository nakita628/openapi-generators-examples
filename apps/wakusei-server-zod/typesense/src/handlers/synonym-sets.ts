import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SynonymItemDeleteSchemaSchema,
  SynonymItemSchemaSchema,
  SynonymSetDeleteSchemaSchema,
  SynonymSetSchemaSchema,
} from '../components'

export const getSynonymSets = os
  .route({
    method: 'GET',
    path: '/synonym_sets',
    tags: ['synonyms'],
    summary: 'List all synonym sets',
    description: 'Retrieve all synonym sets',
    successDescription: 'List of all synonym sets',
  })
  .output(z.array(SynonymSetSchemaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSynonymSetsSynonymSetName = os
  .route({
    method: 'GET',
    path: '/synonym_sets/{synonymSetName}',
    tags: ['synonyms'],
    summary: 'Retrieve a synonym set',
    description: 'Retrieve a specific synonym set by its name',
    successDescription: 'Synonym set fetched',
  })
  .input(z.object({ synonymSetName: z.string() }))
  .output(SynonymSetSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSynonymSetsSynonymSetName = os
  .route({
    method: 'PUT',
    path: '/synonym_sets/{synonymSetName}',
    tags: ['synonyms'],
    summary: 'Create or update a synonym set',
    description: 'Create or update a synonym set with the given name',
    successDescription: 'Synonym set successfully created/updated',
  })
  .input(
    z.object({
      synonymSetName: z.string(),
      items: z.array(SynonymItemSchemaSchema).meta({ description: 'Array of synonym items' }),
    }),
  )
  .output(SynonymSetSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSynonymSetsSynonymSetName = os
  .route({
    method: 'DELETE',
    path: '/synonym_sets/{synonymSetName}',
    tags: ['synonyms'],
    summary: 'Delete a synonym set',
    description: 'Delete a specific synonym set by its name',
    successDescription: 'Synonym set successfully deleted',
  })
  .input(z.object({ synonymSetName: z.string() }))
  .output(SynonymSetDeleteSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSynonymSetsSynonymSetNameItems = os
  .route({
    method: 'GET',
    path: '/synonym_sets/{synonymSetName}/items',
    tags: ['synonyms'],
    summary: 'List items in a synonym set',
    description: 'Retrieve all synonym items in a set',
    successDescription: 'List of synonym items',
  })
  .input(z.object({ synonymSetName: z.string() }))
  .output(z.array(SynonymItemSchemaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSynonymSetsSynonymSetNameItemsItemId = os
  .route({
    method: 'GET',
    path: '/synonym_sets/{synonymSetName}/items/{itemId}',
    tags: ['synonyms'],
    summary: 'Retrieve a synonym set item',
    description: 'Retrieve a specific synonym item by its id',
    successDescription: 'Synonym item fetched',
  })
  .input(z.object({ synonymSetName: z.string(), itemId: z.string() }))
  .output(SynonymItemSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSynonymSetsSynonymSetNameItemsItemId = os
  .route({
    method: 'PUT',
    path: '/synonym_sets/{synonymSetName}/items/{itemId}',
    tags: ['synonyms'],
    summary: 'Create or update a synonym set item',
    description: 'Create or update a synonym set item with the given id',
    successDescription: 'Synonym item successfully created/updated',
  })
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
        .meta({ description: 'Locale for the synonym, leave blank to use the standard tokenizer' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSynonymSetsSynonymSetNameItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/synonym_sets/{synonymSetName}/items/{itemId}',
    tags: ['synonyms'],
    summary: 'Delete a synonym set item',
    description: 'Delete a specific synonym item by its id',
    successDescription: 'Synonym item successfully deleted',
  })
  .input(z.object({ synonymSetName: z.string(), itemId: z.string() }))
  .output(SynonymItemDeleteSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
