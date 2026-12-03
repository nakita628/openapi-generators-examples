import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      gpml: z.string(),
      auth: z.string(),
      username: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
