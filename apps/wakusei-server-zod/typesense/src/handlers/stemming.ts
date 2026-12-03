import { os } from '@orpc/server'
import * as z from 'zod'
import { StemmingDictionarySchema } from '../components'

export const getStemmingDictionaries = os
  .route({
    method: 'GET',
    path: '/stemming/dictionaries',
    tags: ['stemming'],
    summary: 'List all stemming dictionaries',
    description: 'Retrieve a list of all available stemming dictionaries.',
    successDescription: 'List of all dictionaries',
  })
  .output(
    z.object({
      dictionaries: z
        .array(z.string())
        .meta({ examples: [['irregular-plurals', 'company-terms']] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStemmingDictionariesDictionaryId = os
  .route({
    method: 'GET',
    path: '/stemming/dictionaries/{dictionaryId}',
    tags: ['stemming'],
    summary: 'Retrieve a stemming dictionary',
    description: 'Fetch details of a specific stemming dictionary.',
    successDescription: 'Stemming dictionary details',
  })
  .input(z.object({ dictionaryId: z.string() }))
  .output(StemmingDictionarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStemmingDictionariesImport = os
  .route({
    method: 'POST',
    path: '/stemming/dictionaries/import',
    tags: ['stemming'],
    summary: 'Import a stemming dictionary',
    description:
      'Upload a JSONL file containing word mappings to create or update a stemming dictionary.',
    successDescription: 'Dictionary successfully imported',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
