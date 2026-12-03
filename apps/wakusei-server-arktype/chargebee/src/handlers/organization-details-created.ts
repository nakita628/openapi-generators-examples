import { os } from '@orpc/server'
import { OrganizationDetailsCreatedEventSchema } from '../components'

export const postOrganizationDetailsCreated = os
  .route({
    method: 'POST',
    path: '/organization_details_created',
    summary: 'Triggered when an organization address is created',
    successDescription: 'Webhook received successfully',
  })
  .input(OrganizationDetailsCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
