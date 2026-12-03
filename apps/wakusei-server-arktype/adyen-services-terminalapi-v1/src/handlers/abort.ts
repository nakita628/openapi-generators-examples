import { os } from '@orpc/server'
import { AbortRequestSchema, AbortResponseSchema } from '../components'

export const postAbort = os
  .route({
    method: 'POST',
    path: '/abort',
    summary: 'Abort Request',
    description:
      'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
    successDescription:
      'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
  })
  .input(AbortRequestSchema)
  .output(AbortResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
