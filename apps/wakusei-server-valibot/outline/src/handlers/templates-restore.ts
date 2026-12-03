import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
