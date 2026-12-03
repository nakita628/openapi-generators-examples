import { os } from '@orpc/server'
import { DomainCreatedEventSchema } from '../components'

export const postDomainCreated = os
  .route({
    method: 'POST',
    path: '/domain.created',
    tags: ['Webhook Events'],
    summary: 'Domain created',
    description: 'Occurs when a domain was successfully created.',
    successStatus: 201,
  })
  .input(DomainCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
