import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetOntologyTermsByPathway = os
  .route({
    method: 'GET',
    path: '/getOntologyTermsByPathway',
    tags: ['Pathway information', 'Curation tags', 'All functions'],
    description: 'getOntologyTermsByPathway',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
