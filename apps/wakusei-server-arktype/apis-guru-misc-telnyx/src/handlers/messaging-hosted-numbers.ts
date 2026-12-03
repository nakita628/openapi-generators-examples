import { os } from '@orpc/server'
import { type } from 'arktype'
import { HostedNumberSchema } from '../components'

export const deleteMessagingHostedNumbersId = os
  .route({
    method: 'DELETE',
    path: '/messaging_hosted_numbers/{id}',
    tags: ['Messaging Hosted Number'],
    summary: 'Delete a messaging hosted number',
    successDescription: 'Successful response with details about a messaging hosted number.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': HostedNumberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
