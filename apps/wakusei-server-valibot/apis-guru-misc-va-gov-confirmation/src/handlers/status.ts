import { os } from '@orpc/server'
import { VeteranStatusConfirmationSchema, VeteranStatusRequestSchema } from '../components'

export const postStatus = os
  .route({
    method: 'POST',
    path: '/status',
    tags: ['veteran_confirmation_status'],
    summary: "Get confirmation about an individual's Veteran status according to the VA",
    successDescription: 'Confirmation status successfully retrieved',
  })
  .input(VeteranStatusRequestSchema)
  .output(VeteranStatusConfirmationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
