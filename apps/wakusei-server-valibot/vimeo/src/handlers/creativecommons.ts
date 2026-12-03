import { os } from '@orpc/server'

export const getCreativecommons = os
  .route({
    method: 'GET',
    path: '/creativecommons',
    tags: ['Videos\\Creative Commons'],
    summary: 'Get all Creative Commons licenses',
    description: 'This method returns all available Creative Commons licenses.',
    successDescription: 'The Creative Commons licenses were returned.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
