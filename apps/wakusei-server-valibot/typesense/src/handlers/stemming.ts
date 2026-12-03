import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        dictionaries: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['irregular-plurals', 'company-terms']] }),
        ),
      }),
    ),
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
  .input(v.object({ dictionaryId: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
