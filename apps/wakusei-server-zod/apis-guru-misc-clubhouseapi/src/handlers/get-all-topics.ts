import { os } from '@orpc/server'

export const getGetAllTopics = os
  .route({
    method: 'GET',
    path: '/get_all_topics',
    summary: 'gets all topics.',
    successDescription: 'a list of topics',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
