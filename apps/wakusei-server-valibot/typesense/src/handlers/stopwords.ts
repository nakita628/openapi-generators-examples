import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  StopwordsSetRetrieveSchemaSchema,
  StopwordsSetSchemaSchema,
  StopwordsSetsRetrieveAllSchemaSchema,
} from '../components'

export const getStopwords = os
  .route({
    method: 'GET',
    path: '/stopwords',
    tags: ['stopwords'],
    summary: 'Retrieves all stopwords sets.',
    description: 'Retrieve the details of all stopwords sets',
    successDescription: 'Stopwords sets fetched.',
  })
  .output(StopwordsSetsRetrieveAllSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStopwordsSetId = os
  .route({
    method: 'GET',
    path: '/stopwords/{setId}',
    tags: ['stopwords'],
    summary: 'Retrieves a stopwords set.',
    description: "Retrieve the details of a stopwords set, given it's name.",
    successDescription: 'Stopwords set fetched.',
  })
  .input(v.object({ setId: v.string() }))
  .output(StopwordsSetRetrieveSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStopwordsSetId = os
  .route({
    method: 'PUT',
    path: '/stopwords/{setId}',
    tags: ['stopwords'],
    summary: 'Upserts a stopwords set.',
    description:
      'When an analytics rule is created, we give it a name and describe the type, the source collections and the destination collection.',
    successDescription: 'Stopwords set successfully upserted.',
  })
  .input(
    v.object({ setId: v.string(), stopwords: v.array(v.string()), locale: v.optional(v.string()) }),
  )
  .output(StopwordsSetSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStopwordsSetId = os
  .route({
    method: 'DELETE',
    path: '/stopwords/{setId}',
    tags: ['stopwords'],
    summary: 'Delete a stopwords set.',
    description: "Permanently deletes a stopwords set, given it's name.",
    successDescription: 'Stopwords set rule deleted.',
  })
  .input(v.object({ setId: v.string() }))
  .output(v.pipe(v.object({ id: v.string() }), v.metadata({ examples: ['{"id": "countries"}\n'] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
