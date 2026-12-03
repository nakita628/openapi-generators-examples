import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSaveOntologyTag = os
  .route({
    method: 'GET',
    path: '/saveOntologyTag',
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
    description: 'saveOntologyTag',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      term: v.string(),
      termId: v.string(),
      auth: v.string(),
      user: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
