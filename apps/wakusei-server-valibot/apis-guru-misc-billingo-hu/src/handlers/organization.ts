import { os } from '@orpc/server'
import { OrganizationDataSchema } from '../components'

export const getOrganization = os
  .route({
    method: 'GET',
    path: '/organization',
    tags: ['Organization'],
    summary: 'Retrieve a organization data.',
    description: 'Retrieves the data of organization.',
    successDescription: 'Success response',
  })
  .output(OrganizationDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
