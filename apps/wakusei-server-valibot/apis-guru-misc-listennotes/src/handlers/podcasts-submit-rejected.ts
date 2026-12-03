import { os } from '@orpc/server'
import * as v from 'valibot'
import { RssFieldSchema } from '../components'

export const postPodcastsSubmitRejected = os
  .route({
    method: 'POST',
    path: '/podcastsSubmitRejected',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(v.partial(v.object({ podcast: v.partial(v.object({ rss: RssFieldSchema })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
