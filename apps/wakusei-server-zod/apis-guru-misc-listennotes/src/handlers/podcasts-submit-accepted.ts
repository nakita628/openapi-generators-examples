import { os } from '@orpc/server'
import { PodcastMinimumRssSchema } from '../components'

export const postPodcastsSubmitAccepted = os
  .route({
    method: 'POST',
    path: '/podcastsSubmitAccepted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(PodcastMinimumRssSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
