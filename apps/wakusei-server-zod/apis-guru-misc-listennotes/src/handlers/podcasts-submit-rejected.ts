import { os } from '@orpc/server'
import * as z from 'zod'
import { RssFieldSchema } from '../components'

export const postPodcastsSubmitRejected = os
  .route({
    method: 'POST',
    path: '/podcastsSubmitRejected',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(z.object({ podcast: z.object({ rss: RssFieldSchema.exactOptional() }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
