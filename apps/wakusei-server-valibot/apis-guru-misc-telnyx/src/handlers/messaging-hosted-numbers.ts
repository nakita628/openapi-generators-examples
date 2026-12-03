import { os } from '@orpc/server'
import * as v from 'valibot'
import { HostedNumberSchema } from '../components'

export const deleteMessagingHostedNumbersId = os
  .route({
    method: 'DELETE',
    path: '/messaging_hosted_numbers/{id}',
    tags: ['Messaging Hosted Number'],
    summary: 'Delete a messaging hosted number',
    successDescription: 'Successful response with details about a messaging hosted number.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: HostedNumberSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
