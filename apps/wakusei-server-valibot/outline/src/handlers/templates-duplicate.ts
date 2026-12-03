import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
        ),
      ),
      title: v.optional(
        v.pipe(v.string(), v.description('Override the title of the duplicated template.')),
      ),
      collectionId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
