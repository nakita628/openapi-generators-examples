import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRemoveOntologyTag = os
  .route({
    method: 'GET',
    path: '/removeOntologyTag',
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
    description: 'removeOntologyTag',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      termId: v.string(),
      auth: v.string(),
      user: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
