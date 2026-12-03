import { os } from '@orpc/server'
import { CreateSessionRequestSchema, CreateSessionResponseSchema } from '../components'

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions',
    tags: ['General'],
    summary: 'Create a communication session',
    description:
      'Establishes a secure communications session between the POS Mobile SDK and the Adyen payments platform, through mutual authentication. \nThe request sends a setup token that identifies the SDK and the device. The response returns a session token that the SDK can use to authenticate responses received from the Adyen payments platform.\n>This request applies to **mobile in-person** transactions. You cannot use this request to create online payments sessions. \n\n',
    deprecated: true,
    successStatus: 201,
    successDescription:
      'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
  })
  .input(CreateSessionRequestSchema)
  .output(CreateSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
