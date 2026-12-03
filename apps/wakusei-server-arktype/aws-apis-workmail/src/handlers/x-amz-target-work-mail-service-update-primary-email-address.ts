import { os } from '@orpc/server'
import {
  UpdatePrimaryEmailAddressRequestSchema,
  UpdatePrimaryEmailAddressResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceUpdatePrimaryEmailAddress = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress',
    description:
      'Updates the primary email for a user, group, or resource. The current email is moved into the list of aliases (or swapped between an existing alias and the current primary email), and the email provided in the input is promoted as the primary.',
    successDescription: 'Success',
  })
  .input(UpdatePrimaryEmailAddressRequestSchema)
  .output(UpdatePrimaryEmailAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
