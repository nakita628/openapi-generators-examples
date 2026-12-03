import { os } from '@orpc/server'
import { ApplicationGetRequestSchema, ApplicationGetResponseSchema } from '../components'

export const postApplicationGet = os
  .route({
    method: 'POST',
    path: '/application/get',
    tags: ['plaid'],
    summary: 'Retrieve information about a Plaid application',
    description:
      'Allows financial institutions to retrieve information about Plaid clients for the purpose of building control-tower experiences',
    successDescription: 'success',
  })
  .input(ApplicationGetRequestSchema)
  .output(ApplicationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
