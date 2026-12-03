import { os } from '@orpc/server'
import { EpisodeSimpleSchema } from '../components'

export const getJustListen = os
  .route({
    method: 'GET',
    path: '/just_listen',
    tags: ['Directory API'],
    summary: 'Fetch a random podcast episode',
    description: 'Recently published episodes are more likely to be fetched. Good luck!',
  })
  .output(EpisodeSimpleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
