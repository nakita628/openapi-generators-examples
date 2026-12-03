import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      gpml: type('string'),
      auth: type('string'),
      username: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
