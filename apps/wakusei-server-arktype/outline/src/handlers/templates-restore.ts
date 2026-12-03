import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, TemplateSchema } from '../components'

export const postTemplatesRestore = os
  .route({
    method: 'POST',
    path: '/templates.restore',
    tags: ['Templates'],
    summary: 'Restore a template',
    description: 'Restore a previously deleted template by its unique identifier.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    }),
  )
  .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
