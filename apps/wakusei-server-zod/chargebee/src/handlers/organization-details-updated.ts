import { os } from '@orpc/server'
import { OrganizationDetailsUpdatedEventSchema } from '../components'

export const postOrganizationDetailsUpdated = os
  .route({
    method: 'POST',
    path: '/organization_details_updated',
    summary: 'Triggered when an organization address is updated',
    successDescription: 'Webhook received successfully',
  })
  .input(OrganizationDetailsUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
