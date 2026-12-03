import { os } from '@orpc/server'
import * as z from 'zod'
import { HostedNumberSchema } from '../components'

export const deleteMessagingHostedNumbersId = os
  .route({
    method: 'DELETE',
    path: '/messaging_hosted_numbers/{id}',
    tags: ['Messaging Hosted Number'],
    summary: 'Delete a messaging hosted number',
    successDescription: 'Successful response with details about a messaging hosted number.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: HostedNumberSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
