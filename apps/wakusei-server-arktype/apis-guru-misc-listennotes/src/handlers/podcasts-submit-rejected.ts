import { os } from '@orpc/server'
import { type } from 'arktype'
import { RssFieldSchema } from '../components'

export const postPodcastsSubmitRejected = os
  .route({
    method: 'POST',
    path: '/podcastsSubmitRejected',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(type({ 'podcast?': type({ 'rss?': RssFieldSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
