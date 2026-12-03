import { os } from '@orpc/server'
import { GetMailboxDetailsRequestSchema, GetMailboxDetailsResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceGetMailboxDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.GetMailboxDetails',
    description: "Requests a user's mailbox details for a specified organization and user.",
    successDescription: 'Success',
  })
  .input(GetMailboxDetailsRequestSchema)
  .output(GetMailboxDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
