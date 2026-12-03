import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCreatePathway = os
  .route({
    method: 'POST',
    path: '/createPathway',
    tags: ['All functions', 'Write (create/update/delete)'],
    description:
      'createPathwayCreate a new pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      gpml: v.string(),
      auth: v.string(),
      username: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
