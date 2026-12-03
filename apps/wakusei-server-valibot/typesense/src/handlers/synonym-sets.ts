import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(SynonymSetSchemaSchema))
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
  .input(v.object({ synonymSetName: v.string() }))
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
    v.object({
      synonymSetName: v.string(),
      items: v.pipe(v.array(SynonymItemSchemaSchema), v.description('Array of synonym items')),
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
  .input(v.object({ synonymSetName: v.string() }))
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
  .input(v.object({ synonymSetName: v.string() }))
  .output(v.array(SynonymItemSchemaSchema))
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
  .input(v.object({ synonymSetName: v.string(), itemId: v.string() }))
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
  .input(v.object({ synonymSetName: v.string(), itemId: v.string() }))
  .output(SynonymItemDeleteSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
