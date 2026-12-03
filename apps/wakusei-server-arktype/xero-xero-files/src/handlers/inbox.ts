import { os } from '@orpc/server'
import { FolderSchema } from '../components'

export const getInbox = os
  .route({
    method: 'GET',
    path: '/Inbox',
    tags: ['Files'],
    summary: 'Retrieves inbox folder',
    description: 'Search for the user inbox',
    successDescription: 'search results matching criteria',
  })
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
