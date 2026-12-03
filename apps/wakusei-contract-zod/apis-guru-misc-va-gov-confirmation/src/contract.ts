import { oc } from '@orpc/contract'
import { VeteranStatusConfirmationSchema, VeteranStatusRequestSchema } from './components'

export const contract = {
  postStatus: oc
    .route({
      method: 'POST',
      path: '/status',
      tags: ['veteran_confirmation_status'],
      summary: "Get confirmation about an individual's Veteran status according to the VA",
      successDescription: 'Confirmation status successfully retrieved',
    })
    .input(VeteranStatusRequestSchema)
    .output(VeteranStatusConfirmationSchema),
}
