import { os } from '@orpc/server'
import { OrganizationSchema, OrganizationUpdateInputSchema } from '../components'

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['organizations'],
    summary: 'Retrieve your organization',
    description: "This endpoint retrieves your own organization's settings.",
    successDescription: 'Organization',
  })
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizations = os
  .route({
    method: 'PUT',
    path: '/organizations',
    tags: ['organizations'],
    summary: 'Update your organization',
    description:
      "This endpoint is used to update your own organization's settings. The same payload is also applied to the default billing entity of your organization.",
    successDescription: 'Successful response',
  })
  .input(OrganizationUpdateInputSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
