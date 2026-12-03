import { os } from '@orpc/server'

export const postAdminTopics = os
  .route({
    method: 'POST',
    path: '/admin/topics',
    tags: ['Topics'],
    description: 'Creates a topic with given name, partitions count, and replication factor.',
    successStatus: 201,
    successDescription: 'Created.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
