import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, TemplateSchema } from '../components'

export const postTemplatesCreate = os
  .route({
    method: 'POST',
    path: '/templates.create',
    tags: ['Templates'],
    summary: 'Create a template',
    description:
      'Create a new template that can be used as a starting point for new documents. Templates can optionally be scoped to a specific collection.',
  })
  .input(
    type({
      'id?': type('string.uuid').describe('Optionally provide a specific UUID for the template.'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title of the template. Required when publishing.'),
      'data?': type({}).describe(
        'The body of the template as a Prosemirror document. Required when publishing.',
      ),
      'icon?': type('string | null').describe('An emoji to use as the template icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the template icon in hex format.'),
      'collectionId?': type('string.uuid').describe(
        'Identifier for the collection to which the template belongs.',
      ),
      'publish?': type('boolean').describe(
        'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
      ),
    }),
  )
  .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
