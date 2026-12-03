import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetClubsForTopic = os
  .route({
    method: 'POST',
    path: '/get_clubs_for_topic',
    summary: 'looks up clubs by topic.',
    successDescription: 'returns list of clubs with pagination',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
