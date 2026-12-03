import { os } from '@orpc/server'
import { DomainDeletedEventSchema } from '../components'

export const postDomainDeleted = os
  .route({
    method: 'POST',
    path: '/domain.deleted',
    tags: ['Webhook Events'],
    summary: 'Domain deleted',
    description: 'Occurs when a domain was successfully deleted.',
    successStatus: 201,
  })
  .input(DomainDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
