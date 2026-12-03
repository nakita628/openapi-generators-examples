import { os } from '@orpc/server'
import { SetEurekaInfoRequestSchema } from '../components'

export const postSetEurekaInfo = os
  .route({
    method: 'POST',
    path: '/set_eureka_info',
    tags: ['Device Settings'],
    summary: 'Set Eureka Info',
    description:
      'This can set custom values to some options.\n\nOnly fields to be modified need to be sent, not all. The example has some modifiable fields.\n\nTODO: List all modifiable fields.\n\nSending non-existant fields will still return a 200 OK, but they are not saved.',
  })
  .input(SetEurekaInfoRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
