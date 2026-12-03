import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, TemplateSchema } from '../components'

export const postDocumentsTemplatize = os
  .route({
    method: 'POST',
    path: '/documents.templatize',
    tags: ['Documents'],
    summary: 'Create a template from a document',
    description:
      'This method allows you to create a new template using an existing document as the basis',
  })
  .input(
    type({
      id: 'string.uuid',
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection where the template should be created',
      ),
      publish: type('boolean').describe('Whether the new template should be published'),
    }),
  )
  .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
