import { os } from '@orpc/server'
import { SpecialEventSchema } from '../components'

export const postPublishNewEvent = os
  .route({
    method: 'POST',
    path: '/publishNewEvent',
    tags: ['Events'],
    summary: 'New special event added',
    description: 'Publish details of a new or updated event.',
    successStatus: 202,
    successDescription: 'Data accepted.',
  })
  .input(SpecialEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
