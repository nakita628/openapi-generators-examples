import { os } from '@orpc/server'
import * as v from 'valibot'
import { DomainModelResultsSchema, ListModelsResultSchema } from '../components'

export const getModels = os
  .route({
    method: 'GET',
    path: '/models',
    description:
      'This operation returns the list of domain-specific models that are supported by the Computer Vision API. Currently, the API supports following domain-specific models: celebrity recognizer, landmark recognizer.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    successDescription: 'List of available domain models.',
  })
  .output(ListModelsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModelsModelAnalyze = os
  .route({
    method: 'POST',
    path: '/models/{model}/analyze',
    description:
      'This operation recognizes content within an image by applying a domain-specific model. The list of domain-specific models that are supported by the Computer Vision API can be retrieved using the /models GET request. Currently, the API provides following domain-specific models: celebrities, landmarks.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON.\r\nIf the request failed, the response will contain an error code and a message to help understand what went wrong.',
    successDescription: 'Analysis result based on the domain model.',
  })
  .input(
    v.object({
      model: v.string(),
      language: v.optional(v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en')),
      url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
    }),
  )
  .output(DomainModelResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
