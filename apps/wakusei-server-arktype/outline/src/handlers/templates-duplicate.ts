import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, TemplateSchema } from '../components'

export const postTemplatesDuplicate = os
  .route({
    method: 'POST',
    path: '/templates.duplicate',
    tags: ['Templates'],
    summary: 'Duplicate a template',
    description:
      'Create a copy of an existing template. Optionally override the title and target collection.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string').describe('Override the title of the duplicated template.'),
      'collectionId?': type('string.uuid | null').describe(
        "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
      ),
    }),
  )
  .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
