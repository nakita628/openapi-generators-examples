import { os } from '@orpc/server'
import { AllRequestTypesExampleSchema } from '../components'

export const postRequest = os
  .route({
    method: 'POST',
    path: '/request',
    description: 'This is a socket protocol delimited by CRLF (not http)',
    successStatus: 201,
  })
  .input(AllRequestTypesExampleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
