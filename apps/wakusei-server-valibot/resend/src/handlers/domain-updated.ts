import { os } from '@orpc/server'
import { DomainUpdatedEventSchema } from '../components'

export const postDomainUpdated = os
  .route({
    method: 'POST',
    path: '/domain.updated',
    tags: ['Webhook Events'],
    summary: 'Domain updated',
    description: 'Occurs when a domain was successfully updated.',
    successStatus: 201,
  })
  .input(DomainUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
