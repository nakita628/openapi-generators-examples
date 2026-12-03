import { os } from '@orpc/server'
import { OrganizationSchema } from '../components'

export const getOrganization = os
  .route({
    method: 'GET',
    path: '/organization',
    tags: ['organization'],
    summary: 'Retrieve an organization',
    successDescription: '200',
  })
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
